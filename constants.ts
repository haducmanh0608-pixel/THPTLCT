import { NavItem, NewsItem, Teacher } from './types';

export const SCHOOL_NAME = "Trường THPT Lý Chính Thắng";
export const SCHOOL_ADDRESS = "Xã Sơn Tiến, tỉnh Hà Tĩnh";
export const SCHOOL_PHONE = "02393.500.337";
export const SCHOOL_EMAIL = "thptlychinhthang.ht@gmail.com";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Trang chủ', path: '/' },
  { label: 'Giới thiệu', path: '/gioi-thieu' },
  { label: 'Tin tức', path: '/tin-tuc' },
  { label: 'Tuyển sinh', path: '/tuyen-sinh' },
  { label: 'Hoạt động', path: '/hoat-dong' },
  { label: 'Liên hệ', path: '/lien-he' },
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Lễ khai giảng năm học mới 2024 - 2025',
    summary: 'Không khí hân hoan của thầy và trò trường THPT Lý Chính Thắng trong ngày hội đến trường.',
    date: '05/09/2025',
    category: 'Tin nhà trường',
    image: 'https://scontent.fhan5-3.fna.fbcdn.net/v/t39.30808-6/492469103_1252916736845145_2723724584369174017_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=g9F9KZA4DS4Q7kNvwHGMKlj&_nc_oc=Adl_zAF2rDNuOZgx6OeGpydQsZD0dBpKgnTsY-m8KdOVImztzEi1XEb0nhY2FTVYTP9RgpdoHKQ0u48dE6SpmBFA&_nc_zt=23&_nc_ht=scontent.fhan5-3.fna&_nc_gid=utTjzCTirTn4dFBmyeQwAA&oh=00_AfrZfVLXos7B4P6ty6KRPMTtvni50nTo7TOob1ws_Tcb1A&oe=69828BFB'
  },
  {
    id: '2',
    title: 'Thông báo kế hoạch thi học kỳ 1',
    summary: 'Nhà trường thông báo lịch thi chi tiết cho các khối 10, 11, 12.',
    date: '15/12/2025',
    category: 'Thông báo',
    image: 'https://cdn.luatvietnam.vn/uploaded/Images/Original/2020/04/22/mau-thong-bao_2204184241.png'
  },
  {
    id: '3',
    title: 'Hội thi văn nghệ chào mừng ngày Nhà giáo Việt Nam 20/11',
    summary: 'Sôi nổi các tiết mục văn nghệ tri ân thầy cô giáo.',
    date: '20/11/2025',
    category: 'Hoạt động',
    image: 'https://scontent.fhan5-3.fna.fbcdn.net/v/t39.30808-6/584300147_1435511798585637_369138178940959347_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=XuUwceQH16UQ7kNvwHH22xF&_nc_oc=AdnaX0Fa9VG3qd22GF-E82BihvP1WO3KClMqOAU68liNVnqGKPT8Yhhg9U7ziLURXsc_DzAfKUxrZBw3CHfl-cP0&_nc_zt=23&_nc_ht=scontent.fhan5-3.fna&_nc_gid=u8FstSbQDEwMAvmuLaMwAg&oh=00_AfpF0MDvWyssnm0XaSaWr6OBchsndBINOW-BVseGFtcNug&oe=6982737C'
  }
];

export const LEADERSHIP: Teacher[] = [
  {
    id: '1',
    name: 'Thầy Đoàn Trọng Bình',
    position: 'Hiệu trưởng',
  },
  {
    id: '2',
    name: 'Cô Cao Thị Thu Hà',
    position: 'Phó Hiệu trưởng',
  },
    {
    id: '3',
    name: 'Thầy Nguyễn Thành Lương',
    position: 'Phó Hiệu trưởng',
  },
    {
    id: '4',
    name: 'Thầy Ngô Đức Thịnh',
    position: 'Phó Hiệu trưởng',
  },
];

// Context for the AI Chatbot
export const AI_SYSTEM_INSTRUCTION = `
Bạn là Trợ lý ảo AI của Trường THPT Lý Chính Thắng. Nhiệm vụ của bạn là hỗ trợ học sinh, phụ huynh và khách truy cập website.
Hãy trả lời lịch sự, ngắn gọn, chính xác và sử dụng Tiếng Việt chuẩn mực, thân thiện.

Thông tin về trường để bạn trả lời:
- Tên trường: Trường THPT Lý Chính Thắng.
- Địa chỉ: Xã Sơn Tiến, tỉnh Hà Tĩnh.
- Số điện thoại: 02393.500.337.
- Email:thptlychinhthang.ht@gmail.com
- Lịch sử: Thành lập năm 1989, là ngôi trường có bề dày thành tích tại địa phương.
- Sứ mệnh: Đào tạo công dân toàn cầu, giàu tri thức và nhân cách.
- Hiệu trưởng: Thầy Đoàn Trọng Bình.
- Phó Hiệu trưởng: Cô Cao Thị Thu Hà.
- Phó Hiệu Trưởng:Thầy Nguyễn Thành Lương.
- Phó Hiệu Trưởng:Thầy Ngô Đức Thịnh.

Tuyển sinh lớp 10 năm học 2025-2026:
- Chỉ tiêu: 250 học sinh (6 lớp).
- Phương thức: Xét tuyển dựa trên kết quả thi vào lớp 10 của Sở GD&ĐT.
- Thời gian nộp hồ sơ: Từ 01/06/2025 đến 15/06/2025.

Thời khóa biểu:
- Sáng: 7h00 - 11h30 (Khối 11, 12).
- Chiều: 13h30 - 17h00 (Khối 10).

Nội quy cơ bản:
- Học sinh phải mặc đồng phục (áo trắng, quần xanh đen/váy) khi đến trường.
- Không sử dụng điện thoại trong giờ học khi chưa được phép.
- Lễ phép với thầy cô, hòa nhã với bạn bè.

Nếu câu hỏi không nằm trong thông tin này, hãy lịch sự đề nghị người dùng liên hệ qua hotline hoặc fanpage của trường.
`;
