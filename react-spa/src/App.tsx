import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Offers from './pages/Offers';
import Offer from './pages/Offer';
import NewOffer from './pages/NewOffer';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
          <Routes>
            <Route path="/" element={<Offers />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/offers/new" element={<NewOffer />} />
            <Route path="/offers/:id" element={<Offer />} />
          </Routes>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
