export interface Service {
  slug: string
  name: string
  shortName: string
  description: string
  longDescription: string
  tags: string[]
  photo: string
  category: 'residential' | 'commercial' | 'specialty'
  features: string[]
  icon: string
}

export const services: Service[] = [
  {
    slug: 'renovation-remodeling',
    name: 'Renovation & Remodeling',
    shortName: 'Renovation',
    description:
      'Complete interior transformations — kitchens, bathrooms, basements, and whole-home renovations built to last.',
    longDescription:
      'From a single bathroom refresh to a complete home transformation, Mitri Brothers delivers renovation and remodeling services that combine craftsmanship with efficiency. We handle everything from initial design concepts through final finishing touches.',
    tags: ['Kitchen', 'Bathroom', 'Basement', 'Whole-Home'],
    photo: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?w=800&h=600&fit=crop',
    category: 'residential',
    icon: '🏠',
    features: [
      'Full kitchen remodels with custom cabinetry',
      'Bathroom renovations — tile, fixtures, vanities',
      'Basement finishing and waterproofing',
      'Whole-home renovations and additions',
      'ADA-compliant upgrades',
      '1-Year Workmanship Warranty',
    ],
  },
  {
    slug: 'roofing-exterior',
    name: 'Roofing & Exterior',
    shortName: 'Roofing',
    description:
      'GAF Certified roofing installation, siding, windows, and all exterior work — done right the first time.',
    longDescription:
      'As a GAF Certified Weather Stopper Roofing Contractor, Mitri Brothers delivers premium roofing solutions backed by manufacturer warranties. We also install siding, windows, gutters, and all exterior systems.',
    tags: ['Roofing', 'Siding', 'Windows', 'Gutters'],
    photo: 'https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg?w=800&h=600&fit=crop',
    category: 'residential',
    icon: '🏚',
    features: [
      'GAF Certified Weather Stopper roofing',
      'Asphalt shingles, metal roofing, flat roofs',
      'Vinyl, fiber cement, and wood siding',
      'Andersen Windows dealer and installer',
      'Seamless gutter installation',
      '24/7 Emergency storm damage service',
    ],
  },
  {
    slug: 'design-planning',
    name: 'Design & Planning',
    shortName: 'Design',
    description:
      'Professional blueprints, floor plans, permits, interior design, and site planning for any project scale.',
    longDescription:
      'Our design and planning team bridges the gap between your vision and a shovel in the ground. From conceptual drawings to permit-ready blueprints, we handle the full pre-construction process.',
    tags: ['Floor Plans', 'Blueprints', 'Permits', 'Interior Design'],
    photo: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?w=800&h=600&fit=crop',
    category: 'residential',
    icon: '📐',
    features: [
      'Conceptual and schematic design',
      'CAD floor plans and elevations',
      'Permit application and approval',
      'Interior design consultation',
      'Site planning and zoning review',
      'Material specification and budgeting',
    ],
  },
  {
    slug: 'electrical',
    name: 'Electrical Services',
    shortName: 'Electrical',
    description:
      'Full electrical services — panel upgrades, rewiring, smart home automation, and lighting installation.',
    longDescription:
      'Our licensed electricians handle everything from simple fixture swaps to complete panel upgrades and smart home integration. Safety, code compliance, and clean workmanship are our standards.',
    tags: ['Rewiring', 'Panel Upgrades', 'Smart Home', 'Lighting'],
    photo: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?w=800&h=600&fit=crop',
    category: 'specialty',
    icon: '⚡',
    features: [
      'Electrical panel upgrades and replacements',
      'Full home rewiring',
      'Smart home automation and integration',
      'Recessed and decorative lighting installation',
      'EV charger installation',
      'Code compliance inspections',
    ],
  },
  {
    slug: 'plumbing',
    name: 'Plumbing',
    shortName: 'Plumbing',
    description:
      'Residential and commercial plumbing — fixture installation, pipe repair, water heaters, and full system overhauls.',
    longDescription:
      'From leaky faucets to full system replacements, our licensed plumbers deliver fast, reliable plumbing services across the Lehigh Valley. We work with Moen, Kohler, and other leading brands.',
    tags: ['Installation', 'Repair', 'Water Heaters', 'Fixtures'],
    photo: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?w=800&h=600&fit=crop',
    category: 'specialty',
    icon: '🔧',
    features: [
      'Fixture installation and replacement',
      'Pipe repair and repiping',
      'Water heater installation (tank and tankless)',
      'Drain cleaning and hydro-jetting',
      'Bathroom and kitchen rough-in plumbing',
      'Emergency plumbing response',
    ],
  },
  {
    slug: 'hvac',
    name: 'HVAC',
    shortName: 'HVAC',
    description:
      'Heating, cooling, and ventilation systems — installations, replacements, and emergency repairs across Lehigh Valley.',
    longDescription:
      'Mitri Brothers installs and services all major HVAC brands including Carrier and Honeywell. From new construction installs to emergency furnace repairs, our certified technicians keep your home comfortable year-round.',
    tags: ['Furnace', 'AC', 'Installation', 'Repair'],
    photo: 'https://images.pexels.com/photos/8486944/pexels-photo-8486944.jpeg?w=800&h=600&fit=crop',
    category: 'specialty',
    icon: '❄️',
    features: [
      'Central air conditioning installation',
      'Furnace and boiler replacement',
      'Heat pump systems',
      'Ductwork design and installation',
      'HVAC system maintenance plans',
      '24/7 emergency heating and cooling service',
    ],
  },
  {
    slug: 'commercial',
    name: 'Commercial Construction',
    shortName: 'Commercial',
    description:
      'Build-outs, fitouts, renovations, and ground-up commercial construction across the Greater Lehigh Valley.',
    longDescription:
      'Mitri Brothers brings the same family-built quality to commercial projects. We specialize in office build-outs, retail fitouts, restaurant renovations, and light industrial construction.',
    tags: ['Build-Outs', 'Fitouts', 'Renovations', 'Design-Build'],
    photo: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?w=800&h=600&fit=crop',
    category: 'commercial',
    icon: '🏢',
    features: [
      'Office and retail tenant fitouts',
      'Restaurant and food service construction',
      'Commercial exterior renovations',
      'ADA compliance upgrades',
      'Design-build services',
      'Project management and general contracting',
    ],
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}

export function getServicesByCategory(category: Service['category']): Service[] {
  return services.filter((s) => s.category === category)
}
