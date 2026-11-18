/**
 * Experience Store
 * Shared localStorage layer for the Experience and Share Experience pages.
 * Keeps 'placementhub_experiences' key in localStorage.
 */

// Import company logos so Vite bundles them properly
import googleLogo from '../assets/images/companies/google.svg';
import microsoftLogo from '../assets/images/companies/microsoft.svg';
import amazonLogo from '../assets/images/companies/amazon.svg';
import adobeLogo from '../assets/images/companies/adobe.svg';
import infosysLogo from '../assets/images/companies/infosys.svg';
import tcsLogo from '../assets/images/companies/tcs.svg';
import accentureLogo from '../assets/images/companies/accenture.svg';
import wiproLogo from '../assets/images/companies/wipro.svg';
import oracleLogo from '../assets/images/companies/oracle.svg';
import capgeminiLogo from '../assets/images/companies/capgemini.svg';
import goldmanSachsLogo from '../assets/images/companies/goldman-sachs.svg';
import americanExpressLogo from '../assets/images/companies/american-express.svg';
import jpMorganLogo from '../assets/images/companies/jp-morgan.svg';
import ciscoLogo from '../assets/images/companies/cisco.svg';
import atlassianLogo from '../assets/images/companies/atlassian.svg';
import flipkartLogo from '../assets/images/companies/flipkart.svg';
import zomatoLogo from '../assets/images/companies/zomato.svg';
import linkedinLogo from '../assets/images/companies/linkedin.svg';
import paypalLogo from '../assets/images/companies/paypal.svg';
import blinkitLogo from '../assets/images/companies/blinkit.svg';
import meeshoLogo from '../assets/images/companies/meesho.svg';
import cognizantLogo from '../assets/images/companies/cognizant.svg';

export const COMPANY_LOGOS = {
  google: googleLogo,
  microsoft: microsoftLogo,
  amazon: amazonLogo,
  adobe: adobeLogo,
  infosys: infosysLogo,
  tcs: tcsLogo,
  accenture: accentureLogo,
  wipro: wiproLogo,
  oracle: oracleLogo,
  capgemini: capgeminiLogo,
  'goldman-sachs': goldmanSachsLogo,
  'american-express': americanExpressLogo,
  'jp-morgan': jpMorganLogo,
  cisco: ciscoLogo,
  atlassian: atlassianLogo,
  flipkart: flipkartLogo,
  zomato: zomatoLogo,
  linkedin: linkedinLogo,
  paypal: paypalLogo,
  blinkit: blinkitLogo,
  meesho: meeshoLogo,
  cognizant: cognizantLogo
};

export const COMPANIES = {
  google: { name: 'Google', logo: googleLogo },
  microsoft: { name: 'Microsoft', logo: microsoftLogo },
  amazon: { name: 'Amazon', logo: amazonLogo },
  adobe: { name: 'Adobe', logo: adobeLogo },
  infosys: { name: 'Infosys', logo: infosysLogo },
  tcs: { name: 'TCS', logo: tcsLogo },
  accenture: { name: 'Accenture', logo: accentureLogo },
  wipro: { name: 'Wipro', logo: wiproLogo },
  oracle: { name: 'Oracle', logo: oracleLogo },
  capgemini: { name: 'Capgemini', logo: capgeminiLogo },
  'goldman-sachs': { name: 'Goldman Sachs', logo: goldmanSachsLogo },
  'american-express': { name: 'American Express', logo: americanExpressLogo },
  'jp-morgan': { name: 'J.P. Morgan', logo: jpMorganLogo },
  cisco: { name: 'Cisco', logo: ciscoLogo },
  atlassian: { name: 'Atlassian', logo: atlassianLogo },
  flipkart: { name: 'Flipkart', logo: flipkartLogo },
  zomato: { name: 'Zomato', logo: zomatoLogo },
  linkedin: { name: 'LinkedIn', logo: linkedinLogo },
  paypal: { name: 'PayPal', logo: paypalLogo },
  blinkit: { name: 'Blinkit', logo: blinkitLogo },
  meesho: { name: 'Meesho', logo: meeshoLogo },
  cognizant: { name: 'Cognizant', logo: cognizantLogo }
};

const STORAGE_KEY = 'placementhub_experiences';

export const getAll = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn('Could not read saved experiences:', error);
    return [];
  }
};

export const writeAll = (experiences) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(experiences));
    return true;
  } catch (error) {
    console.warn('Could not save experience:', error);
    return false;
  }
};

export const add = (experience) => {
  const experiences = getAll();
  experiences.push(experience);
  return writeAll(experiences);
};

export const remove = (id) => {
  const remaining = getAll().filter((item) => String(item.id) !== String(id));
  return writeAll(remaining);
};

export const getByCompany = (companyId) =>
  getAll().filter((item) => item.company === companyId);

export const ExperienceStore = {
  COMPANIES,
  getAll,
  getByCompany,
  add,
  remove
};

if (typeof window !== 'undefined') {
  window.ExperienceStore = ExperienceStore;
}

export default ExperienceStore;
