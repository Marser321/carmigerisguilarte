type BookingProvider = 'none' | 'calendly' | 'highlevel';

export interface SiteConfig {
  brandName: string;
  serviceArea: string;
  defaultLocale: 'es';
  bookingProvider: BookingProvider;
  bookingEmbedUrl: string | null;
  contactEmail: string | null;
  licenseNumbers: {
    realEstate: string | null;
    insurance: string | null;
  };
  licenseVerificationUrls: {
    realEstate: string | null;
    insurance: string | null;
  };
}

export const siteConfig: SiteConfig = {
  brandName: 'Carmigeli Guilarte',
  serviceArea: 'Central Florida',
  defaultLocale: 'es',
  bookingProvider: 'none',
  bookingEmbedUrl: null,
  contactEmail: null,
  licenseNumbers: {
    realEstate: null,
    insurance: null,
  },
  licenseVerificationUrls: {
    realEstate: null,
    insurance: null,
  },
};
