import Skeleton from './Skeleton';

export const TableSkeleton = ({ rows = 5, columns = 4 }) => {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <Skeleton variant="title" className="h-6" />
      </div>
      <div className="p-4">
        <div className="space-y-3">
          {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className="flex space-x-4">
              {Array.from({ length: columns }).map((_, j) => (
                <Skeleton key={j} className="flex-1 h-4" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const CardSkeleton = ({ count = 3 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white shadow rounded-lg p-6">
          <Skeleton variant="text" className="h-4 w-24 mb-4" />
          <Skeleton variant="title" className="h-8 w-32 mb-2" />
          <Skeleton variant="text" className="h-3 w-40" />
        </div>
      ))}
    </div>
  );
};

export const DashboardSkeleton = () => {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton variant="title" className="h-8 w-48 mb-2" />
        <Skeleton variant="text" className="h-4 w-64" />
      </div>
      <CardSkeleton count={4} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <Skeleton variant="title" className="h-6 w-40 mb-4" />
          <Skeleton variant="card" className="h-64" />
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <Skeleton variant="title" className="h-6 w-40 mb-4" />
          <Skeleton variant="card" className="h-64" />
        </div>
      </div>
    </div>
  );
};

export default Skeleton;


