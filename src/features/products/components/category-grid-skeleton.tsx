import { Card, Skeleton } from "@/components/ui";

export interface CategoryGridSkeletonProps {
  count: number;
}

export function CategoryGridSkeleton({ count }: CategoryGridSkeletonProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {Array.from({ length: count }, (_, index) => (
        <Card key={index} className="flex flex-col gap-2 px-4 py-4">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-1/3" />
        </Card>
      ))}
    </div>
  );
}
