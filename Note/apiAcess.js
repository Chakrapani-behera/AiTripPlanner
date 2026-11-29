const query = `
[out:json];
node["tourism"="hotel"]
(17.30,78.30,17.50,78.60);
out;
`;

const url =
  "https://overpass-api.de/api/interpreter?data=" +
  encodeURIComponent(query);
const response = await fetch(url);
const data = await response.json();

console.log(data);