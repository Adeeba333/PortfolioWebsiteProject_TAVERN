<div align="center">

<img src="public/logo.svg" alt="TAVERN logo" width="140" />

# TAVERN

**A tavern-themed game discovery and community site.**
Browse thousands of games, read about their characters, save wishlists, write reviews with screenshots, and chat in a community for every game.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)

</div>

<!-- Add a screenshot of the landing page here: ![TAVERN home page](docs/screenshot.png) -->

## Features

- **Landing page:** a sideways-scrolling news strip, a live community feed with Join buttons, a browse section and a review board.
- **Game search and filters:** search by name, filter by genre and platform, sort, and page through results. The filters live in the address bar, so a refresh, the back button or a shared link keeps the same view.
- **Game details:** overview with screenshots, community, characters (searched on Wikipedia), news, reviews and merch, each in its own tab.
- **Wishlist:** separate sections for games and merch.
- **Communities and chatboards:** one tavern per game, with a personal list of the chatboards you joined.
- **Reviews:** pick a tag (Game, Character, Community, Fandom, Merch), rate, write, and attach up to 3 screenshots. Search, filter by tag, and view your own reviews.
- **Global search:** look up games, communities, fandoms or characters.
- **Accounts and profile:** sign up, sign in, change your name and profile photo.
- **Dark and light theme** and **background music** with a toggle for each.
- **Responsive layout:** a sidebar on desktop and a slide-in menu on phones.

## Tech stack

| Area | Tool |
|---|---|
| UI | React 18 |
| Routing | React Router 6 |
| Styling | Tailwind CSS 4 |
| Build tool | Vite 5 |
| Game data | [RAWG API](https://rawg.io/apidocs) |
| Character and fandom search | Wikipedia API (no key needed) |
| Icons | lucide-react and react-icons |
| Storage | Browser localStorage (no backend) |
| Font | MedievalSharp (Google Fonts) |

## Getting started

### Requirements

- Node.js 18 or newer
- A free RAWG API key from <https://rawg.io/apidocs>

### Install and run

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
npm install
```

Create a file named `.env.local` in the project root (next to `package.json`):

```
VITE_RAWG_KEY=your_rawg_api_key_here
```

Start the development server:

```bash
npm run dev
```

Open the address it prints, usually <http://localhost:5173>. After changing `.env.local`, stop the server with `Ctrl + C` and start it again.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with live reload |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## Pages and routes

| Address | Page |
|---|---|
| `/` | Home |
| `/games` | Browse games (search, filters, paging) |
| `/game/:id` | Game details (6 tabs) |
| `/wishlist` | Wishlist (games and merch) |
| `/communities` | All communities |
| `/community/:id` | Chatboard of one game |
| `/chat` | Chatboards you joined |
| `/reviews` | Review board (read, search, write) |
| `/search` | Search games, communities, fandoms and characters |
| `/auth` | Sign in and sign up |
| `/profile` | Your profile |

### Shareable filters

| Page | Address parameters |
|---|---|
| Games | `q`, `genre`, `platform`, `order`, `page` |
| Search | `cat`, `q` |
| Reviews | `tab`, `tag`, `q`, `subject` |

Example: `/games?q=zelda&genre=4&order=-rating&page=2`

## Project structure

```
.
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── logo.svg
│   ├── logo.png
│   └── audio/
│       └── bgmusic.mp3
└── src/
    ├── main.jsx              App entry point
    ├── App.jsx               Route map
    ├── index.css             Tailwind setup, colors, shared styles
    ├── api.js                RAWG and Wikipedia requests
    ├── data.js               Sample news, merch, tags and seed reviews
    ├── store.jsx             Theme, accounts, wishlist, joined communities
    ├── music.js              Background music
    ├── utils.js              Image resizing for screenshots
    ├── useQueryParams.js     Keeps filters in the address bar
    ├── components/
    │   ├── Layout.jsx        Sidebar and top bar
    │   ├── GameCard.jsx
    │   ├── ReviewCard.jsx
    │   └── WikiList.jsx
    └── pages/
        ├── Home.jsx
        ├── Games.jsx
        ├── GameDetails.jsx
        ├── Wishlist.jsx
        ├── Communities.jsx
        ├── Reviews.jsx
        ├── Search.jsx
        ├── Auth.jsx
        └── Profile.jsx
```

## How the data is stored

There is no backend. Everything the visitor creates is saved in the browser's localStorage, so it stays on that device.

| Key | Contents |
|---|---|
| `tv-theme` | `dark` or `light` |
| `tv-music` | Music on or off |
| `tv-users` | Accounts created in this browser |
| `tv-session` | Which account is signed in |
| `tv-wishes` | Wishlists (games and merch), one per account |
| `tv-joined` | Joined communities, one list per account |
| `tv-reviews` | Reviews, including resized screenshots |
| `tv-chat-<gameId>` | Messages of one chatboard |

## Known limitations

- **Demo accounts only.** Passwords are stored as plain text in localStorage. This is fine for a portfolio demo, but real sign-in needs a backend such as Firebase Auth or Supabase.
- **Chat is local.** Messages are visible only in the browser that wrote them. A shared chat needs a backend (WebSockets, Firebase and similar).
- **The live community feed is simulated.** The hosts, games and viewer counts are generated in the browser.
- **News and merch are sample data** (see `src/data.js`). RAWG has no news or merch endpoints, so these can be connected to a news API and a store API later.
- **Storage is about 5 MB.** Screenshots are shrunk before saving, but many large reviews can still fill it.
- **Background music starts on the first click, tap or key press.** Browsers block sound until a visitor interacts with the page.
- **The RAWG free plan has a monthly request limit.** Search typing is delayed slightly to save requests.

## Deploying

Run `npm run build` and upload the `dist/` folder to a static host such as Netlify or Vercel.

1. Add the environment variable `VITE_RAWG_KEY` in the host's settings.
2. Because the site uses client-side routing, add a rewrite so that every address serves `index.html`. On Netlify, create `public/_redirects` containing `/* /index.html 200`. On Vercel, add a `vercel.json` with a rewrite from `/(.*)` to `/`.

Note that a key used in a browser app can be seen in the browser's developer tools. This is acceptable for a free RAWG key, but never put a private or paid key in a `VITE_` variable.

## Credits

- Game data and images by [RAWG](https://rawg.io). Their free plan asks you to credit RAWG with a link, so check the [RAWG API terms](https://rawg.io/apidocs) before publishing.
- Character and fandom results from [Wikipedia](https://www.wikipedia.org).
- Icons by [Lucide](https://lucide.dev) and [React Icons](https://react-icons.github.io/react-icons/).
- Font: [MedievalSharp](https://fonts.google.com/specimen/MedievalSharp), from Google Fonts.
- Background music: `public/audio/bgmusic.mp3`. Replace it with a track you have the rights to use.