import React from 'react';
import { MOCK_NEWS } from '../constants';
import { Calendar, User } from 'lucide-react';

const NewsPage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      <div className="bg-blue-900 py-12 text-center text-white">
        <h1 className="text-3xl font-bold">Tin tức & Thông báo</h1>
      </div>

      <div className="container mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content: List of News */}
          <div className="lg:col-span-2 space-y-8">
            {MOCK_NEWS.map((news) => (
              <div key={news.id} className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col md:flex-row hover:shadow-md transition-shadow">
                <div className="md:w-1/3 h-48 md:h-auto relative">
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover absolute inset-0" />
                </div>
                <div className="p-6 md:w-2/3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center text-sm text-blue-600 font-semibold mb-2">
                      <span className="bg-blue-50 px-2 py-1 rounded mr-2">{news.category}</span>
                      <span className="text-gray-400 font-normal flex items-center">
                        <Calendar size={14} className="mr-1" /> {news.date}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-800 mb-2 hover:text-blue-700 cursor-pointer">{news.title}</h2>
                    <p className="text-gray-600 line-clamp-2">{news.summary}</p>
                  </div>
                  <div className="mt-4">
                    <button className="text-blue-600 font-medium text-sm hover:underline">Xem chi tiết &rarr;</button>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Pagination Mockup */}
            <div className="flex justify-center space-x-2 mt-8">
              <button className="px-4 py-2 border rounded bg-blue-600 text-white">1</button>
              <button className="px-4 py-2 border rounded hover:bg-gray-100">2</button>
              <button className="px-4 py-2 border rounded hover:bg-gray-100">3</button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg text-gray-800 mb-4 border-b pb-2">Danh mục</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex justify-between items-center cursor-pointer hover:text-blue-600">
                  <span>Tin nhà trường</span>
                  <span className="bg-gray-100 text-xs px-2 py-1 rounded-full">12</span>
                </li>
                <li className="flex justify-between items-center cursor-pointer hover:text-blue-600">
                  <span>Thông báo học sinh</span>
                  <span className="bg-gray-100 text-xs px-2 py-1 rounded-full">5</span>
                </li>
                <li className="flex justify-between items-center cursor-pointer hover:text-blue-600">
                  <span>Thông báo phụ huynh</span>
                  <span className="bg-gray-100 text-xs px-2 py-1 rounded-full">3</span>
                </li>
                <li className="flex justify-between items-center cursor-pointer hover:text-blue-600">
                  <span>Hoạt động đoàn thể</span>
                  <span className="bg-gray-100 text-xs px-2 py-1 rounded-full">8</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg text-gray-800 mb-4 border-b pb-2">Tin nổi bật</h3>
              <div className="space-y-4">
                 {MOCK_NEWS.slice(0, 2).map(news => (
                   <div key={`sidebar-${news.id}`} className="group cursor-pointer">
                     <h4 className="text-sm font-bold text-gray-800 group-hover:text-blue-600 transition-colors mb-1">{news.title}</h4>
                     <span className="text-xs text-gray-400">{news.date}</span>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
