
export enum PosterStyle {
  TraditionalTet = 'Poster Tết truyền thống',
  Music = 'Poster ca nhạc',
  Corporate = 'Poster sự kiện doanh nghiệp',
  Modern = 'Poster hiện đại',
  Artistic = 'Poster nghệ thuật'
}

export enum ZodiacYear {
  Rat = 'Năm Tý',
  Ox = 'Năm Sửu',
  Tiger = 'Năm Dần',
  Cat = 'Năm Mão',
  Dragon = 'Năm Thìn',
  Snake = 'Năm Tỵ',
  Horse = 'Năm Ngọ',
  Goat = 'Năm Mùi',
  Monkey = 'Năm Thân',
  Rooster = 'Năm Dậu',
  Dog = 'Năm Tuất',
  Pig = 'Năm Hợi'
}

export enum PosterDimension {
  Facebook = 'Poster Facebook (1:1)',
  Story = 'Poster Story (9:16)',
  Print = 'Poster in ấn (4:5)',
  Banner = 'Poster banner (16:9)',
  VerticalAd = 'Poster dọc quảng cáo (2:3)'
}

export interface PosterConfig {
  title: string;
  artist: string;
  time: string;
  location: string;
  slogan: string;
  zodiac: ZodiacYear;
  style: PosterStyle;
  primaryColor: string;
  decorations: string[];
  dimension: PosterDimension;
  syncFace: boolean;
  autoLighting: boolean;
  isPro: boolean;
}

export interface GeneratedPoster {
  id: string;
  url: string;
  prompt: string;
}
