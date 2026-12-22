import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import type { SignatureDish } from '../data/restaurant';

interface DishCardProps {
  dish: SignatureDish;
}

export function DishCard({ dish }: DishCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group flex flex-col bg-[#FAF7EE] border border-[#143322]/12 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#143322]/10">
        {!imgFailed ? (
          <img
            src={dish.image}
            alt={dish.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#143322] to-[#1E4731] px-4 text-center text-[#F6F1E3]">
            <UtensilsCrossed className="h-7 w-7 text-[#DCBA6A]" aria-hidden="true" />
            <span className="font-serif text-base">{dish.name}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="kasavu-rule w-10" aria-hidden="true" />
        <h3 className="mt-1 font-serif text-xl font-semibold leading-snug text-[#143322]">
          {dish.name}
        </h3>
        <p className="text-[15px] leading-relaxed text-[#4C554C]">
          {dish.description}
        </p>
      </div>
    </article>
  );
}
