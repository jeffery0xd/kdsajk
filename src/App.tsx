import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PromotionCountdown from '@/components/PromotionCountdown';
import ScrollToTop from '@/components/ScrollToTop';
import HomePage from '@/pages/HomePage';
import CategoriesPage from '@/pages/CategoriesPage';
import CategoryPage from '@/pages/CategoryPage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import SearchPage from '@/pages/SearchPage';
import AdminPage from '@/pages/AdminPage';
import DiagnosticPage from '@/pages/DiagnosticPage';
import './App.css';

function App() {
  // Simple global scroll restoration configuration
  useEffect(() => {
    // Disable browser's automatic scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Routes>
          {/* Admin route without header/footer */}
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/diagnostic" element={<DiagnosticPage />} />
          
          {/* Regular routes with header/footer */}
          <Route path="/*" element={
            <>
              <Header />
              <PromotionCountdown />
              <main className="flex-1">
                <Routes>
                  {/* Core Pages */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/categories" element={<CategoriesPage />} />
                  <Route path="/category/:slug" element={<CategoryPage />} />
                  <Route path="/product/:id/:slug?" element={<ProductDetailPage />} />
                  <Route path="/search" element={<SearchPage />} />
                  
                  {/* 404 Page */}
                  <Route path="*" element={
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center max-w-md mx-auto p-6">
                        <div className="mb-6">
                          <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                            <span className="text-4xl text-gray-400">📱</span>
                          </div>
                          <h1 className="text-2xl font-bold text-gray-900 mb-2">Página no encontrada</h1>
                          <p className="text-gray-600 mb-6">
                            Parece que esta página no existe. 
                            Te ayudamos a encontrar lo que buscas.
                          </p>
                        </div>
                        
                        <div className="space-y-3">
                          <a 
                            href="/" 
                            className="block w-full bg-[#3483FA] text-white px-6 py-3 rounded-md hover:bg-[#2968C8] transition-colors"
                          >
                            Ver Todos los Productos
                          </a>
                          <a 
                            href="/categories" 
                            className="block w-full border border-[#3483FA] text-[#3483FA] px-6 py-3 rounded-md hover:bg-[#3483FA] hover:text-white transition-colors"
                          >
                            Explorar Categorías
                          </a>
                        </div>
                      </div>
                    </div>
                  } />
                </Routes>
              </main>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;