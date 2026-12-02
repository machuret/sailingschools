import { schools, type StateKey } from './schools';

type Offering = {
  school: string;
  state: StateKey | 'online';
  area: string;
  source: string;
  courses: readonly string[];
};

export type CourseSchoolOffering = Omit<Offering, 'school'> & {
  name: string;
  profile: string;
};

// Course paths are matched exactly. Each entry cites the provider's catalogue for that venue.
const offerings: Offering[] = [
  {
    school: 'flying-fish-sailing', state: 'new-south-wales', area: 'Sydney',
    source: 'https://flyingfishsailing.com.au/catalogue/',
    courses: [
      '/courses/sailing-taster/', '/rya/start-yachting/', '/rya/competent-crew/',
      '/rya/day-skipper-theory/', '/rya/day-skipper-practical/', '/rya/coastal-skipper-practical/',
      '/rya/coastal-skipper-yachtmaster-theory/', '/australian-sailing/safety-sea-survival/',
      '/courses/marine-radio/', '/courses/mile-building/', '/iyt/icc/',
    ],
  },
  {
    school: 'pacific-sailing-school', state: 'new-south-wales', area: 'Sydney',
    source: 'https://pacificsailingschool.com.au/faq/',
    courses: ['/australian-sailing/keelboat/', '/courses/sailing-taster/', '/rya/competent-crew/'],
  },
  {
    school: 'yachting-directions', state: 'new-south-wales', area: 'Sydney',
    source: 'https://www.yachtingdirections.com.au/',
    courses: ['/rya/day-skipper-theory/', '/rya/coastal-skipper-yachtmaster-theory/', '/courses/mile-building/'],
  },
  {
    school: 'mainstay-sailing', state: 'queensland', area: 'Whitsundays',
    source: 'https://www.mainstaysailing.com.au/',
    courses: [
      '/rya/start-yachting/', '/rya/competent-crew/', '/rya/day-skipper-practical/',
      '/rya/coastal-skipper-practical/', '/courses/diesel-engine/', '/courses/marine-radio/',
      '/courses/own-boat-tuition/', '/courses/mile-building/', '/iyt/icc/',
    ],
  },
  {
    school: 'southern-cross-yachting', state: 'queensland', area: 'Brisbane',
    source: 'https://southerncrossyachting.com.au/boating-courses/',
    courses: [
      '/courses/sailing-taster/', '/rya/start-yachting/', '/rya/competent-crew/',
      '/rya/day-skipper-theory/', '/rya/day-skipper-practical/', '/rya/coastal-skipper-practical/',
      '/rya/coastal-skipper-yachtmaster-theory/',
    ],
  },
  {
    school: 'southern-cross-yachting', state: 'queensland', area: 'Whitsundays',
    source: 'https://southerncrossyachting.com.au/course/rya-competent-crew/',
    courses: ['/rya/competent-crew/'],
  },
  {
    school: 'paper-sailors-rock', state: 'queensland', area: 'Brisbane',
    source: 'https://www.papersailorsrock.com.au/sailing-courses/rya-competent-crew/',
    courses: ['/rya/competent-crew/'],
  },
  {
    school: 'blue-water-sailing-school', state: 'queensland', area: 'Whitsundays',
    source: 'https://bluewatersail.com.au/learn-to-sail-whitsundays/',
    courses: ['/iyt/international-crew/', '/iyt/bareboat-skipper/'],
  },
  {
    school: 'blue-water-sailing-school', state: 'victoria', area: 'Melbourne',
    source: 'https://bluewatersail.com.au/',
    courses: ['/iyt/international-crew/', '/iyt/bareboat-skipper/', '/iyt/icc/', '/courses/marine-radio/'],
  },
  {
    school: 'yachtmaster-sailing-school', state: 'victoria', area: 'Melbourne',
    source: 'https://www.yachtmaster.com.au/rya-courses/practical-courses/',
    courses: [
      '/rya/competent-crew/', '/rya/day-skipper-practical/', '/rya/coastal-skipper-practical/',
      '/rya/coastal-skipper-yachtmaster-theory/', '/courses/charter-preparation/',
      '/courses/diesel-engine/', '/courses/marine-radio/', '/courses/mile-building/',
    ],
  },
  {
    school: 'oceanwest-rya-sailing-school', state: 'western-australia', area: 'Busselton',
    source: 'https://www.oceanwest.net.au/courses-sw/',
    courses: [
      '/rya/start-yachting/', '/rya/competent-crew/', '/rya/day-skipper-practical/',
      '/rya/coastal-skipper-practical/', '/iyt/icc/',
    ],
  },
  {
    school: 'adventure-sailing', state: 'western-australia', area: 'Busselton',
    source: 'https://www.adventuresailing.com.au/3-or-5-day-live-aboard-catamaran-sailing-course',
    courses: ['/iyt/international-crew/', '/iyt/flotilla-skipper/', '/iyt/bareboat-skipper/', '/iyt/catamaran/', '/courses/catamaran-sailing/'],
  },
  {
    school: 'sailing-eventide', state: 'western-australia', area: 'Perth and Fremantle',
    source: 'https://www.sailingeventide.com.au/book/',
    courses: ['/iyt/international-crew/', '/iyt/flotilla-skipper/', '/iyt/bareboat-skipper/', '/iyt/catamaran/', '/courses/catamaran-sailing/'],
  },
  {
    school: 'navathome-australia', state: 'online', area: 'Online',
    source: 'https://navathome.com.au/all-our-courses.aspx',
    courses: ['/rya/day-skipper-theory/', '/rya/coastal-skipper-yachtmaster-theory/'],
  },
  {
    school: 'oceanwest-rya-sailing-school', state: 'online', area: 'Online',
    source: 'https://www.oceanwest.net.au/courses-sw/',
    courses: ['/rya/day-skipper-theory/', '/courses/diesel-engine/'],
  },
];

export function getCourseSchoolOfferings(): CourseSchoolOffering[] {
  const schoolsBySlug = new Map(schools.map((school) => [school.sourceSlug, school]));

  return offerings.flatMap(({ school, ...offering }) => {
    const listing = schoolsBySlug.get(school);
    if (!listing?.profile || listing.freshness === 'unverified') return [];
    return [{ ...offering, name: listing.name, profile: listing.profile }];
  }).sort((left, right) => left.name.localeCompare(right.name) || left.area.localeCompare(right.area));
}
