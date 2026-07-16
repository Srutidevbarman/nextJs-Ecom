import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm"
        >
          {/* Image */}
          <div className="flex h-64 items-center justify-center bg-muted p-5">
            <Skeleton className="h-full w-full rounded-lg" />
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col space-y-4 p-5">
            {/* Category */}
            <Skeleton className="h-6 w-24 rounded-full" />

            {/* Title */}
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-3/4" />

            {/* Description */}
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-2/3" />

            {/* Rating & Price */}
            <div className="flex items-center justify-between pt-2">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-7 w-20" />
            </div>

            {/* Button */}
            <Skeleton className="mt-auto h-11 w-full rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Loading;
