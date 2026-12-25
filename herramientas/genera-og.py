"""Imágenes para compartir (Open Graph, 1200×630) de Sur Exporta.

Uso, desde la carpeta del proyecto:   python herramientas/genera-og.py
Requiere Python con Pillow (pip install pillow), Node y Microsoft Edge.

Dibuja cada imagen como HTML, la captura con Edge sin ventana y la guarda en la raíz
como og-<nombre>.jpg: la general, registro, podcast, estados y una por empresa
publicada (lee data.js). Después de agregar una empresa: node build-fichas.js,
este script, y otra vez node build-fichas.js para que su ficha apunte a su imagen."""
import html, json, os, re, subprocess, sys, tempfile
from PIL import Image

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORK = tempfile.mkdtemp(prefix='sur-exporta-og-')
SEJSON = os.path.join(WORK, 'se.json')
subprocess.run(['node', '-e', "global.window={};new Function(require('fs').readFileSync(process.argv[1],'utf8')).call(global);"
                "require('fs').writeFileSync(process.argv[2],JSON.stringify(window.SE))",
                os.path.join(REPO, 'data.js'), SEJSON], check=True)
EDGE = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
os.makedirs(WORK, exist_ok=True)
uri = lambda p: 'file:///' + os.path.abspath(p).replace('\\', '/')
esc = html.escape

SE = json.load(open(SEJSON, encoding='utf-8'))
oax = open(os.path.join(REPO, 'estado-oaxaca.html'), encoding='utf-8').read()
MX = json.loads(re.search(r'var MX = (\{.*?\});', oax, re.S).group(1))
SUR = ['Puebla', 'Tlaxcala', 'Oaxaca', 'Veracruz', 'Chiapas', 'Tabasco', 'Campeche', 'Yucatán', 'Quintana Roo']

CSS = f"""
@font-face {{ font-family: "Bodoni Moda"; src: url("{uri(os.path.join(REPO, 'fonts/bodoni-moda-latin.woff2'))}"); font-weight: 400 900; }}
@font-face {{ font-family: "Bodoni Moda"; font-style: italic; src: url("{uri(os.path.join(REPO, 'fonts/bodoni-moda-italic-latin.woff2'))}"); font-weight: 400 900; }}
@font-face {{ font-family: "Archivo"; src: url("{uri(os.path.join(REPO, 'fonts/archivo-latin.woff2'))}"); font-weight: 100 900; font-stretch: 62% 125%; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{ width: 1200px; height: 630px; overflow: hidden; }}
body {{ background: #0D204A; color: #fff; font-family: Archivo, sans-serif; -webkit-font-smoothing: antialiased; position: relative; }}
.txt {{ position: absolute; left: 72px; top: 64px; width: 620px; }}
.ceja {{ display: flex; align-items: center; gap: 14px; font-weight: 700; font-size: 19px; letter-spacing: .2em; text-transform: uppercase; color: #E0A63A; }}
.ceja::before {{ content: ""; width: 44px; height: 3px; background: #E0A63A; flex: none; }}
h1 {{ margin-top: 26px; font-family: "Bodoni Moda", serif; font-weight: 600; font-size: 60px; line-height: 1.04; letter-spacing: -.01em; }}
h1.largo {{ font-size: 50px; }}
h1 em {{ font-style: italic; font-weight: 500; color: #E0A63A; }}
.sub {{ margin-top: 20px; font-size: 24px; line-height: 1.4; color: #C9D6E8; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }}
.firma {{ position: absolute; left: 0; right: 0; bottom: 0; height: 112px; background: #fff; display: flex; align-items: center; gap: 28px; padding: 0 72px; color: #0D204A; }}
.firma img {{ height: 64px; width: auto; }}
.firma .div {{ width: 2px; height: 56px; background: #D9E1EC; }}
.firma strong {{ font-family: "Bodoni Moda", serif; font-weight: 600; font-size: 32px; }}
.firma .dom {{ margin-left: auto; font-weight: 700; font-size: 22px; color: #0D204A; }}
.der {{ position: absolute; right: 48px; top: 40px; width: 450px; height: 438px; display: flex; align-items: center; justify-content: center; }}
.mapa path {{ fill: #23386a; stroke: #0D204A; stroke-width: .8; }}
.mapa path.sur {{ fill: #6b5a37; }}
.mapa path.on {{ fill: #E0A63A; }}
.logo-card {{ width: 380px; height: 260px; background: #fff; border-radius: 22px; display: flex; align-items: center; justify-content: center; padding: 36px; box-shadow: 0 20px 50px rgba(0,0,0,.35); }}
.logo-card img {{ max-width: 100%; max-height: 100%; object-fit: contain; }}
.mono {{ font-family: "Bodoni Moda", serif; font-size: 120px; color: #0D204A; }}
"""

