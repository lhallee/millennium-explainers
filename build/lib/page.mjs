// Assembles the single-file page from the rendered parts and the shared template, styles, runtime, and figure kit.

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { escapeHtml } from './render.mjs';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const roman = (n) => ROMAN[n - 1] || String(n);

// JSON inside a script element: "<" is escaped so that no "</script>" can end the element early.
export function scriptJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

function inlineScript(code) {
  if (/<\/script/i.test(code)) throw new Error('an inlined script contains "</script"');
  return code;
}

function fill(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (all, key) => {
    if (!(key in values)) throw new Error(`template placeholder {{${key}}} has no value`);
    return values[key];
  });
}

function refHtml(n, key, entry) {
  const parts = [];
  if (entry.authors) parts.push(`${escapeHtml(entry.authors)}.`);
  if (entry.title) parts.push(`<i>${escapeHtml(entry.title)}</i>.`);
  const tail = [entry.where, entry.year].filter((x) => x != null && x !== '').map((x) => escapeHtml(String(x))).join(', ');
  if (tail) parts.push(`${tail}.`);
  if (entry.url) parts.push(`<a class="ref-url" href="${escapeHtml(entry.url)}" rel="noopener">${escapeHtml(entry.url)}</a>`);
  return `<li id="ref-${key}"><span class="ref-n">[${n}]</span><span class="ref-body">${parts.join(' ')}</span></li>`;
}

