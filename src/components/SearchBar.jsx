import '../styles/SearchBar.css'
import { useState } from 'react';
import { searchScryfall } from '../scripts/scryfall';
export default () => {

  const [input, setInput] = useState("");
  const handleInput = (e) => {
    setInput(e.target.value);
  }
  const handleSubmit = async (e) => {
   console.log(await searchScryfall(input));
  }

  return (
    <div>
      <input type="text" placeholder="Search Scryfall" value={input} onChange={handleInput}/>
      <button onClick={handleSubmit}>Search</button>
    </div>
  );
}