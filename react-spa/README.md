# React SPA - Offers Management

This is a React Single Page Application that provides the same functionality as the Inertia.js application, but built as a separate SPA using React Query for data management.

## Features

- **Offers Management**: View, create, edit, and delete offers
- **Real-time Calculations**: Calculate sums of two numbers
- **Modern UI**: Built with Tailwind CSS for a beautiful, responsive design
- **React Query**: Efficient data fetching and caching
- **TypeScript**: Full type safety throughout the application

## Prerequisites

- Node.js (v18 or higher)
- The Laravel backend running on `http://localhost:8000`

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## API Endpoints

The React SPA communicates with the Laravel backend through the following API endpoints:

- `GET /api/offers` - Get all offers
- `GET /api/offers/{id}` - Get a specific offer
- `POST /api/offers` - Create a new offer
- `PUT /api/offers/{id}` - Update an offer
- `DELETE /api/offers/{id}` - Delete an offer
- `POST /api/calculate` - Calculate sum of two numbers

## Project Structure

```
src/
├── lib/
│   └── api.ts          # API service functions
├── pages/
│   ├── Offers.tsx      # Offers list page
│   ├── Offer.tsx       # Individual offer view/edit page
│   └── NewOffer.tsx    # Create new offer page
├── App.tsx             # Main app component with routing
└── index.css           # Tailwind CSS styles
```

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **React Query** - Data fetching and caching
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Vite** - Build tool and dev server

## Development

The application uses Vite for fast development and building. Key commands:

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## API Configuration

The API base URL is configured in `src/lib/api.ts`. Make sure your Laravel backend is running on `http://localhost:8000` or update the `API_BASE_URL` constant accordingly.
