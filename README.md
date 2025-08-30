# Trading Tracker App 📈

A modern, responsive Trading Tracker application built with **React**, **TypeScript**, and **Firebase**. Track your stock trades, monitor portfolio performance, and analyze your trading patterns with real-time data synchronization.

![Trading Tracker](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=Trading+Tracker+App)

## ✨ Features

- **📊 Dashboard Analytics**: Real-time portfolio statistics and performance metrics
- **💼 Trade Management**: Add, edit, and delete trades with comprehensive form validation
- **📱 Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **🔥 Firebase Integration**: Real-time data synchronization across devices
- **⚡ TypeScript**: Full type safety and enhanced developer experience
- **🎨 Modern UI**: Clean, intuitive interface with Tailwind CSS
- **📈 Portfolio Tracking**: Calculate total invested, returns, and net position
- **🔍 Trade History**: Detailed view of all trading activities

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Firebase account (for production)

### Installation

1. **Clone or create the project**
   ```bash
   cd trading-tracker-ts
   ```

2. **Install dependencies**
   ```bash
   npm install firebase lucide-react
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```

3. **Replace default files with the provided TypeScript code**

4. **Start development server**
   ```bash
   npm start
   ```

The app will run at `http://localhost:3000` with mock data for development.

## 🔥 Firebase Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Firestore Database
4. Set up security rules

### 2. Configure Firebase
Update `src/firebase.ts` with your Firebase configuration:

```typescript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

### 3. Switch to Production Mode
In `src/firebase.ts`, change:
```typescript
export const firebaseService = new FirebaseService(); // Production
// export const firebaseService = new MockFirebaseService(); // Development
```

## 📁 Project Structure

```
trading-tracker-ts/
├── public/
│   └── index.html
├── src/
│   ├── components/           # React components
│   │   ├── Dashboard.tsx     # Portfolio statistics
│   │   ├── TradeForm.tsx     # Add/edit trade form
│   │   ├── TradeList.tsx     # Trade history table
│   │   └── LoadingSpinner.tsx # Loading component
│   ├── types/
│   │   └── index.ts          # TypeScript interfaces
│   ├── App.tsx               # Main application component
│   ├── firebase.ts           # Firebase configuration & services
│   ├── index.tsx             # Application entry point
│   └── index.css             # Global styles with Tailwind
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## 🛠️ Technologies Used

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Firebase Firestore
- **Build Tool**: Create React App
- **Development**: Mock data service for offline development

## 📊 Data Models

### Trade Interface
```typescript
interface Trade {
  id: string;
  symbol: string;
  type: 'buy' | 'sell';
  quantity: number;
  price: number;
  total: number;
  date: string;
  notes?: string;
  timestamp: string;
}
```

### Statistics Interface
```typescript
interface TradeStats {
  totalTrades: number;
  totalInvested: number;
  totalReturns: number;
  netPosition: number;
  buyCount: number;
  sellCount: number;
}
```

## 🎯 Available Scripts

### Development
```bash
npm start          # Start development server
npm test           # Run tests
npm run build      # Build for production
npx tsc --noEmit   # Type checking without compilation
```

### Production Deployment
```bash
npm run build      # Create production build
# Deploy the build/ folder to your hosting service
```

## 🔧 Configuration

### Tailwind CSS Configuration
```javascript
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
}
```

### Firebase Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /trades/{document} {
      allow read, write: if request.auth != null; // Requires authentication
    }
  }
}
```

## 🌟 Features in Detail

### Dashboard
- **Total Trades**: Count of all recorded trades
- **Total Invested**: Sum of all buy orders
- **Total Returns**: Sum of all sell orders  
- **Net Position**: Profit/loss calculation

### Trade Management
- **Add Trades**: Record buy/sell transactions
- **Edit Trades**: Modify existing trade details
- **Delete Trades**: Remove trades with confirmation
- **Form Validation**: Ensure data integrity

### Responsive Design
- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Adaptive layout for tablets
- **Desktop**: Full-featured desktop experience

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🐛 Troubleshooting

### Common Issues

1. **TypeScript Errors**: Ensure all dependencies are installed
2. **Firebase Connection**: Check your configuration and network
3. **Tailwind Not Loading**: Verify the CSS imports in `index.css`
4. **Build Errors**: Run `npm install` to ensure all packages are updated

### Support

For support, please open an issue on the GitHub repository or contact the development team.

---

**Built with ❤️ using React, TypeScript, and Firebase**
