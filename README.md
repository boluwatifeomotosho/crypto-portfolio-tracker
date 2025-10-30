# 🚀 Crypto Portfolio Tracker

A modern, responsive cryptocurrency portfolio tracking application built with React, Tailwind CSS, and Recharts. Track your crypto holdings in real-time with beautiful charts and analytics.

![Crypto Portfolio Tracker](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=Crypto+Portfolio+Tracker)

## ✨ Features

- 📊 **Real-time Portfolio Tracking** - Live price updates every 60 seconds
- 💰 **Portfolio Analytics** - Total value, 24h changes, and performance metrics
- 📈 **Interactive Charts** - Portfolio distribution pie charts and price history
- 🌙 **Dark/Light Mode** - Beautiful theme switching with system preference detection
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- 💾 **Local Storage** - Your portfolio data persists between sessions
- 🔍 **Coin Search** - Easy-to-use coin selection with search functionality
- ✏️ **Edit Holdings** - Update or remove coins from your portfolio
- 🎨 **Modern UI** - Clean design with smooth animations and transitions

## 🛠️ Tech Stack

- **Frontend**: React 18+ with Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **API**: CoinGecko API (free, no API key required)
- **State Management**: React Hooks + Context API
- **Storage**: Local Storage
- **Fonts**: Inter + Roboto Mono

## 📁 Project Structure

```
crypto-portfolio-tracker/
├── public/
│   ├── index.html
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── AddCoinModal.jsx      # Modal for adding new coins
│   │   ├── CoinCard.jsx          # Individual coin display component
│   │   ├── CoinList.jsx          # List of portfolio coins
│   │   ├── Dashboard.jsx         # Main dashboard component
│   │   ├── PortfolioChart.jsx    # Portfolio distribution chart
│   │   ├── PriceChart.jsx        # Price history chart
│   │   └── ThemeToggle.jsx       # Dark/light mode toggle
│   ├── context/
│   │   └── ThemeContext.jsx      # Theme management context
│   ├── hooks/
│   │   ├── useCryptoData.js      # Custom hook for API data
│   │   └── usePortfolio.js       # Custom hook for portfolio management
│   ├── utils/
│   │   ├── api.js                # API utility functions
│   │   └── formatters.js         # Number/currency formatting utilities
│   ├── App.jsx                   # Main application component
│   ├── index.css                 # Global styles and Tailwind imports
│   └── main.jsx                  # Application entry point
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/crypto-portfolio-tracker.git
   cd crypto-portfolio-tracker
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install required dependencies**
   ```bash
   npm install recharts
   # or
   yarn add recharts
   ```

### Development

1. **Start the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

2. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Building for Production

1. **Create a production build**

   ```bash
   npm run build
   # or
   yarn build
   ```

2. **Preview the production build locally**
   ```bash
   npm run preview
   # or
   yarn preview
   ```

## 🌐 Deploying to Netlify

### Method 1: Drag and Drop (Easiest)

1. **Build your project**

   ```bash
   npm run build
   ```

2. **Go to [Netlify](https://netlify.com)**

   - Sign up or log in to your account

3. **Deploy**
   - Drag and drop the `dist` folder to Netlify's deploy area
   - Your site will be live in seconds!

### Method 2: Git Integration (Recommended)

1. **Push your code to GitHub**

   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Netlify**

   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Choose GitHub and select your repository

3. **Configure build settings**

   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `18` (add environment variable `NODE_VERSION=18`)

4. **Deploy**
   - Click "Deploy site"
   - Netlify will automatically build and deploy your site
   - Every push to main will trigger a new deployment

### Method 3: Netlify CLI

1. **Install Netlify CLI**

   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**

   ```bash
   netlify login
   ```

3. **Initialize and deploy**
   ```bash
   netlify init
   netlify deploy --prod
   ```

## 🔧 Configuration

### Environment Variables (Optional)

Create a `.env` file in the root directory if you want to customize API settings:

```env
# Optional: Custom API base URL
VITE_API_BASE_URL=https://api.coingecko.com/api/v3

# Optional: Update interval in milliseconds (default: 60000)
VITE_UPDATE_INTERVAL=60000
```

### Tailwind Configuration

The project uses a custom Tailwind configuration. You can modify `tailwind.config.js` to customize colors, fonts, and other design tokens:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["Roboto Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
```

## 📱 Usage

1. **Add Your First Coin**

   - Click "Add Coin" button
   - Search for a cryptocurrency
   - Enter the amount you own
   - Click "Add to Portfolio"

2. **View Your Portfolio**

   - See total portfolio value and 24h changes
   - View individual coin performance
   - Check portfolio distribution chart

3. **Manage Holdings**

   - Edit coin amounts by clicking the edit icon
   - Remove coins by clicking the delete icon
   - Sort by different criteria (name, price, value, etc.)

4. **Customize Experience**
   - Toggle between dark and light themes
   - Data automatically saves to your browser

## 🔍 API Information

This app uses the **CoinGecko API** which is:

- ✅ **Free** - No API key required
- ✅ **Reliable** - Industry-standard crypto data
- ✅ **Rate Limited** - 50 calls/minute (sufficient for this app)

### API Endpoints Used:

- `/coins/markets` - Market data for cryptocurrencies
- `/coins/list` - List of all available coins
- `/coins/{id}/market_chart` - Historical price data

## 🐛 Troubleshooting

### Common Issues

1. **Build fails with "recharts not found"**

   ```bash
   npm install recharts
   ```

2. **Styles not loading properly**

   - Make sure Tailwind CSS is properly configured
   - Check that `index.css` imports are correct

3. **API requests failing**

   - Check your internet connection
   - CoinGecko API might be temporarily down
   - Try refreshing the page

4. **Dark mode not working**
   - Clear your browser's local storage
   - Check if `dark` class is being applied to `<html>` element

### Performance Tips

1. **Reduce API calls**

   - The app updates every 60 seconds by default
   - You can increase the interval in the code if needed

2. **Optimize for mobile**
   - The app is already optimized, but you can reduce chart complexity for better performance

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [CoinGecko](https://coingecko.com) for providing free crypto API
- [Recharts](https://recharts.org) for beautiful React charts
- [Tailwind CSS](https://tailwindcss.com) for utility-first CSS framework
- [Heroicons](https://heroicons.com) for beautiful SVG icons

## 📞 Support

If you have any questions or run into issues:

1. Check the [Issues](https://github.com/yourusername/crypto-portfolio-tracker/issues) page
2. Create a new issue with detailed information
3. Join our [Discord community](https://discord.gg/yourlink) (optional)

---

**Happy tracking! 🚀📈**

Made with ❤️ by [Your Name]
