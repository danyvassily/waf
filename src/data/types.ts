export type MenuCategoryId =
  | 'plats-traditionnels'
  | 'entrees'
  | 'accompagnements'
  | 'sauces'
  | 'menu-enfant'
  | 'plats-vegetariens'
  | 'salades'
  | 'desserts'
  | 'boissons'
  | 'bubble-teas';

export type AssetRightsStatus =
  | 'pending-owner-approval'
  | 'approved-public'
  | 'restricted';

export interface Asset {
  readonly id: string;
  readonly uri: string;
  readonly alt: string;
  readonly rightsStatus: AssetRightsStatus;
  readonly dimensions: {
    readonly width: number;
    readonly height: number;
  };
}

export interface MenuItem {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly category: MenuCategoryId;
  readonly imageId?: string;
  readonly description?: string;
  readonly priceCents?: number;
  readonly allergens?: readonly string[];
  readonly availability: 'available' | 'pending-validation';
}

export interface RestaurantInfo {
  readonly name: string;
  readonly foundersStory: string;
  readonly address?: string;
  readonly hours?: readonly string[];
  readonly phone?: string;
  readonly email?: string;
  readonly socialLinks: {
    readonly instagram: string;
  };
  readonly reservationPolicy?: string;
  readonly verifiedAt?: string;
}

export interface MediaItem {
  readonly id: string;
  readonly type: 'video' | 'news';
  readonly title: string;
  readonly sourceUrl?: string;
  readonly imageId?: string;
  readonly publishedAt?: string;
}
