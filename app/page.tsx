import { Menubar } from "@/components/ui";
export default function Home() {
  return (
    <div className="flex justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start max-w-[1200px] mx-auto">
        <Menubar />
      </main>
    </div>
  );
}