GLOBO = """<svg viewBox="0 0 900 900" fill="none" stroke="#5FA8D3" stroke-width="3" style="position:absolute; right:-260px; top:-230px; width:820px; height:820px; opacity:.2">
<circle cx="450" cy="450" r="440"/><ellipse cx="450" cy="450" rx="300" ry="440"/><ellipse cx="450" cy="450" rx="140" ry="440"/>
<line x1="450" y1="10" x2="450" y2="890"/><ellipse cx="450" cy="450" rx="440" ry="150"/><ellipse cx="450" cy="450" rx="440" ry="310"/><line x1="10" y1="450" x2="890" y2="450"/></svg>"""


def mapa(resaltados, vb='17 -6 589 386'):
    ps = ''.join(f'<path class="{"on" if n in resaltados else ("sur" if n in SUR else "")}" d="{d}"/>' for n, d in MX.items())
    return f'<div class="der"><svg class="mapa" viewBox="{vb}" style="width:100%;height:100%">{ps}</svg></div>'


def pagina(ceja, titulo, sub='', derecha=GLOBO, largo=False):
    return f"""<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>{CSS}</style></head><body>
{derecha}
<div class="txt"><p class="ceja">{ceja}</p><h1{' class="largo"' if largo else ''}>{titulo}</h1>{f'<p class="sub">{sub}</p>' if sub else ''}</div>
<div class="firma"><img src="{uri(os.path.join(REPO, 'comce-sur-logo.webp'))}" alt=""><span class="div"></span><strong>Sur Exporta</strong><span class="dom">sur-exporta.com</span></div>
</body></html>"""


IMAGENES = {
    'sur-exporta': pagina('COMCE Región Sur', 'La oferta exportable del <em>sur de México</em>, en un solo lugar',
                          'Empresas de la Región Sur, revisadas por COMCE, listas para compradores de todo el mundo.'),
    'registro': pagina('Empresas de la Región Sur', '¿Tu empresa exporta o <em>quiere exportar?</em>',
                       'Regístrala en Sur Exporta y preséntala a compradores internacionales, con el respaldo de COMCE.'),
    'podcast': pagina('Sur Exporta Podcast', 'Detrás de cada embarque <em>hay una historia</em>',
                      'Conversaciones con las empresas del sur de México que llevan lo que hacen al mundo.'),
    'estados': pagina('Estados de la Región Sur', 'Nueve estados, <em>una región que exporta</em>',
                      'Conectividad, proveedores y talento, con fuentes oficiales.', mapa(['Puebla', 'Oaxaca'])),
    'estado-puebla': pagina('Estados de la Región Sur', 'Puebla', 'Industria, talento y conexión con Norteamérica.', mapa(['Puebla'])),
    'estado-oaxaca': pagina('Estados de la Región Sur', 'Oaxaca', 'Puerta al Pacífico y al Corredor Interoceánico.', mapa(['Oaxaca'])),
}

for c in SE['empresas']:
    sector = SE['sectores'].get(c['sector'], {}).get('es', '')
    logo = os.path.join(REPO, f"logo-{c['slug']}.webp")
    if os.path.exists(logo):
        der = f'<div class="der"><div class="logo-card"><img src="{uri(logo)}" alt=""></div></div>'
    else:
        ini = re.sub(r'^Mezcal\s+', '', c['marca'], flags=re.I).strip()[:1].upper()
        der = f'<div class="der"><div class="logo-card"><span class="mono">{esc(ini)}</span></div></div>'
    IMAGENES['empresa-' + c['slug']] = pagina(esc(c['estado']) + ' · Región Sur' if c['estado'] in SUR else esc(c['estado']), esc(c['marca']),
                                              esc((c.get('resumen') or {}).get('es') or ''), der, largo=len(c['marca']) > 18)

hechas = []
for nombre, doc in IMAGENES.items():
    h = os.path.join(WORK, f'og-{nombre}.html')
    png = os.path.join(WORK, f'og-{nombre}.png')
    open(h, 'w', encoding='utf-8').write(doc)
    if os.path.exists(png):
        os.remove(png)
    subprocess.run([EDGE, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
                    '--window-size=1200,630', '--virtual-time-budget=3000', '--allow-file-access-from-files',
                    f'--screenshot={png}', uri(h)], check=True, capture_output=True, timeout=60)
    im = Image.open(png).convert('RGB')
    if im.size != (1200, 630):
        im = im.crop((0, 0, 1200, 630))
    destino = os.path.join(REPO, f'og-{nombre}.jpg')
    im.save(destino, 'JPEG', quality=86, optimize=True, progressive=True)
    hechas.append((nombre, Image.open(png).size, os.path.getsize(destino) // 1024))

for n, tam, kb in hechas:
    print(f'og-{n}.jpg  captura {tam}  {kb} KB')
