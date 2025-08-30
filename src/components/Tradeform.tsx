import React, { useState, useEffect } from 'react';
import { TradeFormProps, TradeFormData, Trade } from '../types';

const TradeForm: React.FC<TradeFormProps> = ({ trade, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<TradeFormData>({
    symbol: '',
    type: 'buy',
    quantity: '',
    price: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>('');

  useEffect(() => {
    if (trade) {
      setFormData({
        symbol: trade.symbol,
        type: trade.type,
        quantity: trade.quantity.toString(),
        price: trade.price.toString(),
        date: trade.date,
        notes: trade.notes || ''
      });
    }
  }, [trade]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'symbol' ? value.toUpperCase() : value
    }));
    
    // Clear form error when user starts typing
    if (formError) {
      setFormError('');
    }
  };

  const validateForm = (): boolean => {
    if (!formData.symbol.trim()) {
      setFormError('Symbol is required');
      return false;
    }
    
    if (!formData.quantity || parseFloat(formData.quantity) <= 0) {
      setFormError('Quantity must be greater than 0');
      return false;
    }
    
    if (!formData.price || parseFloat(formData.price) <= 0) {
      setFormError('Price must be greater than 0');
      return false;
    }
    
    if (!formData.date) {
      setFormError('Date is required');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (): Promise<void> => {
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    setFormError('');
    
    try {
      const tradeData: Omit<Trade, 'id' | 'timestamp'> = {
        symbol: formData.symbol.trim(),
        type: formData.type,
        quantity: parseFloat(formData.quantity),
        price: parseFloat(formData.price),
        total: parseFloat(formData.quantity) * parseFloat(formData.price),
        date: formData.date,
        notes: formData.notes.trim()
      };

      const result = await onSubmit(tradeData);
      
      if (!result.success) {
        setFormError(result.error || 'Failed to save trade');
      }
    } catch (error: any) {
      setFormError(error.message || 'An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateTotal = (): number => {
    const quantity = parseFloat(formData.quantity) || 0;
    const price = parseFloat(formData.price) || 0;
    return quantity * price;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 fade-in">
      <h2 className="text-xl font-bold mb-4">
        {trade ? 'Edit Trade' : 'Add New Trade'}
      </h2>
      
      {formError && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {formError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Symbol *
          </label>
          <input
            type="text"
            name="symbol"
            value={formData.symbol}
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 form-input focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="AAPL, TSLA, etc."
            disabled={isSubmitting}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Type *
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 form-input focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled={isSubmitting}
          >
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quantity *
          </label>
          <input
            type="number"
            name="quantity"
            step="0.01"
            min="0.01"
            value={formData.quantity}
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 form-input focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="100"
            disabled={isSubmitting}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price *
          </label>
          <input
            type="number"
            name="price"
            step="0.01"
            min="0.01"
            value={formData.price}
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 form-input focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="150.00"
            disabled={isSubmitting}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date *
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 form-input focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled={isSubmitting}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Total
          </label>
          <input
            type="text"
            value={`$${calculateTotal().toFixed(2)}`}
            className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100 text-gray-700"
            readOnly
          />
        </div>
      </div>
      
      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Notes
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleInputChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 form-input focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          rows={3}
          placeholder="Optional notes about this trade"
          disabled={isSubmitting}
        />
      </div>
      
      <div className="flex gap-2 mt-6">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`font-bold py-2 px-4 rounded transition-all duration-200 ${
            isSubmitting
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700 btn-hover'
          } text-white`}
        >
          {isSubmitting ? 'Saving...' : (trade ? 'Update Trade' : 'Add Trade')}
        </button>
        <button
          onClick={onCancel}
          disabled={isSubmitting}
          className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded btn-hover transition-all duration-200"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default TradeForm;