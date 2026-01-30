import React from 'react';
import { LEADERSHIP } from '../constants';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      {/* Page Header */}
      <div className="bg-blue-900 py-16 text-center text-white">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Giới thiệu chung</h1>
        <p className="text-blue-200 max-w-2xl mx-auto px-4">Lịch sử - Sứ mệnh - Đội ngũ lãnh đạo</p>
      </div>

      <div className="container mx-auto px-4 mt-12 space-y-16">
        {/* History Section */}
        <section className="bg-white p-8 md:p-12 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-blue-900 mb-6 border-l-4 border-yellow-500 pl-4">Lịch sử hình thành</h2>
          <div className="prose max-w-none text-gray-700">
            <p className="mb-4">
              Trường THPT Lý Chính Thắng (tiền thân là phân hiệu 2 của trường THPT Lê Hữu Trác), đóng trên địa bàn thôn Bình Hòa, xã Sơn Tiến, tỉnh Hà Tĩnh. Tháng 09 năm 1989, Ủy ban nhân dân tỉnh Nghệ Tĩnh quyết định thành lập Trường THPT Lê Hữu Trác II.
            </p>
            <p>
              Từ những ngày đầu cơ sở vật chất còn thiếu thốn, đến nay trường đã có hệ thống phòng học kiên cố, 
              các phòng chức năng hiện đại, thư viện chuẩn và khuôn viên xanh - sạch - đẹp, đáp ứng nhu cầu dạy và học trong thời kỳ mới.
            </p>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="grid md:grid-cols-2 gap-8">
          <div className="bg-blue-800 text-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <span className="bg-yellow-500 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-blue-900 font-bold">1</span>
              Tầm nhìn
            </h3>
            <p className="opacity-90">
              Trở thành trường THPT chất lượng cao, tiên phong trong đổi mới phương pháp dạy học và ứng dụng công nghệ thông tin.
              Là nơi học sinh được phát triển toàn diện về Đức - Trí - Thể - Mỹ.
            </p>
          </div>
          <div className="bg-white text-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200">
            <h3 className="text-xl font-bold mb-4 flex items-center text-blue-900">
              <span className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-blue-600 font-bold">2</span>
              Sứ mệnh
            </h3>
            <p className="text-gray-600">
              Kiến tạo môi trường giáo dục hạnh phúc, nơi mỗi học sinh đều được tôn trọng và khơi dậy tiềm năng.
              Đào tạo nên những công dân có trách nhiệm, có tư duy toàn cầu và giữ gìn bản sắc văn hóa dân tộc.
            </p>
          </div>
        </section>

        {/* Leadership */}
        <section>
          <h2 className="text-2xl font-bold text-center text-blue-900 mb-10">Ban Giám Hiệu</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {LEADERSHIP.map((teacher) => (
              <div key={teacher.id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{teacher.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{teacher.position}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
