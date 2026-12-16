import { Card, Skeleton } from "@/components/ui";

export function StoreCardSkeleton() {
  return (
    <Card className="flex items-center gap-3 p-4">
      <Skeleton className="h-12 w-12 shrink-0" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </Card>
  );
}

export interface StoreGridSkeletonProps {
  count: number;
}

export function StoreGridSkeleton({ count }: StoreGridSkeletonProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }, (_, index) => (
        <StoreCardSkeleton key={index} />
      ))}
    </div>
  );
}
