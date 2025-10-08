import SearchBar from '../components/SearchBar';
import { useState, useEffect } from 'react';
import { searchScryfall } from '../scripts/scryfall';

export default () => {

  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const query = location.search.slice(3);

  useEffect(() => {
    const getResults = async () => {
      setIsLoading(true);
      const response = await searchScryfall(query);
      setIsLoading(false)
      setSearchResults(response.data)
    }
    getResults();
  },
  [])

  return (
    <div id="container">
      <SearchBar value={query}/>
      {
        isLoading ? <p>Please Wait</p> :

      <div id="search-results">
        <ul>
          {searchResults.map((result) => (
            <li key={result.oracle_id}>
              {result.name}
            </li>
            ))}
        </ul>
      </div>
      }
    </div>
  );
}