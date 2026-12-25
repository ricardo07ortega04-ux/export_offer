-- Sur Exporta — productos y servicios en inglés
-- Hasta ahora «productos» solo existía en español, así que la versión en inglés del
-- sitio mostraba «Gestión aduanera» o «Corte y confección» a compradores extranjeros.
-- Agrega «productos_en» (misma longitud y mismo orden que «productos») y lo expone
-- en la vista pública. Ejecutar completo en Supabase → SQL Editor.

alter table empresas add column if not exists productos_en text[] not null default '{}';

-- Misma vista que fix-vista.sql, con productos_en al final
drop view if exists directorio_publico;

create view directorio_publico
with (security_invoker = true) as
select
  e.slug, e.marca, e.razon_social, e.estado, e.municipio, e.sector,
  e.resumen_es, e.resumen_en, e.descripcion_es, e.descripcion_en,
  e.destacado_es, e.destacado_en,
  e.capacidad_mensual_l, e.porcentaje_exportado, e.capacidad_exportada_l,
  e.exporta_desde, e.situacion, e.padron, e.maquila,
  e.abv, e.productos, e.presentaciones_ml, e.logo_url, e.foto_url,
  coalesce((select array_agg(m.pais order by m.pais) from empresa_mercados m where m.empresa_id = e.id), '{}') as mercados,
  coalesce((select array_agg(c.certificacion order by c.certificacion) from empresa_certificaciones c where c.empresa_id = e.id), '{}') as certificaciones,
  e.productos_en
from empresas e
where e.estatus = 'publicado';

-- Traducciones de las 14 empresas publicadas (diciembre 2026)
update empresas set productos_en = array[
  'Import and export customs brokerage',
  'Ocean freight: FCL, LCL, reefer and project cargo',
  'Road freight with GPS tracking and security escort',
  'Warehousing, consolidation and deconsolidation',
  'Strategic Bonded Zone (RFE) and bonded warehouse',
  'IMMEX office',
  'VAT and IEPS certification',
  'Tariff classification and permit control',
  'Cargo insurance',
  'Hazardous materials and oversized cargo'
] where slug = 'amp-solutions';

update empresas set productos_en = array[
  'International logistics and domestic transport',
  'Customs management',
  'Shipment coordination (per operation or in-house)',
  'Foreign trade files and VUCEM filings',
  'IMMEX and PROSEC certifications',
  'Mexican standards (NOM) advisory',
  'Costing and pricing of international products',
  'Inspection at origin: factory audits and quality control',
  'Domestic and international cargo insurance',
  'Foreign trade courses'
] where slug = 'calten-group';

update empresas set productos_en = array[
  'Business account in digital dollars (USDC)',
  'Supplier payments in Mexico, the United States and China',
  'Collections from customers abroad',
  'Conversion to local currency and bank payouts in more than 8 countries',
  'Stablecoin treasury',
  'Business Concierge: financial flow setup'
] where slug = 'cashabroad';

update empresas set productos_en = array[
  'Stainless steel wire from 0.15 to 10 mm',
  'Nickel alloy wire',
  'Spring wire',
  'Cold heading wire',
  'Flat wire and special profiles',
  'Stainless steel bars from 3 to 20 mm',
  'Centerless ground bars (6 to 31.5 mm)',
  'Contract grinding from 1 tonne',
  'Special stainless, nickel and aluminum welding wire',
  'Automotive valve steel'
] where slug = 'cogne-mexico';

update empresas set productos_en = array[
  'Ocean freight FCL and LCL',
  'General, consolidated and expedited air cargo',
  'FTL and LTL road transport',
  'Mexico–United States border crossing',
  'Refrigerated and oversized cargo',
  'Customs brokerage and tariff classification',
  'Documentation, permits and compliance',
  'Warehousing and distribution',
  'Cargo insurance',
  'Door-to-door service'
] where slug = 'cslogix';

update empresas set productos_en = array[
  'Cut and sew',
  'Knit and woven sportswear',
  'Private label',
  'Full package',
  'Garment dyeing',
  'Screen printing',
  'Embroidery',
  'Elastic shirring',
  'Heat transfer and sublimation'
] where slug = 'empacabados';

