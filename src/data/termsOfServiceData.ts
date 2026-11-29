export interface TermsSection {
  number: string;
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  contactDetails?: {
    developer: string;
    application: string;
    email: string;
  };
}

export const MAKECV_TERMS_OF_SERVICE = {
  title: 'MakeCV – Terms of Service',
  appName: 'MakeCV',
  platform: 'Android Application',
  developer: 'IK Digitals',
  email: 'imranka641@gmail.com',
  effectiveDate: 'November 29, 2026',
  sections: [
    {
      number: '1',
      id: 'acceptance-of-terms',
      title: 'Acceptance of Terms',
      paragraphs: [
        'By downloading or using MakeCV, you agree to these Terms of Service.',
      ],
    },
    {
      number: '2',
      id: 'about-makecv',
      title: 'About MakeCV',
      paragraphs: [
        'MakeCV is an Android application developed by IK Digitals. It allows users to create, edit, customize, and export professional CVs and resumes.',
      ],
    },
    {
      number: '3',
      id: 'user-responsibilities',
      title: 'User Responsibilities',
      paragraphs: ['You are responsible for:'],
      bullets: [
        'Providing accurate information in your CV.',
        'Ensuring you have permission to use uploaded photographs and other content.',
        'Reviewing your CV before sharing or submitting it.',
        'Keeping your device and exported documents secure.',
      ],
    },
    {
      number: '4',
      id: 'application-usage',
      title: 'Application Usage',
      paragraphs: [
        'You may use MakeCV for lawful personal and professional purposes.',
        'You must not misuse the application or attempt to interfere with its security or functionality.',
      ],
    },
    {
      number: '5',
      id: 'cv-information-files',
      title: 'CV Information and Files',
      paragraphs: [
        "CV information and photographs are stored locally on your device according to the application's storage implementation.",
        'You are responsible for maintaining backups of important exported CV documents.',
      ],
    },
    {
      number: '6',
      id: 'advertisements',
      title: 'Advertisements',
      paragraphs: [
        'MakeCV may display advertisements provided by third-party advertising services, including Google AdMob.',
        'Third-party services are subject to their own terms and privacy policies.',
      ],
    },
    {
      number: '7',
      id: 'intellectual-property',
      title: 'Intellectual Property',
      paragraphs: [
        'The MakeCV application, its branding, software, and original designs are owned by or licensed to IK Digitals.',
        'Users retain responsibility for the content they create and add to their CVs.',
      ],
    },
    {
      number: '8',
      id: 'disclaimer',
      title: 'Disclaimer',
      paragraphs: [
        'MakeCV is a CV creation tool. We do not guarantee employment, interviews, job offers, or acceptance of any resume by an employer.',
        'Users are responsible for checking the accuracy and quality of their documents.',
      ],
    },
    {
      number: '9',
      id: 'changes-to-terms',
      title: 'Changes to the Application and Terms',
      paragraphs: [
        'We may update application features and these Terms of Service when necessary.',
        'Continued use of the application after applicable updates constitutes acceptance of the revised terms.',
      ],
    },
    {
      number: '10',
      id: 'contact',
      title: 'Contact',
      contactDetails: {
        developer: 'IK Digitals',
        application: 'MakeCV',
        email: 'imranka641@gmail.com',
      },
    },
  ] as TermsSection[],
};
