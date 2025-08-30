import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import TradeForm from './components/Tradeform';
import TradeList from './components/TradeList';
import LoadingSpinner from './components/Loadingspinner';
import { firebaseService } from './firebase';
import { Trade, TradeStats, FirebaseResponse } from './types';
import { PlusCircle } from 'lucide-react';

const App: React.FC = () => {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingTrade, setEditingTrade] = useState<Trade | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTrades();
  }, []);

  const loadTrades = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const tradesData = await firebaseService.getTrades();
      setTrades(tradesData);
    } catch (error) {
      console.error('Error loading trades:', error);
      setError('Failed to load trades. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTrade = async (tradeData: Omit<Trade, 'id' | 'timestamp'>): Promise<FirebaseResponse> => {
    try {
      setError(null);
      await firebaseService.addTrade(tradeData);
      await loadTrades();
      setShowForm(false);
      return { success: true };
    } catch (error: any) {
      console.error('Error adding trade:', error);
      const errorMessage = error.message || 'Failed to add trade. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const handleUpdateTrade = async (id: string, tradeData: Omit<Trade, 'id' | 'timestamp'>): Promise<FirebaseResponse> => {
    try {
      setError(null);
      await firebaseService.updateTrade(id, tradeData);
      await loadTrades();
      setShowForm(false);
      setEditingTrade(null);
      return { success: true };
    } catch (error: any) {
      console.error('Error updating trade:', error);
      const errorMessage = error.message || 'Failed to update trade. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const handleDeleteTrade = async (id: string): Promise<void> => {
    if (window.confirm('Are you sure you want to delete this trade?')) {
      try {
        setError(null);
        await firebaseService.deleteTrade(id);
        await loadTrades();
      } catch (error: any) {
        console.error('Error deleting trade:', error);
        setError(error.message || 'Failed to delete trade. Please try again.');
      }
    }
  };

  const handleEdit = (trade: Trade): void => {
    setEditingTrade(trade);
    setShowForm(true);
  };

  const handleCancelEdit = (): void => {
    setEditingTrade(null);
    setShowForm(false);
  };

  const calculateStats = (): TradeStats => {
    const totalTrades = trades.length;
    const buyTrades = trades.filter(t => t.type === 'buy');
    const sellTrades = trades.filter(t => t.type === 'sell');

    const totalInvested = buyTrades.reduce((sum, trade) => sum + trade.total, 0);
    const totalReturns = sellTrades.reduce((sum, trade) => sum + trade.total, 0);
    const netPosition = totalReturns - totalInvested;

    return {
      totalTrades,
      totalInvested,
      totalReturns,
      netPosition,
      buyCount: buyTrades.length,
      sellCount: sellTrades.length
    };
  };

  if (loading) {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <LoadingSpinner size="large" text="Loading your trades..." />
        </div>
    );
  }

  return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6 fade-in">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Trading Tracker</h1>
            <p className="text-gray-600">Track your trades and monitor your portfolio performance</p>

            {error && (
                <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
            )}
          </div>

          {/* Dashboard */}
          <Dashboard stats={calculateStats()} />

          {/* Add Trade Button */}
          <div className="mb-6">
            <button
                onClick={() => setShowForm(!showForm)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg flex items-center btn-hover transition-all duration-200"
            >
              <PlusCircle className="h-5 w-5 mr-2" />
              Add New Trade
            </button>
          </div>

          {/* Trade Form */}
          {showForm && (
              <TradeForm
                  trade={editingTrade}
                  onSubmit={editingTrade ?
                      (data) => handleUpdateTrade(editingTrade.id, data) :
                      handleAddTrade
                  }
                  onCancel={handleCancelEdit}
              />
          )}

          {/* Trades List */}
          <TradeList
              trades={trades}
              onEdit={handleEdit}
              onDelete={handleDeleteTrade}
          />
        </div>
      </div>
  );
};

export default App;