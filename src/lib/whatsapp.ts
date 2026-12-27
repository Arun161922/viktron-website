export function buildWhatsAppUrl(rawNumber: string, message: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  if (!digits || /^0+$/.test(digits)) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${digits}?text=${encoded}`;
}

export const defaultWhatsAppEnquiryMessage =
  'Hello VIKTRON Technology & Solutions, I would like to discuss a technology project and request a quote.';

