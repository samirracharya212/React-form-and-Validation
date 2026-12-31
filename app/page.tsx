import Image from "next/image";
import { AccountLinks } from "@/components/account-links";
import { PerfumeCard } from "@/components/perfume-card";
import { bestsellers, formatPrice, morePerfumes, nauticaVoyage, sauvage } from "@/data/perfumes";

export default function HomePage() {
  return (
    <>
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-10">
        <p className="wordmark text-3xl">ePerfuma</p>
        <nav aria-label="Main" className="flex items-center gap-5 text-sm font-semibold sm:gap-8">
          <a href="#perfumes" className="hidden py-3 underline-offset-4 hover:underline sm:block">
            Perfumes
          </a>
          <AccountLinks />
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-10 pt-6 lg:grid-cols-2 lg:pt-0 lg:pl-10">
          <div className="px-5 lg:px-0">
            <h1 className="text-5xl sm:text-6xl xl:text-7xl">
              Scents that sit <em className="block">close to the skin.</em>
            </h1>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              Small-batch eau de parfum, made in 30, 50 and 100 ml.
            </p>
            <a href="#perfumes" className="button button-cream mt-8 w-full sm:w-auto">
              Shop all perfumes
            </a>
          </div>
          <div className="relative h-[380px] sm:h-[480px] lg:h-[600px]">
            <Image
              src={sauvage.photo}
              alt="A box of Sauvage on a wooden table"
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        <div id="perfumes" className="bg-page">
          <div className="mx-auto max-w-7xl space-y-16 px-5 py-14 lg:px-10 lg:py-20">
            <section>
              <h2 className="text-4xl">Bestsellers</h2>
              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
                {bestsellers.map((perfume) => (
                  <PerfumeCard key={perfume.name} perfume={perfume} />
                ))}
                {/* The wide card fills the other half of the row on large screens. */}
                <article className="col-span-2 grid grid-cols-2 bg-card">
                  <div className="self-end p-5 lg:p-8">
                    <h3 className="text-3xl lg:text-4xl">{nauticaVoyage.name}</h3>
                    <p className="mt-1 text-muted">{formatPrice(nauticaVoyage.price)}</p>
                  </div>
                  <div className="relative min-h-56">
                    <Image
                      src={nauticaVoyage.photo}
                      alt="Nautica Voyage bottle beside its box"
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover object-left"
                    />
                  </div>
                </article>
              </div>
            </section>

            <section>
              <h2 className="text-4xl">More perfumes</h2>
              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
                {morePerfumes.map((perfume) => (
                  <PerfumeCard key={perfume.name} perfume={perfume} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="mx-auto max-w-7xl px-5 py-8 lg:px-10">
        <p className="wordmark text-2xl">ePerfuma</p>
      </footer>
    </>
  );
}
