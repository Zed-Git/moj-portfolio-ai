/**
 * Centralni podaci sajta (SEO + društvene mreže).
 *
 * Lični profili (Prof. Dr. Zdravko Mijailović). Override preko VITE_LINKEDIN_URL / VITE_X_URL
 * u .env i Vercel → Environment Variables ako treba drugačiji URL.
 */
export const SITE_URL = 'https://www.mdzdravko.com'

/** Produkcioni naslov / OG / Twitter (isti standard kao webmakego & medex layout metadata) */
export const SITE_TITLE =
  'Dr. Zdravko Mijailović | Cardiology, AI Builder & Health-Tech Portfolio'

export const SITE_DESCRIPTION =
  'Executive portfolio of Dr. Zdravko Mijailović — cardiologist (MD, PhD, FACC, ARDMS), AI-driven health-tech builder, clinical research collaboration, and evidence-based medicine.'

export const OG_SITE_NAME = 'Dr. Zdravko Mijailović'
export const OG_IMAGE_PATH = '/og-image.webp'

/** Profesionalni kontakt mejl (Zoho) — prijem forme, mailto, SEO, admin login */
export const CONTACT_EMAIL = 'hello@mdzdravko.com'

/** Admin panel — isti profesionalni mejl kao kontakt forma */
export const ADMIN_EMAIL = CONTACT_EMAIL

/** Lični LinkedIn (MD, PhD, RDCS, FACC) */
const DEFAULT_LINKEDIN =
  'https://www.linkedin.com/in/zdravko-mijailovic-md-phd-rdcs-facc-41432975'

/** Lični X — brend mdzdravko.com */
const DEFAULT_X = 'https://x.com/mdzdravko'

/** @deprecated Koristi SITE_DESCRIPTION — ostavljeno radi kompatibilnosti u starijim importima */
export const metaDescription = SITE_DESCRIPTION

export function getSocialLinks() {
  const linkedin = (import.meta.env.VITE_LINKEDIN_URL || DEFAULT_LINKEDIN).trim()
  const x = (import.meta.env.VITE_X_URL || DEFAULT_X).trim()
  return {
    linkedin: linkedin || DEFAULT_LINKEDIN,
    x: x || DEFAULT_X,
  }
}