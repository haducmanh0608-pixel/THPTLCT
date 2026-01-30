import React from 'react';
import { CheckCircle, Calendar, FileText, Phone } from 'lucide-react';
import { SCHOOL_PHONE } from '../constants';

const AdmissionsPage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 py-16 text-center text-white">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Thông tin tuyển sinh</h1>
        <p className="text-blue-100 text-lg">Năm học 2025 - 2026</p>
      </div>

      <div className="container mx-auto px-4 mt-10">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Section 1: Target */}
          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-blue-500">
            <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
              <CheckCircle className="mr-2 text-blue-500" /> Chỉ tiêu tuyển sinh
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <span className="block text-4xl font-bold text-blue-600 mb-2">450</span>
                <span className="text-gray-700 font-medium">Học sinh</span>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <span className="block text-4xl font-bold text-blue-600 mb-2">10</span>
                <span className="text-gray-700 font-medium">Lớp học</span>
              </div>
            </div>
            <p className="mt-6 text-gray-600">
              Đối tượng tuyển sinh: Học sinh đã tốt nghiệp Trung học cơ sở trên địa bàn tỉnh, 
              có độ tuổi theo quy định của Điều lệ trường trung học.
            </p>
          </div>

          {/* Section 2: Timeline */}
          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-yellow-500">
            <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
              <Calendar className="mr-2 text-yellow-500" /> Mốc thời gian quan trọng
            </h2>
            <div className="space-y-6 relative border-l-2 border-gray-200 ml-4 pl-8">
              <div className="relative">
                <span className="absolute -left-[41px] top-1 w-6 h-6 bg-yellow-500 rounded-full border-4 border-white"></span>
                <h3 className="font-bold text-lg text-gray-800">01/06/2025</h3>
                <p className="text-gray-600">Bắt đầu nhận hồ sơ đăng ký dự thi (Trực tiếp hoặc Online).</p>
              </div>
              <div className="relative">
                <span className="absolute -left-[41px] top-1 w-6 h-6 bg-blue-500 rounded-full border-4 border-white"></span>
                <h3 className="font-bold text-lg text-gray-800">15/06/2025</h3>
                <p className="text-gray-600">Hạn chót nộp hồ sơ.</p>
              </div>
              <div className="relative">
                <span className="absolute -left-[41px] top-1 w-6 h-6 bg-gray-400 rounded-full border-4 border-white"></span>
                <h3 className="font-bold text-lg text-gray-800">25/06/2025</h3>
                <p className="text-gray-600">Ngày thi tuyển chính thức (theo lịch Sở GD&ĐT).</p>
              </div>
              <div className="relative">
                 <span className="absolute -left-[41px] top-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></span>
                <h3 className="font-bold text-lg text-gray-800">05/07/2025</h3>
                <p className="text-gray-600">Công bố kết quả trúng tuyển.</p>
              </div>
            </div>
          </div>

          {/* Section 3: Documents */}
          <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-green-500">
            <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
              <FileText className="mr-2 text-green-500" /> Hồ sơ nhập học
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Đơn xin nhập học (theo mẫu của trường).</li>
              <li>Học bạ THCS (bản chính).</li>
              <li>Giấy chứng nhận tốt nghiệp THCS tạm thời.</li>
              <li>Bản sao giấy khai sinh hợp lệ.</li>
              <li>Các giấy tờ ưu tiên (nếu có).</li>
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-blue-600 rounded-xl p-8 text-white text-center shadow-lg">
            <h3 className="text-2xl font-bold mb-4">Cần tư vấn thêm?</h3>
            <p className="mb-6 opacity-90">Ban tư vấn tuyển sinh luôn sẵn sàng giải đáp mọi thắc mắc của phụ huynh và học sinh.</p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
               <button className="flex items-center bg-white text-blue-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
                 <Phone size={20} className="mr-2" /> {SCHOOL_PHONE}
               </button>
               <button className="bg-transparent border-2 border-white px-6 py-3 rounded-full font-bold hover:bg-white hover:text-blue-600 transition-colors">
                 Gửi câu hỏi tư vấn
               </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdmissionsPage;
