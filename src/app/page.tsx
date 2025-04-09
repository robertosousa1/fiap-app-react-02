"use client";

import { useEffect, useState } from "react";
import CharacterCard from "@/components/CharacterCard";
import Pagination from "@/components/Pagination";

type Character = {
  name: string;
  gender: string;
  birth_year: string;
  height: string;
  mass: string;
};

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);
  const [loading, setLoading] = useState(true);

  // ← Evita mismatch SSR/Client
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const fetchCharacters = async () => {
      setLoading(true);
      const res = await fetch(`https://swapi.dev/api/people/?page=${page}`);
      const data = await res.json();
      setCharacters(data.results);
      setHasNext(!!data.next);
      setHasPrev(!!data.previous);
      setLoading(false);
    };

    fetchCharacters();
  }, [page, isMounted]);

  const filtered = characters.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  if (!isMounted || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600 mx-auto mb-4" />
          <p className="text-lg font-medium">Carregando personagens...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">
          👤 Star Wars Characters
        </h1>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar personagem..."
          className="w-full p-3 rounded-lg border shadow-sm mb-6"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((character) => (
            <CharacterCard key={character.name} character={character} />
          ))}
        </div>

        <Pagination
          page={page}
          hasNext={hasNext}
          hasPrev={hasPrev}
          onNext={() => setPage((p) => p + 1)}
          onPrev={() => setPage((p) => p - 1)}
        />
      </div>
    </div>
  );
}
