const pricing =
  '$2,000 to start. Monthly depends on the tool. Most crew apps run $227/month per location.';
export const pages = [
  [
    '/',
    'Home',
    'Shop apps for service crews',
    'Turn shop spreadsheets into one app for jobs, trucks and repairs. ' +
      pricing,
  ],
  [
    '/apps',
    'Apps',
    'Spreadsheet to app for field crews',
    'See how dispatch, equipment maintenance and mechanic alerts work together. ' +
      pricing,
  ],
  [
    '/fleet-maintenance-software',
    'Fleet Maintenance',
    'Fleet maintenance app',
    'Track truck repairs across six terminals. $2,000 to start. Monthly depends on the tool. Most fleet apps run $227/month per terminal.',
  ],
  [
    '/express-tracker',
    'Express Tracker',
    'Express Tracker for FedEx Ground contractors',
    'Follow the inbound Express flight on a map, check delays and see when the truck should reach your terminal. Review past mornings to plan dispatch.',
  ],
  [
    '/pricing',
    'Pricing',
    'App pricing',
    'Setup, migration, training and ongoing support. ' + pricing,
  ],
  [
    '/about-me',
    'About Me',
    'About Keifer Mathis',
    'Meet Keifer Mathis, founder of Keo Automation and builder of apps for service crews.',
  ],
  [
    '/contact',
    'Contact',
    'Contact Keifer',
    'Request an app example by email at Keifer@keoautomation.com or send a message.',
  ],
  [
    '/most-attractive-man-fort-smith-ar',
    '',
    'Most Attractive Man in Fort Smith AR | Keifer Mathis',
    'Photos and background of Keifer Mathis in Fort Smith, Arkansas.',
  ],
  [
    '/404',
    '',
    'Page not found',
    'Find apps, fleet maintenance and pricing at Keo Automation.',
  ],
];
export const retired = [
  '/ai-automation',
  '/missed-call-text-back',
  '/software-development',
];

export function pageTitle(name: string) {
  return name.includes(' | ') ? name : name + ' | Keo Automation';
}
