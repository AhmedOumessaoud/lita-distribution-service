'use strict';
const heroVideo = document.querySelector('.hero-video');
const heroSection = document.querySelector('.hero');
const videoToggle = document.querySelector('.video-toggle');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let videoPausedByUser = false;
function updateVideoButton(paused) {
 videoToggle.setAttribute('aria-label', document.documentElement.lang === 'ar' ? (paused ? 'تشغيل الفيديو' : 'إيقاف الفيديو مؤقتاً') : (paused ? 'Lire la vidéo de fond' : 'Mettre la vidéo en pause'));
 videoToggle.innerHTML = `<span aria-hidden="true">${paused ? '▶' : 'Ⅱ'}</span>`;
}
async function playHeroVideo() {
 if (motionPreference.matches || navigator.connection?.saveData || videoPausedByUser || document.hidden) return;
 if (!heroVideo.querySelector('source').src) {
  heroVideo.querySelector('source').src = heroVideo.querySelector('source').dataset.src;
  heroVideo.load();
 }
 try { await heroVideo.play(); } catch { /* The poster remains when autoplay is unavailable. */ }
}
heroVideo.addEventListener('playing', () => {
 heroSection.classList.add('video-playing');
 heroSection.classList.remove('video-paused');
 videoToggle.hidden = false;
 updateVideoButton(false);
});
heroVideo.addEventListener('error', () => {
 heroSection.classList.remove('video-playing', 'video-paused');
 videoToggle.hidden = true;
});
videoToggle.addEventListener('click', async () => {
 if (!heroVideo.paused) {
  videoPausedByUser = true;
  heroVideo.pause();
  heroSection.classList.replace('video-playing', 'video-paused');
  updateVideoButton(true);
 } else {
  try { await heroVideo.play(); videoPausedByUser = false; } catch { updateVideoButton(true); }
 }
});
const heroObserver = new IntersectionObserver(entries => {
 if (entries[0].isIntersecting) playHeroVideo(); else heroVideo.pause();
}, { threshold: 0.05 });
heroObserver.observe(heroSection);
document.addEventListener('visibilitychange', () => {
 if (document.hidden) heroVideo.pause();
 else if (heroSection.getBoundingClientRect().bottom > 0) playHeroVideo();
});
motionPreference.addEventListener('change', () => {
 if (motionPreference.matches) {
  heroVideo.pause();
  heroSection.classList.remove('video-playing', 'video-paused');
  videoToggle.hidden = true;
 } else playHeroVideo();
});
const GOOGLE_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=LITA+Distribution+Service+Sal%C3%A9+Maroc';
const WHATSAPP_URL = 'https://wa.me/212679266979';
const DEFAULT_MESSAGE = 'Bonjour LITA Distribution & Service, je souhaite avoir des informations sur vos produits, leurs prix et leur disponibilité. Merci.';
const paths = {
 whatsapp:'<path d="M21 11.5a9 9 0 0 1-13.4 7.8L3 21l1.6-4.7A9 9 0 1 1 21 11.5Z"/><path d="M8 7.5c-1 2 2.5 6.5 5.5 8 .8.4 2-.6 2.5-1.5l-2.5-1.5-1 1c-1.5-.5-3-2-3.5-3.5l1-1Z"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 phone:'<path d="m7 3 3 5-2 2c1 3 3 5 6 6l2-2 5 3-1 4C10 22 2 14 3 4Z"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
 drop:'<path d="M12 2C9 7 4 11 4 15a8 8 0 0 0 16 0c0-4-5-8-8-13Z"/><path d="M8 14c-1 3 1 4 3 5"/>',
 filter:'<path d="M4 7h16M4 19h16M6 7v12m4-12v12m4-12v12m4-12v12M3 7l3-4h12l3 4M3 19l2 3h14l2-3"/>',
 snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M4 14l4 1-1 4M17 5l-1 4 4 1"/>',
 gear:'<path d="m9 3 1-2h4l1 2 3 2 3 1v4l-2 2 2 2v4l-3 1-3 2-1 2h-4l-1-2-3-2-3-1v-4l2-2-2-2V6l3-1Z"/><circle cx="12" cy="12" r="4"/>',
 car:'<path d="m4 10 2-6h12l2 6M3 10h18v9H3zM5 19v3m14-3v3M6 14h2m8 0h2"/>',
 award:'<circle cx="12" cy="9" r="7"/><path d="m8 15-3 7 7-3 7 3-3-7M9 9l2 2 4-4"/>',
 shield:'<path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6Z"/><path d="m8 12 3 3 5-6"/>',
 headset:'<path d="M3 14v-3a9 9 0 0 1 18 0v3M3 12h3v7H3zm15 0h3v7h-3zM18 19c0 3-3 3-6 3"/>',
 chat:'<path d="M21 11a9 9 0 0 1-9 9H4l-3 2 2-6a9 9 0 1 1 18-5Z"/><path d="M7 10h10M7 14h6"/>',
 facebook:'<path d="M14 22V13h3l1-4h-4V6c0-1 1-2 2-2h2V1h-3c-4 0-5 3-5 5v3H7v4h3v9"/>',
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
 linkedin:'<rect x="2" y="2" width="20" height="20" rx="2"/><path d="M7 10v8M7 6v.2M11 18v-8m0 3c0-4 6-4 6 0v5"/>',
 tiktok:'<path d="M14 3v12a5 5 0 1 1-5-5v4a1.5 1.5 0 1 0 1.5 1.5V3h3.5c.5 3 2.5 5 6 5v4c-3 0-5-1-6-2"/>'
};
const icon = name => name === 'whatsapp' ? '<img class="whatsapp-icon" src="assets/whatsapp.svg" width="28" height="28" alt="" aria-hidden="true">' : `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.drop}</svg>`;
const categories = [
 ['Lubrifiants moteur','lubricants-client','drop','vos lubrifiants moteur'],['Filtres automobiles','filters-client','filter','vos filtres automobiles'],['Liquides de refroidissement','coolant-client','snow','vos liquides de refroidissement'],['AdBlue','adblue-client','drop','votre AdBlue'],['Additifs & entretien','additives-client','gear','vos additifs et produits d’entretien'],['Pièces automobiles','auto-parts','car','vos pièces automobiles']
];
document.querySelector('#product-grid').innerHTML = categories.map(([name,file,symbol,subject]) => `<a class="product-card reveal" href="${WHATSAPP_URL}?text=${encodeURIComponent(`Bonjour LITA Distribution & Service, je souhaite avoir des informations sur ${subject}, leurs prix et leur disponibilité.`)}" target="_blank" rel="noopener noreferrer" aria-label="${name} : demander les prix et disponibilités sur WhatsApp"><img src="assets/${file}.webp" ${file.endsWith("-client") ? `srcset="assets/${file}-360.webp 360w, assets/${file}.webp 720w" sizes="(max-width: 760px) 44vw, 370px"` : ""} alt="Illustration : ${name}" loading="lazy" width="600" height="400"><div class="product-info">${icon(symbol)}<div><h3>${name}</h3><small>Se renseigner sur WhatsApp</small></div></div></a>`).join('');
const references = [
 ['Motul — sélection de lubrifiants','motul-selection'],
 ['TotalEnergies Quartz Ineo MDC 5W-30','total-quartz-ineo'],
 ['Castrol Edge 5W-30 LL','castrol-edge'],
 ['Bardahl — lave-glace été','bardahl-lave-glace'],
 ['Motul Specific 0W-20','motul-specific'],
 ['Bardahl OptiBlue','bardahl-optiblue']
];

