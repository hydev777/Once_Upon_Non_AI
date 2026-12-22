// Interface text in English (default, at /) and Spanish (under /es/). Milestone text lives in index.es.md files.
export type Lang = 'en' | 'es';

/** getStaticPaths params for the [...lang] folder: undefined builds the English root, 'es' builds /es/. */
export const LANG_PARAMS = [{ lang: undefined }, { lang: 'es' }] as const;
export const langOf = (param?: string): Lang => (param === 'es' ? 'es' : 'en');

/** A site path in the given language: '/world/2026-12/' becomes '/es/world/2026-12/' in Spanish. */
export const url = (lang: Lang, path: string) => (lang === 'es' ? `/es${path}` : path);

/** The same page in the other language. */
export const switchPath = (pathname: string, to: Lang) => url(to, pathname.replace(/^\/es(?=\/|$)/, '') || '/');

const n = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const en = {
  locale: 'en-US',
  site: 'Once Upon a Non‑AI World',
  description: 'How the world looked before and after each big AI change, from ChatGPT in 2022 to today.',
  skip: 'Skip to content',
  navLabel: 'Main',
  navTimeline: 'Timeline',
  navNow: 'The world now',
  navContribute: 'Contribute',
  switchTo: { lang: 'es' as Lang, name: 'Español', label: 'Leer en español' },
  footer:
    'An open-source timeline of how fast AI is moving. Every milestone links to its sources; benchmark numbers are as reported by the companies. Spotted a mistake or a missing milestone? Add it with a pull request (see CONTRIBUTING.md in the repository).',
  categories: {
    assistant: 'Assistants',
    model: 'Models',
    coding: 'Coding',
    agent: 'Agents',
    media: 'Images, video & voice',
    'open-weights': 'Open weights',
    research: 'Research & science',
    industry: 'Industry & world',
  },
  milestones: (c: number) => n(c, 'milestone', 'milestones'),
  breaking: (c: number) => n(c, 'breaking change', 'breaking changes'),
  monthShort: (s: string) => s,
  source: 'source',
  // Home
  homeEyebrow: 'From ChatGPT to today',
  homeTitle: 'Once upon a non‑AI world',
  homeLead: (c: number, months: number) =>
    `${n(c, 'AI milestone', 'AI milestones')} in ${months} months. Each one shows the same desk the day before and the day after, so you can see how fast the world changed.`,
  monthsTitle: 'Visit the world in any month',
  monthAria: (name: string, year: string, c: number) => `${name} ${year}: ${n(c, 'milestone', 'milestones')}`,
  monthsNote: (updated: string, key: string) =>
    `Darker months had more milestones. Breaking changes are the featured milestones that most people or developers felt. Last updated ${updated} (${key}).`,
  compareSpan: (a: string, b: string) => `Compare the world before ${a} with the world after ${b}`,
  numbersTitle: 'How fast, in numbers',
  paceTitle: 'The pace',
  timelineTitle: 'The timeline',
  timelineIntro:
    'Open a year to see its milestones. Big cards have before and after pictures. Smaller rows are notable releases in between.',
  statWas: (value: string, date: string) => `was ${value} on ${date}`,
  paceAria: (summary: string) => `Milestones per quarter. ${summary}`,
  paceCaption:
    'Milestones on this site per quarter. Counts reflect what has been researched and added so far, so recent quarters may grow as people contribute.',
  gap: (days: number) => (days === 0 ? 'same day' : `+${n(days, 'day', 'days')}`),
  compareHint: 'Drag the handle, or focus it and use the arrow keys, to compare.',
  // Milestone page
  note: 'Note:',
  before: 'Before',
  after: 'After',
  compareOne: (title: string) => `Compare the world before and after ${title}`,
  cameAfter: (days: number) => (days === 0 ? 'This came the same day as ' : `This came ${n(days, 'day', 'days')} after `),
  seeMonth: (month: string) => `See the whole world in ${month} →`,
  sources: 'Sources',
  pagerMilestone: 'Previous and next milestone',
  shareTitle: 'Share this milestone',
  shareHint: 'Copy the post and publish it anywhere, or share the link.',
  copyPost: 'Copy post',
  copyLink: 'Copy link',
  copied: 'Copied!',
  shareOn: (network: string) => `Share on ${network}`,
  // World page
  worldTitle: (month: string) => `The world in ${month}`,
  worldDescription: (month: string) => `What AI could and couldn't do in ${month}.`,
  worldEyebrow: 'Time machine',
  worldLead: (month: string, existed: number, coming: number) =>
    `By the end of ${month}, ${existed} of the milestones on this site had happened.` +
    (coming > 0 ? ` ${coming} more were still to come.` : ' Nothing newer is on the site yet.'),
  heroCaption: 'The latest big change by then:',
  monthNumbers: 'That month in numbers',
  asOf: (date: string) => `as of ${date}`,
  newIn: (month: string) => `New in ${month}`,
  existedTitle: 'What already existed',
  age: (months: number) => (months === 0 ? 'new' : `${n(months, 'month', 'months')} old`),
  smaller: (c: number) => n(c, 'smaller release', 'smaller releases'),
  notYet: 'Not invented yet',
  allHappened: 'Everything on the site had happened by then.',
  comingIntro: (c: number) => `${n(c, 'milestone', 'milestones')} on this site hadn't happened yet. The next ones:`,
  inDays: (days: number) => `In ${n(days, 'day', 'days')}:`,
  pagerMonth: 'Previous and next month',
  // Scenes page
  scenesTitle: 'Scenes',
  scenesDescription: 'The drawing vocabulary for milestone illustrations.',
  scenesEyebrow: 'For contributors',
  scenesLead:
    "Every picture on this site is drawn from a short recipe in the milestone's file. Here is everything a recipe can use, then every recipe in use.",
  scenesGroups: {
    screens: { title: 'Screens', note: 'scene.screen' },
    props: { title: 'Props', note: 'scene.props (up to 4). newspaper shows scene.headline.' },
    moods: { title: 'Moods', note: 'scene.mood' },
    extras: { title: 'Extras', note: 'scene.device and scene.robots (0–6). scene.clock sets the clock and the sky.' },
  },
  recipesInUse: (c: number) => `Every recipe in use (${n(c, 'milestone', 'milestones')})`,
};

