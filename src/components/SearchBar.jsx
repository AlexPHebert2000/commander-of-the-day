import '../styles/SearchBar.css'
import { useState } from 'react';
export default ({value = ""}) => {

  const [input, setInput] = useState(value);
  const handleInput = (e) => {
    setInput(e.target.value);
  }
  const handleSubmit = async (e) => {
    if (input === ""){return}
    window.navigation.navigate(`${location.hostname}/search?q=${input}`)
  }
  const handleKeyPress = async(e) => {
    if (e.key === 'Enter'){handleSubmit}
  }

  return (
    <div>
      <input type="text" placeholder="Search Scryfall" value={input} onChange={handleInput} onKeyDown={handleKeyPress}/>
      <button onClick={handleSubmit} > Search </button>
    </div>
  );
}