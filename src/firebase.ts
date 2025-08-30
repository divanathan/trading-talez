import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc,
  query,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { Trade } from './types';

// Firebase configuration
// Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDbAo6EdUIzQzXp4MHycHRIcKzCzwcSxOE",
  authDomain: "trading-talez.firebaseapp.com",
  projectId: "trading-talez",
  storageBucket: "trading-talez.firebasestorage.app",
  messagingSenderId: "314986437566",
  appId: "1:314986437566:web:8a437d1449068a11b1b7ef"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Collection name
const TRADES_COLLECTION = 'trades';

export class FirebaseService {
  // Add a new trade
  async addTrade(tradeData: Omit<Trade, 'id' | 'timestamp'>): Promise<Trade> {
    try {
      const docRef = await addDoc(collection(db, TRADES_COLLECTION), {
        ...tradeData,
        timestamp: Timestamp.now().toDate().toISOString()
      });
      
      return {
        ...tradeData,
        id: docRef.id,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error adding trade:', error);
      throw new Error('Failed to add trade');
    }
  }

  // Get all trades
  async getTrades(): Promise<Trade[]> {
    try {
      const q = query(collection(db, TRADES_COLLECTION), orderBy('timestamp', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const trades: Trade[] = [];
      querySnapshot.forEach((doc) => {
        trades.push({
          id: doc.id,
          ...doc.data()
        } as Trade);
      });
      
      return trades;
    } catch (error) {
      console.error('Error getting trades:', error);
      throw new Error('Failed to fetch trades');
    }
  }

  // Update a trade
  async updateTrade(id: string, updates: Partial<Omit<Trade, 'id' | 'timestamp'>>): Promise<void> {
    try {
      const tradeRef = doc(db, TRADES_COLLECTION, id);
      await updateDoc(tradeRef, updates);
    } catch (error) {
      console.error('Error updating trade:', error);
      throw new Error('Failed to update trade');
    }
  }

  // Delete a trade
  async deleteTrade(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, TRADES_COLLECTION, id));
    } catch (error) {
      console.error('Error deleting trade:', error);
      throw new Error('Failed to delete trade');
    }
  }
}

// Mock Firebase service for development/testing
export class MockFirebaseService {
  private trades: Trade[] = [];

  async addTrade(tradeData: Omit<Trade, 'id' | 'timestamp'>): Promise<Trade> {
    const newTrade: Trade = {
      ...tradeData,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    
    this.trades.push(newTrade);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return newTrade;
  }

  async getTrades(): Promise<Trade[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return [...this.trades].sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  async updateTrade(id: string, updates: Partial<Omit<Trade, 'id' | 'timestamp'>>): Promise<void> {
    const index = this.trades.findIndex(trade => trade.id === id);
    if (index !== -1) {
      this.trades[index] = { ...this.trades[index], ...updates };
    }
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 400));
  }

  async deleteTrade(id: string): Promise<void> {
    this.trades = this.trades.filter(trade => trade.id !== id);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 200));
  }
}

// Export service instance
// Use MockFirebaseService for development, FirebaseService for production
export const firebaseService = process.env.NODE_ENV === 'development' 
  ? new MockFirebaseService() 
  : new FirebaseService();

export default firebaseService;