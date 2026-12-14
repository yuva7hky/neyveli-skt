import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Mail, MapPin, Phone, Send, ShieldCheck, UserCheck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { contactConfig } from '@/config/contactConfig';
import { siteConfig } from '@/config/siteConfig';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buildWhatsAppUrl, openWhatsAppEnquiry } from '@/services/whatsappService';
import { getMailtoHref, getTelHref } from '@/utils/formatters';
import type { EnquiryPageContext } from '@/types/service.types';

const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(80, 'Name must be 80 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{10,15}$/, 'Please enter a valid 10-digit phone number.'),
  serviceType: z.enum(['travels', 'transport', 'packers-movers', 'contact'], {
    errorMap: () => ({ message: 'Please select a service type.' }),
  }),
  message: z
    .string()
    .trim()
    .min(10, 'Please share brief details of your trip, load, or move (min 10 characters).')
    .max(500, 'Message must be 500 characters or fewer.'),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const SERVICE_LABEL_MAP: Record<ContactFormValues['serviceType'], string> = {
  travels: 'Travels (Tourist Vehicles / Drop Taxi / Acting Driver)',
  transport: 'Goods Transportation (Open / Container Vehicles)',
  'packers-movers': 'Packers & Movers',
  contact: 'General Enquiry',
};

export function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      serviceType: 'travels',
      message: '',
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    const context: EnquiryPageContext = values.serviceType;
    const formattedMessage = `Hello ${contactConfig.shortName},
Name: ${values.fullName}
Phone: ${values.phone}
Service: ${SERVICE_LABEL_MAP[values.serviceType]}
Details: ${values.message}
Please contact me with further information.`;

    toast.success('Enquiry prepared! Opening WhatsApp to send your details.');
    openWhatsAppEnquiry(context, undefined, formattedMessage);
    reset();
  };

  return (
    <>
      <Helmet>
        <title>Contact SKT Neyveli | Sri Krishna Travels &amp; Transport</title>
        <meta
          name="description"
          content={`Contact SKT - ${contactConfig.businessName} at Opp. NLC Arch Gate, Vadakuthu, Neyveli. Call ${contactConfig.phoneDisplay}, WhatsApp ${contactConfig.whatsappDisplay}, or email ${contactConfig.email}.`}
        />
        <link rel="canonical" href={`${siteConfig.domain}/contact`} />
      </Helmet>

      <section className="py-7 sm:py-10">
        <Container>
          <SectionHeading
            title="Contact Sri Krishna Travels"
            subtitle="Reach out directly by phone, email, or WhatsApp enquiry for prompt assistance."
            accentLines
            className="mb-8"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Verified Business Contact Details */}
            <div className="clay-surface flex flex-col justify-between p-5 sm:p-7 lg:col-span-5">
              <div>
                <h2 className="font-display text-xl font-bold text-brand-maroon">
                  Verified Contact Information
                </h2>
                <p className="mt-1.5 text-xs text-brand-slate sm:text-sm">
                  Direct business contact details for all bookings and enquiries.
                </p>

                <div className="mt-5 space-y-4 text-sm">
                  <a
                    href={getTelHref()}
                    className="clay-blush-panel flex items-center gap-3.5 p-3.5 transition-transform hover:-translate-y-0.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-maroon text-white">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-slate">
                        1. Call Number
                      </p>
                      <p className="font-display text-base font-bold text-brand-ink">
                        {contactConfig.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={buildWhatsAppUrl('contact')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clay-blush-panel flex items-center gap-3.5 p-3.5 transition-transform hover:-translate-y-0.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-maroon text-white">
                      <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-slate">
                        2. WhatsApp Enquiry Number
                      </p>
                      <p className="font-display text-base font-bold text-brand-ink">
                        {contactConfig.whatsappDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={getMailtoHref()}
                    className="clay-blush-panel flex items-center gap-3.5 p-3.5 transition-transform hover:-translate-y-0.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-maroon text-white">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-slate">
                        Email Address
                      </p>
                      <p className="break-all font-display text-sm font-bold text-brand-ink sm:text-base">
                        {contactConfig.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 px-1 pt-2 text-xs text-brand-slate sm:text-sm">
                    <UserCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-maroon"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-brand-ink">Proprietor:</strong>{' '}
                      {contactConfig.proprietorName}
                    </span>
                  </div>

                  <div className="flex items-start gap-3 px-1 text-xs text-brand-slate sm:text-sm">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-maroon"
                      aria-hidden="true"
                    />
                    <span>
                      GST: {contactConfig.gstNumber} • Reg: {contactConfig.registrationNumber}
                    </span>
                  </div>

                  <div className="flex items-start gap-3 px-1 text-xs text-brand-slate sm:text-sm">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-maroon"
                      aria-hidden="true"
                    />
                    <span>{contactConfig.address}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => openWhatsAppEnquiry('contact')}
                  className="clay-button-primary flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                >
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                  <span>Chat Directly on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Validated Enquiry Form (React Hook Form + Zod + Sonner) */}
            <div className="clay-surface p-5 sm:p-7 lg:col-span-7">
              <h2 className="font-display text-xl font-bold text-brand-maroon">
                Send a Quick Service Enquiry
              </h2>
              <p className="mt-1.5 text-xs text-brand-slate sm:text-sm">
                Fill in your details below and submit to send a formatted WhatsApp enquiry directly
                to our team.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1.5 block text-xs font-semibold text-brand-ink sm:text-sm"
                    >
                      Your Name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Enter your name"
                      {...register('fullName')}
                      className="clay-inset-well w-full px-4 py-2.5 text-sm text-brand-ink placeholder:text-brand-slate/60 focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-brand-red">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-xs font-semibold text-brand-ink sm:text-sm"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="e.g. 9876543210"
                      {...register('phone')}
                      className="clay-inset-well w-full px-4 py-2.5 text-sm text-brand-ink placeholder:text-brand-slate/60 focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-brand-red">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="serviceType"
                    className="mb-1.5 block text-xs font-semibold text-brand-ink sm:text-sm"
                  >
                    Service Required
                  </label>
                  <select
                    id="serviceType"
                    {...register('serviceType')}
                    className="clay-inset-well w-full px-4 py-2.5 text-sm text-brand-ink focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                  >
                    <option value="travels">
                      Travels (AC / Non-AC Tourist Vehicles, Drop Taxi, Acting Driver)
                    </option>
                    <option value="transport">
                      Goods Transportation (Open / Container Vehicles)
                    </option>
                    <option value="packers-movers">Packers &amp; Movers</option>
                    <option value="contact">General Enquiry</option>
                  </select>
                  {errors.serviceType && (
                    <p className="mt-1 text-xs font-medium text-brand-red">
                      {errors.serviceType.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-semibold text-brand-ink sm:text-sm"
                  >
                    Enquiry Details
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Share pickup & drop locations, date, vehicle preference, or load details..."
                    {...register('message')}
                    className="clay-inset-well w-full resize-y px-4 py-3 text-sm text-brand-ink placeholder:text-brand-slate/60 focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-brand-red">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <Button type="submit" size="lg" fullWidth disabled={isSubmitting}>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Enquiry via WhatsApp</span>
                </Button>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
