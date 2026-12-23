import { test } from 'node:test';
import assert from 'node:assert/strict';
import { postText, shareLinks, shortText } from './share.ts';

const m = { title: 'Claude & Co #1', summary: 'One <line> & more', before: 'Old way', after: 'New way' };
const link = 'https://www.onceuponnonai.org/milestones/x/';

test('post text has title, date, summary, before/after and link', () => {
  const en = postText(m, 'en', 'Dec 21, 2026', link);
  assert.equal(en, `Claude & Co #1 (Dec 21, 2026)\n\nOne <line> & more\n\nBefore: Old way\nAfter: New way\n\n${link}`);
  assert.match(postText(m, 'es', '21 dic 2026', link), /Antes: Old way\nDespués: New way/);
});

test('short text is title, date and summary only', () => {
  const s = shortText(m, 'Dec 21, 2026');
  assert.equal(s, 'Claude & Co #1 (Dec 21, 2026)\n\nOne <line> & more');
  assert.ok(!s.includes('Old way') && !s.includes(link));
});

test('share links encode text and link for every network', () => {
  const l = shareLinks('a b & c #1', link);
  assert.ok(l.x.startsWith('https://twitter.com/intent/tweet?text=a%20b%20%26%20c%20%231&url='));
  assert.ok(l.x.endsWith(encodeURIComponent(link)));
  assert.equal(l.linkedin, `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link)}`);
  assert.equal(l.whatsapp, `https://wa.me/?text=${encodeURIComponent(`a b & c #1\n${link}`)}`);
  assert.equal(l.telegram, `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent('a b & c #1')}`);
});
