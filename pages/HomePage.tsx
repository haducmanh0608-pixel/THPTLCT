import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Trophy, Calendar } from 'lucide-react';
import { MOCK_NEWS } from '../constants';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[500px] md:h-[600px] flex items-center justify-center text-center">
        <div className="absolute inset-0">
          <img 
            src="https://scontent.fhan5-3.fna.fbcdn.net/v/t39.30808-6/492469103_1252916736845145_2723724584369174017_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=g9F9KZA4DS4Q7kNvwHGMKlj&_nc_oc=Adl_zAF2rDNuOZgx6OeGpydQsZD0dBpKgnTsY-m8KdOVImztzEi1XEb0nhY2FTVYTP9RgpdoHKQ0u48dE6SpmBFA&_nc_zt=23&_nc_ht=scontent.fhan5-3.fna&_nc_gid=utTjzCTirTn4dFBmyeQwAA&oh=00_AfrZfVLXos7B4P6ty6KRPMTtvni50nTo7TOob1ws_Tcb1A&oe=69828BFB" 
            alt="School Campus" 
            className="w-full h-full object-cover opacity-40" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 to-blue-900/90"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <h2 className="text-yellow-400 font-bold uppercase tracking-widest text-sm md:text-base mb-4 animate-fade-in-down">
            Chào mừng đến với
          </h2>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-md">
            Trường THPT Lý Chính Thắng
          </h1>
          <p className="text-gray-100 text-lg md:text-xl max-w-2xl mx-auto mb-8 drop-shadow-sm">
            Nơi ươm mầm tài năng, rèn luyện nhân cách và kiến tạo tương lai cho thế hệ trẻ.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/tuyen-sinh" 
              className="px-8 py-3 bg-yellow-500 text-blue-900 font-bold rounded hover:bg-yellow-400 transition-all transform hover:scale-105 shadow-lg"
            >
              Đăng ký Tuyển sinh
            </Link>
            <Link 
              to="/gioi-thieu" 
              className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded hover:bg-white hover:text-blue-900 transition-all"
            >
              Tìm hiểu thêm
            </Link>
          </div>
        </div>
      </section>

      {/* Stats / Highlights */}
      <section className="py-12 bg-white -mt-10 relative z-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-blue-600 flex items-center space-x-4">
            <div className="bg-blue-100 p-4 rounded-full text-blue-600">
              <BookOpen size={32} />
            </div>
            <div>
              <h3 className="font-bold text-xl text-gray-800">Chất lượng cao</h3>
              <p className="text-gray-500">Chương trình đào tạo chuẩn quốc gia</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-yellow-500 flex items-center space-x-4">
             <div className="bg-yellow-100 p-4 rounded-full text-yellow-600">
              <Users size={32} />
            </div>
            <div>
              <h3 className="font-bold text-xl text-gray-800">Đội ngũ tận tâm</h3>
              <p className="text-gray-500">100% Giáo viên đạt chuẩn & trên chuẩn</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg border-b-4 border-red-500 flex items-center space-x-4">
             <div className="bg-red-100 p-4 rounded-full text-red-600">
              <Trophy size={32} />
            </div>
            <div>
              <h3 className="font-bold text-xl text-gray-800">Thành tích tốt</h3>
              <p className="text-gray-500">Nhiều giải thưởng cấp Tỉnh & Quốc gia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Snippet */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h4 className="text-blue-600 font-bold uppercase mb-2">Về chúng tôi</h4>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Môi trường giáo dục hiện đại & nhân văn</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Trải qua hơn 35 năm hình thành và phát triển, Trường THPT Lý Chính Thắng tự hào là địa chỉ tin cậy của phụ huynh và học sinh. 
              Chúng tôi không chỉ chú trọng kiến thức văn hóa mà còn tập trung phát triển kỹ năng mềm, tư duy sáng tạo và đạo đức lối sống.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Cơ sở vật chất khang trang, hiện đại.
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Hoạt động ngoại khóa đa dạng, bổ ích.
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Môi trường thân thiện, an toàn.
              </li>
            </ul>
            <Link to="/gioi-thieu" className="text-blue-600 font-bold flex items-center hover:text-blue-800 transition">
              Xem chi tiết <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
          <div className="relative">
             <div className="absolute -top-4 -left-4 w-24 h-24 bg-yellow-400 rounded-full opacity-50 blur-xl"></div>
             <img src="https://thptlychinhthang.hatinh.edu.vn/upload/49405/fck/files/105973927_2803748596522663_6968427806768470505_n.jpg " alt="Students" className="rounded-lg shadow-xl relative z-10 w-full" />
             <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-600 rounded-full opacity-50 blur-xl"></div>
          </div>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h4 className="text-blue-600 font-bold uppercase mb-2">Tin tức & Sự kiện</h4>
              <h2 className="text-3xl font-bold text-gray-900">Hoạt động nổi bật</h2>
            </div>
            <Link to="/tin-tuc" className="hidden md:flex items-center text-gray-500 hover:text-blue-600 transition">
              Xem tất cả <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MOCK_NEWS.map((news) => (
              <article key={news.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100 group">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={news.image} 
                    alt={news.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded">
                    {news.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-gray-400 text-xs mb-3">
                    <Calendar size={14} className="mr-1" />
                    {news.date}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                    {news.summary}
                  </p>
                  <Link to={`/tin-tuc/${news.id}`} className="text-blue-600 text-sm font-semibold hover:underline">
                    Đọc tiếp
                  </Link>
                </div>
              </article>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
             <Link to="/tin-tuc" className="inline-flex items-center text-blue-600 font-bold">
              Xem tất cả tin tức <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;