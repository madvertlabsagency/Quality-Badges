import { withBase } from './base';
// Funnel choices shared by the client form, the server validator and the PDF.
// Copy rule: no em dashes or en dashes; use "to" for ranges.

// Patch styles Quality Badges makes (qualitybadges.com). Photos are Quality Badges' own production shots from their onboarding upload.
export const PATCH_TYPES = [
  { key: 'emb', label: 'Embroidered', img: withBase('/assets/types/embroidered.webp'), desc: 'Rich texture, vibrant thread and durable backing options.' },
  { key: 'wov', label: 'Woven', img: withBase('/assets/types/woven.webp'), desc: 'High density weave for crisp lines and fine text.' },
  { key: 'pvc', label: 'PVC / Silicone', img: withBase('/assets/types/pvc.webp'), desc: 'Rugged 2D or 3D rubber with vivid color, weatherproof.' },
  { key: 'che', label: 'Chenille', img: withBase('/assets/types/chenille.webp'), desc: 'Classic fuzzy varsity style for jackets, teams and streetwear.' },
  { key: 'lea', label: 'Leather', img: withBase('/assets/types/leather.webp'), desc: 'Genuine or faux, engraved, embossed or printed.' },
  { key: 'sub', label: 'Sublimation', img: withBase('/assets/types/printed.webp'), desc: 'Photo quality print for gradients and full color art.' },
  { key: 'key', label: 'Keychains / Coins', img: withBase('/assets/types/keychain.webp'), desc: 'Custom metal keychains and challenge coins.' },
  { key: 'stk', label: 'Vinyl Stickers', img: withBase('/assets/types/sticker.webp'), desc: 'Durable custom stickers and decals for merch.' },
  { key: 'uns', label: 'Not sure', img: '', desc: '' },
] as const;

export const QUANTITIES = ['10 to 24', '25 to 49', '50 to 99', '100 to 249', '250 to 499', '500 to 999', '1,000+', 'Not sure yet'] as const;

export const BACKINGS = [
  { label: 'Sew on', desc: 'Stitched in place' },
  { label: 'Iron on', desc: 'Heat applied' },
  { label: 'Velcro', desc: 'Hook and loop' },
  { label: 'Adhesive', desc: 'Peel and stick' },
  { label: 'Safety pin', desc: 'Pinned, removable' },
  { label: 'No backing', desc: 'Plain back' },
  { label: 'Not sure', desc: 'We will recommend' },
] as const;

export const DEADLINES = ['ASAP', 'Within 2 weeks', 'Within 1 month', '1 to 2 months', 'Just exploring', 'Specific deadline'] as const;

export const CONTACT_METHODS = ['WhatsApp', 'Phone', 'SMS', 'Email'] as const;

export const ARTWORK_EXTENSIONS = ['png', 'jpg', 'jpeg', 'pdf', 'ai', 'eps', 'svg'] as const;

export const ARTWORK_MIME: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  pdf: 'application/pdf',
  ai: 'application/postscript',
  eps: 'application/postscript',
  svg: 'image/svg+xml',
};

export const DEFAULT_MAX_MB = 25;

// Everything that names the business lives here. Fields left empty are hidden on the page,
// in emails and in the quote PDF. Phone is the US line on qualitybadges.com; WhatsApp is the client's
// WhatsApp Business number from onboarding. Vercel settings can override them:
// NEXT_PUBLIC_BUSINESS_PHONE, NEXT_PUBLIC_BUSINESS_PHONE_DISPLAY, NEXT_PUBLIC_WHATSAPP_NUMBER, NEXT_PUBLIC_BUSINESS_EMAIL.
export const BUSINESS = {
  name: 'Quality Badges',
  nameUpper: 'QUALITY BADGES',
  tagline: 'Custom emblems, done right, done fast',
  codePrefix: 'QBP', // quote codes look like QBP-482913
  phoneDisplay: process.env.NEXT_PUBLIC_BUSINESS_PHONE_DISPLAY || '+1 (208) 330-9551',
  phoneTel: (process.env.NEXT_PUBLIC_BUSINESS_PHONE || '12083309551').replace(/\D/g, ''),
  whatsappDisplay: '+44 7597 633947',
  whatsappTel: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '447597633947').replace(/\D/g, ''),
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'info@qualitybadges.com',
  website: 'https://www.qualitybadges.com',
  websiteLabel: 'qualitybadges.com',
  hours: 'Fast replies on WhatsApp and email',
  address: '1965 Britannia Road West, Unit 208, Mississauga, ON, Canada',
  trustpilotUrl: '', // stays hidden: the client has no public reviews yet
};

// "Quality Badges, address, phone, email" with empty parts left out.
export function contactLine(sep = ', '): string {
  return [BUSINESS.name, BUSINESS.address, BUSINESS.phoneDisplay, BUSINESS.email].filter(Boolean).join(sep);
}

export const QUOTE_CODE_RE = new RegExp(`^${BUSINESS.codePrefix}-\\d{6}$`);
// Finds a quote code inside a WhatsApp message, tolerant of a missing dash or a space.
export const QUOTE_CODE_IN_TEXT = new RegExp(`${BUSINESS.codePrefix}-?\\s?(\\d{6})`, 'i');
// What the customer's WhatsApp opens with on the thank you page and in emails.
export const waVerifyText = (code: string) => `Hi ${BUSINESS.name}, my quote code is ${code}`;

export function extOf(name: string): string {
  const m = /\.([a-z0-9]+)$/i.exec(name);
  return m ? m[1].toLowerCase() : '';
}

export function formatDeadline(deadline: string, date?: string): string {
  if (deadline === 'Specific deadline' && date) {
    return new Date(date + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }
  return deadline;
}
