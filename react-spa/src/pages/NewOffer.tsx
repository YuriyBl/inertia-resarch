import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { calculateNumbers, createOffer } from '../lib/api';

export default function NewOffer() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    numberA: 0,
    numberB: 0,
  });
  const [calculatedSum, setCalculatedSum] = useState<number | null>(null);

  // Calculate mutation
  const calculateMutation = useMutation({
    mutationFn: calculateNumbers,
    onSuccess: (data) => {
      setCalculatedSum(data.sum);
    },
    onError: (error) => {
      console.error('Calculation failed:', error);
      alert('Calculation failed. Please try again.');
    },
  });

  // Create offer mutation
  const createMutation = useMutation({
    mutationFn: createOffer,
    onSuccess: (result) => {
      alert('Offer created successfully!');
      // Redirect to the new offer
      if (result.offer?.id) {
        navigate(`/offers/${result.offer.id}`);
      } else {
        navigate('/offers');
      }
    },
    onError: (error) => {
      console.error('Creation failed:', error);
      alert('Creation failed. Please try again.');
    },
  });

  const handleCalculate = () => {
    if (formData.numberA === 0 && formData.numberB === 0) {
      alert('Please enter at least one number to calculate.');
      return;
    }
    calculateMutation.mutate({
      numberA: formData.numberA,
      numberB: formData.numberB,
    });
  };

  const handleSave = () => {
    if (!calculatedSum) {
      alert('Please calculate the sum first.');
      return;
    }
    if (!formData.name.trim()) {
      alert('Please enter an offer name.');
      return;
    }

    createMutation.mutate({
      name: formData.name,
      data: {
        numberA: formData.numberA,
        numberB: formData.numberB,
      },
      results: {
        sum: calculatedSum,
      },
    });
  };

  const handleCancel = () => {
    navigate('/offers');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="px-6 py-4 bg-white/80 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button
            onClick={() => navigate('/offers')}
            className="px-4 py-2 text-slate-600 hover:text-slate-900 transition-colors font-medium flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Offers
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Create New Offer</h1>
          <p className="text-xl text-slate-600 mb-8">Start building your next business opportunity</p>
          
          {/* Edit Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 max-w-2xl mx-auto">
            <div className="space-y-6">
              {/* Offer Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                  Offer Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter offer name"
                />
              </div>

              {/* Numbers Input */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="numberA" className="block text-sm font-medium text-slate-700 mb-2">
                    Number A
                  </label>
                  <input
                    type="number"
                    id="numberA"
                    value={formData.numberA}
                    onChange={(e) => setFormData({ ...formData, numberA: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label htmlFor="numberB" className="block text-sm font-medium text-slate-700 mb-2">
                    Number B
                  </label>
                  <input
                    type="number"
                    id="numberB"
                    value={formData.numberB}
                    onChange={(e) => setFormData({ ...formData, numberB: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>

              {/* Calculate Button */}
              <div className="flex justify-center">
                <button
                  onClick={handleCalculate}
                  disabled={calculateMutation.isPending}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {calculateMutation.isPending ? 'Calculating...' : 'Calculate Sum'}
                </button>
              </div>

              {/* Result Display */}
              {calculatedSum !== null && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="text-center">
                    <p className="text-sm font-medium text-green-800 mb-1">Calculation Result</p>
                    <p className="text-2xl font-bold text-green-900">{calculatedSum}</p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-center gap-4 pt-4">
                <button
                  onClick={handleCancel}
                  className="px-6 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={!calculatedSum || !formData.name.trim() || createMutation.isPending}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {createMutation.isPending ? 'Saving...' : 'Save Offer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
