import Carousel from "@/components/carousel";
import Pokemonlist from "@/components/pokemonlist";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl p-4">
      <section className="flex gap-4">
        <Carousel />

        <div className="flex flex-1 flex-col gap-4">
          <div className="flex flex-1 items-center justify-center rounded-lg bg-red-100 text-2xl">
            <img src="/images/upper_left.1.png" alt="Left upper 1 banner" className="h-full w-full rounded-lg object-cover"/>
          </div>
          <div className="flex flex-1 items-center justify-center rounded-lg bg-red-100 text-2xl">
            <img src="/images/upper_left.2.png" alt="Left upper 2 banner" className="h-full w-full rounded-lg object-cover"/>
          </div>
        </div>
      </section>

      <section className="mt-4 flex items-start gap-4">
        <div className="sticky top-4 flex h-64 w-40 items-center justify-center rounded-lg bg-slate-200 text-center text-3xl">
          <img src="/images/left static.png" alt="Left bottom banner" className="h-full w-full rounded-lg object-cover"/>
        </div>

        <div className="flex-1">
          <Pokemonlist />
        </div>

        <div className="sticky top-4 flex h-64 w-56 items-center justify-center rounded-lg bg-slate-200 text-center text-3xl">
          <img src="/images/right static.png" alt="Right bottom banner" className="h-full w-full rounded-lg object-cover"/>
        </div>

      </section>
    </main>
  );
}