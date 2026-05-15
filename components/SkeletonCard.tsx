'use client';

export function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/3] bg-gray-200 mb-2" />
      <div className="py-2">
        <div className="h-3 w-24 bg-gray-200 mb-1" />
        <div className="flex items-center justify-between">
          <div className="h-2 w-16 bg-gray-200" />
          <div className="h-2 w-8 bg-gray-200" />
        </div>
      </div>
    </div>
  );
}
