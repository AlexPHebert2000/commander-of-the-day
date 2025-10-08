import { useState } from 'react'
import { searchScryfall } from './scripts/scryfall'
import SearchResults from './views/SearchResults'
import SearchBar from './components/SearchBar' 

function App() {
  const loc = location.pathname
  return (
    <>
      {
        loc.includes("search") ? <SearchResults /> : 
        <>
          <SearchBar />
          Home
        </>
      }
    </>
  )
}

export default App
