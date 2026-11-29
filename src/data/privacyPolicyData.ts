export interface PrivacyPolicySection {
  number: string;
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  afterBulletsParagraphs?: string[];
  externalLink?: {
    label: string;
    url: string;
  };
  contactDetails?: {
    app: string;
    developer: string;
    email: string;
  };
}

export const MAKECV_PRIVACY_POLICY = {
  title: 'Privacy Policy – MakeCV',
  appName: 'MakeCV',
  platform: 'Android Application',
  developer: 'IK Digitals',
  email: 'imranka641@gmail.com',
  effectiveDate: 'November 29, 2026',
  sections: [
    {
      number: '1',
      id: 'introduction',
      title: 'Introduction',
      paragraphs: [
        'MakeCV is an Android application that helps users create, edit, customize, and export professional CVs and resumes.',
        'We respect your privacy and aim to protect your personal information.',
      ],
    },
    {
      number: '2',
      id: 'local-storage',
      title: 'Information Stored on Your Device',
      paragraphs: ['MakeCV allows you to enter information such as:'],
      bullets: [
        'Your name and contact details.',
        'Professional summary.',
        'Education and work experience.',
        'Skills, projects, and certifications.',
        'Profile photographs and social media links.',
      ],
      afterBulletsParagraphs: [
        "This information is stored locally on your device using the application's local storage.",
        'MakeCV does not require users to create an account.',
      ],
    },
    {
      number: '3',
      id: 'advertising',
      title: 'Advertising',
      paragraphs: [
        'MakeCV uses Google AdMob to display advertisements.',
        'Google Mobile Ads may collect or process information such as:',
      ],
      bullets: [
        'Advertising identifiers.',
        'Device information.',
        'IP address.',
        'Advertising interactions and usage information.',
      ],
      afterBulletsParagraphs: [
        'This information may be used for advertising delivery, measurement, fraud prevention, and related purposes.',
        "For more information, visit Google's advertising privacy information:",
      ],
      externalLink: {
        label: 'https://policies.google.com/technologies/ads',
        url: 'https://policies.google.com/technologies/ads',
      },
    },
    {
      number: '4',
      id: 'information-sharing',
      title: 'Information Sharing',
      paragraphs: [
        "MakeCV does not operate its own cloud service for uploading users' CV information.",
        'CV content and profile photographs are not intentionally transmitted to MakeCV servers.',
        'However, third-party advertising services may process information as described in their privacy policies.',
      ],
    },
    {
      number: '5',
      id: 'data-security-retention',
      title: 'Data Security and Retention',
      paragraphs: [
        'Your CV information is stored on your device. You are responsible for protecting access to your device.',
        'Uninstalling the application or clearing its app data may delete locally stored CV information.',
      ],
    },
    {
      number: '6',
      id: 'childrens-privacy',
      title: "Children's Privacy",
      paragraphs: [
        'MakeCV is not specifically designed to collect personal information from children. We do not knowingly collect personal information directly from children.',
      ],
    },
    {
      number: '7',
      id: 'your-choices',
      title: 'Your Choices',
      paragraphs: ['You can:'],
      bullets: [
        'Edit or delete CV information within the application.',
        'Remove profile photographs.',
        'Manage advertising preferences through your Android or Google settings.',
        'Uninstall the application to remove its locally stored application data.',
      ],
    },
    {
      number: '8',
      id: 'policy-changes',
      title: 'Changes to This Policy',
      paragraphs: [
        'This Privacy Policy may be updated when application features or privacy practices change. Updated versions will be published on this webpage.',
      ],
    },
    {
      number: '9',
      id: 'contact-us',
      title: 'Contact Us',
      paragraphs: ['For questions about this Privacy Policy, contact:'],
      contactDetails: {
        app: 'MakeCV',
        developer: 'IK Digitals',
        email: 'imranka641@gmail.com',
      },
    },
  ] as PrivacyPolicySection[],
};
