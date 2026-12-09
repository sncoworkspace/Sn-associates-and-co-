export const BASE_DOMAIN: string;

export interface SeoLocation {
  slug: string;
  name: string;
  state: string;
  type: 'District' | 'State' | 'Metro Hub';
  roc: string;
  ptNote: string;
  industries: string;
}

export interface SeoServiceConfig {
  key: string;
  pathPrefix: string;
  name: string;
  shortName: string;
  targetKeyword: string;
  turnaround: string;
  titleFor: (loc: SeoLocation) => string;
  descFor: (loc: SeoLocation) => string;
  h1For: (loc: SeoLocation) => string;
  featuresFor: (loc: SeoLocation) => string[];
}

export interface ProgrammaticRouteData {
  path: string;
  service: SeoServiceConfig;
  location: SeoLocation;
  title: string;
  description: string;
  canonical: string;
  h1: string;
  category: string;
  schemaType: string;
  details: string[];
  features: string[];
}

export const SEO_LOCATIONS: SeoLocation[];
export const SEO_SERVICES: SeoServiceConfig[];
export function getProgrammaticRoute(serviceKey: string, locationSlug: string): ProgrammaticRouteData | null;
export function getAllProgrammaticRoutes(): ProgrammaticRouteData[];
