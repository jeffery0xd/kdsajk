import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16" style={{ fontFamily: '"Proxima Nova", -apple-system, Helvetica, Arial, sans-serif' }}>
      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* 使用响应式网格，确保在移动端、平板和桌面端有不同的显示列数 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 md:gap-8">
          {/* Acerca de（关于我们） */}
          <div>
            <h3 className="font-semibold text-[#333333] mb-4 text-base">Acerca de</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-[#666666] hover:text-[#3483FA] transition-colors">Mercado Libre</Link></li>
              <li><Link to="/investors" className="text-[#666666] hover:text-[#3483FA] transition-colors">Investor relations</Link></li>
              <li><Link to="/trends" className="text-[#666666] hover:text-[#3483FA] transition-colors">Tendencias</Link></li>
              <li><Link to="/sustainability" className="text-[#666666] hover:text-[#3483FA] transition-colors">Sustentabilidad</Link></li>
              <li><Link to="/blog" className="text-[#666666] hover:text-[#3483FA] transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Otros sitios（其他网站） */}
          <div>
            <h3 className="font-semibold text-[#333333] mb-4 text-base">Otros sitios</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/developers" className="text-[#666666] hover:text-[#3483FA] transition-colors">Developers</Link></li>
              <li><Link to="/mercado-pago" className="text-[#666666] hover:text-[#3483FA] transition-colors">Mercado Pago</Link></li>
              <li><Link to="/mercado-shops" className="text-[#666666] hover:text-[#3483FA] transition-colors">Mercado Shops</Link></li>
              <li><Link to="/envios" className="text-[#666666] hover:text-[#3483FA] transition-colors">Envíos</Link></li>
              <li><Link to="/mercado-ads" className="text-[#666666] hover:text-[#3483FA] transition-colors">Mercado Ads</Link></li>
            </ul>
          </div>

          {/* Ayuda（帮助中心） */}
          <div>
            <h3 className="font-semibold text-[#333333] mb-4 text-base">Ayuda</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/help/buy" className="text-[#666666] hover:text-[#3483FA] transition-colors">Comprar</Link></li>
              <li><Link to="/help/sell" className="text-[#666666] hover:text-[#3483FA] transition-colors">Vender</Link></li>
              <li><Link to="/help/problems" className="text-[#666666] hover:text-[#3483FA] transition-colors">Resolución de problemas</Link></li>
              <li><Link to="/help/security" className="text-[#666666] hover:text-[#3483FA] transition-colors">Centro de seguridad</Link></li>
            </ul>
          </div>

          {/* Redes sociales（社交媒体） */}
          <div>
            <h3 className="font-semibold text-[#333333] mb-4 text-base">Redes sociales</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="https://twitter.com/ML_Mexico" target="_blank" rel="noopener noreferrer" className="text-[#666666] hover:text-[#3483FA] transition-colors">X</a></li>
              <li><a href="https://facebook.com/MercadoLibre" target="_blank" rel="noopener noreferrer" className="text-[#666666] hover:text-[#3483FA] transition-colors">Facebook</a></li>
              <li><a href="https://youtube.com/mercadolibre" target="_blank" rel="noopener noreferrer" className="text-[#666666] hover:text-[#3483FA] transition-colors">YouTube</a></li>
            </ul>
          </div>

          {/* Mi cuenta（我的账户） */}
          <div>
            <h3 className="font-semibold text-[#333333] mb-4 text-base">Mi cuenta</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/login" className="text-[#666666] hover:text-[#3483FA] transition-colors">Ingresa</Link></li>
              <li><Link to="/sell" className="text-[#666666] hover:text-[#3483FA] transition-colors">Vender</Link></li>
            </ul>
          </div>

          {/* Suscripciones（订阅服务） */}
          <div>
            <h3 className="font-semibold text-[#333333] mb-4 text-base">Suscripciones</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/meli-plus" className="text-[#666666] hover:text-[#3483FA] transition-colors">Meli+</Link></li>
              <li><Link to="/disney-plus" className="text-[#666666] hover:text-[#3483FA] transition-colors">Disney+</Link></li>
              <li><Link to="/hbo-max" className="text-[#666666] hover:text-[#3483FA] transition-colors">HBO Max</Link></li>
              <li><Link to="/paramount-plus" className="text-[#666666] hover:text-[#3483FA] transition-colors">Paramount+</Link></li>
              <li><Link to="/vix-premium" className="text-[#666666] hover:text-[#3483FA] transition-colors">ViX Premium</Link></li>
              <li><Link to="/universal-plus" className="text-[#666666] hover:text-[#3483FA] transition-colors">Universal+</Link></li>
            </ul>
          </div>

          {/* Temporadas（季节性活动） */}
          <div>
            <h3 className="font-semibold text-[#333333] mb-4 text-base">Temporadas</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/buen-fin" className="text-[#666666] hover:text-[#3483FA] transition-colors">Buen Fin</Link></li>
              <li><Link to="/hot-sale" className="text-[#666666] hover:text-[#3483FA] transition-colors">Hot Sale</Link></li>
              <li><Link to="/black-friday" className="text-[#666666] hover:text-[#3483FA] transition-colors">Black Friday</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Legal Footer */}
      <div className="bg-[#F5F5F5] border-t border-[#E6E6E6]">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="text-xs text-[#999999] space-y-4">
            {/* 法律链接区域 - 响应式调整 */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-4">
              <Link to="/terms" className="hover:text-[#3483FA] transition-colors">Términos y condiciones</Link>
              <span className="hidden sm:inline">•</span>
              <Link to="/privacy" className="hover:text-[#3483FA] transition-colors">Cómo cuidamos tu privacidad</Link>
              <span className="hidden sm:inline">•</span>
              <Link to="/accessibility" className="hover:text-[#3483FA] transition-colors">Accesibilidad</Link>
              <span className="hidden sm:inline">•</span>
              <Link to="/affiliates" className="hover:text-[#3483FA] transition-colors">Programa de Afiliados</Link>
              <span className="hidden sm:inline">•</span>
              <Link to="/admin" className="hover:text-[#3483FA] transition-colors">Administración</Link>
            </div>
            
            {/* 版权信息和公司地址 */}
            <div className="pt-4 border-t border-[#E6E6E6] text-center">
              <p className="mb-2">
                Copyright © 1999-2025 El presente canal de instrucción o ambiente, 
                es operado por DeRemate.Com de México, S. de R.L. de C.V. 
                identificada bajo la marca comercial "Mercado Libre".
              </p>
              <p>
                Blvd. Miguel de Cervantes Saavedra 161, Pisos 14 y 15, 
                Granada, Miguel Hidalgo, 11520 Ciudad de México, CDMX, México
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;