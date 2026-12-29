export const knowledgeCategories = {
  tires: {
    label: 'Lốp xe',
    title: 'Lốp xe',
    description: 'Chọn lốp, thông số, tình trạng, áp suất, an toàn và fitment.',
    groups: [
      { id: 'selection', label: 'Chọn mua & so sánh', description: 'Chọn thương hiệu, mã sản phẩm và giá trị sử dụng.' },
      { id: 'specifications', label: 'Thông số & tiêu chuẩn', description: 'Kích thước, tải trọng, tốc độ, mã DOT và homologation.' },
      { id: 'manufacturing', label: 'Cấu tạo & công nghệ chế tạo', description: 'Vật liệu, phối trộn cao su, lớp bố/đai, tạo hình, lưu hóa và kiểm định.' },
      { id: 'condition', label: 'Độ mòn & sửa chữa', description: 'Đo gai, lão hóa, hư hỏng và giới hạn sửa lốp.' },
      { id: 'tire-maintenance', label: 'Đảo lốp & bảo dưỡng', description: 'Chu kỳ đảo lốp, kiểu đảo, kiểm tra mòn lệch và thay thế theo cặp.' },
      { id: 'pressure', label: 'Áp suất & TPMS', description: 'Áp suất nguội, tải trọng và giám sát áp suất.' },
      { id: 'performance', label: 'An toàn & hiệu năng', description: 'Phanh ướt, aquaplaning, độ bám và độ ồn.' },
      { id: 'fitment', label: 'Mâm & fitment', description: 'Kích thước bánh, offset, độ rộng và khoảng hở.' },
    ],
  },
  maintenance: {
    label: 'Bảo dưỡng & kỹ thuật',
    title: 'Bảo dưỡng & kỹ thuật',
    description: 'Dầu, chất lỏng, động cơ, phanh, truyền động và chẩn đoán.',
    groups: [
      { id: 'engine-oil', label: 'Dầu động cơ', description: 'SAE, API, ACEA, phê duyệt OEM và chu kỳ bảo dưỡng.' },
      { id: 'brake-fluid', label: 'Dầu phanh & hệ thống phanh', description: 'DOT, độ nhớt, ABS/ESC và kiểm tra an toàn.' },
      { id: 'coolant', label: 'Nước làm mát', description: 'Tiêu chuẩn coolant, tương thích, quá nhiệt và rò rỉ.' },
      { id: 'engine', label: 'Động cơ & lọc', description: 'Hao dầu, PCV, lọc, cảnh báo và tình trạng động cơ.' },
      { id: 'transmission', label: 'Hộp số & truyền động', description: 'ATF, CVT, DCT và lịch bảo dưỡng đúng loại.' },
      { id: 'electrical', label: 'Điện & ắc quy', description: 'Ắc quy, sạc, cảm biến và hệ thống điện.' },
      { id: 'diagnostics', label: 'Chẩn đoán & dấu hiệu lỗi', description: 'Triệu chứng, dữ liệu đo và thứ tự kiểm tra.' },
      { id: 'performance', label: 'Hiệu năng & nâng cấp động cơ', description: 'Đo công suất, mô-men xoắn, ECU, tăng áp và kiểm chứng nâng cấp.' },
      { id: 'exhaust', label: 'Hệ thống xả & khí thải', description: 'Cổ góp, bộ xúc tác, cảm biến, bầu cộng hưởng, giảm thanh và kiểm định.' },
    ],
  },
  autocare: {
    label: 'Chăm sóc xe',
    title: 'Chăm sóc xe',
    description: 'Rửa xe, nội thất, sơn, bảo vệ bề mặt và vật liệu.',
    groups: [
      { id: 'washing', label: 'Rửa xe & vệ sinh', description: 'Hóa chất, quy trình và điểm cần tránh.' },
      { id: 'interior', label: 'Nội thất & vật liệu', description: 'Da, nỉ, nhựa, kính và màn hình.' },
      { id: 'paint', label: 'Sơn & hiệu chỉnh', description: 'Độ dày sơn, đánh bóng và giới hạn hiệu chỉnh.' },
      { id: 'protection', label: 'Bảo vệ bề mặt', description: 'Ceramic, PPF và chăm sóc sau thi công.' },
      { id: 'wheels', label: 'Mâm & ngoại thất', description: 'Làm sạch bánh xe và bề mặt ngoại thất.' },
    ],
  },
  projects: {
    label: 'Dự án & trải nghiệm',
    title: 'Dự án & trải nghiệm',
    description: 'Nhật ký, quá trình thực hiện và trải nghiệm có bằng chứng thực tế.',
    groups: [
      { id: 'build', label: 'Dự án & nâng cấp', description: 'Cấu hình, mục tiêu, phạm vi và kết quả.' },
      { id: 'journal', label: 'Nhật ký sử dụng', description: 'Quan sát thực tế theo thời gian.' },
      { id: 'testing', label: 'Thử nghiệm & đo đạc', description: 'Phương pháp, điều kiện và dữ liệu đo.' },
    ],
  },
} as const;

export type KnowledgeCategory = keyof typeof knowledgeCategories;

export const knowledgeCategoryKeys = Object.keys(knowledgeCategories) as KnowledgeCategory[];

export function getTopicGroupLabel(category: string, groupId: string) {
  const info = knowledgeCategories[category as KnowledgeCategory];
  return info?.groups.find((group) => group.id === groupId)?.label ?? 'Chủ đề khác';
}

export function getKnowledgeCategoryLabel(category: string) {
  return knowledgeCategories[category as KnowledgeCategory]?.label ?? category;
}
