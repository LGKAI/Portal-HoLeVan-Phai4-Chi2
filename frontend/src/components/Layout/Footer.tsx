import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Paperclip } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2D1A1A] text-white py-6 sm:py-7 mt-auto overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8 lg:gap-12 text-center md:text-left">
          {/* Cột 1: Thông tin dòng họ */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center justify-center md:justify-start gap-2.5 mb-2">
              <img src="/favicon.ico" alt="Logo" className="w-8 h-8 object-contain flex-shrink-0" />
              <h3 className="font-artistic font-bold text-base sm:text-lg text-secondary tracking-tight whitespace-nowrap">
                CHI&nbsp;2 - PHÁI&nbsp;4 - HỌ&nbsp;LÊ&nbsp;VĂN
              </h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed max-w-sm md:max-w-none">
              Cổng thông tin lưu trữ gia phả, tư liệu và kết nối con cháu Chi&nbsp;2 - Phái&nbsp;4 - Họ&nbsp;Lê&nbsp;Văn.
            </p>
          </div>

          {/* Cột 2: Liên hệ */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center justify-center md:justify-start gap-1.5 mb-2">
              <Phone size={18} className="text-secondary flex-shrink-0" />
              <h4 className="text-base font-bold text-secondary">Liên hệ</h4>
            </div>
            <ul className="space-y-1.5 text-sm text-gray-300">
              <li>Thôn An&nbsp;Lợi, Xã Triệu&nbsp;Bình, Tỉnh Quảng&nbsp;Trị</li>
              <li>Email: leogiakhanh1609@gmail.com</li>
              <li className="tabular-nums">Điện thoại: 0813123474</li>
            </ul>
          </div>

          {/* Cột 3: Liên kết nhanh */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center justify-center md:justify-start gap-1.5 mb-2">
              <Paperclip size={18} className="text-secondary flex-shrink-0" />
              <h4 className="text-base font-bold text-secondary">Liên kết</h4>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-1.5 text-sm text-gray-300 w-full max-w-[280px] md:max-w-none md:w-auto md:flex md:items-start md:gap-8">
              <ul className="space-y-1.5 text-center md:text-left">
                <li><Link to="/" className="hover:text-white transition-colors whitespace-nowrap">Trang chủ</Link></li>
                <li><Link to="/tree" className="hover:text-white transition-colors whitespace-nowrap">Gia phả số</Link></li>
                <li><Link to="/memorials" className="hover:text-white transition-colors whitespace-nowrap">Lịch giỗ kỵ</Link></li>
              </ul>
              <ul className="space-y-1.5 text-center md:text-left">
                <li><Link to="/news" className="hover:text-white transition-colors whitespace-nowrap">Tư liệu &amp; Sự kiện</Link></li>
                <li><Link to="/map" className="hover:text-white transition-colors whitespace-nowrap">Bản đồ</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-6 pt-4 text-center text-[13px] sm:text-xs text-gray-400 leading-relaxed px-2">
          <p>&copy; {new Date().getFullYear()} Cổng thông tin Dòng họ&nbsp;Lê&nbsp;Văn - Phái&nbsp;4 - Chi&nbsp;2. Bảo lưu mọi quyền.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
