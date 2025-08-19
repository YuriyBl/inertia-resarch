import { Head, Link } from '@inertiajs/react';
import { useMutation } from '@tanstack/react-query';
import { deleteOffer } from '../lib/api';

export default function Offers({ offers }: { offers: App.Services.Dto.OfferDto[] }) {
    // Delete offer mutation
    const deleteMutation = useMutation({
        mutationFn: deleteOffer,
        onSuccess: () => {
            // Reload the page to refresh the offers list
            window.location.reload();
        },
        onError: (error) => {
            console.error('Delete failed:', error);
            alert('Failed to delete offer. Please try again.');
        },
    });

    const handleDelete = (offerId: number, offerName: string) => {
        if (confirm(`Are you sure you want to delete "${offerName}"? This action cannot be undone.`)) {
            deleteMutation.mutate(offerId);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <Head title="Offers" />
            
            {/* Navigation */}
            <nav className="px-6 py-4 bg-white/80 backdrop-blur-sm border-b border-slate-200">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link 
                        href="/offers/new" 
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        New Offer
                    </Link>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-slate-900 mb-2">Offers</h1>
                </div>

                {/* Stats */}
                <div className="flex justify-between items-center mb-8">
                    <div className="text-sm text-slate-600">
                        {offers.length} offers
                    </div>
                </div>

                {/* Offers Grid */}
                {offers.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-medium text-slate-900 mb-2">No offers found</h3>
                        <p className="text-slate-600 mb-4">
                            Get started by creating your first offer
                        </p>
                        <Link 
                            href="/offers/new" 
                            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Create First Offer
                        </Link>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {offers.map((offer) => (
                            <div 
                                key={offer.id} 
                                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-slate-200 overflow-hidden group"
                            >
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                                            {offer.name}
                                        </h3>
                                    </div>
                                    
                                    <div className="space-y-3 mb-6">
                                        <div className="flex items-center text-sm text-slate-600">
                                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            {offer.created_at ? new Date(offer.created_at).toLocaleDateString() : 'N/A'}
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <Link 
                                            href={`/offers/${offer.id}`}
                                            className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200 font-medium"
                                        >
                                            View Details
                                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(offer.id, offer.name)}
                                            disabled={deleteMutation.isPending}
                                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                            title="Delete offer"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
