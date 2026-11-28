const {
  googleSearch,
  bingSearch,
  yahooSearch,
  duckduckgoSearch,
} = require("./searchEngines");

async function searchEngineTool(query, engine, options = {}) {
  let results = [];
  switch (engine) {
    case "google":
      results = await googleSearch(query, options);
      break;
    case "bing":
      results = await bingSearch(query, options);
      break;
    case "yahoo":
      results = await yahooSearch(query, options);
      break;
    case "duckduckgo":
      results = await duckduckgoSearch(query, options);
      break;
    default:
      throw new Error("Invalid search engine specified.");
  }
  return results;
}

module.exports = searchEngineTool;
