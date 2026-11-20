import type { z } from 'zod';
import type { franchiseEnquirySchema } from '@/schemas/franchiseEnquirySchema';

/** Raw values held by the form (before Zod transforms). */
export type FranchiseEnquiryFormValues = z.input<typeof franchiseEnquirySchema>;

/** Validated, normalised values ready to be sent. */
export type FranchiseEnquiry = z.output<typeof franchiseEnquirySchema>;

/** JSON body POSTed to `${VITE_API_BASE_URL}/franchise-enquiries`. */
export interface FranchiseEnquiryPayload {
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string | null;
  city: string;
  state: string;
  message: string | null;
  source: 'website';
  submittedAt: string;
}

export type EnquiryResult =
  { channel: 'api'; reference?: string } | { channel: 'whatsapp'; url: string };
