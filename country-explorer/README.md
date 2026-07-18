# 🌍 Country Explorer

Country Explorer is a React application that displays information about countries using the REST Countries API. Users can browse countries, search by name, filter by region, and view details such as the capital city, population, and flag.

This project was built as part of the **Neurofive Solutions Full Stack Web Development Internship** to practice working with public APIs in React.

## 🚀 Features

- Fetches live country data from the REST Countries API (v5)
- Search countries by name
- Filter countries by region
- Loading state while data is being fetched
- Friendly error message with retry option
- Responsive design for desktop and mobile
- Clean and modern UI

## 🛠️ Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript (ES6+)
- REST Countries API (v5)

## 📁 Project Structure

```
country-explorer/
│
├── api/
│   └── countries.js
├── lib/
│   └── fetchCountries.js
├── src/
│   ├── components/
│   ├── hooks/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── .env.example
├── package.json
└── vite.config.js
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/country-explorer.git
```

Move into the project folder:

```bash
cd country-explorer
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root and add your REST Countries API key:

```env
REST_COUNTRIES_API_KEY=your_api_key_here
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

## 🔑 Getting an API Key

1. Create a free account at https://restcountries.com/sign-up
2. Generate an API key from your dashboard.
3. Copy `.env.example` to `.env`.
4. Replace the placeholder with your own API key.

> **Note:** Never upload your `.env` file to GitHub.



## 💻 GitHub Repository

**Repository:** https://github.com/your-username/country-explorer



## 📌 Assignment Requirements Covered

- ✔ Consumes a public API
- ✔ Displays live data
- ✔ Loading state
- ✔ Error handling
- ✔ Search functionality
- ✔ Region filtering
- ✔ Responsive UI
- ✔ GitHub repository
- ✔ Live deployment

## 📄 License

This project was created for learning purposes as part of the Neurofive Solutions Full Stack Development Internship.