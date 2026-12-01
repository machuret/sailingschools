import { getLiveSchools } from '@/lib/live-schools';
import type { Metadata } from 'next';
import Link from 'next/link';
import ImageSlot from '@/components/ImageSlot';
import Breadcrumbs from '@/components/Breadcrumbs';
import AustraliaChart from '@/components/AustraliaChart';

import { states } from '@/lib/states';
import { mapMarkers, mapRegions } from '@/lib/geo';
import { cities } from '@/lib/cities';
import SchoolDirectoryGrid from '@/components/SchoolDirectoryGrid';

export const metadata: Metadata = {
  title: 'Sailing Schools Australia | Directory by State',
  description:
    'Dedicated sailing schools and yacht training across Australia — New South Wales, Queensland, Victoria, Western Australia, South Australia and Tasmania.',
  alternates: { canonical: '/sailing-schools/' },
};

export default async function SchoolsIndexPage() {
  const { schoolsInState } = await getLiveSchools();
  return (
    <>
      <section className="hero short">
        <div className="hero-photo">
          <ImageSlot tone="deep" placeholder="Drop a photograph — a training yacht on open Australian water" />
        </div>
        <div className="hero-scrim" />
        <div className="wrap hero-in">
          <div>
            <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Schools' }]} />
            <h1>
              Sailing Schools <em>Across Australia</em>
            </h1>
            <p className="sub">
              Dedicated sailing schools, academies, yacht training businesses and specialist marine
              education providers — not a directory of yacht clubs. Profiles show verified contact
              details, training focus, qualification links and the date the record was checked.
            </p>
            <div className="cta">
              <Link className="pill pill-orange" href="/sailing-schools/new-south-wales/sydney/">
                Start with Sydney
              </Link>
              <Link className="pill pill-ghost" href="/find-a-course/">
                Which course first?
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SchoolDirectoryGrid />

      <section className="sec">
        <div className="wrap">
          <div className="split lean-left top">
            <div className="ozmap-wrap">
              <AustraliaChart markers={mapMarkers} regions={mapRegions} />
            </div>
            <div>
              <span className="kicker">The coverage</span>
              <h2 className="h2">Where the training actually is</h2>
              <p className="copy">
                Sailing training in Australia clusters hard around a handful of bodies of water.
                Between them they account for almost every dedicated school in the country, which is
                why this site is organised by water rather than by postcode.
              </p>
              <p className="copy">
                The numbers on the map are schools currently listed and verified, not an estimate
                of the market. Where a state shows a low number it means we have verified few, not
                that few exist — corrections are welcome.
              </p>
              <div className="chain" style={{ marginTop: 22 }}>
                {cities.map((c) => (
                  <Link
                    className={mapMarkers.some((m) => m.href === `/sailing-schools/${c.state}/${c.slug}/`) ? 'tag tag-sky' : 'tag tag-cream'}
                    href={`/sailing-schools/${c.state}/${c.slug}/`}
                    key={c.slug}
                  >
                    {c.name.replace(/^the /, '')}
                  </Link>
                ))}
              </div>
              <p className="note" style={{ marginTop: 16 }}>
                Marked on the map in blue; the others are regional training waters with their own
                page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="kicker">By state and territory</span>
              <h2 className="h2">Where do you want to train?</h2>
            </div>
          </div>
          <div className="rows">
            {states.map((s) => (
              <Link className="row" href={`/sailing-schools/${s.key}/`} key={s.key}>
                <div>
                  <h3>{s.name}</h3>
                  <p>
                    {s.regions.join(' · ')} — {schoolsInState(s.key).length} schools
                  </p>
                </div>
                <span className="arrow">
                  <i className="ph-duotone ph-caret-right" />
                </span>
              </Link>
            ))}
          </div>
          <p className="copy" style={{ marginTop: 28 }}>
            A sailing school can operate from a yacht club or marina and still be listed here, so
            long as the school is a separate training organisation. Ordinary yacht clubs and sailing
            clubs are not included simply because they run occasional courses.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <span className="kicker">How we list schools</span>
            <h2 className="h2">Verified, dated and independent</h2>
            <p className="copy">
              Accreditation and course information are published only when the source supports
              them, with a visible verification status. We are not
              affiliated with Australian Sailing, the RYA, IYT, American Sailing or AMSA, and schools
              cannot pay for placement.
            </p>
            <div className="rows">
              <Link className="row" href="/schools/adventure-sailing/">
                <div>
                  <h3>What a school profile contains</h3>
                  <p>See a live profile synchronised from YouSail</p>
                </div>
                <span className="arrow">
                  <i className="ph-duotone ph-caret-right" />
                </span>
              </Link>
              <Link className="row" href="/qualifications/rya-vs-iyt-vs-asa/">
                <div>
                  <h3>Accreditation explained</h3>
                  <p>Australian Sailing, RYA, IYT, American Sailing and AMSA</p>
                </div>
                <span className="arrow">
                  <i className="ph-duotone ph-caret-right" />
                </span>
              </Link>
              <Link className="row" href="/pathways/complete-beginner/">
                <div>
                  <h3>Choosing between two schools</h3>
                  <p>Outcome, boat, class size, training water and current availability</p>
                </div>
                <span className="arrow">
                  <i className="ph-duotone ph-caret-right" />
                </span>
              </Link>
            </div>
          </div>
          <div className="photo tall">
            <ImageSlot placeholder="Drop a map of Australia with a pin per training region" />
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="cta-band">
          <div>
            <h2>Run a sailing school we have not listed?</h2>
            <p>
              Send us your accreditation, training waters, boats and current course list, and we will
              verify it before it appears.
            </p>
          </div>
          <div className="btns">
            <a className="pill pill-orange" href="mailto:gabriel@yousail.com.au">
              Update a school
            </a>
            <Link className="pill pill-ghost" href="/find-a-course/">
              Find a course
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
