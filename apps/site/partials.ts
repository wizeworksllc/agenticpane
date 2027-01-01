/** The top and the foot of the legal pages. `<!--top-->` and `<!--foot-->` in a page become these. */
const links = [
  ['Terms', '/terms'],
  ['Privacy', '/privacy'],
  ['Security', '/security'],
  ['Support', '/support'],
  ['Licenses', '/licenses'],
]
  .map(([name, to]) => `<li><a class="link link-hover" href="${to}">${name}</a></li>`)
  .join('');

export const legalLinks = `<nav aria-label="Legal and support"><ul class="flex flex-wrap gap-x-5 gap-y-2 font-semibold">${links}</ul></nav>`;

export const top = `<a href="#main" class="btn btn-secondary absolute top-2 left-2 z-10 -translate-y-20 focus:translate-y-0">Go to the text</a>
<div class="bg-primary text-primary-content"><header class="wrap py-5"><a href="/" aria-label="AgenticPane, home"><img src="/../../images/AgenticPane-Logo-Pack/logos/svg/wordmark-mono-black.svg" alt="AgenticPane" width="200" height="38" /></a></header></div>`;

export const foot = `<footer data-theme="dark" class="bg-base-100 py-10 text-sm"><div class="wrap grid gap-5">${legalLinks}
<p>© 2026-2027 WizeWorks LLC, Visalia, California.</p></div></footer>`;
