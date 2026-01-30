import React, { useState } from 'react';
import { SCHOOL_ADDRESS, SCHOOL_EMAIL, SCHOOL_PHONE } from '../constants';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      <div className="bg-blue-900 py-12 text-center text-white">
        <h1 className="text-3xl font-bold">Liên hệ</h1>
        <p className="text-blue-200 mt-2">Kết nối với chúng tôi</p>
      </div>

      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
          
          {/* Info Section */}
          <div className="bg-blue-800 text-white p-10 md:w-1/3 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-6">Thông tin liên lạc</h3>
              <p className="text-blue-100 mb-8 leading-relaxed">
                Mọi thắc mắc, đóng góp ý kiến hoặc cần hỗ trợ, vui lòng liên hệ với nhà trường qua các kênh sau:
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="mt-1 mr-4 text-yellow-400" />
                  <div>
                    <h4 className="font-bold text-sm uppercase text-blue-200">Địa chỉ</h4>
                    <p>{SCHOOL_ADDRESS}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="mt-1 mr-4 text-yellow-400" />
                  <div>
                    <h4 className="font-bold text-sm uppercase text-blue-200">Điện thoại</h4>
                    <p>{SCHOOL_PHONE}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="mt-1 mr-4 text-yellow-400" />
                  <div>
                    <h4 className="font-bold text-sm uppercase text-blue-200">Email</h4>
                    <p>{SCHOOL_EMAIL}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
               {/* Decorative circles */}
               <div className="w-24 h-24 rounded-full bg-blue-700 opacity-50 absolute bottom-10 left-10"></div>
               <div className="w-12 h-12 rounded-full bg-yellow-500 opacity-50 absolute bottom-20 left-24"></div>
            </div>
          </div>

          {/* Form Section */}
          <div className="p-10 md:w-2/3 bg-white">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Gửi tin nhắn cho nhà trường</h3>
            
            {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in-up">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                        <Send size={32} />
                    </div>
                    <h4 className="text-xl font-bold text-green-700">Gửi thành công!</h4>
                    <p className="text-gray-600 mt-2">Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi sớm nhất.</p>
                    <button onClick={() => setIsSubmitted(false)} className="mt-6 text-blue-600 font-medium hover:underline">Gửi tin nhắn khác</button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Họ và tên</label>
                    <input 
                        required
                        type="text" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        placeholder="Nguyễn Văn A"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                    </div>
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Số điện thoại</label>
                    <input 
                        required
                        type="tel" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        placeholder="0912..."
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input 
                    required
                    type="email" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nội dung</label>
                    <textarea 
                    required
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
                    placeholder="Nhập nội dung cần tư vấn..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                </div>
                <button 
                    type="submit"
                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition transform hover:scale-[1.01] shadow-md"
                >
                    Gửi liên hệ
                </button>
                </form>
            )}
          </div>
        </div>
        
        {/* Simple Map Placeholder */}
        <div className="mt-12 bg-gray-200 h-64 w-full rounded-xl flex items-center justify-center text-gray-500 shadow-inner">
             <div className="text-center">
                 <MapPin size={48} className="mx-auto mb-2 opacity-50" />
                 <p>Bản đồ Google Maps sẽ hiển thị tại đây</p>
             </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