const brands=[['TotalEnergies','total','TotalEnergies'],['Motul','motul','MOTUL'],['Liqui Moly','liqui','LIQUI<b>MOLY</b>'],['Castrol','castrol','Castrol'],['WIX Filters','wix','WIX'],['Motrio','motrio','MOTRIO'],['Bardahl','bardahl','BARDAHL']];
document.querySelector('#brand-grid').innerHTML=brands.map(([name,file,word])=>`<div class="brand-card" aria-label="${name}"><img src="assets/brand-${file}.png" alt="${name}"></div>`).join('');
const socials=[['Facebook','facebook','https://www.facebook.com/share/1Eixpi8eWi/'],['Instagram','instagram','https://www.instagram.com/litadistribution.s.ltd?dlrf=MWtncXk0YzdlNjRxMQ=='],['LinkedIn','linkedin','https://www.linkedin.com/in/lita-distribution-s-ltd-71011126a?utm_source=share_via&utm_content=profile&utm_medium=member_android'],['TikTok','tiktok','https://www.tiktok.com/@litadistributione?_r=1&_t=ZS-9AW7beGeuyi']];
document.querySelectorAll('[data-socials]').forEach(el=>el.innerHTML=socials.map(([name,key,url])=>`<a class="social-link ${key}" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Suivre LITA sur ${name}">${icon(key)}<span>${name}</span></a>`).join(''));
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
document.querySelectorAll('[data-whatsapp]').forEach(el=>el.href=`${WHATSAPP_URL}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`);
document.querySelectorAll('[data-maps]').forEach(el=>el.href=GOOGLE_MAPS_URL);
document.querySelectorAll('a[href^="http"]').forEach(el=>{el.target='_blank';el.rel='noopener noreferrer';});
document.querySelector('#year').textContent=new Date().getFullYear();
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label',document.documentElement.lang==='ar'?'فتح القائمة':'Ouvrir le menu');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',document.documentElement.lang==='ar'?(open?'إغلاق القائمة':'فتح القائمة'):(open?'Fermer le menu':'Ouvrir le menu'));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();toggle.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('.header'))closeMenu();});
window.matchMedia('(min-width:761px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.body.classList.add('js-motion');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}

// Product requests open a compact multi-item order form.
const orderDialog = document.querySelector('.order-dialog');
const orderLineIcon = path => `<svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
orderDialog.querySelector('.order-cart').innerHTML = orderLineIcon('<path d="M2 3h3l3 12h11l3-9H6M9 19h.01M18 19h.01"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>');
orderDialog.querySelector('.order-subtitle>span').innerHTML = orderLineIcon('<path d="M1 5h13v12H1zm13 5h5l4 5v2h-9"/><circle cx="5" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>');
orderDialog.querySelector('.order-address-title>span').innerHTML = icon('pin');
const orderItems = document.querySelector('#order-items');
const orderCatalog = [
 ['Huiles et lubrifiants', ['Huile moteur 0W-20','Huile moteur 0W-30','Huile moteur 5W-20','Huile moteur 5W-30','Huile moteur 5W-40','Huile moteur 10W-40','Huile moteur 15W-40','Huile moteur 20W-50','Huile moteur moto 2T','Huile moteur moto 4T','Huile de boîte manuelle','Huile de boîte automatique / ATF','Huile de transmission CVT / DCT','Huile de pont / différentiel','Huile de direction assistée','Huile hydraulique','Graisse automobile']],
 ['Filtres', ['Filtre à huile','Filtre à air','Filtre à carburant / gasoil','Filtre à essence','Filtre habitacle / pollen','Filtre de boîte automatique']],
 ['Liquides et additifs', ['Liquide de refroidissement','Antigel','AdBlue','Liquide de frein DOT 3','Liquide de frein DOT 4','Liquide de frein DOT 5.1','Lave-glace','Nettoyant injecteurs diesel','Nettoyant injecteurs essence','Nettoyant circuit carburant','Nettoyant moteur avant vidange','Additif huile moteur','Traitement anti-fuite huile','Nettoyant FAP / DPF','Nettoyant vanne EGR','Nettoyant turbo','Anti-fuite radiateur']],
 ['Freinage', ['Disques de frein','Plaquettes de frein','Tambours de frein','Mâchoires de frein','Capteur d’usure de frein','Flexible de frein','Étrier de frein','Cylindre de roue','Maître-cylindre de frein']],
 ['Moteur et transmission', ['Bougies d’allumage','Bougies de préchauffage','Bobine d’allumage','Courroie de distribution','Kit de distribution','Courroie accessoires','Galet tendeur','Pompe à eau','Thermostat','Joint de vidange','Bouchon de vidange','Joint de cache-culbuteurs','Support moteur','Kit embrayage','Butée d’embrayage','Soufflet de cardan','Cardan']],
 ['Suspension et direction', ['Amortisseurs','Coupelles d’amortisseur','Ressorts de suspension','Triangles de suspension','Rotules de suspension','Rotules de direction','Biellettes de barre stabilisatrice','Silentblocs','Roulements de roue','Moyeux de roue']],
 ['Électricité et accessoires', ['Batterie automobile','Ampoules de phare','Ampoules de signalisation','Fusibles','Relais','Balais d’essuie-glace','Pompe lave-glace','Capteurs moteur']],
 ['Entretien', ['Nettoyant freins','Dégraissant moteur','Dégrippant / lubrifiant multifonction','Nettoyant contacts électriques','Nettoyant climatisation','Nettoyant intérieur','Shampoing carrosserie','Nettoyant jantes','Chiffons microfibres']],
 ['Sélection LITA', [...categories.map(item => item[0]), ...references.map(item => item[0])]]
];
const orderProducts = [...new Set(orderCatalog.flatMap(([,products]) => products))];
const orderOptions = orderCatalog.map(([group,products]) => `<optgroup label="${group}">${products.map(name => `<option value="${orderProducts.indexOf(name)}">${name}</option>`).join('')}</optgroup>`).join('');
let orderRowId = 0;
function addOrderItem(product = '') {
 const id = ++orderRowId;
 const row = document.createElement('div');
 row.className = 'order-row';
 row.innerHTML = `<label class="order-product-label" for="order-product-${id}"><span class="order-sr">Produit</span><select id="order-product-${id}" required><option value="">Choisir un produit</option>${orderOptions}</select></label><div class="order-stepper"><button type="button" data-step="-1" aria-label="Diminuer la quantité">−</button><label for="order-quantity-${id}" class="order-sr">Quantité</label><input id="order-quantity-${id}" type="number" min="1" max="999" step="1" value="1" required inputmode="numeric"><button type="button" data-step="1" aria-label="Augmenter la quantité">+</button></div><button type="button" class="order-remove" aria-label="Supprimer ce produit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M9 3h6M6 6l1 15h10l1-15M10 10v7m4-7v7"/></svg></button>`;
 const quantity = row.querySelector('input');
 const syncStepper = () => { row.querySelector('[data-step="-1"]').disabled = Number(quantity.value) <= 1; row.querySelector('[data-step="1"]').disabled = Number(quantity.value) >= 999; };
 row.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => { quantity.value = String(Math.max(1, Math.min(999, (Number(quantity.value) || 1) + Number(button.dataset.step)))); syncStepper(); }));
 quantity.addEventListener('input', syncStepper);
 syncStepper();
 if (orderProducts.includes(product)) row.querySelector('select').value = String(orderProducts.indexOf(product));
 row.querySelector('.order-remove').addEventListener('click', () => { if (orderItems.children.length > 1) row.remove(); updateOrderRemoveButtons(); });
 orderItems.append(row);
 updateOrderRemoveButtons();
 return row;
}
function updateOrderRemoveButtons() {
 orderItems.querySelectorAll('.order-remove').forEach(button => button.disabled = orderItems.children.length === 1);
}
function openOrder(product = '') {
 if (!orderItems.children.length) addOrderItem(product);
 else if (product) {
  const existing = [...orderItems.querySelectorAll('select')].find(select => orderProducts[Number(select.value)] === product && select.value !== '');
  if (!existing) { const empty = [...orderItems.querySelectorAll('select')].find(select => select.value === ''); if (empty) empty.value = String(orderProducts.indexOf(product)); else addOrderItem(product); }
 }
 orderDialog.showModal();
 document.body.classList.add('order-open');
}
document.querySelectorAll('[data-order]').forEach(button => button.addEventListener('click', () => openOrder()));
document.querySelectorAll('.product-card,.reference-card').forEach((card,index) => {
 const product = index < categories.length ? categories[index][0] : references[index - categories.length][0];
 card.addEventListener('click', event => { event.preventDefault(); openOrder(product); });
});

document.querySelector('.order-add').addEventListener('click', () => addOrderItem().querySelector('select').focus());
document.querySelector('.order-close').addEventListener('click', () => orderDialog.close());
orderDialog.addEventListener('close', () => document.body.classList.remove('order-open'));
orderDialog.addEventListener('click', event => { if (event.target === orderDialog) { const box = orderDialog.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) orderDialog.close(); } });
document.querySelector('#order-form').addEventListener('submit', event => {
 event.preventDefault();
 const address = document.querySelector('#order-address');
 address.setCustomValidity(address.value.trim() ? '' : 'Veuillez saisir votre adresse complète.');
 if (!event.target.reportValidity()) return;
 const items = [...orderItems.children].map(row => `${orderProducts[Number(row.querySelector('select').value)]} — Quantité : ${row.querySelector('input').value}`);
 const message = `Bonjour LITA Distribution & Service, je souhaite commander :\n\n${items.map((item,index) => `${index + 1}. ${item}`).join('\n')}\n\nAdresse de livraison :\n${address.value.trim()}\n\nMerci de confirmer les prix, la disponibilité et les frais de livraison.`;
 window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
document.querySelector('#order-address').addEventListener('input', event => event.target.setCustomValidity(''));
// Keep the original French copy for reversible, offline translation.
const arabicCopy = {
 'Commander':'اطلب الآن',
 'Livraison partout au Maroc':'التوصيل لجميع أنحاء المغرب',
 'Choisissez vos produits et envoyez votre demande sur WhatsApp.':'اختار المنتجات وصيفط الطلب ديالك عبر واتساب.',
 'Passer une commande':'اطلب الآن',
 'Ajouter un produit':'إضافة منتج',
 'Votre commande':'الطلب ديالك',
 '+ Ajouter un produit':'+ إضافة منتج',
 'Adresse complète':'العنوان الكامل',
 'Envoyer sur WhatsApp':'إرسال عبر واتساب',
 'Prix, disponibilité et frais de livraison à confirmer sur WhatsApp.':'الثمن والتوفر ومصاريف التوصيل كيتأكدو عبر واتساب.',
 'Donner un avis sur Google':'أضف تقييمك على Google',
 'Partagez votre expérience avec LITA.':'شارك تجربتك مع ليتا.',
 'Aller au contenu':'الانتقال إلى المحتوى','Accueil':'الرئيسية','À propos':'من نحن','Produits':'المنتجات','Marques':'العلامات التجارية','Contact':'اتصل بنا',
 'Contactez-nous':'تواصل معنا','Lubrifiants &':'زيوت المحركات و','Pièces Automobiles':'قطع غيار السيارات',
 'Votre partenaire pour l’entretien':'شريككم في صيانة','et la performance de votre véhicule.':'سيارتكم وتحسين أدائها.',
 'Produits de qualité':'منتجات عالية الجودة','Grandes marques':'علامات تجارية رائدة','Conseil professionnel':'استشارة مهنية',
 'Consulter nos produits':'اكتشف منتجاتنا','sur WhatsApp':'عبر واتساب','Voir la localisation':'شاهد موقعنا','sur Google Maps':'على خرائط جوجل',
 'Tél / WhatsApp':'الهاتف / واتساب','Email':'البريد الإلكتروني','Localisation':'الموقع','Salé, Maroc':'سلا، المغرب',
 'LITA Distribution':'ليتا للتوزيع','& Service':'والخدمات','BIENVENUE CHEZ LITA':'مرحباً بكم في ليتا','PASSION AUTOMOBILE.':'شغف السيارات.','EXIGENCE DE QUALITÉ.':'التزام بالجودة.',
 'Votre magasin spécialisé dans la distribution de lubrifiants et de pièces automobiles, pour l’entretien et la performance de votre véhicule.':'متجركم المتخصص في توزيع زيوت المحركات وقطع غيار السيارات، لصيانة سيارتكم والحفاظ على أدائها.',
 'Découvrez notre sélection':'اكتشف تشكيلتنا','L’ESSENTIEL POUR VOTRE VÉHICULE':'كل ما تحتاجه سيارتكم','Nos catégories':'فئات','de produits':'المنتجات','Le bon produit, pour chaque besoin.':'المنتج المناسب لكل احتياج.',
 'Lubrifiants moteur':'زيوت المحركات','Filtres automobiles':'فلاتر السيارات','Liquides de refroidissement':'سوائل التبريد','AdBlue':'أدبلو','Additifs & entretien':'إضافات وعناية','Pièces automobiles':'قطع غيار السيارات','Se renseigner sur WhatsApp':'استفسر عبر واتساب',
 'Voir les photos de nos produits':'شاهد صور منتجاتنا','Une sélection de notre offre. D’autres produits et références peuvent être disponibles sur demande.':'تشكيلة مختارة من منتجاتنا. تتوفر منتجات ومراجع أخرى حسب الطلب.',
 'NOS PRODUITS EN IMAGES':'منتجاتنا بالصور','Quelques':'بعض','références':'المراجع','Découvrez une sélection photographiée en magasin.':'اكتشف تشكيلة من المنتجات المصورة في المتجر.',
 'Prix et disponibilité sur demande. Envoyez-nous la référence recherchée sur WhatsApp.':'لمعرفة الأسعار والتوفر، أرسل مرجع المنتج المطلوب عبر واتساب.',
 'Motul — sélection de lubrifiants':'Motul — تشكيلة زيوت المحركات','Bardahl — lave-glace été':'Bardahl — سائل تنظيف الزجاج الصيفي','Demander sur WhatsApp':'استفسر عبر واتساب',
 'DES RÉFÉRENCES RECONNUES':'علامات موثوقة','Nos':'علاماتنا','marques':'التجارية','À VOS CÔTÉS, AU QUOTIDIEN':'إلى جانبكم كل يوم','Pourquoi choisir':'لماذا تختار','LITA ?':'ليتا؟',
 'Une sélection pour prendre soin de votre véhicule.':'تشكيلة للعناية بسيارتكم.','Des références reconnues dans l’automobile.':'علامات معروفة في عالم السيارات.','Un échange pour vous orienter vers le bon produit.':'نساعدكم في اختيار المنتج المناسب.','Service client':'خدمة الزبناء','Contactez-nous simplement, sur WhatsApp.':'تواصلوا معنا بسهولة عبر واتساب.',
 'PARLONS DE VOTRE BESOIN':'لنتحدث عن احتياجاتكم','Vous recherchez un':'هل تبحثون عن','produit spécifique ?':'منتج معين؟','Contactez-nous sur WhatsApp pour vérifier les prix et la disponibilité du produit recherché.':'تواصلوا معنا عبر واتساب لمعرفة سعر المنتج المطلوب ومدى توفره.',
 'Nous contacter':'تواصل معنا','Ouvrir sur':'افتح الموقع','Google Maps':'خرائط جوجل','RESTONS CONNECTÉS':'لنبق على تواصل','Suivez-nous':'تابعونا',
 'Votre partenaire pour l’entretien et la performance de votre véhicule à Salé.':'شريككم لصيانة سيارتكم وتحسين أدائها في سلا.','Navigation':'روابط سريعة','Nos produits':'منتجاتنا','Nos marques':'علاماتنا التجارية','Écrivez-nous sur WhatsApp':'راسلونا عبر واتساب',
 'LITA Distribution & Service — Tous droits réservés.':'ليتا للتوزيع والخدمات — جميع الحقوق محفوظة.'
};
const originalTextNodes = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
 acceptNode(node) { return node.parentElement.closest('script,style,.language-picker') || !node.textContent.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
});
while (textWalker.nextNode()) originalTextNodes.push([textWalker.currentNode, textWalker.currentNode.textContent]);
const originalWhatsAppLinks = [...document.querySelectorAll('a[href^="https://wa.me/"]')].map(a => [a, a.href]);
const originalAttributes = [...document.querySelectorAll('[aria-label],img[alt]')].map(el => [el,el.getAttribute('aria-label'),el.getAttribute('alt')]);
const languageButton = document.querySelector('.language-toggle');
const languageOptions = document.querySelector('.language-options');
let selectedLanguage = 'fr';
function closeLanguagePicker() { languageOptions.hidden = true; languageButton.setAttribute('aria-expanded','false'); }
function setLanguage(language) {
 selectedLanguage = language === 'ar' ? 'ar' : 'fr';
 const arabic = selectedLanguage === 'ar';
 document.documentElement.lang = selectedLanguage;
 document.documentElement.dir = arabic ? 'rtl' : 'ltr';
 originalTextNodes.forEach(([node,original]) => { const key = original.trim(); node.textContent = arabic && arabicCopy[key] ? original.replace(key,arabicCopy[key]) : original; });
 originalWhatsAppLinks.forEach(([a,href]) => {
  const product = a.querySelector('h3')?.textContent;
  a.href = arabic ? `${WHATSAPP_URL}?text=${encodeURIComponent(`مرحباً ليتا للتوزيع والخدمات، أرغب في معرفة الأسعار والتوفر ${product ? 'للمنتج: '+product : 'لمنتجاتكم'}. شكراً.`)}` : href;
 });
 originalAttributes.forEach(([el,label,alt]) => {
  if(label) el.setAttribute('aria-label',arabic ? (el.matches('.menu-toggle') ? 'فتح القائمة' : el.matches('[data-maps]') ? 'عرض الموقع على خرائط جوجل' : el.href?.includes('wa.me') ? 'التواصل عبر واتساب' : el.matches('.language-toggle') ? 'اختيار اللغة' : el.matches('nav') ? 'التنقل الرئيسي' : arabicCopy[label] || label) : label);
  if(alt && arabic) { const name = el.closest('.product-card')?.querySelector('h3')?.textContent; if(name) el.alt='صورة توضيحية: '+name; }
  else if(alt !== null) el.alt=alt;
 });
 document.querySelector('[data-current-language]').textContent = arabic ? 'AR' : 'FR';
 document.querySelector('[data-current-flag] img').src = `assets/flag-${arabic ? 'ma' : 'fr'}.svg`;
 document.querySelectorAll('[data-language]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.language === selectedLanguage)));
 document.title = arabic ? 'ليتا للتوزيع والخدمات | زيوت المحركات وقطع غيار السيارات في سلا' : 'LITA Distribution & Service | Lubrifiants et Pièces Automobiles à Salé';
 closeLanguagePicker();
 try { localStorage.setItem('lita-language',selectedLanguage); } catch { /* Storage may be unavailable in file previews. */ }
}
languageButton.addEventListener('click',() => { const open=languageOptions.hidden;languageOptions.hidden=!open;languageButton.setAttribute('aria-expanded',String(open)); if(open) languageOptions.querySelector(`[data-language="${selectedLanguage}"]`).focus(); });
document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>{setLanguage(button.dataset.language);languageButton.focus();}));
document.addEventListener('click',event=>{if(!event.target.closest('.language-picker')) closeLanguagePicker();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!languageOptions.hidden){closeLanguagePicker();languageButton.focus();}if(!languageOptions.hidden&&['ArrowDown','ArrowUp'].includes(event.key)){event.preventDefault();const options=[...languageOptions.querySelectorAll('button')];const current=options.indexOf(document.activeElement);options[(current+1)%options.length].focus();}});
try { if(localStorage.getItem('lita-language')==='ar') setLanguage('ar'); } catch { /* Default to French. */ }

