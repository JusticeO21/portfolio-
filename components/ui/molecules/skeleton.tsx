import React from "react";

export const SkeletonBox = ({
  className = "",
  height = "h-4",
}: {
  className?: string;
  height?: string;
}) => (
  <div
    className={`bg-gray-200 dark:bg-gray-700 rounded animate-pulse ${height} ${className}`}
  />
);

export const SkeletonCard = ({
  children,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`bg-primary rounded-lg border border-gray-200 dark:border-gray-700 p-4 md:p-6 ${className}`}
  >
    {children}
  </div>
);

export const ProfileBannerSkeleton = ({
  className = "",
}: {
  className?: string;
}) => (
  <SkeletonCard className={className}>
    <div className="flex gap-3 mx-auto">
      <SkeletonBox height="h-12 w-12" className="rounded-full" />
      <SkeletonBox height="h-12 w-12" className="rounded-full" />
      <SkeletonBox height="h-12 w-12" className="rounded-full" />
      <SkeletonBox height="h-12 w-12" className="rounded-full" />
    </div>
  </SkeletonCard>
);

export const ProfileSkeleton = () => (
  <SkeletonCard>
    <div className="space-y-4">
      <SkeletonBox height="h-20 w-20" className="rounded-full mx-auto" />
      <div className="space-y-2">
        <SkeletonBox height="h-6" className="w-3/4 mx-auto" />
        <SkeletonBox height="h-4" className="w-1/2 mx-auto" />
      </div>
      <div className="space-y-2">
        <SkeletonBox height="h-3" />
        <SkeletonBox height="h-3" />
        <SkeletonBox height="h-3" className="w-4/5" />
      </div>
    </div>
  </SkeletonCard>
);

export const MapSkeleton = () => (
  <SkeletonCard className="w-full h-full">
    <SkeletonBox height="h-full" className="rounded-lg" />
  </SkeletonCard>
);

export const ResumeSkeleton = () => (
  <SkeletonCard>
    <div className="flex items-center justify-between">
      <div className="space-y-2">
        <SkeletonBox height="h-5" className="w-24" />
        <SkeletonBox height="h-3" className="w-32" />
      </div>
      <SkeletonBox height="h-8 w-8" className="rounded" />
    </div>
  </SkeletonCard>
);

export const ThemeControlsSkeleton = () => (
  <SkeletonCard>
    <div className="flex items-center justify-between">
      <SkeletonBox height="h-5" className="w-20" />
      <div className="flex gap-2">
        <SkeletonBox height="h-8 w-8" className="rounded" />
        <SkeletonBox height="h-8 w-8" className="rounded" />
        <SkeletonBox height="h-8 w-8" className="rounded" />
      </div>
    </div>
  </SkeletonCard>
);

export const LinksSkeleton = ({ className = "" }: { className?: string }) => (
  <SkeletonCard className={className}>
    <div className="space-y-3">
      <SkeletonBox height="h-5" className="w-16" />
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <SkeletonBox height="h-4 w-4" />
          <SkeletonBox height="h-4" className="w-24" />
        </div>
        <div className="flex items-center gap-3">
          <SkeletonBox height="h-4 w-4" />
          <SkeletonBox height="h-4" className="w-28" />
        </div>
        <div className="flex items-center gap-3">
          <SkeletonBox height="h-4 w-4" />
          <SkeletonBox height="h-4" className="w-20" />
        </div>
      </div>
    </div>
  </SkeletonCard>
);

export const SocialsSkeleton = ({ className = "" }: { className?: string }) => (
  <SkeletonCard className={className}>
    <div className="flex gap-4">
      <SkeletonBox height="h-8 w-8" className="rounded" />
      <SkeletonBox height="h-8 w-8" className="rounded" />
      <SkeletonBox height="h-8 w-8" className="rounded" />
      <SkeletonBox height="h-8 w-8" className="rounded" />
    </div>
  </SkeletonCard>
);

export const StacksCardSkeleton = ({
  className = "",
}: {
  className?: string;
}) => (
  <SkeletonCard className={className}>
    <div className="space-y-4">
      <SkeletonBox height="h-5" className="w-20" />
      <div className="grid grid-cols-3 gap-2">
        <SkeletonBox height="h-8" className="rounded" />
        <SkeletonBox height="h-8" className="rounded" />
        <SkeletonBox height="h-8" className="rounded" />
        <SkeletonBox height="h-8" className="rounded" />
        <SkeletonBox height="h-8" className="rounded" />
        <SkeletonBox height="h-8" className="rounded" />
      </div>
    </div>
  </SkeletonCard>
);

export const ExperienceCardSkeleton = () => (
  <SkeletonCard>
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <SkeletonBox height="h-6" className="w-28" />
        <SkeletonBox height="h-5" className="w-16" />
      </div>
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="space-y-2 border-b border-gray-100 dark:border-gray-700 pb-3 last:border-b-0"
          >
            <div className="flex items-center gap-3">
              <SkeletonBox height="h-10 w-10" className="rounded" />
              <div className="space-y-1 flex-1">
                <SkeletonBox height="h-4" className="w-3/4" />
                <SkeletonBox height="h-3" className="w-1/2" />
              </div>
            </div>
            <SkeletonBox height="h-3" className="w-full" />
            <SkeletonBox height="h-3" className="w-4/5" />
          </div>
        ))}
      </div>
    </div>
  </SkeletonCard>
);

export const ProjectCardSkeleton = () => (
  <SkeletonCard className="bg-">
    <div className="space-y-4 flex-1">
      <SkeletonBox height="h-32" className="w-full rounded-lg" />
      <div className="space-y-3">
        <SkeletonBox height="h-5" className="w-3/4" />
        <div className="space-y-2">
          <SkeletonBox height="h-3" />
          <SkeletonBox height="h-3" />
          <SkeletonBox height="h-3" className="w-4/5" />
        </div>
        <div className="flex gap-2">
          <SkeletonBox height="h-6" className="w-16 rounded-full" />
          <SkeletonBox height="h-6" className="w-20 rounded-full" />
          <SkeletonBox height="h-6" className="w-12 rounded-full" />
        </div>
        <div className="flex gap-2 pt-2">
          <SkeletonBox height="h-8" className="w-24 rounded" />
          <SkeletonBox height="h-8" className="w-20 rounded" />
        </div>
      </div>
    </div>
  </SkeletonCard>
);

export const Loading = ({ projectCount = 2 }: { projectCount?: number }) => {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1.7fr] gap-4 md:gap-6 p-6 mx-auto w-full">
        <ProfileBannerSkeleton className="lg:hidden text-center" />
        <ProfileSkeleton />
        <div className="grid grid-cols-1 gap-4 md:gap-6">
          <ProfileBannerSkeleton className="hidden lg:block" />
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1.7fr] gap-4 md:gap-6">
            <div className="hidden w-full h-full relative lg:flex justify-center items-center">
              <MapSkeleton />
            </div>
            <div className="grid grid-cols-1 gap-6">
              <ResumeSkeleton />
              <ThemeControlsSkeleton />
            </div>
            <div className="w-full h-[170px] relative flex lg:hidden justify-center items-center">
              <MapSkeleton />
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mx-auto w-full">
        <ExperienceCardSkeleton />
        {[...Array(projectCount)].map((_, index) => (
          <ProjectCardSkeleton key={`project-skeleton-${index}`} />
        ))}
      </div>
    </>
  );
};
