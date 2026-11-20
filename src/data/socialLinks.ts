import type { ComponentType } from 'react';
import {
  FacebookIcon,
  InstagramIcon,
  PhoneIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '@/assets/icons/BrandIcons';
import { CONTACT, SOCIAL, telUrl } from '@/utils/constants';

export interface SocialLink {
  id: 'whatsapp' | 'phone' | 'instagram' | 'facebook' | 'youtube';
  label: string;
  /** Short call to action shown on hover/focus. */
  action: string;
  href: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  /** Background + text classes in the platform's own colours. */
  colour: string;
  external: boolean;
}

const all: SocialLink[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    action: 'Chat with us',
    href: CONTACT.whatsappLink,
    icon: WhatsAppIcon,
    colour: 'bg-[#25D366] text-white',
    external: true,
  },
  {
    id: 'phone',
    label: 'Call',
    action: CONTACT.phoneDisplay,
    href: telUrl(),
    icon: PhoneIcon,
    colour: 'bg-yellow-400 text-ink-950',
    external: false,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    action: `@${SOCIAL.instagramHandle}`,
    href: SOCIAL.instagramUrl,
    icon: InstagramIcon,
    colour: 'bg-gradient-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white',
    external: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    action: 'Like our page',
    href: SOCIAL.facebookUrl,
    icon: FacebookIcon,
    colour: 'bg-[#1877F2] text-white',
    external: true,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    action: 'Watch on YouTube',
    href: SOCIAL.youtubeUrl,
    icon: YouTubeIcon,
    colour: 'bg-[#FF0000] text-white',
    external: true,
  },
];

/** Channels with a configured URL (Facebook is hidden until `VITE_FACEBOOK_URL` is set). */
export const socialLinks = all.filter((link) => Boolean(link.href));
