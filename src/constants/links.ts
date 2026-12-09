const WHATSAPP_BASE = 'https://wa.me/5561994243342';

export const GENERAL_WHATSAPP_URL =
  'https://wa.me/5561994243342?text=Ol%C3%A1%20Arthur%2C%20vi%20o%20site%20do%20studio.arthur%20e%20gostaria%20de%20uma%20pr%C3%A9via%20para%20o%20meu%20neg%C3%B3cio.';

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export const PLAN_WHATSAPP_URLS = {
  landingExpress: buildWhatsAppUrl(
    'Olá Arthur, vi o site do studio.arthur e gostaria de solicitar uma proposta para a opção Landing Page Expressa.'
  ),
  institutionalSite: buildWhatsAppUrl(
    'Olá Arthur, vi o site do studio.arthur e gostaria de solicitar uma proposta para a opção Site Institucional.'
  ),
  sitePlusWhatsappBot: buildWhatsAppUrl(
    'Olá Arthur, vi o site do studio.arthur e gostaria de consultar detalhes sobre a opção Site + Automação no WhatsApp.'
  ),
} as const;

export const INSTAGRAM_URL = 'https://instagram.com/studio.arthur';
