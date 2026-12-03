# Fullstack Pokédex

A Pokédex web app built for the Involve Asia Software Engineer take-home assessment.
The Laravel backend fetches Pokémon data from [PokeAPI](https://pokeapi.co/) and the Next.js frontend displays it.

## Tech Stack

| Part | Technology |
|---|---|
| Backend | Laravel 13 (PHP 8.3) |
| Frontend | Next.js 16, React, Tailwind CSS 4, axios |
| Environment | Docker, Docker Compose, Just |

## Project Structure

```
.
├── backend/              # Laravel API
│   ├── app/Services/ThirdPartyService.php    # Calls PokeAPI and formats the data
│   ├── app/Http/Controllers/ApiController.php
│   └── routes/api.php
├── frontend/             # Next.js app
│   ├── app/page.tsx              # Page layout
│   ├── components/carousel.tsx   # Auto-rotating banner
│   ├── components/pokemon.ts     # API calls to the backend
│   ├── components/pokemonlist.tsx
│   └── public/images/            # Static banner images
├── docker/Dockerfile     # PHP 8.3 + Composer image
├── docker-compose.yaml
└── Justfile              # Shortcut commands
```

---

## How to Run

### Requirements
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Just](https://github.com/casey/just) (optional, see "Without Just" below)

### With Just

```bash
1. just setup   # install all dependencies (first time only)
2. just check   # check PHP, Composer and Laravel are ready
3. just up      # start the frontend and backend
4. just open    # open http://localhost:3000 in the browser

just down    # stop and remove the containers
```

### Without Just

```bash
docker compose build
docker compose run --rm backend composer install
docker compose run --rm backend cp .env.example .env
docker compose run --rm backend php artisan key:generate
docker compose run --rm backend touch database/database.sqlite
docker compose run --rm backend php artisan migrate --force
docker compose run --rm frontend npm install
docker compose up -d
```

Then open http://localhost:3000

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000/api/pokemons |

> **Note:** The first load takes about 20 to 30 seconds, because Next.js compiles the page and the backend fetches data from PokeAPI.

---
## Workflow

```mermaid
flowchart LR
    User(["User"])
    Frontend["Frontend<br/>Next.js :3000"]
    Controller(["ApiController<br/>Laravel :8000"])
    Service(["ThirdPartyService"])
    PokeAPI[("PokeAPI")]

    User -- "Open page / Load More" --> Frontend
    Frontend -- "Show Pokémon cards" --> User
    Frontend -- "GET /api/pokemons" --> Controller
    Controller -- "JSON array" --> Frontend
    Controller -- "page, limit" --> Service
    Service -- "Formatted data" --> Controller
    Service -- "GET /pokemon?limit&offset<br/>GET /pokemon/{name}" --> PokeAPI
    PokeAPI -- "Raw data" --> Service
```
---

## API Documentation

### `GET /api/pokemons`

Returns the first page of Pokémon (page 1, 15 Pokémon).

### `GET /api/morePokemons?page=<number>&limit=<number>`

Returns the next page of Pokémon. Used by the **Load More** button.

| Parameter | Type | Default | Description |
|---|---|---|---|
| `page` | integer | 1 | Page number |
| `limit` | integer | 15 | Number of Pokémon per page |

**Example request**

```
GET http://localhost:8000/api/morePokemons?page=2&limit=2
```

**Example response** `200 OK`

```json
[
  {
    "name": "spearow",
    "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/21.png",
    "height": 3,
    "weight": 20,
    "types": ["normal", "flying"]
  },
  {
    "name": "fearow",
    "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/22.png",
    "height": 12,
    "weight": 380,
    "types": ["normal", "flying"]
  }
]
```

| Field | Description |
|---|---|
| `name` | Pokémon name |
| `image` | Official artwork (`sprites.other.official-artwork.front_default`) |
| `height` | Height in decimetres |
| `weight` | Weight in hectograms |
| `types` | List of type names |

---

## Decisions

### Backend

**Step 1: Environment config**
Set the PokeAPI URL in `.env` (`POKEAPI_BASE_URL=https://pokeapi.co/api/v2`) and read it through `config/services.php`, so the address is set in one place.

**Step 2: Service layer (`ThirdPartyService`)**
Created a service layer to handle the external PokeAPI calls, so the controller stays simple. The controller receives the service through its constructor (dependency injection).
- `getPosts` calculates the offset from page and limit, then fetches the Pokémon list from PokeAPI
- `getMorePosts` fetches more Pokémon when the user clicks Load More
- `getPostDetails` calls PokeAPI `/pokemon/{name}` to get the full details of each Pokémon
- `getPostDetailsInformation` picks only the needed fields (name, image, height, weight, types)
- Merges the data and returns it as a single JSON array

**Step 3: Controller (`ApiController`)**
Handles the request from the frontend before passing it to the service layer.
- `getPosts` handles the first load of the website (page 1, limit 15)
- `getMorePosts` reads `page` and `limit` from the query string sent by the frontend

**Step 4: Routes**
Added `/pokemons` and `/morePokemons` in `routes/api.php` so the frontend can call the backend (Laravel adds the `/api` prefix automatically).

### Frontend

**Step 1: Static images**
Put the banner images in `/public/images` so they are served from the root path.

**Step 2: Layout (`page.tsx`)**
Built the page layout: carousel and 2 banners on top; a sticky left image, a scrollable Pokémon list in the centre, and a sticky right image.

**Step 3: Carousel (`carousel.tsx`)**
A simple React carousel that uses `setInterval` to switch the banner image every 4 seconds with a fade transition.

**Step 4: API calls (`pokemon.ts`)**
A single file that handles all calls to the Laravel API (the frontend never calls PokeAPI directly).
- `Pokemon` type defines the format of each Pokémon (name, image, types)
- `api` uses `axios.create` with the base URL from `NEXT_PUBLIC_API_URL` (set in `docker-compose.yaml`)
- `currentPage` keeps track of which page has been loaded
- `getPokemons` fetches the first page and resets `currentPage` to 1
- `getMorePokemons` adds 1 to `currentPage` and fetches the next page

**Step 5: Pokémon list (`pokemonlist.tsx`)**
A client component (`"use client"`), because it needs state and button clicks, which `page.tsx` (a server component) cannot handle.
- `useEffect` calls `getPokemons` once when the page loads
- `handleLoadMore` adds the new Pokémon to the end of the existing list
- `searchPokemon` saves the typed text into `query` when Search is clicked
- `shownPokemons` filters the loaded Pokémon by name (not case-sensitive), without calling the API again

### Docker
- The backend uses a custom image (`docker/Dockerfile`) with PHP 8.3 and Composer
- The frontend uses the official `node:24` image
- Hot reload on Windows uses polling (`watchOptions.pollIntervalMs` in `next.config.ts`), because file changes from Windows are not detected inside Docker

---

## Limitations

1. **Slow loading:** each Pokémon's details are fetched one by one, so a page of 15 needs 16 requests in a row
2. **No caching:** the same data is fetched from PokeAPI again on every request
3. **Validation and errors:** no input validation, and PokeAPI errors return status 200
4. **Search:** search only filters the Pokémon that are already loaded
5. **Height and weight** are returned by the API but not shown, to keep each card a fixed size
6. **Layout** is built for desktop, not mobile

## Improvements

1. Use `Http::pool` to fetch all Pokémon details at the same time
2. Use `Cache::remember` to save the details so the next request is instant
3. Add input validation in the controller and return proper error statuses (422, 502)
4. Add a `?search=` parameter in the backend to search the full Pokémon list
5. Merge into one endpoint, `/api/pokemons?page=&limit=`
6. Make the frontend more user-friendly: loading indicator, error message, mobile layout, infinite scroll

---

## AI Usage

Claude (Anthropic) was used as a guide and for debugging. All code was written by me.

### How AI was used
- Step-by-step guidance for setting up Laravel and Next.js
- Debugging errors (404 routes, namespace issues, Tailwind not loading, hot reload in Docker)
- Reviewing my code and suggesting fixes

### Example prompts
- "Setup the Laravel and Next.js"
- "How do I map the PokeAPI list response into per-Pokémon detail requests and return only the required fields"
- "Create a simple template for the frontend style"
- "Create function using `setInterval` that loops through the image dic_ I have set"