export function assemblePage({ problem, chapters, notation, ctx, lede, sources, glossaryData, viz, kitFiles, sharedDir }) {
  const parts = problem.parts || [];

  // Index: parts, then chapters, then sections.
  let index = '<details id="idx" data-mc="@MC@"><summary>Contents</summary>';
  index += '<script>if(matchMedia("(min-width: 881px)").matches)document.getElementById("idx").open=true</script>';
  let lastPart = null;
  for (const ch of chapters) {
    if (ch.front.part !== lastPart) {
      if (lastPart !== null) index += '</ol></div>';
      lastPart = ch.front.part;
      index += `<div class="idx-part"><h4><span>Part ${roman(lastPart)}</span>${escapeHtml(parts[lastPart - 1] || '')}</h4><ol>`;
    }
    const secs = ch.sections.map((s) => `<li><a href="#${s.id}" data-sec="${s.id}"><span class="n">${s.num}</span><span>${s.entry.text}</span></a></li>`).join('');
    index += `<li class="idx-ch" data-ch="${ch.num}"><a href="#${ch.front.id}" class="idx-ch-link"><span class="n">${ch.num}</span><span>${escapeHtml(ch.front.title)}</span></a>${secs ? `<ol class="idx-secs">${secs}</ol>` : ''}</li>`;
  }
  if (lastPart !== null) index += '</ol></div>';
  index += '<div class="idx-part"><h4><span>Appendix</span>Reference</h4><ol>';
  if (notation) index += '<li class="idx-ch" data-ch="N"><a href="#notation" class="idx-ch-link"><span class="n">A</span><span>Notation</span></a></li>';
  index += '<li class="idx-ch" data-ch="R"><a href="#references" class="idx-ch-link"><span class="n">B</span><span>References</span></a></li>';
  index += '</ol></div></details>';

  // Chapters, each preceded by its part's divider when the part changes.
  let main = '';
  lastPart = null;
  chapters.forEach((ch, i) => {
    if (ch.front.part !== lastPart) {
      lastPart = ch.front.part;
      main += `<div class="part-head" id="part-${lastPart}"><span class="part-no">Part ${roman(lastPart)}</span><span class="part-title">${escapeHtml(parts[lastPart - 1] || '')}</span></div>\n`;
    }
    const needs = (ch.front.needs || []).map((id) => {
      const target = chapters.find((c) => c.front.id === id);
      return target ? `<a href="#${id}">${target.num}. ${escapeHtml(target.front.title)}</a>` : '';
    }).filter(Boolean);
    const prev = chapters[i - 1];
    const next = chapters[i + 1];
    main += `<article class="chapter" id="${ch.front.id}" data-ch="${ch.num}" data-mc="@MC@">
<header class="ch-head" data-ch="${ch.num}" data-sec="">
<p class="ch-eyebrow">Chapter ${ch.num}</p>
<h2 class="ch-title">${escapeHtml(ch.front.title)}</h2>
<p class="ch-summary">${ctx.md.renderInline(String(ch.front.summary || ''), ctx.renderEnv(ch, { noTerms: 1 }))}</p>
${needs.length ? `<p class="ch-needs">Builds on ${needs.join(', ')}</p>` : ''}
</header>
${ch.html}
<nav class="ch-nav" aria-label="Chapter navigation">${prev ? `<a class="prev" href="#${prev.front.id}"><span>Previous</span>${prev.num}. ${escapeHtml(prev.front.title)}</a>` : '<span></span>'}${next ? `<a class="next" href="#${next.front.id}"><span>Next</span>${next.num}. ${escapeHtml(next.front.title)}</a>` : ''}</nav>
</article>\n`;
  });

  if (notation) {
    main += `<article class="chapter appendix" id="notation" data-ch="N" data-mc="@MC@"><header class="ch-head" data-ch="N" data-sec=""><p class="ch-eyebrow">Appendix A</p><h2 class="ch-title">Notation</h2><p class="ch-summary">Every symbol on the page has one meaning, listed here.</p></header><section class="sec sec-plain" data-ch="N" data-sec="">${notation.html}</section></article>\n`;
  }

  const refs = [...ctx.references.entries()].sort((a, b) => ctx.citeOrder.get(a[0]) - ctx.citeOrder.get(b[0]));
  main += `<article class="chapter appendix" id="references" data-ch="R" data-mc="@MC@"><header class="ch-head" data-ch="R" data-sec=""><p class="ch-eyebrow">Appendix B</p><h2 class="ch-title">References</h2></header><section class="sec sec-plain" data-ch="R" data-sec=""><ol class="refs">${refs.map(([key, entry]) => refHtml(ctx.citeOrder.get(key), key, entry)).join('\n')}</ol></section></article>\n`;

  // Lede and sources.
  const sourceList = sources.map((s) => `<a href="#ref-${s.key}">${escapeHtml(s.entry.authors)}, <i>${escapeHtml(s.entry.title)}</i></a>${s.read ? `, read ${escapeHtml(s.read)}` : ''}`);
  const header = `${problem.subtitle ? `<p class="subtitle">${escapeHtml(problem.subtitle)}</p>` : ''}
<div class="lede" data-mc="@MC@">${lede}${sourceList.length ? `<p class="sources"><b>Sources.</b> ${sourceList.join('; ')}.</p>` : ''}<p class="howto">The contents stay beside the text on a wide screen. Underlined terms open their definitions, and every figure can be played or moved.</p></div>`;

  // Styles: KaTeX (only the fonts in use) and the shared stylesheet.
  const math = ctx.math.css();
  const style = fs.readFileSync(path.join(sharedDir, 'style.css'), 'utf8');
  const css = math.css + '\n' + style;

  // Scripts: the runtime, and, if any figure uses the kit, the kit and each figure module once (packed below).
  const runtime = fs.readFileSync(path.join(sharedDir, 'runtime.js'), 'utf8');
  const vizModules = viz.modules && viz.modules.length ? viz.modules : null;
  const kitText = vizModules ? kitFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n') : '';

  const template = fs.readFileSync(path.join(sharedDir, 'template.html'), 'utf8');

  // Shorten KaTeX's class names in the markup and in the stylesheet together. Every word that the page's own
  // styles, template, or scripts contain keeps its name.
  const keep = new Set(['katex', 'katex-display', 'katex-html']);
  const ownCode = [style, runtime, template, ...kitFiles.map((f) => fs.readFileSync(f, 'utf8')), ...(viz.modules || []).map((m) => m.code)];
  for (const src of ownCode) for (const m of src.matchAll(/[A-Za-z_][\w-]*/g)) keep.add(m[0]);
  const classMap = ctx.math.classMap(keep);
  const renameNames = (names) => names.split(' ').map((n) => classMap.get(n) || n).join(' ');
  // class="..." in markup, and class=\"...\" inside JSON strings.
  const renameAttr = (text) => text
    .replace(/class="([^"\\]*)"/g, (all, names) => `class="${renameNames(names)}"`)
    .replace(/class=\\"([^"\\]*)\\"/g, (all, names) => `class=\\"${renameNames(names)}\\"`);
  const renameCss = (text) => text.replace(/\.([A-Za-z_][\w-]*)/g, (all, n) => (classMap.has(n) ? `.${classMap.get(n)}` : all));
  const description = problem.subtitle || problem.title || '';

  // The kit, each module's code, and each module's math labels, deflate-compressed like the formula table: the
  // runtime unpacks and runs the kit when the page loads, and the kit unpacks a module and its labels when its figure
  // first comes near the window. Labels are renamed before they are packed.
  const pack = (text) => zlib.deflateRawSync(Buffer.from(text, 'utf8'), { level: 9 }).toString('base64');
  let vizScripts = '';
  let vizData = '';
  const vizSizes = { kit: 0, kitRaw: 0, modules: 0, modulesRaw: 0, labels: 0, labelsRaw: 0 };
  if (vizModules) {
    const kitPacked = pack(kitText);
    vizSizes.kitRaw = Buffer.byteLength(kitText);
    vizSizes.kit = kitPacked.length;
    const mods = vizModules.map((m) => {
      const code = `/* ${m.name} */\n${m.code}`;
      const packed = pack(code);
      vizSizes.modulesRaw += Buffer.byteLength(code);
      vizSizes.modules += packed.length;
      return `<script type="application/x-mx-viz" data-viz="${m.name}">${packed}</script>`;
    });
    vizScripts = `<script type="application/x-mx-viz" data-part="kit">${kitPacked}</script>\n${mods.join('\n')}`;
    vizData = vizModules.map((m) => {
      const json = renameAttr(JSON.stringify(m.tex));
      const packed = pack(json);
      vizSizes.labelsRaw += Buffer.byteLength(json);
      vizSizes.labels += packed.length;
      return `<script type="application/x-mx-viz-tex" data-viz-tex="${m.name}">${packed}</script>`;
    }).join('\n');
  }
  const vizBytes = Buffer.byteLength(vizScripts) + Buffer.byteLength(vizData);

  // Formula table. Units are the elements marked data-mc (the lede, the index, each chapter, each appendix), in page
  // order. Each distinct formula gets the next index at its first use; the formulas a unit introduces form one
  // compressed chunk, and data-mc lists the chunks a unit needs.
  const SEP = '\u0003';
  const joined = [header, index, main].join(SEP);
  const pieces = joined.split('data-mc="@MC@"');
  const indexOf = new Map();
  const table = [];
  const chunks = [];
  const out = [pieces[0]];
  if (/<k-[md] i="T/.test(pieces[0])) throw new Error('a formula sits outside every hydration unit');
  for (let u = 1; u < pieces.length; u++) {
    const start = table.length;
    const needed = new Set();
    const body = pieces[u].replace(/<k-([md]) i="T(\d+)"/g, (all, kind, t) => {
      if (!indexOf.has(t)) { indexOf.set(t, table.length); table.push(ctx.math.byId[Number(t)]); }
      needed.add(indexOf.get(t));
      return `<k-${kind} i="${indexOf.get(t)}"`;
    });
    if (table.length > start) chunks.push({ start, end: table.length });
    const need = new Set();
    for (const i of needed) need.add(chunks.findIndex((c) => i >= c.start && i < c.end));
    out.push(`data-mc="${[...need].sort((a, b) => a - b).join(' ')}"${body}`);
  }
  const [headerN, indexN, mainN] = out.join('').split(SEP);
  let tableRaw = 0;
  const mathScripts = chunks.map((c, k) => {
    const text = table.slice(c.start, c.end).map(renameAttr).join('\u0001');
    tableRaw += Buffer.byteLength(text);
    const packed = zlib.deflateRawSync(Buffer.from(text, 'utf8'), { level: 9 }).toString('base64');
    return `<script type="application/x-mx-math" id="mxm-${k}" data-start="${c.start}" data-n="${c.end - c.start}">${packed}</script>`;
  }).join('\n');

  const html = fill(template, {
    title: escapeHtml(problem.title || ''),
    description: escapeHtml(description),
    css: renameCss(css),
    header: renameAttr(headerN),
    index: renameAttr(indexN),
    main: renameAttr(mainN),
    glossary: renameAttr(scriptJson(glossaryData)),
    mathData: mathScripts,
    vizData,
    runtime: inlineScript(runtime),
    vizScripts,
  });

  const fontBytes = Math.round(math.fontBytes * 4 / 3);
  const glossaryBytes = Buffer.byteLength(scriptJson(glossaryData));
  const refsMatch = mainN.match(/<article class="chapter appendix" id="references"[\s\S]*?<\/article>/);
  const sizes = {
    glossary: glossaryBytes,
    references: refsMatch ? Buffer.byteLength(refsMatch[0]) : 0,
    runtime: Buffer.byteLength(runtime),
    viz: vizSizes,
    total: Buffer.byteLength(html),
    prose: Buffer.byteLength(headerN) + Buffer.byteLength(indexN) + Buffer.byteLength(mainN),
    tablePacked: Buffer.byteLength(mathScripts),
    tableRaw,
    formulas: table.length,
    chunks: chunks.length,
    fonts: fontBytes,
    fontFiles: math.fonts,
    styles: Buffer.byteLength(renameCss(css)) - fontBytes,
    scripts: Buffer.byteLength(runtime) + vizBytes,
  };
  return { html, sizes };
}

