import { useReducer, useEffect, useState } from 'react'
import SearchResults from './views/SearchResults'
import SearchBar from './components/SearchBar' 
import { searchScryfall } from './scripts/scryfall'
import { includesCard, indexOfCard } from './scripts/searchDecklist'

function App() {

  useEffect(() => {
    const getCard = async () => {
      setCard((await searchScryfall('jodah the unifier')).data[0])
    }
    getCard();
  }, [])
  const [card, setCard] = useState({});

  const loc = location.pathname

  const decklistReducer = (state, {type, payload}) => {
    console.log(state)
    switch(type) {
      case("add"): 
        console.log("add");
        return {list: [...state.list, {count: 1, card: payload}]}

      case("remove"):
        console.log("remove");
        return {list: state.list.splice(indexOfCard(state.list, card), 1)}

      case("increase"):{
        console.log("increase")
        const newList = [...state.list];
        const cardIndex = indexOfCard(newList, card)
        newList[cardIndex] = {...(newList[cardIndex]), count: newList[cardIndex].count + 1};
        return {list: newList};
      }

      case("decrease"): {
        console.log("decrease")
        const newList = [...state.list];
        const cardIndex = indexOfCard(newList, card)
        newList[cardIndex] = {...(newList[cardIndex]), count: newList[cardIndex].count - 1};
        if (newList[cardIndex].count <= 0){
          newList.splice(cardIndex, 1)
        }
        return {list: newList};
      } 

      default: return state;
    }
  }
  const [decklist, decklistDispatch] = useReducer(decklistReducer, {list: []});
  return (
    <>
      {
        loc.includes("search") ? <SearchResults /> : 
        <>
          <SearchBar />
          <div>
            {
              card ?
              <div>
                <p>{card.name}</p>
                <button onClick={() => decklistDispatch({type: 'add', payload: card})}>Add Card</button>
                <button onClick={() => decklistDispatch({type: 'remove', payload: card})}>Remove Card</button>
                <button onClick={() => decklistDispatch({type: 'increase', payload: card})}>increase Card</button>
                <button onClick={() => decklistDispatch({type: 'decrease', payload: card})}>decrease Card</button>
              </div> :
              <p>Please Wait</p>
            }
          </div>
          <hr/>
          <ul>
            {
              decklist.list.map((card) => (
                <li key={Math.random()}>{card.count} : {card.card.name}</li>
              ))
            }
          </ul>
        </>
      }
    </>
  )
}

export default App
