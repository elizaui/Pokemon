import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=6")
      .then(res => res.json())
      .then(async (data) => {
        // получаем детальную инфу по каждому покемону
        const detailed = await Promise.all(
          data.results.map(pokemon =>
            fetch(pokemon.url).then(res => res.json())
          )
        );

        setPokemons(detailed);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="container">
      {pokemons.map(pokemon => (
        <div key={pokemon.id} className="card">
          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
          />
          <h3>{pokemon.name}</h3>
          <p>ID: {pokemon.id}</p>
        </div>
      ))}
    </div>
  );
}

export default App;