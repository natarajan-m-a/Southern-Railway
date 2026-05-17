# 🚂 Southern Railway Companion

A community-powered passenger intelligence platform for Southern Railway express trains — featuring live ratings, AI-powered analysis from Twitter, Reddit & the SR portal, and ticket confirmation probability prediction.

**Live site:** `https://YOUR_USERNAME.github.io/sr-companion`

---

## ✨ Features

| Feature | Description |
|---|---|
| **Train Ratings** | Cleanliness, Punctuality, Speed ratings for 12 major SR express trains |
| **AI Analysis** | Claude AI aggregates sentiment from Twitter/X, Reddit & SR portal per train |
| **Ticket Probability** | Smart prediction based on class, advance booking, festival seasons & demand |
| **Community Reviews** | Users submit ratings that immediately update live scores |
| **Season Awareness** | Pongal, Summer vacation, Diwali, Onam, Christmas factored into predictions |

---

## 🗂 Project Structure

```
sr-companion/
├── index.html              # Main HTML page
├── css/
│   └── style.css           # All styles (design tokens, layout, components)
├── js/
│   └── app.js              # Application logic and Claude API calls
├── data/
│   └── trains.js           # Train data and festival season definitions
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions → GitHub Pages auto-deploy
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started on GitHub Pages

### Step 1 — Fork or create the repository

```bash
# Clone locally
git clone https://github.com/YOUR_USERNAME/sr-companion.git
cd sr-companion
```

### Step 2 — Enable GitHub Pages with Actions

1. Go to your repository → **Settings** → **Pages**
2. Under **Source**, select **GitHub Actions**
3. Save

That's it. Every push to `main` will automatically deploy to GitHub Pages via the included workflow.

### Step 3 — Update the footer link

In `index.html`, find this line and replace `YOUR_USERNAME` with your GitHub username:

```html
<a href="https://github.com/YOUR_USERNAME/sr-companion" ...>View on GitHub ↗</a>
```

---

## 🔑 Anthropic API Key (for AI features)

AI Analysis and AI Explanation features require an Anthropic API key.

Visitors enter their own key in the banner shown at the top — it's stored in their browser's `localStorage` and never sent to any server except Anthropic's API directly.

**To get a key:** [console.anthropic.com/keys](https://console.anthropic.com/keys)

> **Note for future backend setup:** For a fully public experience (no key required from users), consider adding a lightweight proxy using Vercel Edge Functions, Cloudflare Workers, or a Node.js server. See `docs/backend-proxy.md` (coming soon).

---

## ➕ Adding More Trains

Open `data/trains.js` and add a new entry to the `TRAINS` array:

```js
{
  id: 13,                                      // next sequential ID
  name: "Intercity Express",                   // train name
  num: "12083 / 12084",                        // train numbers
  route: "Chennai Central ↔ Coimbatore Jn",   // route description
  km: "494 km",                                // distance
  freq: "Daily",                               // frequency
  dur: "7h 00m",                               // journey duration
  r: { c: 3.9, p: 3.7, s: 4.0 },             // initial ratings (c=cleanliness, p=punctuality, s=speed)
  cnt: 500,                                    // approximate review count
  pop: false,                                  // mark true for high-demand trains
}
```

---

## 🗓 Adding Festival Seasons

Open `data/trains.js` and add to `FESTIVAL_SEASONS`:

```js
{ name: "Tamil New Year", months: [3], days: [[13, 15]] },
// months: 0=Jan … 11=Dec
// days: [[startDay, endDay]] or null for the whole month(s)
```

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. **Fork** this repository
2. **Create a branch**: `git checkout -b feature/add-more-trains`
3. **Make your changes** — add trains, fix ratings, improve UI
4. **Commit**: `git commit -m "feat: add Intercity Express"`
5. **Push**: `git push origin feature/add-more-trains`
6. **Open a Pull Request**

### Contribution ideas

- [ ] Add more Southern Railway trains (80+ in total)
- [ ] Add coach-level ratings (AC vs Sleeper feedback)
- [ ] Add route maps
- [ ] Add historical on-time performance charts
- [ ] Add real IRCTC PNR probability tracker integration
- [ ] Add multi-language support (Tamil, Telugu, Malayalam)
- [ ] Add PWA / offline support
- [ ] Backend proxy so users don't need their own API key

---

## 📋 Roadmap

- **v1.0** — Current: 12 trains, ratings, probability, community reviews
- **v1.1** — All SR express trains (80+), real-time NTES data
- **v1.2** — Backend proxy + persistent community ratings database
- **v1.3** — PWA support + mobile app
- **v2.0** — Real Twitter/Reddit API integration for live sentiment

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Vanilla HTML, CSS, JavaScript |
| Fonts | Playfair Display + DM Sans (Google Fonts) |
| AI | Anthropic Claude (`claude-sonnet-4-20250514`) |
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions |

No build step. No dependencies. No frameworks. Just open `index.html`.

---

## 📄 License

MIT — free to use, modify, and distribute.

---

*Built for Southern Railway passengers. Data is community-sourced and AI-simulated pending real API integrations.*
