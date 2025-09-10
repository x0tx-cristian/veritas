
import { Card, CardContent, CardFooter, CardHeader } from '../../../components/ui/card';
import { Skeleton } from '../../../components/ui/skeleton';

export const NewsCardSkeleton = () => {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <Skeleton className="h-5 w-full mb-2" />
        <Skeleton className="h-5 w-3/4" />
      </CardHeader>
      <CardContent className="flex-grow">
        <Skeleton className="h-4 w-full mb-1" />
        <Skeleton className="h-4 w-full mb-1" />
        <Skeleton className="h-4 w-5/6" />
      </CardContent>
      <CardFooter>
        <Skeleton className="h-4 w-1/3" />
      </CardFooter>
    </Card>
  );
};