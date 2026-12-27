export const pricing = '$2,000 to start. $227 per terminal per month.';
export const pages = [
  [
    '/',
    'Home',
    'The All-in-One App for FedEx Contractors',
    'Manage fleet maintenance, track Express arrivals and plan dispatch in one FedEx contractor app. ' + pricing,
  ],
  [
    '/apps',
    'Apps',
    'FedEx Contractor App Tools and Custom Crew Apps',
    'Explore mechanic texts, dispatch tools and team messaging in one FedEx contractor app. ' + pricing,
  ],
  [
    '/fleet-maintenance-software',
    'Fleet Maintenance',
    'Fleet Maintenance for FedEx Contractors',
    'Report truck issues, text mechanics and track repairs across terminals in the FedEx contractor app. ' + pricing,
  ],
  [
    '/express-tracker',
    'Express Tracker',
    'Express Tracker for FedEx Contractors',
    'Check Express arrival estimates by terminal and review flight history in the FedEx contractor app. ' + pricing,
  ],
  [
    '/pricing',
    'Pricing',
    'FedEx Contractor App Pricing',
    'See what setup, training and ongoing support include for the all-in-one FedEx contractor app. ' + pricing,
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
