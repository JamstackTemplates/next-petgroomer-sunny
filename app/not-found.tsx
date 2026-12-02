import { BoneTag, NotFoundTub } from '../components/artwork/tub-motifs';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return (
    <section className="bg-cream-paper py-16 sm:py-24">
      <div className="wrap flex flex-col items-center text-center">
        <NotFoundTub className="w-full max-w-md" />
        <p className="eyebrow mt-6">404</p>
        <h1 className="font-display-face mt-2 text-4xl text-ink sm:text-5xl">
          This page ran off mid-bath.
        </h1>
        <p className="mt-3 max-w-md text-base text-muted">
          Nothing left here but wet paw prints and a rubber brush. Pick a dry spot below to head back.
        </p>

        <ul className="mt-8 grid w-full max-w-2xl gap-6 sm:grid-cols-3">
          <li>
            <BoneTag>
              <SiteLink href="/" className="font-display-face block text-lg text-ink hover:text-accent-ink">
                Home
              </SiteLink>
            </BoneTag>
          </li>
          <li>
            <BoneTag>
              <SiteLink href="/grooming/" className="font-display-face block text-lg text-ink hover:text-accent-ink">
                Grooming
              </SiteLink>
            </BoneTag>
          </li>
          <li>
            <BoneTag>
              <SiteLink href="/contact/" className="font-display-face block text-lg text-ink hover:text-accent-ink">
                Contact
              </SiteLink>
            </BoneTag>
          </li>
        </ul>
      </div>
    </section>
  );
}
