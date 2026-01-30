import React from 'react';
import { SCHOOL_NAME, SCHOOL_ADDRESS, SCHOOL_EMAIL, SCHOOL_PHONE } from '../../constants';
import { MapPin, Phone, Mail, Facebook, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Contact Info */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4 uppercase">{SCHOOL_NAME}</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="mt-1 flex-shrink-0 text-yellow-500" size={18} />
                <span>{SCHOOL_ADDRESS}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="flex-shrink-0 text-yellow-500" size={18} />
                <span>{SCHOOL_PHONE}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="flex-shrink-0 text-yellow-500" size={18} />
                <span>{SCHOOL_EMAIL}</span>
              </li>
            </ul>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4 uppercase">Liên kết nhanh</h3>
            <ul className="space-y-2">
              <li><Link to="/gioi-thieu" className="hover:text-yellow-400 transition-colors">Giới thiệu nhà trường</Link></li>
              <li><Link to="/tuyen-sinh" className="hover:text-yellow-400 transition-colors">Thông tin tuyển sinh</Link></li>
              <li><Link to="/tin-tuc" className="hover:text-yellow-400 transition-colors">Tin tức & Sự kiện</Link></li>
              <li><Link to="/lien-he" className="hover:text-yellow-400 transition-colors">Liên hệ công tác</Link></li>
            </ul>
          </div>

          {/* Column 3: Social & Map */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4 uppercase">Kết nối</h3>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="bg-blue-600 p-2 rounded hover:bg-blue-500 transition-colors text-white">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-red-600 p-2 rounded hover:bg-red-500 transition-colors text-white">
                <Youtube size={20} />
              </a>
            </div>
            <p className="text-sm italic">"Nâng tầm tri thức Việt"</p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {SCHOOL_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
