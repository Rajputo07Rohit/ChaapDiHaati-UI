import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleCheck, CircleAlert, LoaderCircle, Send } from 'lucide-react';
import { useForm, useWatch } from 'react-hook-form';
import { Link } from 'react-router';
import { WhatsAppIcon } from '@/assets/icons/BrandIcons';
import { Button } from '@/components/common/Button';
import { indianStatesAndUts } from '@/data/locations';
import { franchiseEnquiryDefaults, franchiseEnquirySchema } from '@/schemas/franchiseEnquirySchema';
import { getErrorMessage, isApiConfigured } from '@/services/apiClient';
import { submitFranchiseEnquiry } from '@/services/enquiryService';
import type { EnquiryResult, FranchiseEnquiry, FranchiseEnquiryFormValues } from '@/types/enquiry';
import { CONTACT, FRANCHISE_GOOGLE_FORM_URL, telUrl } from '@/utils/constants';
import { cn } from '@/utils/cn';
import { fieldA11y, inputClasses } from './fieldProps';
import { FormField } from './FormField';

type Status =
  | { state: 'idle' }
  | { state: 'success'; result: EnquiryResult }
  | { state: 'error'; message: string };

export function FranchiseEnquiryForm() {
  const [status, setStatus] = useState<Status>({ state: 'idle' });
  const viaWhatsApp = !isApiConfigured();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FranchiseEnquiryFormValues, unknown, FranchiseEnquiry>({
    resolver: zodResolver(franchiseEnquirySchema),
    defaultValues: franchiseEnquiryDefaults,
    mode: 'onTouched',
  });

  const sameAsPhone = useWatch({ control, name: 'whatsappSameAsPhone' });

  const onSubmit = async (enquiry: FranchiseEnquiry) => {
    setStatus({ state: 'idle' });
    try {
      const result = await submitFranchiseEnquiry(enquiry);
      setStatus({ state: 'success', result });
      if (result.channel === 'api') reset();
    } catch (error) {
      setStatus({ state: 'error', message: getErrorMessage(error) });
    }
  };

  if (status.state === 'success') {
    return <SuccessPanel result={status.result} onReset={() => setStatus({ state: 'idle' })} />;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5"
      aria-describedby="form-note"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id="fullName"
          label="Full name"
          error={errors.fullName?.message}
          className="sm:col-span-2"
        >
          <input
            {...register('fullName')}
            {...fieldA11y('fullName', errors.fullName?.message)}
            autoComplete="name"
            className={cn(inputClasses(!!errors.fullName), 'h-12')}
          />
        </FormField>

        <FormField
          id="phone"
          label="Contact number"
          error={errors.phone?.message}
          hint="10-digit Indian mobile"
        >
          <input
            {...register('phone')}
            {...fieldA11y('phone', errors.phone?.message, '10-digit Indian mobile')}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            className={cn(inputClasses(!!errors.phone), 'h-12')}
          />
        </FormField>

        <FormField id="email" label="Email" optional error={errors.email?.message}>
          <input
            {...register('email')}
            {...fieldA11y('email', errors.email?.message)}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={cn(inputClasses(!!errors.email), 'h-12')}
          />
        </FormField>

        <div className="sm:col-span-2">
          <label className="inline-flex cursor-pointer items-center gap-3 text-sm font-semibold text-ink-800">
            <input
              type="checkbox"
              {...register('whatsappSameAsPhone')}
              className="size-5 rounded accent-orange-600"
            />
            My WhatsApp number is the same as my contact number
          </label>
        </div>

        {!sameAsPhone && (
          <FormField
            id="whatsapp"
            label="WhatsApp number"
            error={errors.whatsapp?.message}
            className="sm:col-span-2"
          >
            <input
              {...register('whatsapp')}
              {...fieldA11y('whatsapp', errors.whatsapp?.message)}
              type="tel"
              inputMode="tel"
              placeholder="98765 43210"
              className={cn(inputClasses(!!errors.whatsapp), 'h-12')}
            />
          </FormField>
        )}

        <FormField
          id="city"
          label="Preferred franchise location"
          error={errors.city?.message}
          hint="City or area"
        >
          <input
            {...register('city')}
            {...fieldA11y('city', errors.city?.message, 'City or area')}
            autoComplete="address-level2"
            placeholder="e.g. Kanke Road, Ranchi"
            className={cn(inputClasses(!!errors.city), 'h-12')}
          />
        </FormField>

        <FormField id="state" label="State" error={errors.state?.message}>
          <select
            {...register('state')}
            {...fieldA11y('state', errors.state?.message)}
            className={cn(
              inputClasses(!!errors.state),
              'h-12 appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10',
            )}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2316120f' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="" disabled>
              Select a state
            </option>
            {indianStatesAndUts.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="message"
          label="Anything else?"
          optional
          error={errors.message?.message}
          className="sm:col-span-2"
        >
          <textarea
            {...register('message')}
            {...fieldA11y('message', errors.message?.message)}
            rows={4}
            placeholder="Tell us about your site, experience or questions."
            className={cn(inputClasses(!!errors.message), 'resize-y py-3')}
          />
        </FormField>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-0 overflow-hidden opacity-0"
      >
        <label htmlFor="company">Company</label>
        <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register('company')} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-700">
          <input
            type="checkbox"
            {...register('consent')}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-0.5 size-5 shrink-0 rounded accent-orange-600"
          />
          <span>
            I agree that Desi Chaap Di Hatti may contact me by phone, WhatsApp or email about this
            enquiry, as described in the{' '}
            <Link
              to="/privacy-policy"
              className="font-semibold text-orange-700 underline underline-offset-2"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p
            id="consent-error"
            role="alert"
            className="mt-1.5 text-xs font-semibold text-orange-700"
          >
            {errors.consent.message}
          </p>
        )}
      </div>

      {status.state === 'error' && (
        <div
          role="alert"
          className="flex gap-3 rounded-2xl bg-orange-50 p-4 text-sm text-orange-800 ring-1 ring-orange-200"
        >
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-bold">{status.message}</p>
            <p className="mt-1">
              You can also call{' '}
              <a href={telUrl()} className="font-bold underline">
                {CONTACT.phoneDisplay}
              </a>{' '}
              or use our{' '}
              <a
                href={FRANCHISE_GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline"
              >
                enquiry form
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : viaWhatsApp ? (
          <>
            <WhatsAppIcon size={18} />
            Continue to WhatsApp
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden="true" />
            Send enquiry
          </>
        )}
      </Button>
      <p id="form-note" className="text-xs text-ink-600">
        {viaWhatsApp
          ? 'We’ll prepare a WhatsApp message with your details — you choose when to send it.'
          : 'Our team will contact you soon.'}
      </p>
    </form>
  );
}

