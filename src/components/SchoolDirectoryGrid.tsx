import { getLiveSchools } from '@/lib/live-schools';
import Link from 'next/link';
import SchoolCard from './SchoolCard';

export default async function SchoolDirectoryGrid({ limit }: { limit?: number }) {
  const { schools } = await getLiveSchools();
  const entries = schools
    .filter((school) => school.profile && school.freshness !== 'unverified')
    .slice(0, limit);
  if (entries.length === 0) return null;

  return (
    <section className="sec" aria-labelledby="school-directory-heading">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="h2" id="school-directory-heading">Sailing schools in the directory</h2>
          {limit !== undefined && (
            <Link className="pill pill-sky" href="/sailing-schools/">Browse all schools</Link>
          )}
        </div>
        <div className="cards three">
          {entries.map((school) => <SchoolCard school={school} key={school.profile} />)}
        </div>
      </div>
    </section>
  );
}
