import React from 'react';
import { Calendar, MapPin, Users, Music, Trophy, Heart } from 'lucide-react';

interface Activity {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  image: string;
  category: 'Đoàn thể' | 'Văn nghệ' | 'Thể thao' | 'Tình nguyện';
}

const ACTIVITIES: Activity[] = [
  {
    id: '1',
    title: 'Lễ mít tinh chào mừng 26/3',
    date: '26/03/2025',
    location: 'Sân trường',
    description: 'Hoạt động ý nghĩa, thiết thực.',
    image: 'https://scontent.fhan5-7.fna.fbcdn.net/v/t39.30808-6/486700270_122220995030077140_5072765035538454350_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_ohc=34drCTdevQ4Q7kNvwHeTRBu&_nc_oc=AdnlKDFYRT1zC5KBRJIc0isNqyclKP6MIxpb236wUZ7l4fFBuSmD18vxejK2jN5cHSCoG5EUbNMmfvWXZ3k5s2ay&_nc_zt=23&_nc_ht=scontent.fhan5-7.fna&_nc_gid=CTN9H08jtrJ9dG2-Ce-cnw&oh=00_AfpMUSWUEzNtVuBKtwmODChHaxkhTvgsWuR66TotfCUWtQ&oe=69828D99',
    category: 'Đoàn thể'
  },
  {
    id: '2',
    title: 'Giải bóng đá nam học sinh toàn trường',
    date: '7/11/2025 - 20/12/2025',
    location: 'Sân vận động trường',
    description: 'Giải đấu quy tụ 17 đội bóng đến từ các chi đoàn, tranh tài sôi nổi và kịch tính.',
    image: 'https://scontent.fhan5-7.fna.fbcdn.net/v/t39.30808-6/596806092_122260292282077140_2924855489210363342_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=109&ccb=1-7&_nc_sid=833d8c&_nc_ohc=YdyYZiIf1zAQ7kNvwGgDPiH&_nc_oc=Adkd9-0sUtXo8I2YUzTr5tywQvHtWZ6Xdg5xh2n4KzmBhxrsX9xfZFtOlx74UcB9w7gM_jZzDmjg0ejIcP3b04ie&_nc_zt=23&_nc_ht=scontent.fhan5-7.fna&_nc_gid=7NLF5XPuVQ1PEqL1Wu2MTA&oh=00_AfoP1hA2B2-WEO3rwbsFzXw6WOO6Kg2GJXbH0xXdUEd7vQ&oe=6982890D',
    category: 'Thể thao'
  },
  {
    id: '3',
    title: 'Chương trình văn nghệ "Tri ân thầy cô" 20/11',
    date: '20/11/2024',
    location: 'Hội trường lớn',
    description: 'Những lời ca tiếng hát sâu lắng gửi gắm lòng biết ơn đến các thầy cô giáo.',
    image: 'https://scontent.fhan5-3.fna.fbcdn.net/v/t39.30808-6/584300147_1435511798585637_369138178940959347_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=XuUwceQH16UQ7kNvwHH22xF&_nc_oc=AdnaX0Fa9VG3qd22GF-E82BihvP1WO3KClMqOAU68liNVnqGKPT8Yhhg9U7ziLURXsc_DzAfKUxrZBw3CHfl-cP0&_nc_zt=23&_nc_ht=scontent.fhan5-3.fna&_nc_gid=u8FstSbQDEwMAvmuLaMwAg&oh=00_AfpF0MDvWyssnm0XaSaWr6OBchsndBINOW-BVseGFtcNug&oe=6982737C',
    category: 'Văn nghệ'
  },
  {
    id: '4',
    title: 'Chiến dịch "Chủ nhật xanh" - Làm sạch môi trường',
    date: '15/12/2025',
    location: 'Khu vực trường và đường làng',
    description: 'Đoàn viên thanh niên ra quân dọn dẹp vệ sinh, trồng cây xanh tạo cảnh quan.',
    image: 'https://scontent.fhan5-5.fna.fbcdn.net/v/t39.30808-6/612005800_122264334704077140_4771863579717489861_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=f727a1&_nc_ohc=Wj77DipnxGsQ7kNvwFliByW&_nc_oc=AdlyPg8qIokNDBM0BQ7W9eZPIS3r4UugYNgTbDHDwzYkUuQPPehu1ciLzXccvYMSam-B1Z81ccPdbIe9CbocN-qq&_nc_zt=23&_nc_ht=scontent.fhan5-5.fna&_nc_gid=2QL_9pCKGIfazJP1k28MqQ&oh=00_Afq-WLUbvjDoaB-6sfLKV3KTBGdb1kqSgoE1Th7oCzLDrQ&oe=69829490',
    category: 'Tình nguyện'
  },
   {
    id: '5',
    title: 'Cuộc thi "Rung chuông vàng" tìm hiểu kiến thức',
    date: '02/02/2025',
    location: 'Sân trường',
    description: 'Sân chơi trí tuệ bổ ích giúp học sinh ôn luyện kiến thức và rèn luyện kỹ năng.',
    image: 'https://scontent.fhan5-5.fna.fbcdn.net/v/t39.30808-6/478829779_122213224082077140_248515468588386834_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=833d8c&_nc_ohc=u2KkCeB-Q8AQ7kNvwFPLkNF&_nc_oc=AdnKDnGR5KeKpoRCseo3SLtv_sWPk3H229qKWtCkOV2gVHwReZf6xtmS2BVXsV-z39UNk4deSWYWH0_n9n_5mlgh&_nc_zt=23&_nc_ht=scontent.fhan5-5.fna&_nc_gid=v0K0ifDh4zScgaAgrGHO5w&oh=00_Afq-vxU_39Ru68cnAmND_psGhgWPb06y7e4UJBHiS1-YUQ&oe=698286BF',
    category: 'Đoàn thể'
  }
];

