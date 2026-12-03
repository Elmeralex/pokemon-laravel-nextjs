"use client";                                                   

import { useEffect, useState } from "react";                    
import { getPokemons, getMorePokemons, type Pokemon } from "@/components/pokemon";

export default function PokemonList() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [searchText, setSearchText] = useState("");
  const [query, setQuery] = useState("");     
  const [loading, setLoading] = useState(false);                

  useEffect(() => {
    getPokemons().then(setPokemons);
  }, []);

  async function handleLoadMore() {
    setLoading(true);
    try {
      const data = await getMorePokemons();
      setPokemons((prev) => [...prev, ...data]);
    } finally {
      setLoading(false);
    }
  }

  function searchPokemon() {
    setQuery(searchText); 
  }

  const shownPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(query.trim().toLowerCase())
  );
  return (
    
    <div>
      <div className="sticky top-0 z-10 flex gap-2 bg-white py-2">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Pokemon Name"
          className="flex-1 rounded-full border px-4 py-1 text-sm"
        />
        <button className="bg-amber-400 px-3 text-sm text-white cursor-pointer rounded hover:bg-amber-500" onClick={searchPokemon}>
          Search
        </button>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {shownPokemons.map((pokemon) => (
          <div key={pokemon.name} className="flex items-center gap-3 rounded-lg border p-3">
            <img src={pokemon.image} alt={pokemon.name} className="h-14 w-14" />
            <div>
              <p className="font-semibold capitalize">{pokemon.name}</p>
              <div className="mt-1 flex gap-1">
                {pokemon.types.map((type) => (
                  <span key={type} className="rounded bg-slate-200 px-2 text-xs capitalize">
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center">
        <button className="rounded bg-amber-400 px-3 py-1 text-sm text-white cursor-pointer rounded hover:bg-amber-500" onClick={handleLoadMore}>
          Load More
        </button>
      </div>
    </div>
  );
}