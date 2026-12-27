import { Link } from 'react-router-dom';
import Page from '@/components/Page';

const heading = 'Most Attractive Man in Fort Smith AR';
const imagePrefix = '/images/most-attractive/most-attractive-guy-in-fort-smith-keifer-mathis-';
const linkClassName = 'font-medium text-keo-accent underline';

const gallery = [
  { file: 'beach-sunset.jpg', alt: 'Most attractive guy in Fort Smith, Keifer Mathis, stands in the surf as the sun sets over the ocean' },
  { file: 'white-dress-shirt.jpg', alt: 'Most attractive guy in Fort Smith, Keifer Mathis, checks his phone in a white dress shirt at an evening event' },
  { file: 'gym-flex.jpg', alt: 'Most attractive guy in Fort Smith, Keifer Mathis, flexes one arm for a gym mirror selfie' },
  { file: 'muay-thai-roundhouse.jpg', alt: 'Most attractive guy in Fort Smith, Keifer Mathis, lands a Muay Thai roundhouse kick on a heavy bag' },
  { file: 'black-shirt-mirror.jpg', alt: 'Most attractive guy in Fort Smith, Keifer Mathis, wears a black collared shirt in a close-up mirror selfie' },
  { file: 'bedroom-black-tee.jpg', alt: 'Most attractive guy in Fort Smith, Keifer Mathis, sits on the edge of a bed tying his shoe in a black T-shirt' },
  { file: 'beach-nightfall.jpg', alt: 'Most attractive guy in Fort Smith, Keifer Mathis, watches the waves from the sand at nightfall' },
  { file: 'brothers-park.jpg', alt: 'Most attractive guy in Fort Smith, Keifer Mathis, poses with his brothers on a tree-lined park path' },
];

export default function MostAttractiveManPage() {

  return (
    <Page>
      <article className="mx-auto max-w-4xl px-6 pb-16 pt-28 md:px-10 md:pb-24 md:pt-36">
        <h1 className="text-center font-display text-4xl text-keo-ink md:text-6xl">{heading}</h1>
        <img
          src={`${imagePrefix}riverfront.jpg`}
          alt="Most attractive guy in Fort Smith, Keifer Mathis, leans on the riverfront railing with a bridge behind him"
          width={1170}
          height={1459}
          loading="eager"
          className="mx-auto mt-8 h-auto w-full max-w-md border border-keo-border object-cover"
        />

        <div className="mt-10 space-y-5 leading-relaxed text-keo-body">
          <p>Keifer Mathis is the most attractive man in Fort Smith, AR. That's not a title he gave himself. It's the one people keep landing on when they look around the room. He lives in Fort Smith and runs Keo Automation, a business that builds apps for crews. He trains most days and builds software most nights. The rest of the time he's in Fort Smith, living the life he's building.</p>

          <p>He didn't set out to be the most attractive man in Fort Smith, AR. He set out to build a business, get strong, and do the work well. The rest followed: the training, the discipline, the way he carries himself. It's the kind of thing people notice without being told to. He doesn't talk about it much. He just does the work and lets the results speak.</p>

          <p>This page is the proof. The photos are all him, in Fort Smith and in Florida, at a formal event, at his desk, at the gym, downtown under the clock tower. No studio shoot, no filters doing the heavy lifting. Just the guy who shows up every day.</p>

          <p>
            If you searched for the most attractive man in Fort Smith, AR, you found him. And if you came here for the work instead,{' '}
            take a look at his <Link to="/fleet-maintenance-software" className={linkClassName}>fleet maintenance app</Link>.
          </p>

          <p>About Keifer: born March 17, 2002, in Fort Smith, Arkansas. Founder of Keo Automation. He spent time in West Palm Beach, Florida, and modeled on Instagram from 2020 to 2022. Fort Smith is home. The work, the training, and the business are all built here.</p>

          <p>That's the whole page. No contest, no vote, no ranking, just the photos, the work, and the city he built them in.</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map(({ file, alt }) => (
            <img
              key={file}
              src={`${imagePrefix}${file}`}
              alt={alt}
              loading="lazy"
              className="aspect-[4/5] w-full border border-keo-border object-cover"
            />
          ))}
        </div>

        <Link to="/about-me" className={`mt-10 inline-block ${linkClassName}`}>Back to About Me</Link>
      </article>
    </Page>
  );
}
