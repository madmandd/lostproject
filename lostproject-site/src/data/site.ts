export const brand = {
  name: 'LostProject',
  descriptor: 'TIRES / AUTOCARE / MAINTENANCE / PROJECTS',
  slogan: 'Những điều chưa từng làm. Làm tới nơi tới chốn.',
  description: 'Không chỉ nói về ô tô. Đây là nơi để tìm hiểu, chăm sóc, bảo dưỡng và thực hiện những dự án thực tế xoay quanh đam mê xe.',
};

export const navigation = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Lốp xe', href: '/tires/' },
  { label: 'Chăm sóc xe', href: '/autocare/' },
  { label: 'Bảo dưỡng nhanh', href: '/maintenance/' },
  { label: 'Dự án', href: '/projects/' },
  { label: 'Kiến thức', href: '/knowledge/' },
  { label: 'Liên hệ', href: '/contact/' },
];

export const articleCategoryLabels = {
  tires: 'LỐP XE',
  autocare: 'CHĂM SÓC XE',
  maintenance: 'BẢO DƯỠNG & KỸ THUẬT',
  projects: 'DỰ ÁN',
};

export const domains = [
  { number:'01', title:'Lốp xe', english:'TIRES', description:'Tư vấn, cung cấp và tìm hiểu những dòng lốp phù hợp với chiếc xe và nhu cầu sử dụng.', image:'assets/images/tires/tires-tread.webp', alt:'Cận cảnh bề mặt gai lốp ô tô', href:'/tires/' },
  { number:'02', title:'Chăm sóc xe', english:'AUTOCARE', description:'Rửa xe chi tiết, vệ sinh nội thất, hiệu chỉnh sơn và chăm sóc bề mặt.', image:'assets/images/autocare/autocare-exterior-wash.webp', alt:'Quy trình chăm sóc và làm sạch bề mặt xe', href:'/autocare/' },
  { number:'03', title:'Bảo dưỡng nhanh', english:'MAINTENANCE', description:'Dầu, lọc, kiểm tra cơ bản và những hạng mục bảo dưỡng thiết yếu.', image:'assets/images/maintenance/maintenance-oil-change.webp', alt:'Thao tác bảo dưỡng dầu động cơ trong gara', href:'/maintenance/services/engine-oil/' },
  { number:'04', title:'Dự án & trải nghiệm', english:'PROJECTS', description:'Nhật ký xe, hành trình nâng cấp và những trải nghiệm được ghi lại thực tế.', image:'assets/images/projects/projects-night-drive.webp', alt:'Vệt sáng xe trên cung đường đô thị ban đêm', href:'/projects/' },
];

export const brands = ['MICHELIN','BRIDGESTONE','CONTINENTAL','GOODYEAR','PIRELLI','HANKOOK','KUMHO','YOKOHAMA'];

export const services = [
  { category:'AUTOCARE', title:'Rửa xe chi tiết', description:'Làm sạch ngoại thất theo quy trình, chú ý các khu vực dễ tích tụ bụi bẩn.', image:'assets/images/autocare/autocare-exterior-wash.webp', alt:'Xe được phủ bọt trong quy trình rửa', href:'/autocare/services/detail-wash/' },
  { category:'AUTOCARE', title:'Vệ sinh nội thất', description:'Chăm sóc bề mặt ghế và những khu vực tiếp xúc thường xuyên.', image:'assets/images/autocare/autocare-interior-seat.webp', alt:'Vệ sinh ghế ô tô bằng khăn chuyên dụng', href:'/autocare/services/interior-care/' },
  { category:'AUTOCARE', title:'Hiệu chỉnh sơn', description:'Đánh giá bề mặt trước khi lựa chọn phương án xử lý phù hợp.', image:'assets/images/autocare/autocare-paint-correction.webp', alt:'Máy đánh bóng bề mặt sơn xe', href:'/autocare/services/paint-correction/' },
  { category:'MAINTENANCE', title:'Dầu & bộ lọc', description:'Tìm hiểu các hạng mục dầu động cơ và lọc cần kiểm tra định kỳ.', image:'assets/images/maintenance/maintenance-oil-change.webp', alt:'Dầu động cơ được châm vào xe', href:'/maintenance/' },
];
