import { useReducer, useState } from 'react'
import SearchResults from './views/SearchResults'
import SearchBar from './components/SearchBar' 
import { indexOfCard } from './scripts/searchDecklist'
import DeckList from './views/DeckList'

function App() {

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

  // search state management
  const [input, setInput] = useState("");
  const handleInput = (e) => {
    setInput(e.target.value);
  }
  const handleSubmit = async (e) => {
    if (input === ""){return}
    setCurrentPage('search')
  }
  const handleKeyPress = async(e) => {
    if (e.key === 'Enter'){handleSubmit}
  }

  // view management
  const [currentPage, setCurrentPage] = useState("decklist");

  const views = {
    decklist: <DeckList />,
    search: <SearchResults />
  }

  return (
    <div id="app-container">
      <div id="search-bar">
        <input type="text" placeholder="Search Scryfall" value={input} onChange={handleInput} onKeyDown={handleKeyPress}/>
        <button onClick={handleSubmit} > Search </button>
      </div>
      <hr/>
      {views[currentPage]}
    </div>
  )
}

export default App
