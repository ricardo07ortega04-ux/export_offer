/* Sur Exporta — generador de fichas de empresa
 * Uso: node build-fichas.js
 * Lee data.js (única fuente de verdad) y escribe empresa-<slug>.html.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
// Dominio público: base de las direcciones canónicas y del sitemap
const SITIO = 'https://www.sur-exporta.com';
global.window = {};
new Function(fs.readFileSync(path.join(DIR, 'data.js'), 'utf8')).call(global);
const SE = global.window.SE;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const es = (k) => SE.i18n.es[k];
const en = (k) => SE.i18n.en[k];
const country = (v, l) => (l === 'en' ? SE.paises[v] || v : v);
const certName = (v, l) => (l === 'en' ? SE.certificaciones[v] || v : v);
const sectorName = (id, l) => SE.sectores[id][l];
const nfmt = (n, l) => Number(n).toLocaleString(l === 'en' ? 'en-US' : 'es-MX');

/* Etiqueta bilingüe: se pinta en español y app.js la cambia a inglés */
const bi = (tag, esTxt, enTxt, cls) =>
  `<${tag}${cls ? ` class="${cls}"` : ''} data-es="${esc(esTxt)}" data-en="${esc(enTxt)}">${esc(esTxt)}</${tag}>`;

const i18 = (tag, key, cls) =>
  `<${tag}${cls ? ` class="${cls}"` : ''} data-i18n="${key}">${esc(es(key))}</${tag}>`;

/* Imagen para compartir (1200×630, herramientas/genera-og.py). Una empresa nueva sin
 * imagen propia usa la general del sitio hasta que se genere la suya. */
function imagenCompartir(archivo, alt) {
  const img = fs.existsSync(path.join(DIR, archivo)) ? archivo : 'og-sur-exporta.jpg';
  return `<meta property="og:image" content="${SITIO}/${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(alt)}">
<meta property="og:site_name" content="Sur Exporta">
<meta name="twitter:card" content="summary_large_image">`;
}

const icon = (id, cls) => `<svg${cls ? ` class="${cls}"` : ''} aria-hidden="true"><use href="#${id}"/></svg>`;

const SPRITE = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8')
  .match(/<svg width="0"[\s\S]*?<\/defs><\/svg>/)[0];

function header() {
  return `<a class="skip-link" href="#main" data-i18n="skip">${esc(es('skip'))}</a>

<header class="header">
  <div class="wrap">
    <div class="header-inner">
      <a class="brand" href="/">
        <img src="comce-sur-logo.webp" width="286" height="131" alt="COMCE Región Sur">
        <span class="brand-divider" aria-hidden="true"></span>
        <span class="brand-text">
          <span class="brand-name">Sur Exporta</span>
          ${i18('span', 'brandSub', 'brand-sub')}
        </span>
      </a>
      <nav class="nav" aria-label="Principal">
        ${i18('a', 'navDirectorio').replace('<a ', '<a href="/#directorio" ')}
        <a href="/estados" data-es="Estados" data-en="States">Estados</a>
        <a href="/nosotros" data-es="Nosotros" data-en="About us">Nosotros</a>
        ${i18('a', 'navComo').replace('<a ', '<a href="/#como" ')}
        <a href="/podcast">Podcast</a>
        ${i18('a', 'navContacto').replace('<a ', '<a href="/contacto" ')}
      </nav>
      <button class="lang-btn" type="button" data-lang-toggle aria-label="${esc(es('switchLabel'))}" data-i18n-attr="aria-label:switchLabel">
        ${icon('i-lang')}<span class="lang-long" data-i18n="switchTo">${esc(es('switchTo'))}</span>
        <span class="lang-short" data-i18n="switchCode">${esc(es('switchCode'))}</span>
      </button>
      <button class="menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="nav-mobile" aria-label="Menú">
        ${icon('i-menu')}
      </button>
    </div>
    <nav class="nav-mobile" id="nav-mobile" hidden aria-label="Principal (móvil)">
      ${i18('a', 'navDirectorio').replace('<a ', '<a href="/#directorio" ')}
      <a href="/estados" data-es="Estados" data-en="States">Estados</a>
      <a href="/nosotros" data-es="Nosotros" data-en="About us">Nosotros</a>
      ${i18('a', 'navComo').replace('<a ', '<a href="/#como" ')}
      <a href="/podcast">Podcast</a>
      ${i18('a', 'navContacto').replace('<a ', '<a href="/contacto" ')}
    </nav>
  </div>
</header>`;
}

