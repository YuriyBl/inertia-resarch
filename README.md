# Inertia App - Offer Management with Calculation

This Laravel Inertia.js application provides offer management functionality with calculation capabilities.

## Features

### Calculation Functionality
- **Edit Mode**: Offers can be edited with a toggle between view and edit modes
- **Number Input**: Users can input two numbers (numberA and numberB) for calculation
- **Real-time Calculation**: Click "Calculate Sum" to add the two numbers via API
- **Save Results**: Calculated results are saved to the backend after clicking "Save"

### Offer Management
- **Create New Offers**: New offers start in edit mode automatically
- **Edit Existing Offers**: Existing offers can be toggled into edit mode
- **View Mode**: Clean display of offer data and calculated results
- **Search**: Filter offers by name on the offers listing page

## Technical Implementation

### Backend (Laravel)
- **Calculation Endpoint**: `POST /calculate` - Adds two numbers and returns the sum
- **Offer CRUD**: Full CRUD operations for offers with validation
- **Repository Pattern**: Clean separation of data access logic
- **DTO Pattern**: Type-safe data transfer objects for offers

### Frontend (React + TypeScript)
- **React Query**: Handles API requests with caching and error handling
- **Edit Mode State**: Toggle between view and edit modes
- **Form Validation**: Client-side validation for required fields
- **Real-time Updates**: Immediate feedback for calculations and saves

### API Endpoints
- `GET /offers` - List all offers
- `GET /offers/{id}` - View specific offer
- `POST /offers` - Create new offer
- `PUT /offers/{id}` - Update existing offer
- `DELETE /offers/{id}` - Delete offer
- `POST /calculate` - Calculate sum of two numbers

## Usage

1. **Create New Offer**:
   - Navigate to `/offers/new`
   - Enter offer name and two numbers
   - Click "Calculate Sum" to perform calculation
   - Click "Save Offer" to create the offer

2. **Edit Existing Offer**:
   - Navigate to any offer detail page
   - Click "Edit Offer" button
   - Modify name, numbers, or recalculate
   - Click "Save Changes" to update

3. **View Offers**:
   - Navigate to `/offers` to see all offers
   - Use search to filter offers by name
   - Click on any offer to view details

## Development

### Prerequisites
- PHP 8.1+
- Node.js 18+
- Composer
- npm

### Setup
1. Install PHP dependencies: `composer install`
2. Install Node dependencies: `npm install`
3. Copy `.env.example` to `.env` and configure database
4. Run migrations: `php artisan migrate`
5. Start development server: `npm run dev`

### Key Files
- `app/Http/Controllers/OfferController.php` - API endpoints
- `app/Services/OfferService.php` - Business logic
- `app/Repositories/OfferRepository.php` - Data access
- `resources/js/pages/offer.tsx` - Main offer interface
- `resources/js/lib/api.ts` - API client functions
