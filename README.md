# PlacementHub React - Technical Placement Platform & AI Mock Interviewer

PlacementHub is a modern React + Vite conversion of the complete PlacementHub campus preparation platform. It includes the DSA Sheet, Progress Tracker, Downloadable Notes, Mock Quizzes, Interview Experiences, and the pure client-side **AI Mock Technical Interviewer**.

---

## 🚀 How to Run the Project

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### 3. Production Build
```bash
npm run build
npm run preview
```

---

## 🔑 How to Add Your AI API Key

The AI Mock Interviewer is 100% frontend and connects directly from your browser to your chosen AI provider with `fetch()`. No backend server is required.

### Method A: In-Browser Settings (Simplest & Safest)
1. Open the Mock Interview page at `/mock-interview` or `/mock-interview.html`.
2. Click **API Key Settings** in the top-right header.
3. Select your provider (**Google Gemini**, **OpenAI**, **Groq Cloud**, or **OpenRouter**).
4. Paste your API key and click **Save Settings**.
5. Your key is saved locally in `localStorage` (`placementhub_api_key`) and is never committed to git.

### Method B: Using `config.js`
1. Copy the example config file in `public/`:
   ```bash
   cp public/config.example.js public/config.js
   ```
2. Open `public/config.js` and insert your API key:
   ```javascript
   window.AI_CONFIG = {
     provider: 'gemini', // 'gemini' | 'openai' | 'groq' | 'openrouter'
     apiKey: 'YOUR_ACTUAL_API_KEY_HERE',
     model: 'gemini-1.5-flash',
     apiEndpoint: ''
   };
   ```
3. `config.js` is automatically excluded by `.gitignore` so your key remains safe.

---

## 🛠️ Project Structure

```text
PlacementHub-react/
├── public/                -> config.example.js, images
├── src/
│   ├── assets/images/     -> background.png, youtube.svg, companies/*.svg
│   ├── components/        -> Navbar, Footer, ThemeToggle, DsaNavbar, ScrollToTop
│   ├── pages/             -> Home, SignIn, SignUp, Dashboard, Aptitude, Quiz, Experience, ShareExperience, Loading, Dsa, Notes, Progress, Saved, MockInterview
│   ├── styles/            -> CSS files matching original design exactly
│   ├── data/              -> dsaProblems.js (110 curated problems)
│   ├── utils/             -> experienceStore.js, savedProblems.js
│   ├── App.jsx            -> Router & backward compatible .html paths
│   └── main.jsx
├── _unused/               -> Preserved unlinked CSS files from original project
├── index.html
├── package.json
└── vite.config.js
```
