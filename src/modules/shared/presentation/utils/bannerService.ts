const API_BASE =
  process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v2';

export interface BannerText {
  text?: string | null;
  isActive?: boolean;
}

export type BannerType = 'public' | 'user' | 'alert' | 'permanent';

export interface BannerResponse {
  bannerId: string;
  type: BannerType;
  isActive: boolean;
  textsInfo: BannerText[];
  color?: string | null;
  updatedAt: string;
}

export const bannerService = {
  async getPublicBanner(): Promise<BannerResponse | null> {
    try {
      const response = await fetch(`${API_BASE}/banners`);
      if (!response.ok) return null;

      const banners: BannerResponse[] = await response.json();
      // Active Public
      return banners.find((b) => b.type === 'public' && b.isActive) || null;
    } catch (error) {
      console.error('Error fetching public banner:', error);
      return null;
    }
  },

  async getUserBanner(): Promise<BannerResponse | null> {
    try {
      const response = await fetch(`${API_BASE}/banners`);
      if (!response.ok) return null;

      const banners: BannerResponse[] = await response.json();
      // Active User
      return banners.find((b) => b.type === 'user' && b.isActive) || null;
    } catch (error) {
      console.error('Error fetching user banner:', error);
      return null;
    }
  },

  async getPermanentBanner(): Promise<BannerResponse | null> {
    try {
      const response = await fetch(`${API_BASE}/banners`);
      if (!response.ok) return null;

      const banners: BannerResponse[] = await response.json();
      // Active Permanent
      return banners.find((b) => b.type === 'permanent' && b.isActive) || null;
    } catch (error) {
      console.error('Error fetching permanent banner:', error);
      return null;
    }
  },

  async getActiveBanners(): Promise<BannerResponse[]> {
    try {
      const response = await fetch(`${API_BASE}/banners`);
      if (!response.ok) return [];

      const banners: BannerResponse[] = await response.json();
      return banners.filter((b) => b.isActive);
    } catch (error) {
      console.error('Error fetching active banners:', error);
      return [];
    }
  },
};
