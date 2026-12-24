// Question 1 (3 points) — an array method
// Return an array with the NAMES of the bikes that are available AND cost maxPrice or less.
//   cheapBikes(bikes, 200) → ["City Cruiser", "Moat Rider"]
export function cheapBikes(bikes, maxPrice) {
  // your code here
  return bikes.filter((bike) => bike.available && bike.price <= maxPrice).map((bike) => bike.name);
}
