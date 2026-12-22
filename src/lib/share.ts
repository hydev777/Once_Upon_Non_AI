import { ui, type Lang } from './i18n.ts';

export interface ShareContent {
  title: string;
  summary: string;
  before: string;
  after: string;
}

/** Full post for copying and publishing anywhere. */
export const postText = (m: ShareContent, lang: Lang, date: string, link: string) => {
  const t = ui[lang];
  return `${m.title} (${date})\n\n${m.summary}\n\n${t.before}: ${m.before}\n${t.after}: ${m.after}\n\n${link}`;
};

/** Compact text for network share links, so it fits X's limit. */
export const shortText = (m: Pick<ShareContent, 'title' | 'summary'>, date: string) =>
  `${m.title} (${date})\n\n${m.summary}`;

export const shareLinks = (text: string, link: string) => {
  const q = encodeURIComponent;
  return {
    x: `https://twitter.com/intent/tweet?text=${q(text)}&url=${q(link)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${q(link)}`,
    whatsapp: `https://wa.me/?text=${q(`${text}\n${link}`)}`,
    telegram: `https://t.me/share/url?url=${q(link)}&text=${q(text)}`,
  };
};
