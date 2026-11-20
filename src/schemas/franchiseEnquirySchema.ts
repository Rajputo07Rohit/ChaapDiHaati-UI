import { z } from 'zod';
import { indianStatesAndUts } from '@/data/locations';

/** Accepts 10-digit Indian mobile numbers, optionally prefixed with +91 / 91 / 0. */
const INDIAN_MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/;

const stripSpaces = (value: string) => value.replace(/[\s-]/g, '');

/** Normalise to +91XXXXXXXXXX. */
const toE164 = (value: string) => `+91${stripSpaces(value).slice(-10)}`;

const mobileNumber = z
  .string()
  .trim()
  .min(1, 'Please enter a mobile number.')
  .refine(
    (v) => INDIAN_MOBILE.test(stripSpaces(v)),
    'Enter a valid 10-digit Indian mobile number.',
  );

export const franchiseEnquirySchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Please enter your full name.')
      .max(80, 'Name must be 80 characters or fewer.'),
    phone: mobileNumber,
    whatsappSameAsPhone: z.boolean(),
    whatsapp: z.string().trim(),
    email: z.union([z.literal(''), z.email('Enter a valid email address.')]),
    city: z
      .string()
      .trim()
      .min(2, 'Tell us the city or area you have in mind.')
      .max(80, 'City must be 80 characters or fewer.'),
    state: z
      .string()
      .refine(
        (v) => (indianStatesAndUts as readonly string[]).includes(v),
        'Please choose a state.',
      ),
    message: z.string().trim().max(1000, 'Message must be 1000 characters or fewer.'),
    consent: z.boolean().refine(Boolean, 'Please agree so our team can contact you.'),
    /** Honeypot — real visitors never see or fill this field. */
    company: z.string().max(0),
  })
  .superRefine((data, ctx) => {
    if (data.whatsappSameAsPhone) return;
    if (!data.whatsapp) {
      ctx.addIssue({
        code: 'custom',
        path: ['whatsapp'],
        message: 'Please enter your WhatsApp number.',
      });
    } else if (!INDIAN_MOBILE.test(stripSpaces(data.whatsapp))) {
      ctx.addIssue({
        code: 'custom',
        path: ['whatsapp'],
        message: 'Enter a valid 10-digit Indian mobile number.',
      });
    }
  })
  .transform((data) => ({
    fullName: data.fullName,
    phone: toE164(data.phone),
    whatsapp: toE164(data.whatsappSameAsPhone ? data.phone : data.whatsapp),
    email: data.email || null,
    city: data.city,
    state: data.state,
    message: data.message || null,
  }));

export const franchiseEnquiryDefaults = {
  fullName: '',
  phone: '',
  whatsappSameAsPhone: true,
  whatsapp: '',
  email: '',
  city: '',
  state: '',
  message: '',
  consent: false,
  company: '',
};
