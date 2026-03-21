const NewsCardSkeleton = () => {
  return (
    <div className="news-card overflow-hidden">
      <div className="h-44 bg-muted animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="h-4 w-20 bg-muted rounded-full animate-pulse" />
        <div className="h-5 w-3/4 bg-muted rounded animate-pulse" />
        <div className="space-y-2">
          <div className="h-3.5 w-full bg-muted rounded animate-pulse" />
          <div className="h-3.5 w-5/6 bg-muted rounded animate-pulse" />
          <div className="h-3.5 w-2/3 bg-muted rounded animate-pulse" />
        </div>
        <div className="h-3 w-32 bg-muted rounded animate-pulse" />
        <div className="flex gap-2 pt-1">
          <div className="h-8 w-24 bg-muted rounded-md animate-pulse" />
          <div className="h-8 w-24 bg-muted rounded-lg animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default NewsCardSkeleton;
