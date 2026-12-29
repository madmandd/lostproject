export const SECTION_ROUTES: Record<string, string> = {
  tires: 'lop-xe',
  autocare: 'cham-soc-xe',
  maintenance: 'bao-duong',
  projects: 'du-an',
  knowledge: 'kien-thuc',
  about: 'gioi-thieu',
  contact: 'lien-he',
  privacy: 'chinh-sach-bao-mat',
  terms: 'dieu-khoan',
};

export const CATEGORY_ROUTES: Record<string, string> = {
  tires: 'lop-xe',
  autocare: 'cham-soc-xe',
  maintenance: 'bao-duong',
  projects: 'du-an',
};

export const SERVICE_ROUTES: Record<string, string> = {
  'detail-wash': 'rua-xe-chi-tiet',
  'interior-care': 've-sinh-noi-that',
  'paint-correction': 'hieu-chinh-son',
  'paint-protection': 'bao-ve-son',
  'wheel-and-tire-care': 'cham-soc-mam-va-lop',
  'engine-oil': 'dau-dong-co',
  filters: 'bo-loc',
  'general-inspection': 'kiem-tra-tong-quat',
};

export function sectionPath(section: string): string {
  return (SECTION_ROUTES[section] ?? section) + '/';
}

export function knowledgeCategoryPath(category: string): string {
  return 'kien-thuc/' + (CATEGORY_ROUTES[category] ?? category) + '/';
}

export function servicePath(group: string, slug: string): string {
  const root = group === 'autocare' ? 'cham-soc-xe' : group === 'maintenance' ? 'bao-duong' : group;
  return root + '/dich-vu/' + (SERVICE_ROUTES[slug] ?? slug) + '/';
}
