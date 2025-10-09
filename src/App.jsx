import { useReducer } from 'react'
import SearchResults from './views/SearchResults'
import SearchBar from './components/SearchBar' 
import { indexOfCard } from './scripts/searchDecklist'
import DeckList from './views/DeckList'

function App() {
  const query = location.search.slice(3);

  //Decklist state management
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

  const router = () => {
    const loc = location.pathname;
    switch(loc){
      case("/search"):
        return <SearchResults />
      default:
        return <DeckList deck={decklist} />
    }
  }

  return (
    <div id="app-container">
      <SearchBar value={query}/>
      <hr/>
      {router()}
    </div>
  )
}

export default App
