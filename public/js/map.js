const mapToken = window.mapToken;
const listingLocation = window.listingLocation;
if (!mapToken) {
  throw new Error("MapTiler token is not available.");
}

maptilersdk.config.apiKey = mapToken;
async function getCoordinates(place) {
  const res = await fetch(
    `https://api.maptiler.com/geocoding/${encodeURIComponent(place)}.json?key=${mapToken}`
  );
  const data = await res.json();
  if (!data.features || data.features.length === 0) {
    return null;
  }
  const [lng, lat] = data.features[0].center;
  return { longitude: lng, latitude: lat };
}

const map = new maptilersdk.Map({
  container: "map",
  style: maptilersdk.MapStyle.STREETS,
  center: [77.216721, 28.644800],
  zoom: 5
});

async function showLocation(place) {
  const coords = await getCoordinates(place);

  if (!coords) {
    console.log("Location not found");
    return;
  }
  const { longitude, latitude } = coords;
  map.setCenter([longitude, latitude]);
  map.setZoom(12);
  new maptilersdk.Marker()
    .setLngLat([longitude, latitude])
    .setPopup(
    new maptilersdk.Popup({ offset: 25 })
      .setHTML("<p>This is your location</p>")
    )
    .addTo(map);
}

showLocation(listingLocation);