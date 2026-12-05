import axios from "axios";

// The old /{type}/list-in-boundary endpoints were removed by the provider.
// The v2 list endpoints need *some* geoId, but results come from the bounding
// box, so a fixed placeholder geoId lets the list follow the map anywhere.
// List results have no address or coordinates; see getPlaceDetails below.
const PLACEHOLDER_GEO_ID = 1;

const isoDate = (daysFromNow) => {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().slice(0, 10);
};

const buildBody = (type, sw, ne) => {
  const body = {
    geoId: PLACEHOLDER_GEO_ID,
    sort: "POPULARITY",
    sortOrder: "desc",
    filters: [],
    boundingBox: {
      northEastCorner: { latitude: ne.lat, longitude: ne.lng },
      southWestCorner: { latitude: sw.lat, longitude: sw.lng },
    },
    updateToken: "",
  };
  if (type === "hotels") {
    body.checkIn = isoDate(1);
    body.checkOut = isoDate(2);
    body.rooms = [{ adults: 2, childrenAges: [] }];
  }
  return body;
};

// Convert a v2 list card into the shape the components use.
const toPlace = (card) => {
  const info = card.primaryInfo?.text || "";
  const parts = info.split("•").map((s) => s.trim()).filter(Boolean);
  const priceLevel = /^\$+(\s*-\s*\$+)?$/.test(parts[0] || "") ? parts.shift() : "";
  const name = (card.cardTitle?.string || "").replace(/^\d+\.\s*/, "");
  const reviews = card.bubbleRating?.numberReviews?.string || "";
  // Restaurant/attraction cards use cardPhoto; hotel cards use a cardPhotos array.
  const photoTemplate = (card.cardPhoto || card.cardPhotos?.[0])?.sizes?.urlTemplate;

  return {
    location_id: card.saveId?.id,
    name,
    rating: card.bubbleRating?.rating ?? 0,
    num_reviews: Number(reviews.replace(/\D/g, "")) || 0,
    price_level: priceLevel,
    category: parts.join(", "),
    status: card.secondaryInfo?.text || "",
    photo: photoTemplate
      ? photoTemplate.replace("{width}", "600").replace("{height}", "400")
      : null,
    web_url: `https://www.tripadvisor.com/Search?q=${encodeURIComponent(name)}`,
  };
};

// Requests go through our Cloudflare Worker (proxy/), which adds the RapidAPI
// key server-side, so no secret is ever shipped in this public bundle.
const API_BASE = (process.env.REACT_APP_API_BASE || "").replace(/\/+$/, "");
const HEADERS = { "content-type": "application/json" };
const QUERY = { currency: "USD", currencyCode: "USD", units: "km", lang: "en_US" };

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// RapidAPI's free plan also limits requests per second and answers 429 when
// they come too fast. Back off and retry a couple of times before giving up.
const post = async (url, body, params, retries = 2) => {
  try {
    return await axios.post(url, body, { params, headers: HEADERS });
  } catch (error) {
    if (error.response?.status === 429 && retries > 0) {
      await sleep(1500 * (3 - retries));
      return post(url, body, params, retries - 1);
    }
    throw error;
  }
};

// Only restaurant and hotel details carry an address and coordinates;
// attraction details have neither.
export const DETAIL_TYPES = ["restaurants", "hotels"];

const detailBody = (type, id) =>
  type === "hotels"
    ? { contentId: id, checkIn: isoDate(1), checkOut: isoDate(2), rooms: [{ adults: 2, childrenAges: [] }] }
    : { contentId: id, contentType: "restaurant", partySize: 2, reservationTime: `${isoDate(1)}T20:00`, updateToken: "" };

// Addresses don't change, so cache details in the browser to save API quota.
const CACHE_KEY = "placeDetailsCache";
const readCache = () => {
  try { return JSON.parse(localStorage.getItem(CACHE_KEY)) || {}; } catch (e) { return {}; }
};
const writeCache = (cache) => {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch (e) { /* storage unavailable */ }
};

// Returns { address, latitude, longitude, ranking } or null.
export const getPlaceDetails = async (type, id) => {
  if (!DETAIL_TYPES.includes(type) || !id) return null;
  const cache = readCache();
  if (cache[id]) return cache[id];
  try {
    const { data } = await post(
      `${API_BASE}/${type}/v2/get-details`,
      detailBody(type, id),
      { ...QUERY, contentId: id }
    );
    const sections = data?.data?.AppPresentation_queryAppDetailV2?.[0]?.sections || [];
    const location = sections.find((s) => s.__typename === "AppPresentation_PoiLocation")?.address;
    const overview = sections.find((s) => s.__typename === "AppPresentation_PoiOverview");
    if (!location) return null;

    const details = {
      address: location.address || "",
      latitude: location.geoPoint?.latitude,
      longitude: location.geoPoint?.longitude,
      ranking: (overview?.rankingDetailsV2?.text?.text || "").replace(/<[^>]*>/g, ""),
    };
    writeCache({ ...readCache(), [id]: details });
    return details;
  } catch (error) {
    console.log(error);
    return null;
  }
};

// type is one of: restaurants | hotels | attractions
export const getPlacesData = async (type, sw, ne) => {
  if (!sw || !ne) return [];
  try {
    const { data } = await post(
      `${API_BASE}/${type}/v2/list`,
      buildBody(type, sw, ne),
      QUERY
    );

    const sections = data?.data?.AppPresentation_queryAppListV2?.[0]?.sections || [];
    return sections
      .map((section) => section.listSingleCardContent)
      .filter((card) => card?.cardTitle)
      .map(toPlace);
  } catch (error) {
    console.log(error);
    return [];
  }
};
