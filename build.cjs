// Construit le site à partir de src.html + data.json
//   index.html    : page complète (GitHub Pages), avec tout le SEO dans <head>
//   artifact.html : fragment sans <head> (artifact Claude)
//   sitemap.xml + robots.txt
const fs=require('fs'),p=require('path'),d=__dirname;
const URL='https://matisrds.github.io/';
const src=fs.readFileSync(p.join(d,'src.html'),'utf8');
const dataTxt=fs.readFileSync(p.join(d,'data.json'),'utf8').trim(),data=JSON.parse(dataTxt);
if(!src.includes('/*DATA*/null'))throw new Error('marqueur DATA introuvable dans src.html');
const frag=src.replace('/*DATA*/null',()=>dataTxt);
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

const TITLE='Matis Rodrigues · Photographe à Tours, sport, spectacle et reportage';
const DESC='Matis Rodrigues, photographe à Tours (Centre-Val de Loire) : photos de basket, rugby, spectacles, reportages et événements. Portfolio, séries et contact pour vos matchs et événements.';
const OG=URL+'media/matis-rodrigues-photographe-tours.jpg';
const SERIES=[
 ['mada','NBA Gas’Paname, basket à Juvisy-sur-Orge'],['rugby','Rugby, Vierzon – Blois'],['balade','Portraits en extérieur'],
 ['manif','Manifestation du 17 octobre à Tours'],['b3x3','Basket 3x3 à Tours'],['salers','Salera, spectacle équestre et fauconnerie'],
 ['opera','Opéra Garnier, Paris'],['eml','École de production Maurice Leroux, Tours'],['beauval','ZooParc de Beauval, photo animalière']];

const ld={"@context":"https://schema.org","@graph":[
 {"@type":"Person","@id":URL+"#matis","name":"Matis Rodrigues","givenName":"Matis","familyName":"Rodrigues",
  "jobTitle":"Photographe","description":"Photographe sport, spectacle et reportage à Tours",
  "image":{"@type":"ImageObject","url":OG,"caption":"Matis Rodrigues, photographe à Tours"},
  "url":URL,"email":"mailto:matis.rodrigues1@gmail.com",
  "address":{"@type":"PostalAddress","addressLocality":"Tours","addressRegion":"Centre-Val de Loire","addressCountry":"FR"},
  "knowsAbout":["Photographie sportive","Photographie de spectacle","Reportage photo","Photographie d'événement","Portrait"],
  "sameAs":["https://www.instagram.com/matis.rds/","https://www.linkedin.com/in/matis-rodrigues/","https://www.tiktok.com/@kwakwa.rm","https://github.com/matisrds"]},
 {"@type":"ProfessionalService","@id":URL+"#service","name":"Matis Rodrigues Photographie","url":URL,"image":OG,
  "founder":{"@id":URL+"#matis"},"areaServed":["Tours","Blois","Centre-Val de Loire","Paris"],
  "address":{"@type":"PostalAddress","addressLocality":"Tours","addressCountry":"FR"},
  "description":"Photographe pour matchs, concerts, spectacles et événements : sélection retouchée livrée sous 48 h."},
 {"@type":"WebSite","@id":URL+"#site","url":URL,"name":"Matis Rodrigues, photographe","inLanguage":"fr-FR","publisher":{"@id":URL+"#matis"}},
 {"@type":"ProfilePage","@id":URL+"#page","url":URL,"name":TITLE,"mainEntity":{"@id":URL+"#matis"},"isPartOf":{"@id":URL+"#site"},"inLanguage":"fr-FR",
  "primaryImageOfPage":{"@type":"ImageObject","url":OG}}]};

const head=`<!doctype html><html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(TITLE)}</title>
<meta name="description" content="${esc(DESC)}">
<meta name="author" content="Matis Rodrigues">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${URL}">
<meta name="theme-color" content="#e2e1dc" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0d0d0c" media="(prefers-color-scheme: dark)">
<link rel="icon" type="image/png" sizes="48x48" href="favicon.png">
<link rel="icon" type="image/png" sizes="512x512" href="icon-512.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:type" content="profile">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Matis Rodrigues Photographie">
<meta property="og:title" content="${esc(TITLE)}">
<meta property="og:description" content="${esc(DESC)}">
<meta property="og:url" content="${URL}">
<meta property="og:image" content="${OG}">
<meta property="og:image:alt" content="Matis Rodrigues, photographe à Tours">
<meta property="profile:first_name" content="Matis">
<meta property="profile:last_name" content="Rodrigues">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(TITLE)}">
<meta name="twitter:description" content="${esc(DESC)}">
<meta name="twitter:image" content="${OG}">
<link rel="preload" as="image" href="${data.hero[0].src}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>[hidden]{display:none!important}body{margin:0}img{max-width:100%}</style></head><body>
<noscript><div style="padding:24px;font-family:system-ui,sans-serif;max-width:70ch">
<h1>Matis Rodrigues, photographe à Tours</h1>
<img src="media/matis-rodrigues-photographe-tours.webp" width="300" alt="Matis Rodrigues, photographe à Tours, portrait">
<p>${esc(DESC)}</p>
<h2>Séries</h2><ul>${SERIES.map(([k,t])=>`<li><a href="#${k}">${esc(t)}</a> (${data.series[k].count} photos)</li>`).join('')}</ul>
<p>Contact : matis.rodrigues1@gmail.com · <a href="https://www.instagram.com/matis.rds/">Instagram @matis.rds</a> · <a href="https://www.linkedin.com/in/matis-rodrigues/">LinkedIn</a></p>
</div></noscript>
`;
fs.writeFileSync(p.join(d,'artifact.html'),frag);
fs.writeFileSync(p.join(d,'index.html'),head+frag+'\n</body></html>\n');

// sitemap avec images (Google Images : associe les photos et le portrait au nom)
const img=(loc,title)=>`<image:image><image:loc>${URL}${encodeURI(loc)}</image:loc><image:title>${esc(title)}</image:title></image:image>`;
const imgs=[img('media/matis-rodrigues-photographe-tours.jpg','Matis Rodrigues, photographe à Tours'),
 ...(data.me||[]).map(m=>img(m.src,'Matis Rodrigues, photographe')),
 ...SERIES.flatMap(([k,t])=>data.series[k].items.map(it=>img(it.src,t+', photo de Matis Rodrigues')))].slice(0,1000);
const today=new Date().toISOString().slice(0,10);
fs.writeFileSync(p.join(d,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
<url><loc>${URL}</loc><lastmod>${today}</lastmod>${imgs.join('')}</url>
</urlset>
`);
fs.writeFileSync(p.join(d,'robots.txt'),`User-agent: *\nAllow: /\n\nSitemap: ${URL}sitemap.xml\n`);
console.log('ok',frag.length,'images sitemap',imgs.length);
