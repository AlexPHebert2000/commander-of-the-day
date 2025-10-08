import {DoubleFacedCard, Card} from './Card';

export const searchScryfall = async (queryString) => {
  const response = await fetch(`https://api.scryfall.com/cards/search?q=${queryString}`, {method: "GET"});
  
  const data = await response.json();
  if (data?.data){
    data.data = data.data.map((card) => card.card_faces ? new DoubleFacedCard(card) : new Card(card))
  }
  return data;
}