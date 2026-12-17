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

export interface OpeningHourSlot {
  readonly day: string;
  readonly midday?: string;
  readonly evening?: string;
  readonly closed?: boolean;
}

export interface MenuCategoryMeta {
  readonly id: MenuCategoryId;
  readonly label: string;
  readonly shortLabel: string;
  readonly subtitle: string;
}

export interface MenuItem {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly category: MenuCategoryId;
  readonly imageId?: string;
  readonly imageNote?: string;
  readonly description?: string;
  readonly composition?: readonly { readonly label: string; readonly value: string }[];
  readonly priceCents: number;
  readonly allergens?: readonly string[];
  readonly isFeatured?: boolean;
  readonly isVegetarian?: boolean;
  readonly availabilityNote?: string;
  readonly availability: 'available' | 'pending-validation';
}

export interface RestaurantInfo {
  readonly name: string;
  readonly subtitle: string;
  readonly city: string;
  readonly foundersStory: string;
  readonly address: string;
  readonly streetAddress: string;
  readonly postalCode: string;
  readonly mapsUrl: string;
  readonly hours: readonly OpeningHourSlot[];
  readonly deliveryTerms: string;
  readonly phone: string;
  readonly phoneHref: string;
  readonly email: string;
  readonly socialLinks: {
    readonly instagram: string;
  };
  readonly reservationPolicyTitle: string;
  readonly reservationPolicy: string;
  readonly verifiedAt: string;
}

export interface MediaItem {
  readonly id: string;
  readonly type: 'video' | 'news';
  readonly title: string;
  readonly summary: string;
  readonly duration?: string;
  readonly sourceUrl: string;
  readonly imageId: string;
  readonly publishedAt?: string;
}
