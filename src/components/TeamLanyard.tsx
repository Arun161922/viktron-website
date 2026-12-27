import { useEffect, useRef, useState } from 'react';
import { Lanyard } from './ui/lanyard';
import type { TeamMember } from '../data/team';
import { getTeamCardImages, type TeamCardImages } from '../lib/team-card';

/**
 * One hanging VIKTRON ID card for a team member (React Bits Lanyard + three.js).
 * Loaded lazily so three.js only downloads on the About page; the card only
 * mounts once it scrolls near the viewport, so its drop-in intro is seen.
 */
export default function TeamLanyard({
  member,
  enterDelay = 0,
}: {
  member: TeamMember;
  /** Stagger (ms) so neighbouring cards drop in one after another, not in lockstep. */
  enterDelay?: number;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<TeamCardImages | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    let alive = true;
    getTeamCardImages(member)
      .then((result) => {
        if (alive) setImages(result);
      })
      .catch(() => {
        // Canvas unavailable: the caption below still lists the member
      });
    return () => {
      alive = false;
    };
  }, [member]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          timer = window.setTimeout(() => setInView(true), enterDelay);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    observer.observe(host);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [enterDelay]);

  return (
    <div ref={hostRef} className="h-full w-full">
      {images && inView && (
        <Lanyard
          frontImage={images.front}
          backImage={images.back}
          strapImage={images.strap}
          cardColor="#151517"
          strapColor="#C6F432"
          finish="glossy"
          metal="silver"
          size={0.6}
          strapLength={0.4}
          strapWidth={0.7}
          breeze={0.35}
          damping={0.55}
        />
      )}
    </div>
  );
}
