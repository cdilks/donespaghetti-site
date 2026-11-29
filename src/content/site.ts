export const company = {
  name: 'Done Spaghetti',
  legalName: 'Done Spaghetti LLC',
  state: 'Delaware',
  email: 'support@donespaghetti.com',
  url: 'https://donespaghetti.com',
  tagline: 'Useful apps that make everyday tasks easier.',
} as const

export interface App {
  name: string
  summary: string
  /** Short highlights shown as a checklist on the home page card. */
  features: string[]
  /** One-line price note under the download button. */
  pricing: string
  /** Public Google Play listing. Apps without one (still in closed testing) are
   *  covered by the Privacy Policy but not shown as a home page card. */
  playUrl?: string
  /** Data-related features, listed in the Privacy Policy's "Apps covered" section. */
  dataNotes: string[]
  /** Page explaining how to delete an account, for Apps with sign-in. */
  deleteAccountPath?: string
}

export const apps: App[] = [
  {
    name: 'ChannelScan – WiFi Analyzer',
    summary:
      'Find dead zones, pick the least crowded WiFi channel, and run speed tests that track your connection over time.',
    features: [
      'Channel crowding at a glance',
      'Speed tests with on-device history',
      'IP and DNS tools',
    ],
    pricing: 'Free, with optional Pro features',
    playUrl:
      'https://play.google.com/store/apps/details?id=com.donespaghetti.wifi_analyzer',
    dataNotes: [
      'Scans nearby WiFi networks on your device. Android requires location permission for WiFi scanning; ChannelScan does not send your location to us.',
      'Speed tests use Measurement Lab (M-Lab). Speed test history is stored only on your device.',
      'IP & DNS tools can look up your public IP address using ipinfo.io.',
      'Shows ads through Google AdMob and offers optional Pro features through Google Play Billing.',
    ],
  },
  {
    name: 'Brasa',
    summary:
      'A calm focus timer that alternates focus sessions with short and long breaks, and tracks your streaks over time.',
    features: [
      'Focus and break intervals you can tune',
      'Live countdown in your notifications',
      '12-week focus history with streaks',
    ],
    pricing: 'Free, no ads',
    playUrl: 'https://play.google.com/store/apps/details?id=com.donespaghetti.brasa',
    dataNotes: [
      'Does not show ads and does not collect the advertising ID.',
      'Sends crash reports through Firebase Crashlytics (stack trace, device model, OS version, app version, and a random installation ID). Crash reports are kept for 90 days.',
      'Sends usage analytics through Google Analytics for Firebase, such as a focus session starting, completing, or being skipped, and which screen was opened. Analytics may derive an approximate location from your IP address. You can turn analytics off in Settings → Share anonymous usage data.',
      'Timer settings and focus history are stored only on your device unless you choose to sign in.',
      'Optional sign-in with Google, where available in your version of Brasa, backs up and syncs your timer settings and focus history (a count of completed focus sessions per day) through Firebase Authentication and Cloud Firestore. See "Accounts and sign-in" above.',
    ],
    deleteAccountPath: '/brasa/delete-account',
  },
  {
    name: 'Mileage (Beta)',
    summary: 'A business mileage log that records your drives automatically.',
    features: [],
    pricing: 'Free during the beta',
    dataNotes: [
      'Requires an account. You sign in with Google, with an email and password, or with an emailed sign-in link, through Firebase Authentication. Cloud Firestore stores a small profile for your account: your email address, name, plan, number of seats, when the account was created and last used, and the driver type you pick (gig, self-employed, or employee). See "Accounts and sign-in" above.',
      "Uses precise location, including in the background when you choose \"Allow all the time,\" to detect and record your drives automatically. Your trips, routes, places, vehicle, and odometer readings are stored only on your device and are never sent to us. When you view a trip's map, Google receives the map area around that trip through the Google Maps SDK (see \"Third-party services we use\" above).",
      "Reads physical activity and your car's Bluetooth or Android Auto connection on your device only, to know when a drive starts.",
      'Draws trip maps with the Google Maps SDK. Showing a map downloads map tiles for the area shown from Google, and the SDK sends Google your IP address, device model, OS version, an SDK-only pseudonymous identifier, crash details from inside the SDK, and map interactions such as panning and zooming.',
      "Sends anonymous battery and performance diagnostics through Google Analytics for Firebase, such as battery use around drives and why the app was closed, along with Analytics' automatic events, an app-instance identifier, your device model, and your Android version. Mileage sends no location, trip, address, or vehicle data, though Analytics may derive an approximate location from your IP address.",
      'Does not show ads and does not collect the advertising ID. Ad personalization is turned off. There are no in-app purchases yet.',
    ],
    deleteAccountPath: '/mileage/delete-account',
  },
]

/** Apps with a public Google Play listing, shown as cards on the home page. */
export const listedApps = apps.filter((app): app is App & { playUrl: string } => !!app.playUrl)

export interface RouteMeta {
  path: string
  title: string
  description: string
}

export const routes = {
  home: {
    path: '/',
    title: 'Done Spaghetti LLC',
    description:
      'Done Spaghetti builds useful mobile apps that make everyday tasks easier.',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy · Done Spaghetti LLC',
    description:
      'How Done Spaghetti LLC apps and website collect, use, and protect your information.',
  },
  terms: {
    path: '/terms-of-service',
    title: 'Terms of Service · Done Spaghetti LLC',
    description: 'The terms that apply to every Done Spaghetti LLC app and service.',
  },
  brasaDeleteAccount: {
    path: '/brasa/delete-account',
    title: 'Delete your Brasa account · Done Spaghetti LLC',
    description:
      'How to delete your Brasa account and synced data, in the app or by email request.',
  },
  mileageDeleteAccount: {
    path: '/mileage/delete-account',
    title: 'Delete your Mileage account · Done Spaghetti LLC',
    description:
      'How to delete your Mileage account and data, in the app or by email request.',
  },
  notFound: {
    path: '/404',
    title: 'Page not found · Done Spaghetti LLC',
    description: 'This page does not exist.',
  },
} satisfies Record<string, RouteMeta>