function SuccessPanel({ result, onReset }: { result: EnquiryResult; onReset: () => void }) {
  if (result.channel === 'whatsapp') {
    return (
      <div role="status" className="rounded-card bg-cream-100 p-6 text-center sm:p-10">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#25D366] text-white">
          <WhatsAppIcon size={28} />
        </span>
        <h3 className="mt-5 text-2xl">Almost done!</h3>
        <p className="mx-auto mt-2 max-w-md text-ink-600">
          Your enquiry is ready. Tap below to open WhatsApp and send it to our franchise team.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3">
          <Button href={result.url} size="lg" className="bg-[#1a9e4b] hover:bg-[#15803d]">
            <WhatsAppIcon size={18} />
            Send on WhatsApp
          </Button>
          <button
            type="button"
            onClick={onReset}
            className="text-sm font-semibold text-ink-600 underline underline-offset-4"
          >
            Edit my details
          </button>
        </div>
      </div>
    );
  }

  return (
    <div role="status" className="rounded-card bg-cream-100 p-6 text-center sm:p-10">
      <CircleCheck className="mx-auto size-14 text-leaf-600" aria-hidden="true" />
      <h3 className="mt-5 text-2xl">Thank you for contacting Desi Chaap Di Hatti</h3>
      <p className="mx-auto mt-2 max-w-md text-ink-600">
        Our team will contact you soon.
        {result.reference && (
          <>
            {' '}
            Your reference: <strong>{result.reference}</strong>.
          </>
        )}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 text-sm font-semibold text-orange-700 underline underline-offset-4"
      >
        Send another enquiry
      </button>
    </div>
  );
}
