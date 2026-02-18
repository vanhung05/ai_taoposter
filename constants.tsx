
import { ZodiacYear, PosterStyle } from './types';

export const ZODIAC_OPTIONS = Object.values(ZodiacYear);
export const STYLE_OPTIONS = Object.values(PosterStyle);

export const DECORATION_OPTIONS = [
  { id: 'apricot', label: 'Hoa mai / hoa đào' },
  { id: 'fireworks', label: 'Pháo hoa' },
  { id: 'lucky_money', label: 'Bao lì xì' },
  { id: 'gold_coins', label: 'Xu vàng' },
  { id: 'lanterns', label: 'Đèn lồng' },
  { id: 'stage_smoke', label: 'Khói, ánh sáng sân khấu' },
  { id: 'metallic', label: 'Hiệu ứng ánh kim' }
];

export const COLOR_OPTIONS = [
  { name: 'Đỏ Tết', value: '#EE2B2E' },
  { name: 'Vàng may mắn', value: '#FFD700' },
  { name: 'Xanh hiện đại', value: '#0055A4' },
  { name: 'Tùy chỉnh', value: 'custom' }
];

export const DIMENSION_MAP: Record<string, string> = {
  'Poster Facebook (1:1)': '1:1',
  'Poster Story (9:16)': '9:16',
  'Poster in ấn (4:5)': '3:4',
  'Poster banner (16:9)': '16:9',
  'Poster dọc quảng cáo (2:3)': '3:4'
};
