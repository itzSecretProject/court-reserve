import courts from '@/assets/images/service-courts.jpg'
import privateCoaching from '@/assets/images/service-private.jpg'
import group from '@/assets/images/service-group.jpg'
import tournaments from '@/assets/images/service-tournaments.jpg'

export const services = [
  {
    title: 'Court Rental',
    description:
      'Book one of our eight hard courts by the hour. Tournament-grade lighting, climate control and a ball machine on request.',
    badge: 'from $28 / hour',
    image: courts,
  },
  {
    title: 'Private Coaching',
    description:
      'One-on-one sessions built around your game, with video analysis and a clear plan for every week.',
    badge: 'from $65 / session',
    image: privateCoaching,
  },
  {
    title: 'Group Clinics',
    description:
      'Small groups of four to six players matched by level. Drills, match play and a lot of fun.',
    badge: 'from $25 / player',
    image: group,
  },
  {
    title: 'Tournaments & Leagues',
    description:
      'Monthly ladders, weekend tournaments and seasonal leagues, so there is always a match on the calendar.',
    badge: '125+ events a year',
    image: tournaments,
  },
]
