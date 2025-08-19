import { Menubar, GlowingBg, Loading } from "@/components/ui";
import { fetchPortfolio } from "@/lib/contentful-client";
import { Suspense } from "react";
export default  function Home() {
  const portfolio = fetchPortfolio();
  
  return (
    <div className="flex justify-items-center min-h-screen p-6 md:9 lg:p-8 pb-20 gap-16 sm:p-20">
      <GlowingBg />

      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start max-w-[1400px] w-full mx-auto">
        <Suspense fallback={<Loading />}>
          <Menubar
            data={portfolio}
          />
        </Suspense>
      </main>
    </div>
  );
}