const es: typeof en = {
  locale: 'es-ES',
  site: 'Había una vez un mundo sin IA',
  description: 'Cómo se veía el mundo antes y después de cada gran cambio de la IA, desde ChatGPT en 2022 hasta hoy.',
  skip: 'Saltar al contenido',
  navLabel: 'Principal',
  navTimeline: 'Línea de tiempo',
  navNow: 'El mundo hoy',
  navContribute: 'Contribuir',
  switchTo: { lang: 'en', name: 'English', label: 'Read in English' },
  footer:
    'Una línea de tiempo de código abierto sobre lo rápido que avanza la IA. Cada hito enlaza a sus fuentes; las cifras de benchmarks son las que reportan las empresas. ¿Encontraste un error o falta un hito? Agrégalo con un pull request (consulta CONTRIBUTING.md en el repositorio).',
  categories: {
    assistant: 'Asistentes',
    model: 'Modelos',
    coding: 'Programación',
    agent: 'Agentes',
    media: 'Imagen, video y voz',
    'open-weights': 'Pesos abiertos',
    research: 'Investigación y ciencia',
    industry: 'Industria y mundo',
  },
  milestones: (c) => n(c, 'hito', 'hitos'),
  breaking: (c) => n(c, 'cambio disruptivo', 'cambios disruptivos'),
  monthShort: (s) => cap(s.replace('.', '')),
  source: 'fuente',
  homeEyebrow: 'De ChatGPT a hoy',
  homeTitle: 'Había una vez un mundo sin IA',
  homeLead: (c, months) =>
    `${n(c, 'hito de la IA', 'hitos de la IA')} en ${months} meses. Cada uno muestra el mismo escritorio el día antes y el día después, para que veas lo rápido que cambió el mundo.`,
  monthsTitle: 'Visita el mundo en cualquier mes',
  monthAria: (name, year, c) => `${name} ${year}: ${n(c, 'hito', 'hitos')}`,
  monthsNote: (updated, key) =>
    `Los meses más oscuros tuvieron más hitos. Los cambios disruptivos son los hitos destacados que sintió la mayoría de las personas o de los desarrolladores. Última actualización: ${updated} (${key}).`,
  compareSpan: (a, b) => `Compara el mundo antes de ${a} con el mundo después de ${b}`,
  numbersTitle: 'Qué tan rápido, en números',
  paceTitle: 'El ritmo',
  timelineTitle: 'La línea de tiempo',
  timelineIntro:
    'Abre un año para ver sus hitos. Las tarjetas grandes tienen imágenes del antes y el después. Las filas pequeñas son lanzamientos destacados entre ellas.',
  statWas: (value, date) => `era ${value} el ${date}`,
  paceAria: (summary) => `Hitos por trimestre. ${summary}`,
  paceCaption:
    'Hitos de este sitio por trimestre. Las cifras reflejan lo que se ha investigado y agregado hasta ahora, así que los trimestres recientes pueden crecer con nuevas contribuciones.',
  gap: (days) => (days === 0 ? 'el mismo día' : `+${n(days, 'día', 'días')}`),
  compareHint: 'Arrastra el control, o selecciónalo y usa las flechas del teclado, para comparar.',
  note: 'Nota:',
  before: 'Antes',
  after: 'Después',
  compareOne: (title) => `Compara el mundo antes y después de ${title}`,
  cameAfter: (days) => (days === 0 ? 'Esto llegó el mismo día que ' : `Esto llegó ${n(days, 'día', 'días')} después de `),
  seeMonth: (month) => `Mira el mundo entero en ${month} →`,
  sources: 'Fuentes',
  pagerMilestone: 'Hito anterior y siguiente',
  shareTitle: 'Comparte este hito',
  shareHint: 'Copia la publicación y publícala donde quieras, o comparte el enlace.',
  copyPost: 'Copiar publicación',
  copyLink: 'Copiar enlace',
  copied: '¡Copiado!',
  shareOn: (network) => `Compartir en ${network}`,
  worldTitle: (month) => `El mundo en ${month}`,
  worldDescription: (month) => `Lo que la IA podía y no podía hacer en ${month}.`,
  worldEyebrow: 'Máquina del tiempo',
  worldLead: (month, existed, coming) =>
    `A finales de ${month} ya habían ocurrido ${existed} de los hitos de este sitio.` +
    (coming > 0 ? ` Faltaban ${coming} más.` : ' Todavía no hay nada más reciente en el sitio.'),
  heroCaption: 'El último gran cambio hasta entonces:',
  monthNumbers: 'Ese mes en números',
  asOf: (date) => `al ${date}`,
  newIn: (month) => `Nuevo en ${month}`,
  existedTitle: 'Lo que ya existía',
  age: (months) => (months === 0 ? 'nuevo' : `hace ${n(months, 'mes', 'meses')}`),
  smaller: (c) => n(c, 'lanzamiento menor', 'lanzamientos menores'),
  notYet: 'Aún no inventado',
  allHappened: 'Para entonces ya había ocurrido todo lo que está en el sitio.',
  comingIntro: (c) => `${n(c, 'hito', 'hitos')} de este sitio aún no había${c === 1 ? '' : 'n'} ocurrido. Los siguientes:`,
  inDays: (days) => `En ${n(days, 'día', 'días')}:`,
  pagerMonth: 'Mes anterior y siguiente',
  scenesTitle: 'Escenas',
  scenesDescription: 'El vocabulario de dibujo de las ilustraciones de los hitos.',
  scenesEyebrow: 'Para colaboradores',
  scenesLead:
    'Cada imagen de este sitio se dibuja a partir de una receta corta en el archivo del hito. Aquí está todo lo que puede usar una receta y, después, todas las recetas en uso.',
  scenesGroups: {
    screens: { title: 'Pantallas', note: 'scene.screen' },
    props: { title: 'Objetos', note: 'scene.props (hasta 4). newspaper muestra scene.headline.' },
    moods: { title: 'Estados de ánimo', note: 'scene.mood' },
    extras: { title: 'Extras', note: 'scene.device y scene.robots (0–6). scene.clock fija el reloj y el cielo.' },
  },
  recipesInUse: (c) => `Todas las recetas en uso (${n(c, 'hito', 'hitos')})`,
};

export const ui = { en, es };
