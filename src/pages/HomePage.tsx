import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Product, Category } from '@/types';
import { supabase } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';
import { ChevronRight, Truck, Shield, CreditCard, Headphones, Star, Gift } from 'lucide-react';

const HomePage: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // SEO设置
  const [seoSettings, setSeoSettings] = useState({
    home_title: '',
    default_title: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch SEO settings first
      const { data: seoData } = await supabase
        .from('site_settings')
        .select('*')
        .in('setting_key', ['home_title', 'default_title']);
      
      let seoObj: any = {};
      if (seoData) {
        seoData.forEach(setting => {
          seoObj[setting.setting_key] = setting.setting_value;
        });
        setSeoSettings(seoObj);
        
        // Set page title
        const title = seoObj.home_title || seoObj.default_title || 'MercadoLibre México - Compra y vende en línea';
        document.title = title;
      }

      // Fetch featured products with pinned priority
      const { data: products, error: productsError } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .eq('featured', true)
        .order('is_pinned', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(8);

      if (products && !productsError) {
        setFeaturedProducts(products);
      }

      // Fetch all products for recommendations with pinned priority
      const { data: allProductsData, error: allProductsError } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('is_pinned', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(12);

      if (allProductsData && !allProductsError) {
        setAllProducts(allProductsData);
      }

      // Fetch categories
      const { data: categoriesData, error: categoriesError } = await supabase
        .from('categories')
        .select('*')
        .order('name')
        .limit(12);

      if (categoriesData && !categoriesError) {
        setCategories(categoriesData);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3483FA] mx-auto mb-4"></div>
          <p className="text-[#666666]">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                ¡Aprovecha las mejores ofertas!
              </h1>
              <p className="text-lg mb-6 opacity-90">
                Miles de productos con envío gratis y la mejor protección de compra
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/category/tecnologia"
                  className="btn-yellow px-6 py-3"
                >
                  Ver ofertas
                </Link>
                <Link
                  to="/category/tecnologia"
                  className="border border-white text-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-purple-600 transition-colors"
                >
                  Explorar categorías
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 rounded-lg p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Gift className="w-6 h-6" />
                  <span className="font-semibold">Beneficios exclusivos</span>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <Truck className="w-4 h-4" />
                    <span>Envío gratis en compras +$299</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Shield className="w-4 h-4" />
                    <span>Compra protegida garantizada</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CreditCard className="w-4 h-4" />
                    <span>Hasta 12 meses sin interés</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-white py-6 border-b border-[#E6E6E6]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center space-y-2">
              <Truck className="w-8 h-8 text-[#00A650]" />
              <span className="text-sm font-medium text-[#333333]">Envío gratis</span>
              <span className="text-xs text-[#666666]">En millones de productos</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <Shield className="w-8 h-8 text-[#3483FA]" />
              <span className="text-sm font-medium text-[#333333]">Compra protegida</span>
              <span className="text-xs text-[#666666]">Recibe el producto o te devolvemos tu dinero</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <CreditCard className="w-8 h-8 text-purple-500" />
              <span className="text-sm font-medium text-[#333333]">Meses sin interés</span>
              <span className="text-xs text-[#666666]">Con tarjetas participantes</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <Headphones className="w-8 h-8 text-orange-500" />
              <span className="text-sm font-medium text-[#333333]">Atención 24/7</span>
              <span className="text-xs text-[#666666]">Estamos para ayudarte</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-8 bg-white mb-6">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[#333333]">Categorías</h2>
            <Link to="/category/tecnologia" className="text-[#3483FA] hover:underline flex items-center space-x-1 text-sm">
              <span>Ver todas</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.slice(0, 12).map((category) => (
              <Link
                key={category.id}
                to="/category/tecnologia"
                className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-shadow border border-[#E6E6E6] group"
              >
                <div className="w-12 h-12 bg-[#F5F5F5] rounded-full mx-auto mb-3 flex items-center justify-center group-hover:bg-[#3483FA] transition-colors">
                  <span className="text-2xl group-hover:scale-110 transition-transform">
                    {category.name.includes('Celular') ? '📱' :
                     category.name.includes('Tecnología') ? '💻' :
                     category.name.includes('Hogar') ? '🏠' :
                     category.name.includes('Electrodomésticos') ? '🔌' :
                     category.name.includes('Deportes') ? '⚽' :
                     category.name.includes('Moda') ? '👕' :
                     category.name.includes('Herramientas') ? '🔨' :
                     category.name.includes('Construcción') ? '🏗️' :
                     category.name.includes('Vehículos') ? '🚗' :
                     category.name.includes('Inmuebles') ? '🏢' :
                     category.name.includes('Supermercado') ? '🛒' :
                     category.name.includes('Accesorios') ? '🔧' : '📱'}
                  </span>
                </div>
                <h3 className="text-xs font-medium text-[#333333] line-clamp-2 group-hover:text-[#3483FA] transition-colors">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="py-8 bg-white mb-6">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#333333]">Destacados para ti</h2>
              <Link to="/categories" className="text-[#3483FA] hover:underline flex items-center space-x-1 text-sm">
                <span>Ver más</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Products Section */}
      <section className="py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[#333333]">Basado en tu última visita</h2>
            <Link to="/categories" className="text-[#3483FA] hover:underline flex items-center space-x-1 text-sm">
              <span>Ver todos</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          
          {allProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {allProducts.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-[#666666] mb-4">No hay productos disponibles</p>
              <Link to="/categories" className="text-[#3483FA] hover:underline">
                Explorar categorías
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Promotions Section */}
      <section className="py-8 bg-white border-t border-[#E6E6E6]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-xl font-bold text-[#333333] mb-6">Ofertas que no puedes perderte</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Ofertas relámpago</h3>
              <p className="mb-4 text-sm">Hasta 40% de descuento en smartphones y laptops</p>
              <Link 
                to="/category/tecnologia" 
                className="inline-block bg-white text-blue-600 px-4 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors text-sm"
              >
                Ver ofertas
              </Link>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Hogar y Jardín</h3>
              <p className="mb-4 text-sm">Renueva tu hogar con los mejores precios</p>
              <Link 
                to="/category/hogar-muebles" 
                className="inline-block bg-white text-green-600 px-4 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors text-sm"
              >
                Explorar
              </Link>
            </div>
            
            <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Moda</h3>
              <p className="mb-4 text-sm">Las últimas tendencias al mejor precio</p>
              <Link 
                to="/category/moda" 
                className="inline-block bg-white text-orange-600 px-4 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors text-sm"
              >
                Comprar ahora
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;