// HireSmart Full Company Logo Showcase

const LOGO_BASE_PATH =
  `${import.meta.env.BASE_URL}images/companies`


// Static company configuration

export const companyData = [

  {
    id: 'google',
    name: 'Google',
    logo: `${LOGO_BASE_PATH}/google.svg`,
    initials: 'G',
    brandColor: '#4285F4',
  },

  {
    id: 'microsoft',
    name: 'Microsoft',
    logo: `${LOGO_BASE_PATH}/microsoft.svg`,
    initials: 'MS',
    brandColor: '#737373',
  },

  {
    id: 'amazon',
    name: 'Amazon',
    logo: `${LOGO_BASE_PATH}/amazon.svg`,
    initials: 'A',
    brandColor: '#FF9900',
  },

  {
    id: 'infosys',
    name: 'Infosys',
    logo: `${LOGO_BASE_PATH}/infosys.svg`,
    initials: 'INF',
    brandColor: '#007CC3',
  },

  {
    id: 'tcs',
    name: 'Tata Consultancy Services',
    logo: `${LOGO_BASE_PATH}/tcs.svg`,
    initials: 'TCS',
    brandColor: '#0078D4',
  },

  {
    id: 'ibm',
    name: 'IBM',
    logo: `${LOGO_BASE_PATH}/ibm.svg`,
    initials: 'IBM',
    brandColor: '#0F62FE',
  },

  {
    id: 'accenture',
    name: 'Accenture',
    logo: `${LOGO_BASE_PATH}/accenture.svg`,
    initials: 'AC',
    brandColor: '#A100FF',
  },

  {
    id: 'wipro',
    name: 'Wipro',
    logo: `${LOGO_BASE_PATH}/wipro.svg`,
    initials: 'W',
    brandColor: '#4338CA',
  },

  {
    id: 'cognizant',
    name: 'Cognizant',
    logo: `${LOGO_BASE_PATH}/cognizant.svg`,
    initials: 'CT',
    brandColor: '#0033A0',
  },

  {
    id: 'capgemini',
    name: 'Capgemini',
    logo: `${LOGO_BASE_PATH}/capgemini.svg`,
    initials: 'CG',
    brandColor: '#0070AD',
  },

  {
    id: 'deloitte',
    name: 'Deloitte',
    logo: `${LOGO_BASE_PATH}/deloitte.svg`,
    initials: 'D',
    brandColor: '#86BC25',
  },

  {
    id: 'hcltech',
    name: 'HCLTech',
    logo: `${LOGO_BASE_PATH}/hcltech.svg`,
    initials: 'HCL',
    brandColor: '#0066CC',
  },

  {
    id: 'tech-mahindra',
    name: 'Tech Mahindra',
    logo: `${LOGO_BASE_PATH}/tech-mahindra.svg`,
    initials: 'TM',
    brandColor: '#E31837',
  },

  {
    id: 'oracle',
    name: 'Oracle',
    logo: `${LOGO_BASE_PATH}/oracle.svg`,
    initials: 'O',
    brandColor: '#C74634',
  },

  {
    id: 'adobe',
    name: 'Adobe',
    logo: `${LOGO_BASE_PATH}/adobe.svg`,
    initials: 'AD',
    brandColor: '#FF0000',
  },

]


// Logo appearance configuration

export const COMPANY_LOGO_CONFIG = {

  width: 160,

  height: 55,

  mobileWidth: 120,

  mobileHeight: 42,

  objectFit: 'contain',

  showCompanyName: false,

  preserveBrandColors: true,

}


// Marquee animation configuration

export const COMPANY_MARQUEE_CONFIG = {

  animationDuration: 45,

  direction: 'right',

  pauseOnHover: true,

  pauseOnFocus: true,

  showManualControls: true,

  respectReducedMotion: true,

}


// Company showcase content

export const COMPANY_SHOWCASE_CONTENT = {

  badge: 'EXPLORE THE WORLD OF OPPORTUNITIES',

  title: 'Discover your next',

  highlightedTitle: 'career destination.',

  description:
    'Explore leading names across the technology and business world.',

  disclaimer:
    'Company logos are displayed for illustrative purposes only. No partnership, affiliation, or current job availability is implied.',

}