update empresas set productos_en = array[
  'Domestic and international trading of Mexican products',
  'Eight-stage internationalization process',
  'Market research and buyer identification',
  'Export capacity and feasibility analysis',
  'Tariff and non-tariff barriers',
  'International sales contracts',
  'International logistics operations',
  'Customs brokerage',
  'International business plans',
  'Brokerage',
  'Foreign trade advisory, management and training'
] where slug = 'geamex';

update empresas set productos_en = array[
  'Import and export customs brokerage',
  'Consolidated cargo from China, Spain and Miami to Quintana Roo and Yucatán',
  'Ocean, air, road, rail and multimodal transport',
  'Temporary import and export with ATA Carnet',
  'Sanitary and phytosanitary permits (COFEPRIS, FDA)',
  'Tariff classification and duty calculation',
  'Supplier sourcing and verification in China',
  'Textile and footwear imports',
  'Warehousing and distribution, with a distribution center in Miami',
  'Cargo pickup anywhere in the world'
] where slug = 'impoexporta';

update empresas set productos_en = array[
  'Hand-embroidered blouses',
  'Loom-woven blouses',
  'Embroidered dresses and mini dresses',
  'Girls'' dresses',
  'Backstrap-loom huipiles',
  'Loom-woven rebozos',
  'Skirts',
  'Embroidered bags and coin purses',
  'Customizable table runners',
  'Wholesale for boutiques and distributors'
] where slug = 'lari-moda';

update empresas set productos_en = array[
  'Fresh Persian limes, year-round',
  '40 lb case',
  '10 lb case',
  'Custom packaging to client specifications',
  'Fryda brand',
  'Grading by size, color and defects'
] where slug = 'las-vegas-premium-limes';

update empresas set productos_en = array[
  'Custom automation agents',
  'Invoice reconciliation and accounts payable',
  'Order flow between systems',
  'Quotes and contracts from the CRM',
  'Request classification and routing',
  'Reports and data across applications'
] where slug = 'recodding';

update empresas set productos_en = array[
  'Soft landing for foreign companies',
  'IMMEX program',
  'Mexican standards (NOM) and COFEPRIS and SEDENA permits',
  'Foreign trade audits (Data Stage, Annexes 24 and 30)',
  'Customs and rules of origin consulting',
  'Logistics and customs coordination',
  'Accounting, controlling and tax',
  'Payroll and treasury',
  'Corporate, labor and commercial law',
  'Immigration procedures',
  'Trademark registration'
] where slug = 'saeta';

update empresas set productos_en = array[
  'Solferino Native Dry Gin · 40% ABV · 750 ml',
  'Solferino Native Overproof Edition · gin, 55% ABV',
  'Solferino Native Flair Edition · gin for flair bartenders',
  'Solferino Native Absinthe · 55% ABV',
  'Balam · citrus liqueur with lemongrass, orange and grapefruit',
  'Pancheel · yaka liqueur · 30% ABV'
] where slug = 'solferino-native';

update empresas set productos_en = array[
  'Salsa Macha, 4 chiles and 6 seeds · 200 g',
  'Salsa Macha, 3 chiles and 3 seeds · 80 g',
  'Peanut Salsa Macha with morita chile · 200 g and 80 g',
  'Honey and cranberry Salsa Macha · 200 g and 80 g',
  'Salsa No Tan Macha (mild) · 200 g and 80 g',
  'Chimichurri · 200 g and 80 g',
  'Spicy chimichurri · 80 g',
  'Crushed chile · 150 g',
  'Cayenne pepper · 60 g',
  'Paprika · 60 g',
  'Black sesame seeds · 75 g',
  'Pure honey · 100 g',
  'Honey pearls with propolis · 80 g',
  'Tapioca pearls · 250 g and 500 g',
  'Peanut butter · 340 g',
  'Artisanal cookies (pecan and amaranth, cranberry, oat, hazelnut) · 100 g'
] where slug = 'toke-innova';

-- Comprobación: en cada empresa publicada «es» y «en» deben tener el mismo número
-- de renglones. Si alguna sale con «revisar», su traducción no coincide.
select slug,
       coalesce(array_length(productos, 1), 0)    as es,
       coalesce(array_length(productos_en, 1), 0) as en,
       case when coalesce(array_length(productos, 1), 0) = coalesce(array_length(productos_en, 1), 0)
            then 'ok' else 'revisar' end as estado
from directorio_publico
order by slug;
