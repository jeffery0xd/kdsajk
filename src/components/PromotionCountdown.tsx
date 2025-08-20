import React, { useState, useEffect } from 'react';
import { Clock, Zap } from 'lucide-react';

const PromotionCountdown: React.FC = () => {
  const [countdown, setCountdown] = useState<{ hours: number; minutes: number; seconds: number }>({ hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    // 检查localStorage中是否已存在倒计时结束时间
    let endTime = localStorage.getItem('promotionEndTime');
    const now = new Date().getTime();
    
    // 如果不存在或已过期，创建一个新的
    if (!endTime || parseInt(endTime) < now) {
      // 生成一个随机的结束时间（当前时间 + 随机分钟数，最大120分钟）
      const randomMinutes = Math.floor(Math.random() * 120) + 1;
      endTime = (now + randomMinutes * 60 * 1000).toString();
      localStorage.setItem('promotionEndTime', endTime);
    }

    // 计算剩余时间并更新状态
    const updateCountdown = () => {
      const now = new Date().getTime();
      const end = parseInt(localStorage.getItem('promotionEndTime') || '0');
      
      if (end <= now) {
        // 倒计时结束
        setIsExpired(true);
        // 创建一个新的倒计时
        const randomMinutes = Math.floor(Math.random() * 120) + 1;
        const newEndTime = (now + randomMinutes * 60 * 1000).toString();
        localStorage.setItem('promotionEndTime', newEndTime);
        setIsExpired(false);
        return;
      }
      
      // 计算剩余时间
      const diff = end - now;
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setCountdown({ hours, minutes, seconds });
      
      // 当剩余时间小于5分钟时，开启闪烁效果
      setIsBlinking(diff < 5 * 60 * 1000);
    };
    
    // 立即更新一次
    updateCountdown();
    
    // 每秒更新一次
    const timer = setInterval(updateCountdown, 1000);
    
    return () => {
      clearInterval(timer);
    };
  }, []);

  // 格式化数字，保证两位数显示
  const formatNumber = (num: number): string => {
    return num < 10 ? `0${num}` : `${num}`;
  };

  // 获取时间单位的西班牙语，处理单复数
  const getTimeUnit = (value: number, unit: 'hour' | 'minute' | 'second'): string => {
    if (unit === 'hour') {
      return value === 1 ? 'hora' : 'horas';
    } else if (unit === 'minute') {
      return value === 1 ? 'minuto' : 'minutos';
    } else {
      return value === 1 ? 'segundo' : 'segundos';
    }
  };

  return (
    <div className={`bg-gradient-to-r from-red-600 to-orange-500 text-white py-3 relative overflow-hidden ${isBlinking ? 'animate-pulse' : ''}`}>
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-center">
        {/* 动画元素 */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-12 h-12 bg-white rounded-full absolute top-0 left-1/4 animate-pulse"></div>
          <div className="w-8 h-8 bg-white rounded-full absolute bottom-0 right-1/3 animate-pulse delay-100"></div>
          <div className="w-6 h-6 bg-white rounded-full absolute top-1/2 right-1/4 animate-pulse delay-200"></div>
        </div>
        
        <div className="flex items-center space-x-2 z-10">
          <div className="hidden md:flex items-center space-x-2">
            <Zap className="w-5 h-5 animate-pulse" />
            <span className="font-bold text-lg">¡Oferta especial!</span>
          </div>
          
          <div className="flex items-center space-x-1 md:space-x-2 text-sm md:text-base">
            <span className="font-bold">Termina en:</span>
            <div className="bg-white text-red-600 rounded px-2 py-1 font-mono font-bold shadow-md">
              {formatNumber(countdown.hours)}
            </div>
            <span>:</span>
            <div className="bg-white text-red-600 rounded px-2 py-1 font-mono font-bold shadow-md">
              {formatNumber(countdown.minutes)}
            </div>
            <span>:</span>
            <div className="bg-white text-red-600 rounded px-2 py-1 font-mono font-bold shadow-md">
              {formatNumber(countdown.seconds)}
            </div>
          </div>
          
          <div className="hidden md:block border-l border-white/30 pl-3 ml-1">
            <span className="font-bold">¡Descuentos en toda la tienda! ¡Termina pronto!</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromotionCountdown;
