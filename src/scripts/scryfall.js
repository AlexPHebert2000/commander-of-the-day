export const searchScryfall = async (queryString) => {
  const response = await fetch(`https://api.scryfall.com/cards/search?q=${queryString}`, {method: "GET"});
  const data = await response.json();
  console.log(data);
  return data;
}