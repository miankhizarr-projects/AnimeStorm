
<div align="center">
<img width="1200" height="475" alt="AnimeStormBanner" src="https://i.ibb.co/6cR4306Q/Annotation-2025-10-26-055537.png" />
</div>

## 🌟 Overview

**AnimeStorm** is a modern, high-performance anime streaming platform designed for the ultimate viewing experience. Built with speed and aesthetics in mind, it provides seamless access to a vast library of anime content. Featuring a sophisticated UI, integrated server selection, and a robust search engine, AnimeStorm is your premier destination for high-quality anime entertainment.

## ✨ Features

- 🎬 **High-Quality Streaming**: Integrated player supporting multiple servers (Sub/Dub) for a buffer-free experience.
- 🔍 **Advanced Search & Filtering**: Find exactly what you're looking for with deep filtering by genre, status, season, and more.
- 🔠 **A-Z Discovery**: Browse the entire library alphabetically with our dedicated A-Z list feature.
- 📱 **Fully Responsive**: A mobile-first design that adapts beautifully to any screen size—from smartphones to 4K displays.
- ⚡ **Lightning Fast**: Optimized with React 19 and Tailwind CSS for near-instant transitions and loading.
- 🎨 **Premium UI/UX**: Sleek dark-mode interface with smooth animations and intuitive navigation.
- 📅 **Schedule Tracking**: Stay up to date with the latest releases using the integrated airing schedule.

## 🛠️ Built With

| Category | Technology |
| :--- | :--- |
| **Frontend** | [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) |
| **Routing** | [React Router 7](https://reactrouter.com/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) |
| **Icons** | [Remixicon](https://remixicon.com/) |
| **Video Engine** | [HLS.js](https://github.com/video-dev/hls.js/) |
| **API Backend** | [Aniwatch API](https://github.com/ghoshRitesh12/aniwatch-api.git) |

## ⚙️ AnimeStorm API Configuration

```ts
/**
 * 🔒 AnimeStorm API Configuration
 * -----------------------------
 * This application interacts with a HiAnime API instance to fetch metadata and stream sources.
 * 
 * 👉 Setup Instructions:
 * 1. Deploy the API provider: https://github.com/ghoshRitesh12/aniwatch-api.git
 * 2. Create a `.env` file in the project root.
 * 3. Add your endpoints:
 *    VITE_BASE_API=https://your-aniwatch-api.vercel.app/api/v2/hianime
 *    VITE_CORS_PROXY=https://your-cors-proxy.workers.dev/ (Optional)
 * 
 * 🌍 Useful Resources:
 * - API Provider Repo: https://github.com/ghoshRitesh12/aniwatch-api.git
 * - Project Repo: https://github.com/miankhizarr-projects/AnimeStorm.git
 */
```

## 🚀 Run Locally

**Prerequisites:** Node.js (v18+)

1. **Clone the repository**
    ```bash
    git clone https://github.com/miankhizarr-projects/AnimeStorm.git
    cd AnimeStorm
    ```

2. **Install dependencies**
    ```bash
    npm install
    ```

3. **Environment Setup**
    - Create a `.env` file.
    - Set `VITE_BASE_API` to your deployed Aniwatch API instance.

4. **Run the app**
    ```bash
    npm run dev
    ```

---

## 🌐 Deployment Options

### 🖤 Vercel  
Host your own instance on Vercel  
[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/miankhizarr-projects/AnimeStorm.git)

### 💙 Render  
[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/miankhizarr-projects/AnimeStorm.git)

### 💚 Netlify  
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/miankhizarr-projects/AnimeStorm.git)

---

## 📁 Project Structure

```text
├── components/          # UI Components (Layout, Shared, Search)
├── constants/           # Static filter data and constants
├── hooks/               # Custom React hooks (useDebounce, etc.)
├── pages/               # Application routes (Home, Details, Player, Search)
├── services/            # API interaction logic and configuration
├── types.ts             # TypeScript interfaces for API responses
├── App.tsx              # Main application router
└── index.tsx            # Entry point
```

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🙌 Credits

- Data and streaming powered by [Aniwatch API](https://github.com/ghoshRitesh12/aniwatch-api.git).
- Built with ❤️ by **Mian Khizar**.

---

<div align="center">

**[⬆ Back to top](#-overview)**

</div>
