import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { calculateNumbers, updateOffer, createOffer, deleteOffer } from '../lib/api';

export default function Offer({ offer }: { offer?: App.Services.Dto.OfferDto }) {
    const [isEditMode, setIsEditMode] = useState(!offer); // Edit mode for new offers
    const [formData, setFormData] = useState({
        name: offer?.name || '',
        numberA: offer?.data?.numberA || 0,
        numberB: offer?.data?.numberB || 0,
    });
    const [calculatedSum, setCalculatedSum] = useState<number | null>(offer?.results?.sum || null);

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

    // Update offer mutation
    const updateMutation = useMutation({
        mutationFn: (data: { name: string; data: { numberA: number; numberB: number }; results: { sum: number } }) => 
            offer ? updateOffer(offer.id, data) : createOffer(data),
        onSuccess: (result: { message: string; offer?: { id: number } }) => {
            if (offer) {
                setIsEditMode(false);
                alert('Offer updated successfully!');
                // Reload the page to get updated data
                window.location.reload();
            } else {
                alert('Offer created successfully!');
                // Redirect to the new offer
                if (result.offer?.id) {
                    window.location.href = `/offers/${result.offer.id}`;
                } else {
                    window.location.href = '/offers';
                }
            }
        },
        onError: (error) => {
            console.error(offer ? 'Update failed:' : 'Creation failed:', error);
            alert(offer ? 'Update failed. Please try again.' : 'Creation failed. Please try again.');
        },
    });

    // Delete offer mutation
    const deleteMutation = useMutation({
        mutationFn: deleteOffer,
        onSuccess: () => {
            alert('Offer deleted successfully!');
            // Redirect to offers list
            window.location.href = '/offers';
        },
        onError: (error) => {
            console.error('Delete failed:', error);
            alert('Failed to delete offer. Please try again.');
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

        updateMutation.mutate({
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
        if (offer) {
            // Reset form data to original values
            setFormData({
                name: offer.name,
                numberA: offer.data?.numberA || 0,
                numberB: offer.data?.numberB || 0,
            });
            setCalculatedSum(offer.results?.sum || null);
            setIsEditMode(false);
        } else {
            // For new offers, redirect back to offers list
            window.location.href = '/offers';
        }
    };

    const handleDelete = () => {
        if (!offer) return;
        
        if (confirm(`Are you sure you want to delete "${offer.name}"? This action cannot be undone.`)) {
            deleteMutation.mutate(offer.id);
        }
    };

    if (!offer) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
                <Head title="New Offer" />
                
                {/* Navigation */}
                <nav className="px-6 py-4 bg-white/80 backdrop-blur-sm border-b border-slate-200">
                    <div className="max-w-7xl mx-auto flex justify-between items-center">
                        <Link 
                            href="/offers" 
                            className="px-4 py-2 text-slate-600 hover:text-slate-900 transition-colors font-medium flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Back to Offers
                        </Link>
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
                                        disabled={!calculatedSum || !formData.name.trim() || updateMutation.isPending}
                                        className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {updateMutation.isPending ? 'Saving...' : 'Save Offer'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <Head title={`Offer ${offer.id}`} />
            
            {/* Navigation */}
            <nav className="px-6 py-4 bg-white/80 backdrop-blur-sm border-b border-slate-200">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link 
                        href="/offers" 
                        className="px-4 py-2 text-slate-600 hover:text-slate-900 transition-colors font-medium flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Offers
                    </Link>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex gap-2">
                            {!isEditMode && (
                                <button
                                    onClick={() => setIsEditMode(true)}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                    Edit Offer
                                </button>
                            )}
                            {offer && (
                                <button
                                    onClick={handleDelete}
                                    disabled={deleteMutation.isPending}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                    Delete Offer
                                </button>
                            )}
                        </div>
                    </div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-2">{offer.name}</h1>
                    <p className="text-slate-600">Offer ID: {offer.id}</p>
                </div>

                {isEditMode ? (
                    /* Edit Form */
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 max-w-2xl mx-auto">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Edit Offer</h2>
                        <div className="space-y-6">
                            {/* Offer Name */}
                            <div>
                                <label htmlFor="edit-name" className="block text-sm font-medium text-slate-700 mb-2">
                                    Offer Name
                                </label>
                                <input
                                    type="text"
                                    id="edit-name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter offer name"
                                />
                            </div>

                            {/* Numbers Input */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="edit-numberA" className="block text-sm font-medium text-slate-700 mb-2">
                                        Number A
                                    </label>
                                    <input
                                        type="number"
                                        id="edit-numberA"
                                        value={formData.numberA}
                                        onChange={(e) => setFormData({ ...formData, numberA: parseInt(e.target.value) || 0 })}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="0"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="edit-numberB" className="block text-sm font-medium text-slate-700 mb-2">
                                        Number B
                                    </label>
                                    <input
                                        type="number"
                                        id="edit-numberB"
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
                                    disabled={!calculatedSum || !formData.name.trim() || updateMutation.isPending}
                                    className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* View Mode */
                    <>
                        {/* Stats Cards */}
                        <div className="grid md:grid-cols-2 gap-6 mb-8">
                            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-slate-600">Created</p>
                                        <p className="text-2xl font-bold text-slate-900">
                                            {offer.created_at ? new Date(offer.created_at).toLocaleDateString() : 'N/A'}
                                        </p>
                                    </div>
                                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-slate-600">Last Updated</p>
                                        <p className="text-2xl font-bold text-slate-900">
                                            {offer.updated_at ? new Date(offer.updated_at).toLocaleDateString() : 'N/A'}
                                        </p>
                                    </div>
                                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content Sections */}
                        <div className="grid lg:grid-cols-2 gap-8">
                            {/* Offer Data */}
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
                                    <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        Offer Data
                                    </h2>
                                </div>
                                <div className="p-6">
                                    {offer.data && Object.keys(offer.data).length > 0 ? (
                                        <div className="space-y-3">
                                            {Object.entries(offer.data).map(([key, value]) => (
                                                <div key={key} className="flex justify-between items-start py-2 border-b border-slate-100 last:border-b-0">
                                                    <span className="font-medium text-slate-700 capitalize">{key.replace(/_/g, ' ')}</span>
                                                    <span className="text-slate-600 text-right max-w-xs break-words">
                                                        {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8">
                                            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                                <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                </svg>
                                            </div>
                                            <p className="text-slate-600">No data available</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Offer Results */}
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
                                    <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                        </svg>
                                        Offer Results
                                    </h2>
                                </div>
                                <div className="p-6">
                                    {offer.results && Object.keys(offer.results).length > 0 ? (
                                        <div className="space-y-3">
                                            {Object.entries(offer.results).map(([key, value]) => (
                                                <div key={key} className="flex justify-between items-start py-2 border-b border-slate-100 last:border-b-0">
                                                    <span className="font-medium text-slate-700 capitalize">{key.replace(/_/g, ' ')}</span>
                                                    <span className="text-slate-600 text-right max-w-xs break-words">
                                                        {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8">
                                            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                                <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                                </svg>
                                            </div>
                                            <p className="text-slate-600">No results available</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-8 flex justify-center gap-4">
                            <Link 
                                href="/offers" 
                                className="inline-flex items-center px-6 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium"
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                Back to Offers
                            </Link>
                            <button
                                onClick={handleDelete}
                                disabled={deleteMutation.isPending}
                                className="inline-flex items-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                Delete Offer
                            </button>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}