export function landingPage(problems, sharedDir) {
  const style = fs.readFileSync(path.join(sharedDir, 'style.css'), 'utf8');
  const updated = '2026-12-22';
  const updatedLong = new Date(updated).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });

  // The explainers in display order. "mark" is how much of the prize question is settled: full, half, or none. The
  // drawings are line art computed from the real objects: Hardy's Z function and its zeros between two closing bounds,
  // the chord y = x on y^2 = x^3 - 4x + 4, vortex lines on a collapsing tube, one plaquette of a four-dimensional
  // lattice, and a sphere pinching at a neck.
  const cards = {
    riemann: { hue: 'gold', mark: 'full', status: 'Lean-checked &middot; Compressed (2026)',
      art: '<path class="w" d="M22 14H338V24H22zM22 126H338V136H22z"/><path class="s" d="M22 24H338M22 126H338"/><path class="q" d="M64 27v12m-4 -4l4 4l4 -4M64 123v-12m-4 4l4 -4l4 4M160 27v12m-4 -4l4 4l4 -4M160 123v-12m-4 4l4 -4l4 4M256 27v12m-4 -4l4 4l4 -4M256 123v-12m-4 4l4 -4l4 4"/><path class="q" d="M22 75H338"/><path class="s" d="M22 89.7L24 89.7L26 89.7L27.9 89.5L29.9 89.3L31.9 88.9L33.9 88.4L35.8 87.7L37.8 87L39.8 86.1L41.8 85L43.7 83.8L45.7 82.5L47.7 81.1L49.7 79.5L51.6 77.8L53.6 76L55.6 74.1L57.6 72.2L59.5 70.2L61.5 68.2L63.5 66.1L65.5 64.2L67.4 62.2L69.4 60.4L71.4 58.7L73.4 57.1L75.3 55.8L77.3 54.6L79.3 53.8L81.3 53.1L83.2 52.8L85.2 52.8L87.2 53.1L89.2 53.8L91.1 54.7L93.1 56.1L95.1 57.7L97.1 59.6L99 61.7L101 64.1L103 66.6L105 69.3L106.9 72L108.9 74.8L110.9 77.4L112.9 80L114.8 82.3L116.8 84.3L118.8 86.1L120.8 87.4L122.7 88.4L124.7 88.8L126.7 88.8L128.7 88.2L130.6 87.2L132.6 85.6L134.6 83.6L136.6 81.1L138.5 78.3L140.5 75.1L142.5 71.8L144.5 68.3L146.4 64.9L148.4 61.5L150.4 58.2L152.4 55.3L154.3 52.8L156.3 50.7L158.3 49.2L160.3 48.2L162.2 48L164.2 48.3L166.2 49.3L168.2 51L170.1 53.2L172.1 55.8L174.1 58.9L176.1 62.3L178 65.8L180 69.3L182 72.8L184 75.9L185.9 78.7L187.9 80.9L189.9 82.6L191.9 83.6L193.8 83.8L195.8 83.2L197.8 81.9L199.8 79.9L201.7 77.3L203.7 74.1L205.7 70.6L207.7 66.7L209.6 62.9L211.6 59.1L213.6 55.5L215.6 52.4L217.5 49.9L219.5 48.1L221.5 47.2L223.5 47.1L225.4 48L227.4 49.7L229.4 52.3L231.4 55.7L233.3 59.6L235.3 64L237.3 68.7L239.3 73.4L241.2 78L243.2 82.1L245.2 85.8L247.2 88.7L249.1 90.8L251.1 92L253.1 92.2L255.1 91.4L257 89.8L259 87.4L261 84.4L263 81L264.9 77.4L266.9 73.9L268.9 70.6L270.9 67.8L272.8 65.7L274.8 64.5L276.8 64.3L278.8 65.2L280.7 67L282.7 69.9L284.7 73.7L286.7 78.2L288.6 83.1L290.6 88.3L292.6 93.4L294.6 98.3L296.5 102.5L298.5 105.9L300.5 108.4L302.5 109.6L304.4 109.7L306.4 108.5L308.4 106.2L310.4 102.9L312.3 98.7L314.3 93.9L316.3 88.9L318.3 83.9L320.2 79.2L322.2 75.1L324.2 71.8L326.2 69.5L328.1 68.4L330.1 68.4"/><circle class="f" cx="54.7" cy="75" r="3.2"/><circle class="f" cx="109.1" cy="75" r="3.2"/><circle class="f" cx="140.6" cy="75" r="3.2"/><circle class="f" cx="183.4" cy="75" r="3.2"/><circle class="f" cx="203.2" cy="75" r="3.2"/><circle class="f" cx="239.9" cy="75" r="3.2"/><circle class="f" cx="266.3" cy="75" r="3.2"/><circle class="f" cx="285.3" cy="75" r="3.2"/><circle class="f" cx="322.2" cy="75" r="3.2"/>' },
    bsd: { hue: 'blue', mark: 'half', status: 'Rank proved, Lean-checked &middot; Leading term open',
      art: '<path class="q" d="M40 75H320M168 10V140"/><path class="k" d="M257.1 10.6L251.5 18.1L245.9 25.2L240.5 31.8L235.2 37.9L229.9 43.5L224.8 48.3L219.7 52.2L214.7 55.1L209.9 56.6L205.1 56.6L200.4 55.5L195.8 53.6L191.4 51.1L187 48.5L182.7 45.8L178.5 43.2L174.3 40.7L170.3 38.3L166.4 36.1L162.6 34.1L158.8 32.3L155.2 30.6L151.7 29.2L148.2 28L144.9 26.9L141.6 26L138.4 25.4L135.4 24.9L132.4 24.6L129.5 24.5L126.7 24.5L124 24.7L121.4 25.1L118.9 25.6L116.5 26.2L114.2 27.1L112 28L109.8 29.1L107.8 30.3L105.9 31.6L104 33.1L102.3 34.6L100.6 36.3L99.1 38.1L97.6 39.9L96.2 41.9L95 43.9L93.8 46L92.7 48.2L91.7 50.4L90.8 52.7L90 55L89.3 57.4L88.7 59.9L88.2 62.3L87.7 64.8L87.4 67.4L87.2 69.9L87 72.4L87 75L87 77.6L87.2 80.1L87.4 82.6L87.7 85.2L88.2 87.7L88.7 90.1L89.3 92.6L90 95L90.8 97.3L91.7 99.6L92.7 101.8L93.8 104L95 106.1L96.2 108.1L97.6 110.1L99.1 111.9L100.6 113.7L102.3 115.4L104 116.9L105.9 118.4L107.8 119.7L109.8 120.9L112 122L114.2 122.9L116.5 123.8L118.9 124.4L121.4 124.9L124 125.3L126.7 125.5L129.5 125.5L132.4 125.4L135.4 125.1L138.4 124.6L141.6 124L144.9 123.1L148.2 122L151.7 120.8L155.2 119.4L158.8 117.7L162.6 115.9L166.4 113.9L170.3 111.7L174.3 109.3L178.5 106.8L182.7 104.2L187 101.5L191.4 98.9L195.8 96.4L200.4 94.5L205.1 93.4L209.9 93.4L214.7 94.9L219.7 97.8L224.8 101.7L229.9 106.5L235.2 112.1L240.5 118.2L245.9 124.8L251.5 131.9L257.1 139.4"/><path class="s" d="M59.2 135.8L280.2 12.3"/><path class="s d" d="M236 37V113"/><circle class="f" cx="100" cy="113" r="3.8"/><circle class="f" cx="202" cy="56" r="3.8"/><circle class="f" cx="236" cy="37" r="3.8"/><circle class="o" cx="236" cy="113" r="4.2"/>' },
    'navier-stokes': { hue: 'teal', mark: 'half', status: 'Forced proved &middot; Unforced pending certificate',
      art: '<ellipse class="w" cx="38" cy="75" rx="15.1" ry="58"/><ellipse class="q" cx="134.6" cy="75" rx="10.8" ry="41.6"/><ellipse class="q" cx="198.3" cy="75" rx="7.8" ry="29.8"/><ellipse class="q" cx="240.4" cy="75" rx="5.6" ry="21.4"/><ellipse class="q" cx="268.1" cy="75" rx="4" ry="15.3"/><ellipse class="q" cx="286.4" cy="75" rx="2.9" ry="11"/><path class="q" d="M14 75H346"/><path class="q" d="M102.7 27.9L103.2 28L103.6 28.1L104 28.3L104.5 28.5L104.9 28.7L105.4 28.9L105.8 29.1L106.3 29.4L106.7 29.6L107.1 29.9L107.6 30.2L108 30.5L108.5 30.8L108.9 31.2L109.4 31.5L109.8 31.9L110.3 32.3L110.8 32.7L111.2 33.1L111.7 33.5L112.1 34L112.6 34.4L113.1 34.9L113.5 35.4L114 35.9L114.5 36.4L115 37L115.4 37.5L115.9 38.1L116.4 38.7L116.9 39.3L117.4 39.9L117.9 40.5L118.4 41.1L118.9 41.8L119.4 42.4L119.9 43.1L120.4 43.8L120.9 44.5L121.5 45.2L122 45.9L122.5 46.6L123 47.4L123.6 48.1L124.1 48.9L124.7 49.7L125.2 50.5L125.8 51.2L126.3 52.1L126.9 52.9L127.4 53.7L128 54.5L128.6 55.4L129.2 56.2L129.8 57L130.3 57.9L130.9 58.8L131.5 59.6L132.1 60.5L132.8 61.4L133.4 62.3L134 63.2L134.6 64.1L135.2 65L135.9 65.9L136.5 66.8L137.2 67.7L137.8 68.6L138.5 69.5L139.1 70.4L139.8 71.3L140.5 72.3L141.2 73.2L141.8 74.1L142.5 75L143.2 75.9L143.9 76.8L144.6 77.7L145.3 78.6L146.1 79.5L146.8 80.4L147.5 81.3L148.3 82.1L149 83L149.7 83.9L150.5 84.7L151.3 85.6L152 86.4L152.8 87.2L153.6 88L154.3 88.9L155.1 89.7L155.9 90.4L156.7 91.2L157.5 92L158.3 92.7L159.1 93.5L159.9 94.2L160.8 94.9L161.6 95.6L162.4 96.2L163.2 96.9L164.1 97.5L164.9 98.1L165.8 98.8L166.6 99.3L167.5 99.9L168.3 100.4L169.2 101L170.1 101.5L170.9 101.9L171.8 102.4L172.7 102.8L173.6 103.3L174.5 103.6L175.4 104L176.2 104.4L177.1 104.7L178 105L178.9 105.2L179.8 105.5L180.7 105.7L181.6 105.9L182.5 106L183.5 106.2L184.4 106.3L185.3 106.4L186.2 106.4L187.1 106.4L188 106.4L188.9 106.4L189.8 106.3L190.7 106.2L191.6 106.1M245.1 54.6L245.5 54.8L245.9 55.1L246.3 55.3L246.7 55.7L247.1 56.1L247.5 56.5L247.9 57L248.3 57.6L248.8 58.2L249.2 58.8L249.7 59.5L250.1 60.3L250.6 61L251.1 61.8L251.6 62.7L252.1 63.6L252.6 64.5L253.2 65.5L253.7 66.5L254.3 67.5L254.9 68.5L255.5 69.6L256.1 70.6L256.7 71.7L257.4 72.8L258.1 73.9L258.8 74.9L259.5 76L260.2 77.1L260.9 78.1L261.7 79.1L262.5 80.1L263.3 81.1L264.1 82L264.9 82.9L265.8 83.7L266.6 84.5L267.5 85.2L268.4 85.9L269.3 86.4L270.2 87L271.2 87.4L272.1 87.8L273 88L274 88.2L274.9 88.4L275.9 88.4L276.8 88.3L277.8 88.1M296.7 66.7L297.1 67L297.5 67.4L297.9 68L298.3 68.8L298.7 69.7L299.2 70.7L299.8 71.8L300.4 73L301 74.2L301.7 75.4L302.5 76.5L303.3 77.6L304.1 78.5L305.1 79.3L306 79.8L307 80.1L307.9 80.2L308.9 80M315.8 72.5M22.9 75L23.6 75.8L24.3 76.6L25 77.5L25.7 78.3L26.4 79.1L27.1 79.9L27.8 80.7L28.5 81.6L29.3 82.4L30 83.2L30.7 84L31.4 84.8L32.2 85.6L32.9 86.4L33.6 87.2L34.4 87.9L35.1 88.7L35.8 89.5L36.6 90.3L37.3 91.1L38.1 91.8L38.8 92.6L39.6 93.3L40.4 94.1L41.1 94.8L41.9 95.6L42.7 96.3L43.4 97L44.2 97.7L45 98.5L45.8 99.2L46.6 99.9L47.4 100.5L48.1 101.2L48.9 101.9L49.7 102.6L50.5 103.2L51.3 103.9L52.1 104.5L52.9 105.2L53.8 105.8L54.6 106.4L55.4 107L56.2 107.6L57 108.2L57.8 108.8L58.7 109.4L59.5 110L60.3 110.5L61.2 111.1L62 111.6L62.8 112.1L63.7 112.6L64.5 113.1L65.4 113.6L66.2 114.1L67.1 114.6L67.9 115L68.8 115.5L69.6 115.9L70.5 116.3L71.3 116.7L72.2 117.1L73 117.5L73.9 117.9L74.8 118.2L75.6 118.6L76.5 118.9L77.4 119.2L78.3 119.5L79.1 119.8L80 120.1L80.9 120.4L81.8 120.6L82.6 120.8L83.5 121.1L84.4 121.3L85.3 121.5L86.2 121.6L87 121.8L87.9 122L88.8 122.1L89.7 122.2L90.6 122.3L91.5 122.4L92.3 122.5L93.2 122.5L94.1 122.6L95 122.6L95.9 122.6L96.8 122.6L97.7 122.6L98.6 122.5L99.4 122.5L100.3 122.4L101.2 122.3L102.1 122.2L103 122.1M191.5 43.9L191.9 44L192.3 44.2L192.7 44.4L193.2 44.7L193.6 44.9L194 45.2L194.4 45.5L194.9 45.9L195.3 46.3L195.7 46.7L196.2 47.1L196.6 47.6L197 48.1L197.5 48.6L198 49.1L198.4 49.7L198.9 50.3L199.3 51L199.8 51.6L200.3 52.3L200.8 53L201.3 53.7L201.8 54.5L202.3 55.2L202.8 56L203.3 56.8L203.8 57.7L204.4 58.5L204.9 59.4L205.5 60.2L206 61.1L206.6 62.1L207.2 63L207.7 63.9L208.3 64.9L208.9 65.8L209.5 66.8L210.2 67.8L210.8 68.8L211.4 69.8L212.1 70.8L212.7 71.8L213.4 72.8L214.1 73.8L214.8 74.7L215.5 75.7L216.2 76.7L216.9 77.7L217.6 78.7L218.4 79.6L219.1 80.6L219.9 81.5L220.6 82.4L221.4 83.3L222.2 84.2L223 85.1L223.8 85.9L224.6 86.7L225.5 87.5L226.3 88.3L227.2 89L228 89.7L228.9 90.4L229.7 91L230.6 91.6L231.5 92.2L232.4 92.7L233.3 93.2L234.2 93.7L235.1 94.1L236 94.4L236.9 94.7L237.8 95L238.8 95.2L239.7 95.4L240.6 95.5L241.6 95.6L242.5 95.6L243.4 95.6L244.4 95.5L245.3 95.4M277.4 61.9L277.8 62.1L278.2 62.5L278.6 62.9L279 63.5L279.4 64.1L279.8 64.8L280.3 65.6L280.8 66.5L281.2 67.4L281.8 68.4L282.3 69.5L282.9 70.6L283.5 71.7L284.1 72.8L284.8 74L285.5 75.1L286.2 76.3L286.9 77.4L287.7 78.4L288.5 79.4L289.4 80.3L290.3 81.1L291.2 81.9L292.1 82.5L293 82.9L294 83.3L295 83.5L295.9 83.5L296.9 83.3M308.5 70L308.9 70.5L309.3 71.3L309.8 72.2L310.4 73.3L311 74.5L311.7 75.7L312.5 76.7L313.4 77.4L314.4 77.9L315.3 77.9L316.2 77.5"/><path class="s" d="M53.1 75L53.7 74.2L54.3 73.4L55 72.5L55.6 71.7L56.2 70.9L56.8 70.1L57.4 69.3L58.1 68.4L58.7 67.6L59.3 66.8L59.9 66L60.5 65.2L61.1 64.4L61.7 63.6L62.2 62.8L62.8 62.1L63.4 61.3L64 60.5L64.6 59.7L65.1 58.9L65.7 58.2L66.3 57.4L66.8 56.7L67.4 55.9L68 55.2L68.5 54.4L69.1 53.7L69.6 53L70.2 52.3L70.7 51.5L71.3 50.8L71.8 50.1L72.3 49.5L72.9 48.8L73.4 48.1L73.9 47.4L74.4 46.8L75 46.1L75.5 45.5L76 44.8L76.5 44.2L77 43.6L77.5 43L78 42.4L78.5 41.8L79 41.2L79.5 40.6L80 40L80.5 39.5L81 38.9L81.5 38.4L82 37.9L82.5 37.4L83 36.9L83.4 36.4L83.9 35.9L84.4 35.4L84.9 35L85.3 34.5L85.8 34.1L86.3 33.7L86.7 33.3L87.2 32.9L87.7 32.5L88.1 32.1L88.6 31.8L89.1 31.4L89.5 31.1L90 30.8L90.4 30.5L90.9 30.2L91.3 29.9L91.8 29.6L92.2 29.4L92.7 29.2L93.1 28.9L93.5 28.7L94 28.5L94.4 28.4L94.9 28.2L95.3 28L95.8 27.9L96.2 27.8L96.6 27.7L97.1 27.6L97.5 27.5L97.9 27.5L98.4 27.4L98.8 27.4L99.2 27.4L99.7 27.4L100.1 27.4L100.6 27.5L101 27.5L101.4 27.6L101.9 27.7L102.3 27.8L102.7 27.9M191.6 106.1L192.5 106L193.5 105.8L194.4 105.6L195.3 105.3L196.2 105.1L197.1 104.8L198 104.5L198.9 104.1L199.7 103.7L200.6 103.3L201.5 102.9L202.4 102.4L203.3 101.9L204.2 101.4L205 100.9L205.9 100.3L206.8 99.7L207.6 99L208.5 98.4L209.3 97.7L210.1 97L211 96.3L211.8 95.5L212.6 94.8L213.4 94L214.2 93.2L215 92.3L215.8 91.5L216.6 90.6L217.4 89.8L218.1 88.9L218.9 87.9L219.7 87L220.4 86.1L221.1 85.1L221.9 84.2L222.6 83.2L223.3 82.2L224 81.2L224.6 80.2L225.3 79.2L226 78.2L226.6 77.2L227.3 76.2L227.9 75.3L228.5 74.3L229.2 73.3L229.8 72.3L230.4 71.3L230.9 70.4L231.5 69.4L232.1 68.5L232.6 67.6L233.2 66.7L233.7 65.8L234.2 64.9L234.8 64.1L235.3 63.3L235.8 62.5L236.2 61.7L236.7 61L237.2 60.3L237.7 59.6L238.1 59L238.6 58.4L239 57.8L239.4 57.3L239.9 56.8L240.3 56.3L240.7 55.9L241.1 55.6L241.5 55.3L241.9 55L242.3 54.8L242.7 54.6L243.1 54.5L243.5 54.4L243.9 54.4L244.3 54.4L244.7 54.5L245.1 54.6M277.8 88.1L278.7 87.9L279.7 87.5L280.6 87.1L281.5 86.5L282.4 85.9L283.3 85.2L284.2 84.4L285.1 83.5L285.9 82.6L286.7 81.6L287.5 80.5L288.2 79.4L289 78.3L289.7 77.2L290.3 76L290.9 74.9L291.5 73.7L292.1 72.6L292.6 71.6L293.2 70.6L293.6 69.7L294.1 68.9L294.5 68.1L294.9 67.5L295.3 67.1L295.6 66.7L296 66.5L296.4 66.5L296.7 66.7M308.9 80L309.8 79.5L310.7 78.7L311.6 77.8L312.4 76.7L313.1 75.5L313.7 74.3L314.2 73.3L314.6 72.6L315 72.1L315.4 72.1L315.8 72.5M103 122.1L103.9 122L104.8 121.9L105.7 121.7L106.5 121.5L107.4 121.3L108.3 121.1L109.2 120.9L110.1 120.6L111 120.4L111.8 120.1L112.7 119.8L113.6 119.5L114.5 119.2L115.3 118.8L116.2 118.5L117.1 118.1L117.9 117.7L118.8 117.3L119.7 116.9L120.5 116.5L121.4 116L122.3 115.6L123.1 115.1L124 114.6L124.8 114.1L125.7 113.6L126.5 113L127.4 112.5L128.2 111.9L129 111.3L129.9 110.7L130.7 110.1L131.5 109.5L132.3 108.9L133.2 108.2L134 107.6L134.8 106.9L135.6 106.2L136.4 105.5L137.2 104.8L138 104.1L138.8 103.4L139.6 102.6L140.4 101.9L141.2 101.1L142 100.3L142.7 99.5L143.5 98.8L144.3 97.9L145 97.1L145.8 96.3L146.6 95.5L147.3 94.6L148 93.8L148.8 93L149.5 92.1L150.2 91.2L151 90.4L151.7 89.5L152.4 88.6L153.1 87.7L153.8 86.8L154.5 85.9L155.2 85L155.9 84.1L156.6 83.2L157.3 82.3L157.9 81.4L158.6 80.5L159.3 79.6L159.9 78.7L160.6 77.7L161.2 76.8L161.9 75.9L162.5 75L163.1 74.1L163.7 73.2L164.4 72.3L165 71.4L165.6 70.5L166.2 69.6L166.8 68.7L167.4 67.9L167.9 67L168.5 66.1L169.1 65.3L169.7 64.4L170.2 63.6L170.8 62.8L171.3 62L171.9 61.1L172.4 60.3L172.9 59.6L173.5 58.8L174 58L174.5 57.3L175 56.5L175.5 55.8L176 55.1L176.5 54.4L177 53.8L177.5 53.1L178 52.5L178.5 51.9L179 51.2L179.4 50.7L179.9 50.1L180.4 49.6L180.8 49L181.3 48.5L181.7 48.1L182.2 47.6L182.6 47.2L183.1 46.7L183.5 46.4L183.9 46L184.4 45.6L184.8 45.3L185.2 45L185.7 44.8L186.1 44.5L186.5 44.3L186.9 44.1L187.3 44L187.8 43.8L188.2 43.7L188.6 43.6L189 43.6L189.4 43.6L189.8 43.6L190.2 43.6L190.7 43.7L191.1 43.8L191.5 43.9M245.3 95.4L246.2 95.2L247.1 94.9L248.1 94.7L249 94.3L249.9 93.9L250.8 93.5L251.7 93L252.6 92.4L253.5 91.8L254.4 91.2L255.2 90.5L256.1 89.7L256.9 89L257.8 88.2L258.6 87.3L259.4 86.4L260.2 85.5L261 84.5L261.8 83.5L262.5 82.5L263.3 81.5L264 80.4L264.7 79.4L265.4 78.3L266 77.2L266.7 76.1L267.3 75.1L267.9 74L268.5 72.9L269.1 71.9L269.7 70.9L270.2 69.9L270.8 68.9L271.3 68L271.8 67.1L272.2 66.3L272.7 65.5L273.1 64.8L273.6 64.1L274 63.6L274.4 63L274.8 62.6L275.2 62.2L275.6 62L275.9 61.8L276.3 61.6L276.7 61.6L277.1 61.7L277.4 61.9M296.9 83.3L297.8 83L298.8 82.6L299.7 82L300.6 81.2L301.5 80.3L302.3 79.3L303.1 78.2L303.8 77L304.5 75.8L305.1 74.6L305.7 73.5L306.2 72.4L306.7 71.5L307.1 70.7L307.5 70.2L307.8 69.9L308.2 69.8L308.5 70M316.2 77.5"/><circle class="f" cx="322" cy="75" r="3.4"/>' },
    'yang-mills': { hue: 'violet', mark: 'half', status: 'Existence proved &middot; Mass gap open',
      art: '<path class="q" d="M66 110L128 110M66 110L66 48M66 110L96 91M66 110L79 131M79 131L109 112M96 91L158 91M96 91L96 29M96 91L109 112M109 112L171 112M109 112L109 50M66 48L128 48M66 48L96 29M66 48L79 69M79 69L109 50M96 29L158 29M96 29L109 50M109 50L171 50M128 110L190 110M128 110L128 48M128 110L158 91M128 110L141 131M141 131L171 112M158 91L220 91M158 91L158 29M158 91L171 112M171 112L233 112M171 112L171 50M128 48L190 48M128 48L158 29M128 48L141 69M141 69L171 50M158 29L220 29M158 29L171 50M171 50L233 50M190 110L252 110M190 110L190 48M190 110L220 91M190 110L203 131M203 131L233 112M220 91L282 91M220 91L220 29M220 91L233 112M233 112L295 112M233 112L233 50M190 48L252 48M190 48L220 29M190 48L203 69M203 69L233 50M220 29L282 29M220 29L233 50M233 50L295 50M252 110L252 48M252 110L282 91M252 110L265 131M265 131L295 112M282 91L282 29M282 91L295 112M295 112L295 50M252 48L282 29M252 48L265 69M265 69L295 50M282 29L295 50"/><path class="w" d="M141 131L203 131L203 69L141 69z"/><path class="s" d="M79 131L141 131M79 131L79 69M79 69L141 69M141 131L203 131M141 131L141 69M141 69L203 69M203 131L265 131M203 131L203 69M203 69L265 69M265 131L265 69"/><path class="k" d="M141 131L203 131L203 69L141 69zM169 136L176 131L169 126M208 103L203 96L198 103M175 64L168 69L175 74M136 97L141 104L146 97"/><circle class="f" cx="66" cy="110" r="2.4"/><circle class="f" cx="79" cy="131" r="2.4"/><circle class="m" cx="96" cy="91" r="1.8"/><circle class="m" cx="109" cy="112" r="1.8"/><circle class="f" cx="66" cy="48" r="2.4"/><circle class="f" cx="79" cy="69" r="2.4"/><circle class="m" cx="96" cy="29" r="1.8"/><circle class="m" cx="109" cy="50" r="1.8"/><circle class="f" cx="128" cy="110" r="2.4"/><circle class="f" cx="141" cy="131" r="2.4"/><circle class="m" cx="158" cy="91" r="1.8"/><circle class="m" cx="171" cy="112" r="1.8"/><circle class="f" cx="128" cy="48" r="2.4"/><circle class="f" cx="141" cy="69" r="2.4"/><circle class="m" cx="158" cy="29" r="1.8"/><circle class="m" cx="171" cy="50" r="1.8"/><circle class="f" cx="190" cy="110" r="2.4"/><circle class="f" cx="203" cy="131" r="2.4"/><circle class="m" cx="220" cy="91" r="1.8"/><circle class="m" cx="233" cy="112" r="1.8"/><circle class="f" cx="190" cy="48" r="2.4"/><circle class="f" cx="203" cy="69" r="2.4"/><circle class="m" cx="220" cy="29" r="1.8"/><circle class="m" cx="233" cy="50" r="1.8"/><circle class="f" cx="252" cy="110" r="2.4"/><circle class="f" cx="265" cy="131" r="2.4"/><circle class="m" cx="282" cy="91" r="1.8"/><circle class="m" cx="295" cy="112" r="1.8"/><circle class="f" cx="252" cy="48" r="2.4"/><circle class="f" cx="265" cy="69" r="2.4"/><circle class="m" cx="282" cy="29" r="1.8"/><circle class="m" cx="295" cy="50" r="1.8"/>' },
    poincare: { hue: 'red', mark: 'full', status: 'Officially solved (2003) &middot; Smooth 4D disproved (2026)',
      art: '<path class="w" d="M34 75L34.1 73.3L34.2 71.6L34.5 69.9L34.8 68.2L35.2 66.5L35.8 64.9L36.4 63.2L37.2 61.5L38 59.9L39 58.2L40 56.6L41.1 55L42.4 53.4L43.7 51.8L45.1 50.2L46.6 48.7L48.2 47.1L49.9 45.6L51.7 44.2L53.6 42.7L55.5 41.3L57.6 39.8L59.7 38.5L61.9 37.1L64.2 35.8L66.5 34.6L69 33.3L71.5 32.2L74.1 31.1L76.8 30L79.5 29.1L82.3 28.2L85.2 27.4L88.1 26.7L91.1 26.2L94.2 25.8L97.3 25.6L100.5 25.5L103.7 25.7L107 26.1L110.3 26.7L113.7 27.7L117.1 28.9L120.6 30.4L124.1 32.2L127.7 34.3L131.3 36.8L134.9 39.4L138.5 42.3L142.2 45.4L145.9 48.5L149.6 51.7L153.4 54.8L157.2 57.8L160.9 60.5L164.7 62.9L168.5 64.8L172.4 66.3L176.2 67.1L180 67.4L183.8 67.1L187.6 66.3L191.5 64.8L195.3 62.9L199.1 60.5L202.8 57.8L206.6 54.8L210.4 51.7L214.1 48.5L217.8 45.4L221.5 42.3L225.1 39.4L228.7 36.8L232.3 34.3L235.9 32.2L239.4 30.4L242.9 28.9L246.3 27.7L249.7 26.7L253 26.1L256.3 25.7L259.5 25.5L262.7 25.6L265.8 25.8L268.9 26.2L271.9 26.7L274.8 27.4L277.7 28.2L280.5 29.1L283.2 30L285.9 31.1L288.5 32.2L291 33.3L293.5 34.6L295.8 35.8L298.1 37.1L300.3 38.5L302.4 39.8L304.5 41.3L306.4 42.7L308.3 44.2L310.1 45.6L311.8 47.1L313.4 48.7L314.9 50.2L316.3 51.8L317.6 53.4L318.9 55L320 56.6L321 58.2L322 59.9L322.8 61.5L323.6 63.2L324.2 64.9L324.8 66.5L325.2 68.2L325.5 69.9L325.8 71.6L325.9 73.3L326 75L326 75L325.9 76.7L325.8 78.4L325.5 80.1L325.2 81.8L324.8 83.5L324.2 85.1L323.6 86.8L322.8 88.5L322 90.1L321 91.8L320 93.4L318.9 95L317.6 96.6L316.3 98.2L314.9 99.8L313.4 101.3L311.8 102.9L310.1 104.4L308.3 105.8L306.4 107.3L304.5 108.7L302.4 110.2L300.3 111.5L298.1 112.9L295.8 114.2L293.5 115.4L291 116.7L288.5 117.8L285.9 118.9L283.2 120L280.5 120.9L277.7 121.8L274.8 122.6L271.9 123.3L268.9 123.8L265.8 124.2L262.7 124.4L259.5 124.5L256.3 124.3L253 123.9L249.7 123.3L246.3 122.3L242.9 121.1L239.4 119.6L235.9 117.8L232.3 115.7L228.7 113.2L225.1 110.6L221.5 107.7L217.8 104.6L214.1 101.5L210.4 98.3L206.6 95.2L202.8 92.2L199.1 89.5L195.3 87.1L191.5 85.2L187.6 83.7L183.8 82.9L180 82.6L176.2 82.9L172.4 83.7L168.5 85.2L164.7 87.1L160.9 89.5L157.2 92.2L153.4 95.2L149.6 98.3L145.9 101.5L142.2 104.6L138.5 107.7L134.9 110.6L131.3 113.2L127.7 115.7L124.1 117.8L120.6 119.6L117.1 121.1L113.7 122.3L110.3 123.3L107 123.9L103.7 124.3L100.5 124.5L97.3 124.4L94.2 124.2L91.1 123.8L88.1 123.3L85.2 122.6L82.3 121.8L79.5 120.9L76.8 120L74.1 118.9L71.5 117.8L69 116.7L66.5 115.4L64.2 114.2L61.9 112.9L59.7 111.5L57.6 110.2L55.5 108.7L53.6 107.3L51.7 105.8L49.9 104.4L48.2 102.9L46.6 101.3L45.1 99.8L43.7 98.2L42.4 96.6L41.1 95L40 93.4L39 91.8L38 90.1L37.2 88.5L36.4 86.8L35.8 85.1L35.2 83.5L34.8 81.8L34.5 80.1L34.2 78.4L34.1 76.7L34 75z"/><path class="q d" d="M54.4 42A7.9 33 0 0 1 54.4 108M80.7 28.7A11.1 46.3 0 0 1 80.7 121.3M107 26.1A11.7 48.9 0 0 1 107 123.9M131.8 37.2A9.1 37.8 0 0 1 131.8 112.8M153.7 55.1A4.8 19.9 0 0 1 153.7 94.9M206.3 55.1A4.8 19.9 0 0 1 206.3 94.9M228.2 37.2A9.1 37.8 0 0 1 228.2 112.8M253 26.1A11.7 48.9 0 0 1 253 123.9M279.3 28.7A11.1 46.3 0 0 1 279.3 121.3M305.6 42A7.9 33 0 0 1 305.6 108"/><path class="s" d="M54.4 42A7.9 33 0 0 0 54.4 108M80.7 28.7A11.1 46.3 0 0 0 80.7 121.3M107 26.1A11.7 48.9 0 0 0 107 123.9M131.8 37.2A9.1 37.8 0 0 0 131.8 112.8M153.7 55.1A4.8 19.9 0 0 0 153.7 94.9M206.3 55.1A4.8 19.9 0 0 0 206.3 94.9M228.2 37.2A9.1 37.8 0 0 0 228.2 112.8M253 26.1A11.7 48.9 0 0 0 253 123.9M279.3 28.7A11.1 46.3 0 0 0 279.3 121.3M305.6 42A7.9 33 0 0 0 305.6 108"/><path class="k" d="M34 75L34.1 73.3L34.2 71.6L34.5 69.9L34.8 68.2L35.2 66.5L35.8 64.9L36.4 63.2L37.2 61.5L38 59.9L39 58.2L40 56.6L41.1 55L42.4 53.4L43.7 51.8L45.1 50.2L46.6 48.7L48.2 47.1L49.9 45.6L51.7 44.2L53.6 42.7L55.5 41.3L57.6 39.8L59.7 38.5L61.9 37.1L64.2 35.8L66.5 34.6L69 33.3L71.5 32.2L74.1 31.1L76.8 30L79.5 29.1L82.3 28.2L85.2 27.4L88.1 26.7L91.1 26.2L94.2 25.8L97.3 25.6L100.5 25.5L103.7 25.7L107 26.1L110.3 26.7L113.7 27.7L117.1 28.9L120.6 30.4L124.1 32.2L127.7 34.3L131.3 36.8L134.9 39.4L138.5 42.3L142.2 45.4L145.9 48.5L149.6 51.7L153.4 54.8L157.2 57.8L160.9 60.5L164.7 62.9L168.5 64.8L172.4 66.3L176.2 67.1L180 67.4L183.8 67.1L187.6 66.3L191.5 64.8L195.3 62.9L199.1 60.5L202.8 57.8L206.6 54.8L210.4 51.7L214.1 48.5L217.8 45.4L221.5 42.3L225.1 39.4L228.7 36.8L232.3 34.3L235.9 32.2L239.4 30.4L242.9 28.9L246.3 27.7L249.7 26.7L253 26.1L256.3 25.7L259.5 25.5L262.7 25.6L265.8 25.8L268.9 26.2L271.9 26.7L274.8 27.4L277.7 28.2L280.5 29.1L283.2 30L285.9 31.1L288.5 32.2L291 33.3L293.5 34.6L295.8 35.8L298.1 37.1L300.3 38.5L302.4 39.8L304.5 41.3L306.4 42.7L308.3 44.2L310.1 45.6L311.8 47.1L313.4 48.7L314.9 50.2L316.3 51.8L317.6 53.4L318.9 55L320 56.6L321 58.2L322 59.9L322.8 61.5L323.6 63.2L324.2 64.9L324.8 66.5L325.2 68.2L325.5 69.9L325.8 71.6L325.9 73.3L326 75M326 75L325.9 76.7L325.8 78.4L325.5 80.1L325.2 81.8L324.8 83.5L324.2 85.1L323.6 86.8L322.8 88.5L322 90.1L321 91.8L320 93.4L318.9 95L317.6 96.6L316.3 98.2L314.9 99.8L313.4 101.3L311.8 102.9L310.1 104.4L308.3 105.8L306.4 107.3L304.5 108.7L302.4 110.2L300.3 111.5L298.1 112.9L295.8 114.2L293.5 115.4L291 116.7L288.5 117.8L285.9 118.9L283.2 120L280.5 120.9L277.7 121.8L274.8 122.6L271.9 123.3L268.9 123.8L265.8 124.2L262.7 124.4L259.5 124.5L256.3 124.3L253 123.9L249.7 123.3L246.3 122.3L242.9 121.1L239.4 119.6L235.9 117.8L232.3 115.7L228.7 113.2L225.1 110.6L221.5 107.7L217.8 104.6L214.1 101.5L210.4 98.3L206.6 95.2L202.8 92.2L199.1 89.5L195.3 87.1L191.5 85.2L187.6 83.7L183.8 82.9L180 82.6L176.2 82.9L172.4 83.7L168.5 85.2L164.7 87.1L160.9 89.5L157.2 92.2L153.4 95.2L149.6 98.3L145.9 101.5L142.2 104.6L138.5 107.7L134.9 110.6L131.3 113.2L127.7 115.7L124.1 117.8L120.6 119.6L117.1 121.1L113.7 122.3L110.3 123.3L107 123.9L103.7 124.3L100.5 124.5L97.3 124.4L94.2 124.2L91.1 123.8L88.1 123.3L85.2 122.6L82.3 121.8L79.5 120.9L76.8 120L74.1 118.9L71.5 117.8L69 116.7L66.5 115.4L64.2 114.2L61.9 112.9L59.7 111.5L57.6 110.2L55.5 108.7L53.6 107.3L51.7 105.8L49.9 104.4L48.2 102.9L46.6 101.3L45.1 99.8L43.7 98.2L42.4 96.6L41.1 95L40 93.4L39 91.8L38 90.1L37.2 88.5L36.4 86.8L35.8 85.1L35.2 83.5L34.8 81.8L34.5 80.1L34.2 78.4L34.1 76.7L34 75"/><ellipse class="k" cx="180" cy="75" rx="2.6" ry="7.6"/><path class="q" d="M180 36v22m-4 -4l4 4l4 -4M180 114v-22m-4 4l4 -4l4 4"/>' },
  };
  const open = [
    { title: 'Hodge Conjecture', note: 'Partial results for CM abelian varieties (with Lean formalization, October 2026) and related loci exist, while the general conjecture across all smooth projective complex varieties remains open.' },
    { title: 'P vs NP', note: 'Adjacent separations were released with Lean formalizations in late 2026 (algebraic <span class="landing-nb">VP &ne; VNP</span> and refutation of the Exponential Time Hypothesis), while Boolean <span class="landing-nb">P vs NP</span> itself remains open.' },
  ];

  const unknown = problems.filter((p) => !cards[p.id]);
  if (unknown.length) throw new Error(`landingPage has no card for ${unknown.map((p) => p.id).join(', ')}`);
  const pill = (mark, status) => `<span class="status-pill"><i class="status-mark status-${mark}" aria-hidden="true"></i><span>${status}</span></span>`;
  const items = Object.keys(cards).flatMap((id) => problems.filter((p) => p.id === id)).map((p) => {
    const c = cards[p.id];
    return `<li><a class="landing-card landing-${c.hue}" href="${p.id}/index.html">
<svg class="landing-art" viewBox="0 0 360 150" aria-hidden="true" focusable="false">${c.art}</svg>
<div class="landing-text">
${pill(c.mark, c.status)}
<h2>${escapeHtml(p.title)}</h2>
${p.subtitle ? `<p class="landing-sub">${escapeHtml(p.subtitle)}</p>` : ''}
<p class="landing-meta">Updated <time datetime="${updated}">${updated}</time> &middot; Self-contained HTML &middot; Interactive figures</p>
</div></a></li>`;
  }).join('\n');
  const openItems = open.map((o) => `<li><h3>${o.title}</h3>${pill('none', 'Open')}<p>${o.note}</p></li>`).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<meta name="description" content="Step-by-step explainers of the Millennium Prize Problems, with the status of all seven as of ${updatedLong}.">