const CLUBS = [
    { name: 'CLB Tiếng Anh', icon: Users, desc: 'Giao lưu, rèn luyện kỹ năng ngoại ngữ.' },
    { name: 'CLB Âm Nhạc', icon: Music, desc: 'Nơi thỏa mãn đam mê âm nhạc.' },
    { name: 'CLB Thể Thao', icon: Trophy, desc: 'Rèn luyện sức khỏe và tinh thần đồng đội.' },
    { name: 'Đội Tình nguyện', icon: Heart, desc: 'Lan tỏa yêu thương đến cộng đồng.' },
];

const ActivitiesPage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      {/* Page Header */}
      <div className="bg-blue-900 py-16 text-center text-white">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Hoạt động & Phong trào</h1>
        <p className="text-blue-200 max-w-2xl mx-auto px-4">Năng động - Sáng tạo - Đoàn kết</p>
      </div>

      <div className="container mx-auto px-4 mt-12 space-y-16">
        
        {/* Intro */}
        <section className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Môi trường rèn luyện toàn diện</h2>
            <p className="text-gray-600 leading-relaxed">
                Tại Trường THPT Lý Chính Thắng, bên cạnh việc học tập văn hóa, nhà trường luôn chú trọng tổ chức các hoạt động ngoại khóa, phong trào đoàn thể nhằm tạo sân chơi bổ ích, giúp học sinh phát triển kỹ năng mềm và hoàn thiện nhân cách.
            </p>
        </section>

        {/* Featured Activities Grid */}
        <section>
             <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-blue-900 border-l-4 border-yellow-500 pl-4">Hoạt động tiêu biểu</h2>
             </div>
             
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {ACTIVITIES.map((activity) => (
                     <div key={activity.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
                         <div className="h-56 overflow-hidden relative">
                             <img src={activity.image} alt={activity.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                             <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded text-xs font-bold text-blue-800 shadow">
                                 {activity.category}
                             </div>
                         </div>
                         <div className="p-6">
                             <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">{activity.title}</h3>
                             <div className="flex items-center text-sm text-gray-500 mb-2">
                                 <Calendar size={14} className="mr-2" /> {activity.date}
                             </div>
                             <div className="flex items-center text-sm text-gray-500 mb-4">
                                 <MapPin size={14} className="mr-2" /> {activity.location}
                             </div>
                             <p className="text-gray-600 text-sm line-clamp-3 mb-4">{activity.description}</p>
                             <button className="text-blue-600 font-semibold text-sm hover:underline">Xem hình ảnh &rarr;</button>
                         </div>
                     </div>
                 ))}
             </div>
        </section>

        {/* Clubs Section */}
        <section className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-200">
             <h2 className="text-2xl font-bold text-center text-blue-900 mb-10">Câu Lạc Bộ & Đội Nhóm</h2>
             <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                 {CLUBS.map((club, index) => (
                     <div key={index} className="text-center p-6 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer group">
                         <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
                             <club.icon size={28} className="text-blue-600" />
                         </div>
                         <h3 className="font-bold text-lg text-gray-800 mb-2">{club.name}</h3>
                         <p className="text-sm text-gray-500">{club.desc}</p>
                     </div>
                 ))}
             </div>
        </section>
      </div>
    </div>
  );
};

export default ActivitiesPage;