import type { GalleryAsset } from '@/types/service.types';

export function groupAssetsByCategory(
  assets: GalleryAsset[],
): Record<string, GalleryAsset[]> {
  return assets.reduce<Record<string, GalleryAsset[]>>((acc, item) => {
    const key = item.category ?? 'General';
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(item);
    return acc;
  }, {});
}
