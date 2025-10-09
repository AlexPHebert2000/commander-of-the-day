export const includesCard = (list, card) => {
  if (!list || !card){ return false }
  for (let i = 0; i < list.length; i++){
    if (list[0].card.oracle_id === card.oracle_id){
      return true;
    }
  }
  return false;
}

export const indexOfCard = (list, card) => {
  if (!list || !card){ return -1 }
  for (let i = 0; i < list.length; i++){
    if (list[0].card.oracle_id === card.oracle_id){
      return i;
    }
  }
  return -1;
}