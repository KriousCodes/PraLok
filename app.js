// ===============================
// Disaster Map of Nepal (Leaflet)
// ===============================

// 1. Create the map centered on Nepal
const map = L.map("map").setView([28.3949, 84.1240], 7);

// 2. Add OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: "© OpenStreetMap"
}).addTo(map);

// ===============================
// Sample Hazard Zones (Demo)
// ===============================

// Flood zone (Biratnagar area)
L.circle([26.4525, 87.2718], {
  radius: 7000,
  color: "red",
  fillColor: "#f03",
  fillOpacity: 0.3
}).bindPopup("⚠ Flood-prone area (Demo)").addTo(map);

// Earthquake risk zone (Kathmandu)
L.circle([27.7172, 85.3240], {
  radius: 10000,
  color: "orange",
  fillColor: "orange",
  fillOpacity: 0.3
}).bindPopup("⚠ Earthquake Risk Zone (Demo)").addTo(map);

// Landslide risk zone (Sindhupalchok)
L.circle([27.9333, 85.8500], {
  radius: 8000,
  color: "brown",
  fillColor: "brown",
  fillOpacity: 0.25
}).bindPopup("⚠ Landslide Risk Zone (Demo)").addTo(map);

// ===============================
// Sample Safe Shelters (Demo)
// ===============================

L.marker([27.6710, 85.4298])
  .bindPopup("✔ Safe Shelter: Lalitpur Community Hall")
  .addTo(map);

L.marker([26.8090, 87.2850])
  .bindPopup("✔ Safe Shelter: Biratnagar Stadium")
  .addTo(map);

L.marker([28.2096, 83.9856])
  .bindPopup("✔ Safe Shelter: Pokhara City Hall")
  .addTo(map);

console.log("Disaster map loaded successfully!");
