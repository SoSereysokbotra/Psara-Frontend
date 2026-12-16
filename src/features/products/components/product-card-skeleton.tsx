import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  Skeleton,
} from "@/components/ui";

export function ProductCardSkeleton() {
  return (
    <Card className="flex h-full flex-col">
      <CardContent className="pt-5">
        <Skeleton className="aspect-square w-full" />
      </CardContent>
      <CardHeader className="border-t border-border">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/3" />
      </CardHeader>
      <CardFooter className="mt-auto">
        <Skeleton className="h-4 w-16" />
      </CardFooter>
    </Card>
  );
}

export interface ProductGridSkeletonProps {
  count: number;
}

export function ProductGridSkeleton({ count }: ProductGridSkeletonProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}
