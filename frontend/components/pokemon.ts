import axios from "axios";

export type Pokemon = {
    name: string;
    image: string;
    types: string[];
};

let currentPage  = 1; // Current page number for pagination

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: { Accept: "application/json" },
});

export async function getPokemons(): Promise<Pokemon[]> {
    currentPage = 1;
    const res = await api.get<Pokemon[]>("/api/pokemons");
    return res.data;
}

//When user press load function, this function will be called to get more pokemons from the API
export async function getMorePokemons(): Promise<Pokemon[]> {
    const nextPage = currentPage + 1;
    const res = await api.get<Pokemon[]>("/api/morePokemons", {
        params: { page: nextPage},
    });
    currentPage = nextPage;
    return res.data;
}