import { useState, type FormEvent } from 'react';
import {
  Calendar,
  Clock,
  Users,
  Phone,
  MessageCircle,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { RESTAURANT, buildWhatsAppUrl } from '../data/restaurant';

interface FormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
}

const TIME_SLOTS = [
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
];

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection() {
  const today = getTodayDateString();
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    date: today,
    time: '7:30 PM',
    guests: '2',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>('');

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = 'Please enter your name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.date) {
      next.date = 'Please pick a date.';
    }
    if (!form.time) {
      next.time = 'Please choose a time.';
    }
    if (!form.guests) {
      next.guests = 'Please select the number of guests.';
    }
    return next;
  }

  function handleChange(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  }

  function formatDisplayDate(isoDate: string): string {
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (Number.isNaN(d.getTime())) return isoDate;
    return d.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const readableDate = formatDisplayDate(form.date);
    const guestLabel = form.guests === '1' ? '1 guest' : `${form.guests} guests`;
    const message = [
      'Hello Raandhal by Mishwar, I would like to reserve a table:',
      `• Name: ${form.name.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      `• Date: ${readableDate}`,
      `• Time: ${form.time}`,
      `• Guests: ${guestLabel}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedMessage(message);
    setSubmittedUrl(waUrl);

    // Trigger anchor click rather than window.open for sandbox/iframe compatibility
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <section
      id="reserve"
      className="relative bg-[#F6F1E3] coconut-pattern-light py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left column: Intro + direct contact */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium tracking-wide text-[#8F6A1E]">
              Table Reservation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#143322] sm:text-4xl">
              Reserve your table on WhatsApp
            </h2>
            <div className="kasavu-rule mt-4 w-16" aria-hidden="true" />
            <p className="mt-5 text-base leading-relaxed text-[#4C554C]">
              Planning a family dinner, a team lunch from Koramangala or Hosur
              Road, or a weekend feast? Fill in your details and your request
              will open directly in WhatsApp — no waiting on hold.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#143322]/15 pt-6 text-[15px] text-[#1C231D]">
              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6A1E]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[#143322]">Opening hours</p>
                  <p className="text-[#4C554C]">{RESTAURANT.hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6A1E]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[#143322]">Prefer to call?</p>
                  <a
                    href={RESTAURANT.phoneHref}
                    className="inline-block py-1 font-medium text-[#143322] underline decoration-[#B88B31] underline-offset-4 hover:text-[#8F6A1E] tabular-nums"
                  >
                    {RESTAURANT.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6A1E]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[#143322]">Average cost</p>
                  <p className="text-[#4C554C] tabular-nums">
                    {RESTAURANT.averageCost}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Booking form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAF7EE] border border-[#143322]/15 p-6 sm:p-8">
              <div className="kasavu-band -mx-6 -mt-6 mb-6 sm:-mx-8 sm:-mt-8 sm:mb-8" aria-hidden="true" />

              {submittedUrl ? (
                <div className="space-y-5" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#1E4731]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#143322]">
                        Your WhatsApp message is ready
                      </h3>
                      <p className="mt-1 text-[15px] text-[#4C554C]">
                        We opened WhatsApp with your table details. If it did
                        not open automatically, tap the button below to send
                        your reservation request.
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap border border-[#143322]/12 bg-[#EFE8D5]/70 p-4 font-sans text-sm leading-relaxed text-[#1C231D]">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#143322] px-6 py-3 text-[15px] font-semibold text-[#F6F1E3] transition-colors hover:bg-[#1E4731] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 text-[#DCBA6A]" aria-hidden="true" />
                      Open WhatsApp
                      <ExternalLink className="h-4 w-4 opacity-75" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="inline-flex min-h-[48px] items-center justify-center border border-[#143322]/25 px-5 py-3 text-[15px] font-medium text-[#143322] transition-colors hover:bg-[#EFE8D5] whitespace-nowrap"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="mb-1.5 block text-sm font-semibold text-[#143322]"
                      >
                        Your name
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Arjun Nair"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'booking-name-error' : undefined}
                        className={`min-h-[48px] w-full border bg-[#F6F1E3]/60 px-3.5 text-base text-[#1C231D] placeholder:text-[#6B736A] focus:border-[#B88B31] focus:bg-white ${
                          errors.name ? 'border-[#A63A2B]' : 'border-[#143322]/22'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="booking-name-error"
                          className="mt-1.5 text-sm text-[#A63A2B]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-1.5 block text-sm font-semibold text-[#143322]"
                      >
                        Phone number
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder="e.g. 98765 43210"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                        className={`min-h-[48px] w-full border bg-[#F6F1E3]/60 px-3.5 text-base text-[#1C231D] placeholder:text-[#6B736A] tabular-nums focus:border-[#B88B31] focus:bg-white ${
                          errors.phone ? 'border-[#A63A2B]' : 'border-[#143322]/22'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="booking-phone-error"
                          className="mt-1.5 text-sm text-[#A63A2B]"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#143322]"
                      >
                        <Calendar className="h-4 w-4 text-[#8F6A1E]" aria-hidden="true" />
                        Date
                      </label>
                      <input
                        id="booking-date"
                        name="date"
                        type="date"
                        min={today}
                        value={form.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        className={`min-h-[48px] w-full border bg-[#F6F1E3]/60 px-3 text-base text-[#1C231D] tabular-nums focus:border-[#B88B31] focus:bg-white ${
                          errors.date ? 'border-[#A63A2B]' : 'border-[#143322]/22'
                        }`}
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-sm text-[#A63A2B]">{errors.date}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#143322]"
                      >
                        <Clock className="h-4 w-4 text-[#8F6A1E]" aria-hidden="true" />
                        Time
                      </label>
                      <select
                        id="booking-time"
                        name="time"
                        value={form.time}
                        onChange={(e) => handleChange('time', e.target.value)}
                        className="min-h-[48px] w-full border border-[#143322]/22 bg-[#F6F1E3]/60 px-3 text-base text-[#1C231D] tabular-nums focus:border-[#B88B31] focus:bg-white"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#143322]"
                      >
                        <Users className="h-4 w-4 text-[#8F6A1E]" aria-hidden="true" />
                        Guests
                      </label>
                      <select
                        id="booking-guests"
                        name="guests"
                        value={form.guests}
                        onChange={(e) => handleChange('guests', e.target.value)}
                        className="min-h-[48px] w-full border border-[#143322]/22 bg-[#F6F1E3]/60 px-3 text-base text-[#1C231D] tabular-nums focus:border-[#B88B31] focus:bg-white"
                      >
                        {GUEST_OPTIONS.map((count) => (
                          <option key={count} value={count}>
                            {count === '1' ? '1 guest' : `${count} guests`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[#143322] px-6 py-3.5 text-base font-semibold text-[#F6F1E3] transition-colors hover:bg-[#1E4731] active:scale-[0.99] whitespace-nowrap"
                  >
                    <MessageCircle className="h-5 w-5 text-[#DCBA6A]" aria-hidden="true" />
                    Send Booking on WhatsApp
                  </button>

                  <p className="text-center text-sm text-[#4C554C]">
                    Opens WhatsApp to{' '}
                    <span className="font-medium text-[#143322] tabular-nums">
                      {RESTAURANT.phoneDisplay}
                    </span>{' '}
                    with your booking details pre-filled.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
