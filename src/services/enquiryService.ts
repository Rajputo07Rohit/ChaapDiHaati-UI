import type { EnquiryResult, FranchiseEnquiry, FranchiseEnquiryPayload } from '@/types/enquiry';
import { whatsappUrl } from '@/utils/constants';
import { apiClient, isApiConfigured } from './apiClient';

export const FRANCHISE_ENQUIRY_ENDPOINT = '/franchise-enquiries';

export function toPayload(enquiry: FranchiseEnquiry): FranchiseEnquiryPayload {
  return { ...enquiry, source: 'website', submittedAt: new Date().toISOString() };
}

export function buildWhatsAppEnquiryMessage(enquiry: FranchiseEnquiry) {
  return [
    'Hello Desi Chaap Di Hatti, I would like to enquire about a franchise.',
    '',
    `Name: ${enquiry.fullName}`,
    `Contact number: ${enquiry.phone}`,
    `WhatsApp number: ${enquiry.whatsapp}`,
    enquiry.email && `Email: ${enquiry.email}`,
    `Location for franchise: ${enquiry.city}, ${enquiry.state}`,
    enquiry.message && `Message: ${enquiry.message}`,
  ]
    .filter((line) => line !== null)
    .join('\n');
}

/**
 * Sends a franchise enquiry.
 *
 * - With `VITE_API_BASE_URL` set, POSTs JSON to the backend (see README → API contract).
 * - Without it, returns a pre-filled WhatsApp link so the visitor can send the
 *   enquiry directly to the business — no backend required.
 */
export async function submitFranchiseEnquiry(enquiry: FranchiseEnquiry): Promise<EnquiryResult> {
  if (!isApiConfigured()) {
    return { channel: 'whatsapp', url: whatsappUrl(buildWhatsAppEnquiryMessage(enquiry)) };
  }

  const { data } = await apiClient.post<{ id?: string }>(
    FRANCHISE_ENQUIRY_ENDPOINT,
    toPayload(enquiry),
  );
  return { channel: 'api', reference: data?.id };
}
