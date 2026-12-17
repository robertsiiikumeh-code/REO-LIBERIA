export interface PageMeta {
  title: string;
  description: string;
  path: string;
}

const SITE_URL = 'https://reo-liberia.vercel.app';
const DEFAULT_META: PageMeta = {
  title: 'REO-LIBERIA — Service. Impact. Legacy.',
  description:
    'The Revealers Educating Organization (REO-LIBERIA) empowers Liberian students, educators, and communities through WASSCE/WAEC tutorials, CRITISAP, CEMP, Giveaway Charity, and Professional Image & Branding.',
  path: '/',
};

const ROUTE_META: Record<string, PageMeta> = {
  '/': DEFAULT_META,
  '/about': {
    title: 'About Us — REO-LIBERIA | Service. Impact. Legacy.',
    description:
      'Learn about The Revealers Educating Organization (REO-LIBERIA), founded January 5, 2024 to transform lives through education, mentorship, critical thinking, and professional branding.',
    path: '/about',
  },
  '/leadership': {
    title: 'Leadership & Team — REO-LIBERIA',
    description:
      'Meet the executive leaders, educators, researchers, and youth advocates guiding REO-LIBERIA across Liberia.',
    path: '/leadership',
  },
  '/program': {
    title: 'Programs — WASSCE, CRITISAP, CEMP & More | REO-LIBERIA',
    description:
      'Explore REO-LIBERIA flagship programs: WASSCE/WAEC Tutorial Program, CRITISAP, Career Expertise Motivation Program (CEMP), Giveaway Charity, and MPP through PIB.',
    path: '/program',
  },
  '/resources': {
    title: 'Resources, Study Packs & Practice Quiz — REO-LIBERIA',
    description:
      'Download free WASSCE/WAEC study guides, CRITISAP critical thinking toolkits, and take our interactive offline-ready practice quiz.',
    path: '/resources',
  },
  '/media': {
    title: 'Media & Field Dispatches — REO-LIBERIA',
    description:
      'Photos, field stories, press briefs, and event highlights from REO-LIBERIA cohorts and outreach across 9 Liberian counties.',
    path: '/media',
  },
  '/support': {
    title: 'Support & Sponsor a Student — REO-LIBERIA',
    description:
      'Sponsor Liberian students with learning packs, CRITISAP seats, and WASSCE revision materials via MTN Mobile Money, Orange Money, or partner pledges.',
    path: '/support',
  },
  '/register': {
    title: 'Register for a Program — REO-LIBERIA',
    description:
      'Apply for upcoming REO-LIBERIA cohorts including WASSCE/WAEC tutorials, CRITISAP, CEMP, and online professional branding workshops.',
    path: '/register',
  },
  '/verify': {
    title: 'Verify Certificate — REO-LIBERIA',
    description:
      'Instantly verify authentic REO-LIBERIA program completion and participation certificates by certificate ID.',
    path: '/verify',
  },
  '/contact': {
    title: 'Contact Us — REO-LIBERIA',
    description:
      'Connect with REO-LIBERIA in Monrovia, Liberia for school partnerships, student nominations, mentorship, or Monitoring & Evaluation collaboration.',
    path: '/contact',
  },
  '/admin': {
    title: 'Admin Portal — REO-LIBERIA',
    description: 'Internal analytics and program management portal for REO-LIBERIA.',
    path: '/admin',
  },
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function updatePageMeta(pathname: string) {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const meta = ROUTE_META[normalized] ?? {
    title: 'Page Not Found — REO-LIBERIA',
    description: DEFAULT_META.description,
    path: normalized,
  };

  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', `${SITE_URL}${meta.path}`);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);

  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    canonical.href = `${SITE_URL}${meta.path}`;
  }
}
