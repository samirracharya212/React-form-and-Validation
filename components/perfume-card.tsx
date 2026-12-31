import Image from "next/image";
import { formatPrice, type Perfume } from "@/data/perfumes";

export function PerfumeCard({ perfume }: { perfume: Perfume }) {
  return (
    <article>
      <div className="relative aspect-[4/5] bg-white">
        <Image
          src={perfume.photo}
          alt={`${perfume.name} perfume`}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover"
        />
      </div>
      <h3 className="mt-3 text-2xl">{perfume.name}</h3>
      <p className="text-sm text-muted">{formatPrice(perfume.price)}</p>
    </article>
  );
}
