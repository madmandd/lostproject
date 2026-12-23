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

export const domains = [
  { number:'01', title:'Lốp xe', english:'TIRES', description:'Tư vấn, cung cấp và tìm hiểu những dòng lốp phù hợp với chiếc xe và nhu cầu sử dụng.', image:'https://images.unsplash.com/photo-1763584357116-31a7d0bf389d?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=78&w=1200', alt:'Cận cảnh bề mặt gai lốp ô tô', href:'/tires/' },
  { number:'02', title:'Chăm sóc xe', english:'AUTOCARE', description:'Rửa xe chi tiết, vệ sinh nội thất, hiệu chỉnh sơn và chăm sóc bề mặt.', image:'https://images.unsplash.com/photo-1769641156620-48f014424c4f?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=78&w=1200', alt:'Quy trình chăm sóc và làm sạch bề mặt xe', href:'/autocare/' },
  { number:'03', title:'Bảo dưỡng nhanh', english:'MAINTENANCE', description:'Dầu, lọc, kiểm tra cơ bản và những hạng mục bảo dưỡng thiết yếu.', image:'https://images.unsplash.com/photo-1771340742493-52fbd5476ccb?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=78&w=1200', alt:'Thao tác bảo dưỡng dầu động cơ trong gara', href:'/maintenance/' },
  { number:'04', title:'Dự án & trải nghiệm', english:'PROJECTS', description:'Nhật ký xe, hành trình nâng cấp và những trải nghiệm được ghi lại thực tế.', image:'https://images.unsplash.com/photo-1792793178803-455e5a544867?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=78&w=1200', alt:'Xe đang được kiểm tra trong xưởng dịch vụ ô tô', href:'/projects/' },
];

export const brands = ['MICHELIN','BRIDGESTONE','CONTINENTAL','GOODYEAR','PIRELLI','HANKOOK','YOKOHAMA','DUNLOP'];

export const services = [
  { category:'AUTOCARE', title:'Rửa xe chi tiết', description:'Làm sạch ngoại thất theo quy trình, chú ý các khu vực dễ tích tụ bụi bẩn.', image:'https://images.unsplash.com/photo-1769641156620-48f014424c4f?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=78&w=900', alt:'Kỹ thuật viên vệ sinh bề mặt xe', href:'/autocare/' },
  { category:'AUTOCARE', title:'Vệ sinh nội thất', description:'Chăm sóc bề mặt, ghế, thảm và những khu vực tiếp xúc thường xuyên.', image:'https://images.unsplash.com/photo-1771491237209-b89bc7290588?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=78&w=900', alt:'Vệ sinh chi tiết bảng điều khiển nội thất ô tô', href:'/autocare/' },
  { category:'AUTOCARE', title:'Hiệu chỉnh sơn', description:'Đánh giá bề mặt trước khi lựa chọn phương án xử lý phù hợp.', image:'https://images.unsplash.com/photo-1795165315793-854d5acb90c7?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=78&w=900', alt:'Máy đánh bóng bề mặt sơn xe', href:'/autocare/' },
  { category:'MAINTENANCE', title:'Dầu & bộ lọc', description:'Tìm hiểu các hạng mục dầu động cơ và lọc cần kiểm tra định kỳ.', image:'https://images.unsplash.com/photo-1771340742493-52fbd5476ccb?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=78&w=900', alt:'Dầu động cơ được châm vào xe', href:'/maintenance/' },
];

export const articles = [
  { category:'LỐP XE', title:'Đừng chọn lốp chỉ vì thương hiệu', summary:'Một thương hiệu có nhiều dòng lốp với mục tiêu khác nhau. Cấu hình mới là điều cần kiểm tra.', date:'Kiến thức nền tảng', image:'https://images.unsplash.com/photo-1763584357116-31a7d0bf389d?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=78&w=900', alt:'Cấu trúc gai lốp xe ô tô', href:'/bai-viet/dung-chon-lop-chi-vi-thuong-hieu/' },
  { category:'CHĂM SÓC XE', title:'Đánh bóng sơn: hiểu đúng trước khi làm', summary:'Phân biệt làm sạch, che phủ và hiệu chỉnh khuyết điểm trên bề mặt sơn.', date:'Chuyên đề Autocare', image:'https://images.unsplash.com/photo-1795165315793-854d5acb90c7?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=78&w=900', alt:'Quy trình đánh bóng sơn xe', href:'/autocare/' },
  { category:'BẢO DƯỠNG', title:'Bảo dưỡng nhanh không có nghĩa là làm qua loa', summary:'Một lần kiểm tra tốt cần đúng hạng mục, đúng thông số và ghi nhận rõ ràng.', date:'Chuyên đề Maintenance', image:'https://images.unsplash.com/photo-1792793178803-455e5a544867?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=78&w=900', alt:'Kỹ thuật viên làm việc trong gara', href:'/maintenance/' },
];
