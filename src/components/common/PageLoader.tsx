import { brandAssets } from '@/config/assetConfig';

interface PageLoaderProps {
  message?: string;
}

export function PageLoader({ message = 'Loading...' }: PageLoaderProps) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 py-12 text-center">
      <div className="clay-surface flex h-16 w-16 items-center justify-center rounded-full p-2">
        <img
          src={brandAssets.sktLogo}
          alt="Neyveli SKT Logo"
          className="h-full w-full object-contain"
        />
      </div>
      <p className="text-sm font-medium text-brand-slate">{message}</p>
    </div>
  );
}
