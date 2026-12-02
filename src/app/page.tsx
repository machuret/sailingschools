import Link from 'next/link';
import BasicsPromo from '@/components/BasicsPromo';
import ImageSlot from '@/components/ImageSlot';
import AustraliaChart from '@/components/AustraliaChart';
import PointsOfSail from '@/components/PointsOfSail';
import { mapMarkers, mapRegions } from '@/lib/geo';
import Image from 'next/image';
import SchoolDirectoryGrid from '@/components/SchoolDirectoryGrid';
import { inDepthArticles } from '@/lib/in-depth';

const homepageInterviews = inDepthArticles.filter(({ slug }) => slug !== 'adventure-sailing');

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <ImageSlot tone="deep" live
            placeholder="Drop your hero photograph — a yacht under sail off the Australian coast"
          />
        </div>
        <div className="hero-scrim" />
        <div className="wrap hero-in">
          <div>
            <h1>
              Australia&rsquo;s <em>Independent</em> Guide to Learning to Sail
            </h1>
            <p className="sub">
              Find sailing schools, sailing courses and the right path to learn to sail — from your
              first afternoon on the water to Yachtmaster, bareboat charter or owning your own
              yacht.
            </p>
            <div className="cta">
              <Link className="pill pill-orange" href="/find-a-course/">
                Find a course
              </Link>
              <Link className="pill pill-sky" href="/sailing-schools/">
                Browse schools
              </Link>
            </div>
            <ul className="hero-proof" aria-label="Why use Sailing Schools Australia">
              <li><i className="ph-duotone ph-check-circle" aria-hidden="true" /> Independent advice</li>
              <li><i className="ph-duotone ph-check-circle" aria-hidden="true" /> Australia-wide</li>
              <li><i className="ph-duotone ph-check-circle" aria-hidden="true" /> All major schemes</li>
            </ul>
          </div>
          <div className="glass-row">
            <Link className="glass" href="/pathways/complete-beginner/">
              <h3>How to learn to sail from zero experience</h3>
              <p>
                There is no rule requiring a complete beginner to start in a dinghy. Three legitimate
                routes in — and which one suits you depends on the boat you eventually want to
                sail&hellip;
              </p>
              <span className="more">Read the pathway →</span>
            </Link>
            <Link className="glass" href="/qualifications/rya-vs-iyt-vs-asa/">
              <h3>RYA vs IYT vs ASA in Australia</h3>
              <p>
                Three international schemes teach cruising yachts here. They overlap more than they
                differ — the best qualification is the one that matches your goal, your vessel and
                the schools near you&hellip;
              </p>
              <span className="more">Compare them →</span>
            </Link>
          </div>
        </div>
      </section>
      <BasicsPromo />

      <section className="welcome-audio" aria-labelledby="welcome-audio-title">
        <div className="wrap">
          <a className="welcome-banner" href="https://www.mainstaysailing.com.au/">
            <Image
              src="/assets/mainstay-whitsundays-banner.webp"
              alt="Learn to sail in the Whitsundays with Mainstay Sailing"
              width={2172}
              height={724}
              sizes="(min-width: 1280px) 1184px, (min-width: 1200px) calc(100vw - 96px), (min-width: 500px) 92vw, calc(100vw - 40px)"
            />
          </a>
          <div className="welcome-audio-card">
            <div className="welcome-audio-heading">
              <span className="welcome-audio-icon" aria-hidden="true"><i className="ph-duotone ph-headphones" /></span>
              <div>
                <h2 id="welcome-audio-title">Welcome to Sailing Schools</h2>
                <p>Listen to our introduction · 1 min 7 sec</p>
              </div>
            </div>
            <audio controls preload="metadata" aria-labelledby="welcome-audio-title">
              <source src="/audio/welcome-to-sailing-schools.mp3" type="audio/mpeg" />
              <a href="/audio/welcome-to-sailing-schools.mp3">Download the welcome audio</a>
            </audio>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="kicker">Why SailingSchools.com.au?</span>
              <h2 className="lead">
                Australia does not have one single learn-to-sail system — so we start with your goal,
                not the certificate name.
              </h2>
            </div>
            <Link className="pill pill-sky" href="/about/">
              About us
            </Link>
          </div>
          <div className="panel feat">
            <div>
              <i className="ph-duotone ph-compass" />
              <h3>Independent Guidance</h3>
              <p>
                Not a directory of yacht clubs — dedicated schools, academies and training providers
                only
              </p>
            </div>
            <div>
              <i className="ph-duotone ph-certificate" />
              <h3>Every Scheme Explained</h3>
              <p>
                Australian Sailing, RYA, IYT, American Sailing and AMSA commercial pathways, side by
                side
              </p>
            </div>
            <div>
              <i className="ph-duotone ph-map-trifold" />
              <h3>Goal-Based Pathways</h3>
              <p>Charter, ownership, racing, offshore or Yachtmaster — what to learn and in which order</p>
            </div>
            <div>
              <i className="ph-duotone ph-calendar-check" />
              <h3>Verification Status</h3>
              <p>Current records are distinguished clearly from details still awaiting verification</p>
            </div>
          </div>
        </div>
      </section>

      <SchoolDirectoryGrid limit={6} />

      <section className="sec in-depth-feature">
        <div className="wrap">
          <div className="sec-head"><div><span className="kicker">Meet the schools · In depth</span><h2 className="h2">Featured Schools</h2><p className="copy">Meet the people behind the training through our interviews and in-depth school profiles.</p></div><Link className="pill pill-sky" href="/in-depth/">Meet the featured schools</Link></div>
          <div className="cards pair featured-school-cards">
            {homepageInterviews.map((feature) => <article className="ccard" key={feature.slug}>
              <div className="photo"><Image src={feature.heroImage ?? feature.portrait} alt={`${feature.schoolName} sailing training`} fill sizes="(max-width: 800px) 100vw, 50vw" /><span className="badge">Featured school</span></div>
              <a className="featured-school-logo" href={feature.schoolUrl} target="_blank" rel="noopener noreferrer"><Image src={feature.logo} alt={`${feature.schoolName} website`} width={feature.logoWidth ?? 1038} height={feature.logoHeight ?? 273} /></a>
              <h3 className="h3">{feature.title}</h3><p>{feature.description}</p><blockquote>“{feature.pullQuote}”</blockquote>
              <div className="foot"><Link className="pill pill-orange" href={`/in-depth/${feature.slug}/`}>Read the in-depth article</Link><Link className="school-link" href={`/schools/${feature.schoolSlug}/`}>School profile →</Link></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="sec editorial-feature">
        <div className="wrap split top">
          <div className="editorial-photo">
            <Image
              src="/assets/editorial/skippers-notes.png"
              alt="Nautical chart, dividers and logbook on a cruising yacht chart table"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
          <div>
            <span className="kicker">Skipper&rsquo;s notes</span>
            <h2 className="h2">Practical advice between the courses</h2>
            <p className="copy">
              Certificates provide structure. Confidence grows in the decisions around them: what
              to wear, how to read a forecast, which boat to learn on, what belongs in a logbook and
              how to recognise a well-run school.
            </p>
            <div className="rows compact-rows">
              <Link className="row" href="/learn/first-sailing-lesson/"><div><h3>Your first sailing lesson</h3><p>What happens from the safety brief to taking the helm</p></div><span className="arrow"><i className="ph-duotone ph-caret-right" /></span></Link>
              <Link className="row" href="/learn/how-to-choose-a-sailing-school/"><div><h3>How to choose a school</h3><p>The questions that reveal more than the course name</p></div><span className="arrow"><i className="ph-duotone ph-caret-right" /></span></Link>
              <Link className="row" href="/learn/weather-for-beginner-sailors/"><div><h3>Read the sailing day</h3><p>Wind, gusts, local water and a sensible plan</p></div><span className="arrow"><i className="ph-duotone ph-caret-right" /></span></Link>
            </div>
            <Link className="pill pill-navy" href="/learn/">Explore all practical guides</Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="kicker">Start here</span>
              <h2 className="h2">What do you want to do?</h2>
            </div>
            <Link className="pill pill-orange" href="/find-a-course/">
              Find a course
            </Link>
          </div>
          <div className="cards">
            <Link className="ccard" href="/pathways/complete-beginner/">
              <div className="photo">
                <span className="badge">Beginner</span>
                <ImageSlot placeholder="Photo — first sail on a keelboat" />
              </div>
              <h3>Learn to sail from scratch</h3>
              <p>
                Dinghy, keelboat or straight onto a cruising yacht. Taster days, Discover Sailing,
                Start Crewing, Start Yachting and Competent Crew.
              </p>
              <div className="foot">
                <span className="tag tag-cream">3 routes in</span>
                <span className="arrow">
                  <i className="ph-duotone ph-arrow-right" />
                </span>
              </div>
            </Link>
            <Link className="ccard" href="/rya/competent-crew/">
              <div className="photo">
                <span className="badge">Skipper</span>
                <ImageSlot placeholder="Photo — skipper at the helm" />
              </div>
              <h3>Become a skipper</h3>
              <p>
                Start Skippering on a keelboat or RYA Day Skipper on a yacht — the move from handling
                sails to taking responsibility for the boat.
              </p>
              <div className="foot">
                <span className="tag tag-cream">AS · RYA · IYT</span>
                <span className="arrow">
                  <i className="ph-duotone ph-arrow-right" />
                </span>
              </div>
            </Link>
            <Link className="ccard" href="/qualifications/rya-vs-iyt-vs-asa/">
              <div className="photo">
                <span className="badge">Charter</span>
                <ImageSlot placeholder="Photo — catamaran at anchor, Whitsundays" />
              </div>
              <h3>Charter a yacht or catamaran</h3>
              <p>
                Day Skipper, Bareboat Skipper or equivalent, an ICC where required, and
                multihull-specific training before you take a cat.
              </p>
              <div className="foot">
                <span className="tag tag-cream">+ ICC</span>
                <span className="arrow">
                  <i className="ph-duotone ph-arrow-right" />
                </span>
              </div>
            </Link>
            <Link className="ccard" href="/qualifications/rya-vs-iyt-vs-asa/">
              <div className="photo">
                <span className="badge">Advanced</span>
                <ImageSlot placeholder="Photo — offshore passage at dusk" />
              </div>
              <h3>Offshore, Yachtmaster or commercial</h3>
              <p>
                Navigation, sea survival, radio and passages; the RYA or IYT Yachtmaster route; or
                working backwards from AMSA Sailing Master.
              </p>
              <div className="foot">
                <span className="tag tag-cream">RYA · IYT · AMSA</span>
                <span className="arrow">
                  <i className="ph-duotone ph-arrow-right" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <span className="kicker">Where to learn</span>
            <h2 className="h2">Sailing schools in every state</h2>
            <p className="copy">
              Sydney is Australia&rsquo;s largest sailing-training market, but dedicated schools
              operate from Moreton Bay and the Whitsundays to Port Phillip, Fremantle, Adelaide and
              Hobart. Profiles bring verified contact details, training focus, qualification links
              and direct source records into one place.
            </p>
            <div className="rows">
              <Link className="row" href="/sailing-schools/new-south-wales/">
                <div>
                  <h3>New South Wales</h3>
                  <p>
                    Sydney Harbour, Middle Harbour, Pittwater, Broken Bay and Botany Bay
                  </p>
                </div>
                <span className="arrow">
                  <i className="ph-duotone ph-caret-right" />
                </span>
              </Link>
              <Link className="row" href="/sailing-schools/queensland/">
                <div>
                  <h3>Queensland</h3>
                  <p>Brisbane, Moreton Bay, Sunshine Coast, Whitsundays and Hervey Bay</p>
                </div>
                <span className="arrow">
                  <i className="ph-duotone ph-caret-right" />
                </span>
              </Link>
              <Link className="row" href="/sailing-schools/victoria/">
                <div>
                  <h3>Victoria</h3>
                  <p>Melbourne and Port Phillip</p>
                </div>
                <span className="arrow" aria-hidden="true"><i className="ph-duotone ph-caret-right" /></span>
              </Link>
              <Link className="row" href="/sailing-schools/western-australia/">
                <div>
                  <h3>Western Australia</h3>
                  <p>Perth, Fremantle and Geographe Bay</p>
                </div>
                <span className="arrow">
                  <i className="ph-duotone ph-caret-right" />
                </span>
              </Link>
              <Link className="row" href="/sailing-schools/south-australia/">
                <div>
                  <h3>South Australia</h3>
                  <p>Adelaide and Gulf St Vincent</p>
                </div>
                <span className="arrow" aria-hidden="true"><i className="ph-duotone ph-caret-right" /></span>
              </Link>
              <Link className="row" href="/sailing-schools/tasmania/">
                <div>
                  <h3>Tasmania</h3>
                  <p>Hobart and the Derwent</p>
                </div>
                <span className="arrow">
                  <i className="ph-duotone ph-caret-right" />
                </span>
              </Link>
            </div>
          </div>
          <div className="ozmap-wrap">
            <AustraliaChart markers={mapMarkers} regions={mapRegions} />
          </div>
        </div>
      </section>

      <section className="sec deep">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="kicker">The first hour of any course</span>
              <h2 className="h2">A boat cannot sail straight at the wind</h2>
            </div>
            <Link className="pill pill-sky" href="/learn/points-of-sail/">
              The full guide
            </Link>
          </div>
          <p className="copy" style={{ marginBottom: 42 }}>
            Everything else in sailing follows from that. Pick a point of sail and watch what the
            sail does — as the boat turns away from the wind, the sail goes out.
          </p>
          <PointsOfSail />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="kicker">Our guides</span>
              <h2 className="serif lead">Latest insights</h2>
            </div>
            <Link className="pill pill-orange" href="/learn/">
              View all guides
            </Link>
          </div>
          <div className="rows">
            <Link className="row" href="/pathways/complete-beginner/">
              <div>
                <h3>How to learn to sail in Australia from zero experience</h3>
                <p>
                  Dinghy, keelboat or cruising yacht? There are several legitimate starting routes,
                  and you do not need to complete one before the next. Here is how to pick the boat
                  you should start on&hellip;
                </p>
              </div>
              <span className="arrow">
                <i className="ph-duotone ph-caret-right" />
              </span>
            </Link>
            <Link className="row" href="/rya/competent-crew/">
              <div>
                <h3>Is RYA Competent Crew the right first course?</h3>
                <p>
                  Five days, no experience required and usually liveaboard. The purpose is not to
                  create a skipper — it is to create an active crew member who understands what is
                  happening aboard&hellip;
                </p>
              </div>
              <span className="arrow">
                <i className="ph-duotone ph-caret-right" />
              </span>
            </Link>
            <Link className="row" href="/qualifications/rya-vs-iyt-vs-asa/">
              <div>
                <h3>RYA vs IYT vs ASA: which qualification should an Australian sailor choose?</h3>
                <p>
                  All three teach beginner yacht training, skipper pathways and bareboat focus. The
                  real differences are catamaran certificates, Australian school availability and
                  commercial progression&hellip;
                </p>
              </div>
              <span className="arrow">
                <i className="ph-duotone ph-caret-right" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="cta-band">
          <div>
            <h2>Not sure which course is right for you?</h2>
            <p>
              Three questions — have you sailed before, what boat do you want to sail, and what is
              your goal — give you a starting course and the schools that teach it near you.
            </p>
          </div>
          <div className="btns">
            <Link className="pill pill-orange" href="/find-a-course/">
              Find a course
            </Link>
            <Link className="pill pill-ghost" href="/qualifications/rya-vs-iyt-vs-asa/">
              Compare qualifications
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
