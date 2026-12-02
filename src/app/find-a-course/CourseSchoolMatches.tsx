'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { CourseSchoolOffering } from '@/lib/course-school-offerings';
import { states } from '@/lib/states';

const areaKey = (offering: CourseSchoolOffering) => `${offering.state}:${offering.area}`;
const localStates = states.filter(({ key }) => key !== 'australia-wide');

export default function CourseSchoolMatches({
  courses,
  offerings,
}: {
  courses: { name: string; href: string }[];
  offerings: CourseSchoolOffering[];
}) {
  const [course, setCourse] = useState(courses[0]?.href ?? '');
  const [location, setLocation] = useState('');
  const matches = offerings.filter((offering) =>
    offering.courses.includes(course) && (
      offering.state === location || areaKey(offering) === location ||
      (location === 'australia-wide' && offering.state !== 'online')
    ),
  );

  return (
    <section className="fx-school-matches" aria-labelledby="fx-schools-title">
      <h3 className="h3" id="fx-schools-title">Find schools that teach your course</h3>
      <div className="fx-school-filters">
        <label>
          Course
          <select value={course} onChange={(event) => setCourse(event.target.value)}>
            {courses.map(({ href, name }) => <option key={href} value={href}>{name}</option>)}
          </select>
        </label>
        <label>
          Location
          <select value={location} onChange={(event) => setLocation(event.target.value)}>
            <option value="">Choose a location</option>
            <option value="australia-wide">Anywhere in Australia</option>
            {localStates.map(({ key, name }) => (
              <optgroup key={key} label={name}>
                <option value={key}>All of {name}</option>
                {[...new Set(offerings.filter((offering) => offering.state === key).map(({ area }) => area))]
                  .sort((left, right) => left.localeCompare(right))
                  .map((area) => <option key={area} value={`${key}:${area}`}>{area}</option>)}
              </optgroup>
            ))}
            <option value="online">Online from anywhere</option>
          </select>
        </label>
      </div>
      <p className="note fx-school-status" role="status">
        {!location
          ? 'Choose where you want to train.'
          : matches.length === 0
            ? 'We haven’t confirmed a school for this course in this location. Try a wider area or another recommended course.'
            : `${matches.length} ${matches.length === 1 ? 'match' : 'matches'}. Check dates and availability with the school.`}
      </p>
      {matches.length > 0 && (
        <ul className="fx-list fx-school-results">
          {matches.map((offering) => (
            <li key={`${offering.profile}:${areaKey(offering)}`}>
              <Link href={offering.profile}>{offering.name}</Link>
              <span>{offering.area}</span>
              <a href={offering.source}>Provider course listing</a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