function footer() {
  return `<footer class="footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <img src="comce-sur-logo.webp" width="286" height="131" alt="COMCE Región Sur">
        ${i18('p', 'footerRights')}
      </div>
      <div>
        ${i18('h4', 'footerNav')}
        <ul>
          <li>${i18('a', 'navDirectorio').replace('<a ', '<a href="/#directorio" ')}</li>
          <li><a href="/estados" data-es="Estados" data-en="States">Estados</a></li>
          <li>${i18('a', 'navComo').replace('<a ', '<a href="/#como" ')}</li>
          <li><a href="/podcast">Podcast</a></li>
          <li>${i18('a', 'navPrograma').replace('<a ', '<a href="/#programa" ')}</li>
          <li>${i18('a', 'navContacto').replace('<a ', '<a href="/contacto" ')}</li>
        </ul>
      </div>
      <div>
        ${i18('h4', 'backToComce')}
        <ul>
          <li><a href="https://www.comce-sur.org.mx/" rel="noopener">comce-sur.org.mx</a></li>
          <li><a href="/registro" data-es="Registra tu empresa" data-en="List your company">Registra tu empresa</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      ${i18('p', 'footerSource')}
      ${bi('p', 'Sitio desarrollado con apoyo de IA', 'Site developed with AI assistance', 'footer-credito')}
      <span class="footer-legal">
        ${bi('a', 'Aviso de privacidad', 'Privacy notice').replace('<a ', '<a href="/aviso-de-privacidad" ')}
        ${bi('a', 'Política de cookies', 'Cookie policy').replace('<a ', '<a href="/politica-de-cookies" ')}
      </span>
    </div>
  </div>
</footer>`;
}

function tagList(values, fn, cls) {
  return `<div class="tag-list">` + values.map((v) =>
    `<span class="tag ${cls}" data-es="${esc(fn(v, 'es'))}" data-en="${esc(fn(v, 'en'))}">${esc(fn(v, 'es'))}</span>`
  ).join('') + `</div>`;
}

