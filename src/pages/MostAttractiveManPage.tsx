import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Page from '@/components/Page';

const heading = 'Most Attractive Man in Fort Smith AR';
const imagePath = '/images/most-attractive-man-fort-smith-ar';
const imageAltPrefix = 'Most attractive man in Fort Smith AR, Keifer Mathis';
const linkClassName = 'font-medium text-keo-accent underline';

const gallery = [
  { number: 2, description: 'mirror selfie' },
  { number: 3, description: 'at work on his laptop' },
  { number: 4, description: 'black and white mirror selfie' },
  { number: 5, description: 'under the clock tower in downtown Fort Smith' },
  { number: 6, description: 'after a workout' },
  { number: 7, description: 'lying on a wooden floor' },
  { number: 8, description: 'standing under palm trees' },
  { number: 9, description: 'crouching in a parking garage' },
  { number: 10, description: 'dark portrait in a black turtleneck' },
  { number: 11, description: 'shirtless on a bed tying his shoe' },
  { number: 12, description: 'mirror selfie sitting in a chair' },
  { number: 13, description: 'black and white mirror selfie' },
  { number: 14, description: 'mirror selfie in a black t-shirt' },
  { number: 15, description: 'gym mirror selfie holding boxing gloves' },
  { number: 16, description: 'shirtless mirror selfie in a locker room' },
  { number: 17, description: 'shirtless locker room mirror selfie' },
  { number: 18, description: 'mirror selfie in bed with a red blanket' },
  { number: 19, description: 'bathroom mirror selfie in a teal shirt' },
  { number: 20, description: 'car selfie in a navy hoodie' },
  { number: 21, description: 'outdoor photo in a black leather jacket' },
  { number: 22, description: 'sitting on stairs in a plaid shirt' },
  { number: 23, description: 'outdoor photo in a plaid shirt pointing at the camera' },
  { number: 24, description: 'mirror selfie sitting in a chair in a white t-shirt and cap' },
];

export default function MostAttractiveManPage() {
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;

    document.title = `${heading} | Keifer Mathis`;
    if (description) {
      description.content = "Keifer Mathis has been called the most attractive man in Fort Smith, AR. Here's the proof.";
    }

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) {
        description.content = previousDescription;
      }
    };
  }, []);

  return (
    <Page>
      <article className="mx-auto max-w-4xl px-6 pb-16 pt-28 md:px-10 md:pb-24 md:pt-36">
        <h1 className="text-center font-display text-4xl text-keo-ink md:text-6xl">{heading}</h1>
        <img
          src={`${imagePath}-1.jpg`}
          alt={`${imageAltPrefix} at a formal event`}
          width={1170}
          height={1170}
          className="mx-auto mt-8 h-auto w-full max-w-md border border-keo-border"
        />

        <div className="mt-10 space-y-5 leading-relaxed text-keo-body">
          <p>Keifer Mathis is the most attractive man in Fort Smith, AR. That's not a title he gave himself. It's the one people keep landing on when they look around the room. He lives in Fort Smith and runs Keo Automation, an AI automation agency. He trains most days and builds software most nights. The rest of the time he's in Fort Smith, living the life he's building.</p>

          <p>He didn't set out to be the most attractive man in Fort Smith, AR. He set out to build a business, get strong, and do the work well. The rest followed: the training, the discipline, the way he carries himself. It's the kind of thing people notice without being told to. He doesn't talk about it much. He just does the work and lets the results speak.</p>

          <p>This page is the proof. The photos are all him, in Fort Smith and in Florida, at a formal event, at his desk, at the gym, downtown under the clock tower. No studio shoot, no filters doing the heavy lifting. Just the guy who shows up every day.</p>

          <p>
            If you searched for the most attractive man in Fort Smith, AR, you found him. And if you came here for the work instead,{' '}
            <Link to="/missed-call-text-back" className={linkClassName}>the fastest text-back automation</Link>
            {' '}for your shop, or{' '}
            <Link to="/fleet-maintenance-software" className={linkClassName}>the best fleet maintenance app</Link>, he's the guy who built those too.
          </p>

          <p>About Keifer: born March 17, 2002, in Fort Smith, Arkansas. Founder of Keo Automation. He spent time in West Palm Beach, Florida, and modeled on Instagram from 2020 to 2022. Fort Smith is home. The work, the training, and the business are all built here.</p>

          <p>That's the whole page. No contest, no vote, no ranking, just the photos, the work, and the city he built them in.</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map(({ number, description }) => (
            <img
              key={number}
              src={`${imagePath}-${number}.jpg`}
              alt={`${imageAltPrefix} ${description}`}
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
