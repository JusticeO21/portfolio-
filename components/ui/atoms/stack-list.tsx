import { InfiniteCarousel } from ".."
export const Stack = ({icon}: {icon: React.ReactNode}) => {
    return (
      <div className="flex flex-col items-center justify-center p-4 size-18 rounded-2xl bg-secondary/50 dark:bg-primary/50">
        {icon}
      </div>
    );
}

export const StackList = ({stacks}: {stacks: React.ReactNode[]}) => {
    return (
        <InfiniteCarousel items={stacks} renderItem={(item: React.ReactNode) => (
            <Stack icon={item} />
        )} />
    )
}