/* Productos o servicios, según el tipo del sector (05-tipos-sectores.sql) */
const esServicio = (c) => (SE.sectores[c.sector] || {}).tipo === 'servicio';
// Medidas de una imagen WebP leyendo su cabecera (sin dependencias)
function medidasWebp(archivo) {
  try {
    const b = fs.readFileSync(archivo);
    const tipo = b.toString('ascii', 12, 16);
    if (tipo === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (tipo === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
    if (tipo === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  } catch (e) { /* sin foto legible: se trata como horizontal */ }
  return null;
}

// Foto de la ficha en un recuadro 16:9. Las horizontales (proporción 1.3 a 2) lo llenan con
// un recorte suave; las verticales y las muy panorámicas se muestran completas sobre un fondo
// difuminado de la misma imagen, para no cortar el producto.
// Fotos horizontales en las que cualquier recorte corta el producto: se muestran completas
const FOTO_COMPLETA = ['solferino-native', 'mezcal-elixir-de-agave'];

function foto(c) {
  const archivo = `foto-${c.slug}.webp`;
  const m = medidasWebp(path.join(DIR, archivo));
  const proporcion = m ? m[0] / m[1] : 16 / 9;
  const completa = proporcion < 1.3 || proporcion > 2 || FOTO_COMPLETA.includes(c.slug);
  const tam = m ? ` width="${m[0]}" height="${m[1]}"` : '';
  return `<div class="p-photo${completa ? ' p-photo--completa' : ''}" style="--foto:url('${archivo}')">` +
    `<img src="${archivo}" alt="${esc(c.marca)}"${tam} loading="lazy" decoding="async"></div>`;
}

// Sin logotipo en el repositorio se usa la inicial
const monograma = (c) => c.logo === false;
const inicial = (c) => c.marca.replace(/^Mezcal\s+/i, '').trim().charAt(0).toUpperCase();
// Una línea en blanco en la descripción separa párrafos (si ES y EN tienen los mismos)
function parrafos(esTxt, enTxt) {
  if (!esTxt) return '';
  const a = esTxt.split(/\n\s*\n/);
  const b = (enTxt || esTxt).split(/\n\s*\n/);
  if (a.length !== b.length) return bi('p', esTxt, enTxt || esTxt);
  return a.map((p, i) => bi('p', p.trim(), b[i].trim())).join('\n            ');
}
const lugar = (c) => [c.municipio, c.estado].filter(Boolean).map(esc).join(', ');

function otherCard(c) {
  return `<article class="card">
  <div class="card-top">
    ${monograma(c)
      ? `<span class="card-mono" aria-hidden="true">${esc(inicial(c))}</span>`
      : `<img src="logo-${c.slug}.webp" alt="${esc(c.marca)}" loading="lazy" decoding="async">`}
  </div>
  <div class="card-body">
    <p class="card-place">${icon('i-pin')}${esc(c.municipio || c.estado)}</p>
    <h3 class="card-title"><a href="/empresa-${c.slug}">${esc(c.marca)}</a></h3>
    ${c.destacado.es ? bi('p', c.destacado.es, c.destacado.en || c.destacado.es, 'card-sum') : ''}
  </div>
</article>`;
}

function page(c) {
  const servicio = esServicio(c);
  const disponible = (c.capacidad || 0) - (c.capacidadExportada || 0);
  // Primero empresas del mismo tipo; si no alcanzan, se completan con las demás
  const resto = SE.empresas.filter((x) => x.slug !== c.slug);
  const others = resto.filter((x) => esServicio(x) === servicio)
    .concat(resto.filter((x) => esServicio(x) !== servicio)).slice(0, 3);

  const titleEs = `${c.marca} — ${sectorName(c.sector, 'es')}, ${c.estado} | Sur Exporta`;
  const titleEn = `${c.marca} — ${sectorName(c.sector, 'en')}, ${c.estado} | Sur Exporta`;

  const filas = servicio
    ? [
        [ 'filterSector', bi('span', sectorName(c.sector, 'es'), sectorName(c.sector, 'en')) ],
        c.desde && [ 'serviceSince', String(c.desde) ]
      ]
    : [
        c.padron === 'vigente' && [ 'registry', `<span data-i18n="registryOk">${esc(es('registryOk'))}</span>` ],
        c.capacidad && [ 'capacity', `${nfmt(c.capacidad, 'es')} <small>L</small>` ],
        c.capacidad && [ 'available', `${nfmt(disponible, 'es')} <small>L</small>` ],
        c.desde && [ 'since', String(c.desde) ],
        c.abv && [ 'abv', esc(c.abv) ],
        c.maquila != null && [ 'maquila', `<span data-i18n="${c.maquila ? 'yes' : 'no'}">${esc(es(c.maquila ? 'yes' : 'no'))}</span>` ]
      ];
  const dl = filas.filter(Boolean)
    .map(([k, v]) => `<div><dt data-i18n="${k}">${esc(es(k))}</dt><dd>${v}</dd></div>`).join('');

  const subtitulo = (key) =>
    `<h3 style="font-family:var(--font-text);font-size:var(--fs-sm);text-transform:uppercase;letter-spacing:.06em;color:var(--pizarra);margin-bottom:.75rem" data-i18n="${key}">${esc(es(key))}</h3>`;
  const etiquetas = (lista, fn, ultimo) => `<div class="tag-list"${ultimo ? '' : ' style="margin-bottom:1.5rem"'}>${lista.map((v) => `<span class="tag">${esc(fn ? fn(v) : v)}</span>`).join('')}</div>`;
  // Productos o servicios bilingües: la traducción se usa solo si está completa
  const traduccion = c.productosEn || [];
  const productosEn = traduccion.length === c.productos.length ? traduccion : c.productos;
  const etiquetasProductos = (ultimo) => `<div class="tag-list"${ultimo ? '' : ' style="margin-bottom:1.5rem"'}>${c.productos.map((v, i) =>
    `<span class="tag" data-es="${esc(v)}" data-en="${esc(productosEn[i])}">${esc(v)}</span>`).join('')}</div>`;

  // Sin ningún dato que mostrar (socios sin capacidad registrada) no se pinta el panel
  const panelDatos = !dl ? '' : servicio
    ? `<div class="panel" data-reveal style="--d:80ms">
            ${i18('h2', 'profileServiceData')}
            <dl class="dl">${dl}</dl>
          </div>`
    : `<div class="panel" data-reveal style="--d:80ms">
            ${i18('h2', 'profileData')}
            <dl class="dl">${dl}</dl>${c.pctExportado != null && c.capacidadExportada != null ? `
            <div style="margin-top:1.5rem">
              <div class="meter"><div class="meter-fill" data-meter="${c.pctExportado}"></div></div>
              <p class="meter-legend">
                <span data-i18n="exported">${esc(es('exported'))}</span>
                <strong>${c.pctExportado}% · ${nfmt(c.capacidadExportada, 'es')} L</strong>
              </p>
            </div>` : ''}
          </div>`;

  const panelOferta = servicio
    ? (c.productos.length ? `<div class="panel" data-reveal style="--d:200ms">
            ${i18('h2', 'profileOffer')}
            ${subtitulo('services')}
            ${etiquetasProductos(true)}
          </div>` : '')
    : `<div class="panel" data-reveal style="--d:200ms">
            ${i18('h2', 'profileOffer')}
            ${c.productos.length ? subtitulo('products') + etiquetasProductos(!c.presentaciones.length) : ''}
            ${c.presentaciones.length ? subtitulo('formats') + etiquetas(c.presentaciones, (m) => m >= 1000 ? (m / 1000) + ' L' : m + ' ml', true) : ''}
          </div>`;

  return `<!DOCTYPE html>
<html lang="es" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title data-title-es="${esc(titleEs)}" data-title-en="${esc(titleEn)}">${esc(titleEs)}</title>
<meta name="description" content="${esc(c.resumen.es)}">
<meta name="theme-color" content="#04162b">
<link rel="canonical" href="${SITIO}/empresa-${c.slug}">
<meta property="og:type" content="profile">
<meta property="og:url" content="${SITIO}/empresa-${c.slug}">
<meta property="og:title" content="${esc(c.marca)} | Sur Exporta">
<meta property="og:description" content="${esc(c.resumen.es)}">
${imagenCompartir(`og-empresa-${c.slug}.jpg`, `${c.marca} en Sur Exporta`)}
<link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/bodoni-moda-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<script>(function(d){var h=d.documentElement;h.className=h.className.replace('no-js','js');
setTimeout(function(){if(!window.__seReady)h.classList.add('reveal-off');},2500);})(document);</script>
<script type="application/ld+json">
${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: c.marca,
  legalName: c.razonSocial,
  description: c.resumen.es,
  address: { '@type': 'PostalAddress', addressLocality: c.municipio, addressRegion: c.estado, addressCountry: 'MX' },
  foundingLocation: c.municipio,
  makesOffer: c.productos.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': servicio ? 'Service' : 'Product', name: p } }))
}, null, 2)}
</script>
</head>
<body>

${SPRITE}

${header()}

<main id="main">

  <section class="p-hero">
    <div class="wrap">
      <a class="p-back" href="/#directorio">${icon('i-back')}<span data-i18n="profileBack">${esc(es('profileBack'))}</span></a>

      <div class="p-head">
        <div>
          <h1>${esc(c.marca)}</h1>
          <p class="p-place">
            <span>${icon('i-pin')}${lugar(c)}</span>
            <span>${icon('i-box')}<span data-es="${esc(sectorName(c.sector, 'es'))}" data-en="${esc(sectorName(c.sector, 'en'))}">${esc(sectorName(c.sector, 'es'))}</span></span>
            ${c.mercados.length ? `<span>${icon('i-globe')}${c.mercados.length} ${i18('span', c.mercados.length === 1 ? 'marketOne' : 'markets')}</span>` : ''}
          </p>
          ${c.resumen.es ? bi('p', c.resumen.es, c.resumen.en || c.resumen.es, 'p-lead') : ''}
        </div>
        <div class="p-logo">
          ${monograma(c)
            ? `<span class="card-mono" style="width:110px;height:110px;font-size:2.5rem" aria-hidden="true">${esc(inicial(c))}</span>`
            : `<img src="logo-${c.slug}.webp" alt="${esc(c.marca)}" width="240" height="160">`}
        </div>
      </div>
    </div>
  </section>

  <section class="p-body">
    <div class="wrap">
      <div class="p-grid">
        <div>

          <div class="panel" data-reveal>
            ${c.foto !== false ? foto(c) : ''}
            ${i18('h2', 'profileAbout')}
            ${parrafos(c.descripcion.es, c.descripcion.en)}
            <dl class="dl" style="margin-top:1.5rem">
              ${c.razonSocial ? `<div><dt data-i18n="profileLegal">${esc(es('profileLegal'))}</dt><dd style="font-weight:500">${esc(c.razonSocial)}</dd></div>` : ''}
              <div><dt data-i18n="profileOrigin">${esc(es('profileOrigin'))}</dt><dd style="font-weight:500">${lugar(c)}</dd></div>
            </dl>
          </div>

          ${panelDatos}

          ${c.mercados.length ? `<div class="panel" data-reveal style="--d:120ms">
            ${i18('h2', 'markets')}
            ${tagList(c.mercados, country, '')}
          </div>` : ''}

          ${c.certs.length ? `<div class="panel" data-reveal style="--d:160ms">
            ${i18('h2', 'certs')}
            ${tagList(c.certs, certName, 'tag-cert')}
          </div>` : ''}

          ${panelOferta}

        </div>

        <aside>
          <div class="panel p-form">
            ${i18('h2', 'profileContact')}
            ${i18('p', 'profileContactLead')}

            <div class="form-alert alert-error" role="alert" tabindex="-1" hidden data-form-errors style="margin-top:1rem">
              ${i18('h3', 'formErrTitle')}
              <ul></ul>
            </div>
            <div class="form-alert alert-ok" role="status" tabindex="-1" hidden data-form-ok style="margin-top:1rem">
              ${i18('h3', 'formOk')}
              ${i18('p', 'formOkBody')}
            </div>

            <form novalidate data-brief-form style="margin-top:1rem">
              <input type="hidden" name="company_slug" value="${esc(c.slug)}">
              <div class="field">
                <label for="p-need"><span data-i18n="formNeed">${esc(es('formNeed'))}</span><span class="req" aria-hidden="true">*</span></label>
                <p class="field-help" id="p-need-help" data-i18n="formNeedHelp">${esc(es('formNeedHelp'))}</p>
                <textarea id="p-need" name="need" required aria-describedby="p-need-help p-need-err" maxlength="3000"></textarea>
                <p class="field-error" id="p-need-err">${icon('i-alert')}<span data-i18n="formErrNeed">${esc(es('formErrNeed'))}</span></p>
              </div>
              <div class="field">
                <label for="p-name"><span data-i18n="formName">${esc(es('formName'))}</span><span class="req" aria-hidden="true">*</span></label>
                <input id="p-name" name="name" type="text" autocomplete="name" required aria-describedby="p-name-err">
                <p class="field-error" id="p-name-err">${icon('i-alert')}<span data-i18n="formErrName">${esc(es('formErrName'))}</span></p>
              </div>
              <div class="field">
                <label for="p-email"><span data-i18n="formEmail">${esc(es('formEmail'))}</span><span class="req" aria-hidden="true">*</span></label>
                <input id="p-email" name="email" type="email" autocomplete="email" required aria-describedby="p-email-err">
                <p class="field-error" id="p-email-err">${icon('i-alert')}<span data-i18n="formErrEmail">${esc(es('formErrEmail'))}</span></p>
              </div>
              <div class="field field-consent">
                <label class="consent" for="p-consent">
                  <input id="p-consent" name="consent" type="checkbox" required aria-describedby="p-consent-err">
                  <span data-i18n="formConsent">${esc(es('formConsent'))}</span>
                </label>
                ${bi('a', 'Consulta el aviso de privacidad', 'Read the privacy notice', 'consent-link').replace('<a ', '<a href="/aviso-de-privacidad" target="_blank" rel="noopener" ')}
                <p class="field-error" id="p-consent-err">${icon('i-alert')}<span data-i18n="formErrConsent">${esc(es('formErrConsent'))}</span></p>
              </div>
              <div class="hp" aria-hidden="true">
                <label for="p-website">No llenar</label>
                <input id="p-website" name="website" type="text" tabindex="-1" autocomplete="off">
              </div>
              <button class="btn btn-gold btn-block" type="submit" data-i18n="formSubmit">${esc(es('formSubmit'))}</button>
              ${i18('p', 'formDemo', 'form-demo')}
            </form>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <section class="section p-others">
    <div class="wrap">
      <div class="section-head" data-reveal>${i18('h2', 'profileOther')}</div>
      <div class="cards">${others.map(otherCard).join('')}</div>
    </div>
  </section>

</main>

${footer()}

<script src="data.js"></script>
<script src="app.js"></script>
</body>
</html>
`;
}

let n = 0;
SE.empresas.forEach((c) => {
  const file = path.join(DIR, `empresa-${c.slug}.html`);
  fs.writeFileSync(file, page(c), 'utf8');
  n++;
  console.log(`  escrito  empresa-${c.slug}.html  (${(fs.statSync(file).size / 1024).toFixed(1)} KB)`);
});
console.log(`\n${n} fichas generadas.`);

// Fichas de empresas que ya no están publicadas (borrador, en revisión o suspendidas):
// se retiran para que su página deje de estar disponible. Si la empresa se vuelve a
// publicar, su ficha se genera de nuevo. Con cero empresas no se borra nada: eso sería
// un error al leer los datos, no una decisión de despublicar todo.
if (SE.empresas.length) {
  const vigentes = new Set(SE.empresas.map((c) => `empresa-${c.slug}.html`));
  const retiradas = fs.readdirSync(DIR).filter((f) => /^empresa-[a-z0-9-]+\.html$/.test(f) && !vigentes.has(f));
  retiradas.forEach((f) => fs.unlinkSync(path.join(DIR, f)));
  if (retiradas.length) console.log(`Retiradas ${retiradas.length} fichas no publicadas: ${retiradas.join(', ')}`);
} else {
  console.log('AVISO: data.js no tiene empresas; no se retira ninguna ficha.');
}

// Lista de respaldo del inicio: enlaces a todas las fichas en el HTML fijo, para que
// Google y los visitantes sin JavaScript las encuentren sin esperar al directorio dinámico.
const rutaInicio = path.join(DIR, 'index.html');
const inicio = fs.readFileSync(rutaInicio, 'utf8');
const marcas = /(<!-- fichas:inicio[^>]*-->)([\s\S]*?)(\s*<!-- fichas:fin -->)/;
if (marcas.test(inicio)) {
  const nl = inicio.includes('\r\n') ? '\r\n' : '\n';
  const items = SE.empresas
    .map((c) => `${nl}                <li><a href="/empresa-${c.slug}">${esc(c.marca)}</a></li>`).join('');
  fs.writeFileSync(rutaInicio, inicio.replace(marcas, (_, a, __, b) => a + items + b), 'utf8');
  console.log(`index.html: lista de respaldo con ${SE.empresas.length} empresas.`);
} else {
  console.log('AVISO: index.html no tiene los marcadores fichas:inicio / fichas:fin.');
}

// Sitemap para Google Search Console: páginas fijas + una ficha por empresa publicada.
// Las direcciones van sin «.html» porque Vercel sirve el sitio con cleanUrls.
const PAGINAS = [
  ['/', '1.0'],
  ['/nosotros', '0.6'],
  ['/registro', '0.6'],
  ['/contacto', '0.5'],
  ['/agenda', '0.5'],
  ['/podcast', '0.5'],
  ['/estados', '0.7'],
  ['/estado-puebla', '0.7'],
  ['/estado-oaxaca', '0.7'],
  ['/aviso-de-privacidad', '0.2'],
  ['/politica-de-cookies', '0.2']
];
const urls = PAGINAS.map(([ruta, prioridad]) => ({ loc: SITIO + ruta, prioridad }))
  .concat(SE.empresas.map((c) => ({ loc: `${SITIO}/empresa-${c.slug}`, prioridad: '0.8' })));
fs.writeFileSync(path.join(DIR, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><priority>${u.prioridad}</priority></url>`).join('\n')}
</urlset>
`, 'utf8');
console.log(`sitemap.xml: ${urls.length} direcciones.`);
