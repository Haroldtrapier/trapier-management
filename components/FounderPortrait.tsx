import Image from 'next/image';
import { site } from '@/lib/site';

export default function FounderPortrait({ aboveFold = false }: { aboveFold?: boolean }) {
  return (
    <figure className="mx-auto w-full max-w-[396px]">
      <Image
        src="/harold-trapier.webp"
        width={1122}
        height={1402}
        sizes="(max-width: 460px) 86vw, 396px"
        alt={`AI portrait of ${site.founder}, ${site.founderTitle} of ${site.name}`}
        className="block h-auto w-full rounded-2xl ring-1 ring-inset ring-navy-700/10"
        priority={aboveFold}
      />
    </figure>
  );
}