<title>Millennium Prize Problems, explained</title>
<script>(function(){try{var t=localStorage.getItem('mx-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);}catch(e){}})();</script>
<style>${style}</style>
</head>
<body class="landing">
<div class="wrap">
<header class="page-head">
<button type="button" class="theme-toggle" aria-label="Switch theme" title="Switch theme">
<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1z"/></svg>
<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>
</button>
<h1>Millennium Prize Problems, explained</h1>
<p class="subtitle">Step-by-step explainers for readers with an undergraduate mathematics degree, from first principles to the end of the proof or to the frontier.</p>
<p class="landing-date">Updated <time datetime="${updated}">${updatedLong}</time></p>
</header>
<main>
<ul class="problem-list">
${items}
</ul>
<section class="open-problems" aria-labelledby="open-title">
<h2 id="open-title">Still open</h2>
<ul class="open-problems-list">
${openItems}
</ul>
</section>
</main>
<footer class="landing-foot">
<p>Each explainer is one self-contained offline HTML file, built with build-time KaTeX math and vanilla canvas figures.</p>
<a href="https://lhallee.github.io/">lhallee.github.io</a>
</footer>
</div>
<script>(function(){var r=document.documentElement,b=document.querySelector('.theme-toggle'),q=matchMedia('(prefers-color-scheme: dark)');
function dark(){return (r.getAttribute('data-theme')||(q.matches?'dark':'light'))==='dark';}
function label(){b.setAttribute('aria-label',dark()?'Switch to light theme':'Switch to dark theme');}
b.addEventListener('click',function(){var t=dark()?'light':'dark';r.setAttribute('data-theme',t);try{localStorage.setItem('mx-theme',t);}catch(e){}label();});
q.addEventListener('change',label);label();})();</script>
</body>
</html>
`;
}
