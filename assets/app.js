const products = {
  p1: {
    id:'p1', code:'OBJ / 01', passport:'HB-P1-001', name:'Bag Tags', price:89, category:'system', badge:'Flagship',
    image:'assets/new_products/Bag_Tags/bag_tags_1.webp', cardImage:'assets/new_products/Bag_Tags/bag_tags_1.webp', images:["assets/new_products/Bag_Tags/bag_tags_1.webp", "assets/new_products/Bag_Tags/bag_tags_2.webp", "assets/new_products/Bag_Tags/bag_tags_3.webp", "assets/new_products/Bag_Tags/bag_tags_4.webp", "assets/new_products/Bag_Tags/bag_tags_5.webp", "assets/new_products/Bag_Tags/bag_tags_6.webp", "assets/new_products/Bag_Tags/bag_tags_7.webp", "assets/new_products/Bag_Tags/bag_tags_8.webp", "assets/new_products/Bag_Tags/bag_tags_9.webp"],
    colors:[{name:'Standard',hex:'#000000'}], sizes:['Standard'],
    subtitle:'Premium Bag Tags', kicker:'Smart essentials',
    description:'Engineered for precision. The new Bag Tags brings intelligent design to your daily routine.',
    specs:[['Material','Premium materials'],['Warranty','Lifetime']],
    mood:{label:'Modern / Essential',quiet:50,urban:60,trip:70},
    passportData:{material:'Premium',service:'Standard',care:'Wipe clean',role:'Essential'},
    pack:['Passport & boarding pass','Wallet & keys','Phone & charger cable','Sunglasses case','Spare tag loop'],
    blueprint:[],
    dimensions:[],
    playlists:{
      focused:{name:'Focus Mode',description:'Steady rhythm.',tracks:[]}
    }
  },
  p2: {
    id:'p2', code:'OBJ / 02', passport:'HB-P2-001', name:'Electric Water Bottles', price:99, category:'system', badge:'City Object',
    image:'assets/new_products/Electric_Water_Bottles/electric_water_bottles_1.webp', cardImage:'assets/new_products/Electric_Water_Bottles/electric_water_bottles_1.webp', images:["assets/new_products/Electric_Water_Bottles/electric_water_bottles_1.webp", "assets/new_products/Electric_Water_Bottles/electric_water_bottles_2.webp", "assets/new_products/Electric_Water_Bottles/electric_water_bottles_3.webp", "assets/new_products/Electric_Water_Bottles/electric_water_bottles_4.webp", "assets/new_products/Electric_Water_Bottles/electric_water_bottles_5.webp", "assets/new_products/Electric_Water_Bottles/electric_water_bottles_6.webp", "assets/new_products/Electric_Water_Bottles/electric_water_bottles_7.webp", "assets/new_products/Electric_Water_Bottles/electric_water_bottles_8.webp", "assets/new_products/Electric_Water_Bottles/electric_water_bottles_9.webp", "assets/new_products/Electric_Water_Bottles/electric_water_bottles_10.webp", "assets/new_products/Electric_Water_Bottles/electric_water_bottles_11.webp"],
    colors:[{name:'Standard',hex:'#000000'}], sizes:['Standard'],
    subtitle:'Premium Electric Water Bottles', kicker:'Smart essentials',
    description:'Engineered for precision. The new Electric Water Bottles brings intelligent design to your daily routine.',
    specs:[['Material','Premium materials'],['Warranty','Lifetime']],
    mood:{label:'Modern / Essential',quiet:50,urban:60,trip:70},
    passportData:{material:'Premium',service:'Standard',care:'Wipe clean',role:'Essential'},
    pack:['500ml water bottle sleeve','USB-C charging cable','Electrolyte tablets','Collapsible cup','Bottle brush'],
    blueprint:[],
    dimensions:[],
    playlists:{
      focused:{name:'Focus Mode',description:'Steady rhythm.',tracks:[]}
    }
  },
  p3: {
    id:'p3', code:'OBJ / 03', passport:'HB-P3-001', name:'Fans', price:109, category:'system', badge:'Travel kit',
    image:'assets/new_products/Fans/fans_1.webp', cardImage:'assets/new_products/Fans/fans_1.webp', images:["assets/new_products/Fans/fans_1.webp", "assets/new_products/Fans/fans_2.webp", "assets/new_products/Fans/fans_3.webp", "assets/new_products/Fans/fans_4.webp", "assets/new_products/Fans/fans_5.webp", "assets/new_products/Fans/fans_6.webp", "assets/new_products/Fans/fans_7.webp", "assets/new_products/Fans/fans_8.webp", "assets/new_products/Fans/fans_9.webp", "assets/new_products/Fans/fans_10.webp"],
    colors:[{name:'Standard',hex:'#000000'}], sizes:['Standard'],
    subtitle:'Premium Fans', kicker:'Smart essentials',
    description:'Engineered for precision. The new Fans brings intelligent design to your daily routine.',
    specs:[['Material','Premium materials'],['Warranty','Lifetime']],
    mood:{label:'Modern / Essential',quiet:50,urban:60,trip:70},
    passportData:{material:'Premium',service:'Standard',care:'Wipe clean',role:'Essential'},
    pack:['USB-C charging cable','Spare blades / filters','Neck strap','Travel pouch','Portable power bank'],
    blueprint:[],
    dimensions:[],
    playlists:{
      focused:{name:'Focus Mode',description:'Steady rhythm.',tracks:[]}
    }
  },
  p4: {
    id:'p4', code:'OBJ / 04', passport:'HB-P4-001', name:'Luggage Tracker', price:119, category:'system', badge:'Tech Layer',
    image:'assets/new_products/Luggage_Tracker/luggage_tracker_1.webp', cardImage:'assets/new_products/Luggage_Tracker/luggage_tracker_1.webp', images:["assets/new_products/Luggage_Tracker/luggage_tracker_1.webp", "assets/new_products/Luggage_Tracker/luggage_tracker_2.webp", "assets/new_products/Luggage_Tracker/luggage_tracker_3.webp", "assets/new_products/Luggage_Tracker/luggage_tracker_4.webp", "assets/new_products/Luggage_Tracker/luggage_tracker_5.webp", "assets/new_products/Luggage_Tracker/luggage_tracker_6.webp", "assets/new_products/Luggage_Tracker/luggage_tracker_7.webp", "assets/new_products/Luggage_Tracker/luggage_tracker_8.webp", "assets/new_products/Luggage_Tracker/luggage_tracker_9.webp", "assets/new_products/Luggage_Tracker/luggage_tracker_10.webp", "assets/new_products/Luggage_Tracker/luggage_tracker_11.webp", "assets/new_products/Luggage_Tracker/luggage_tracker_12.webp"],
    colors:[{name:'Standard',hex:'#000000'}], sizes:['Standard'],
    subtitle:'Premium Luggage Tracker', kicker:'Smart essentials',
    description:'Engineered for precision. The new Luggage Tracker brings intelligent design to your daily routine.',
    specs:[['Material','Premium materials'],['Warranty','Lifetime']],
    mood:{label:'Modern / Essential',quiet:50,urban:60,trip:70},
    passportData:{material:'Premium',service:'Standard',care:'Wipe clean',role:'Essential'},
    pack:['Spare coin cell battery','Luggage strap','Adhesive mount pad','Carabiner clip','Backup SIM tool'],
    blueprint:[],
    dimensions:[],
    playlists:{
      focused:{name:'Focus Mode',description:'Steady rhythm.',tracks:[]}
    }
  },
  p5: {
    id:'p5', code:'OBJ / 05', passport:'HB-P5-001', name:'Passport Cover', price:129, category:'system', badge:'Extended',
    image:'assets/new_products/Passport_Cover/passport_cover_1.webp', cardImage:'assets/new_products/Passport_Cover/passport_cover_1.webp', images:["assets/new_products/Passport_Cover/passport_cover_1.webp", "assets/new_products/Passport_Cover/passport_cover_2.webp", "assets/new_products/Passport_Cover/passport_cover_3.webp", "assets/new_products/Passport_Cover/passport_cover_4.webp", "assets/new_products/Passport_Cover/passport_cover_5.webp", "assets/new_products/Passport_Cover/passport_cover_6.webp", "assets/new_products/Passport_Cover/passport_cover_7.webp", "assets/new_products/Passport_Cover/passport_cover_8.webp", "assets/new_products/Passport_Cover/passport_cover_9.webp", "assets/new_products/Passport_Cover/passport_cover_10.webp", "assets/new_products/Passport_Cover/passport_cover_11.webp", "assets/new_products/Passport_Cover/passport_cover_12.webp", "assets/new_products/Passport_Cover/passport_cover_13.webp", "assets/new_products/Passport_Cover/passport_cover_14.webp", "assets/new_products/Passport_Cover/passport_cover_15.webp", "assets/new_products/Passport_Cover/passport_cover_16.webp", "assets/new_products/Passport_Cover/passport_cover_17.webp"],
    colors:[{name:'Standard',hex:'#000000'}], sizes:['Standard'],
    subtitle:'Premium Passport Cover', kicker:'Smart essentials',
    description:'Engineered for precision. The new Passport Cover brings intelligent design to your daily routine.',
    specs:[['Material','Premium materials'],['Warranty','Lifetime']],
    mood:{label:'Modern / Essential',quiet:50,urban:60,trip:70},
    passportData:{material:'Premium',service:'Standard',care:'Wipe clean',role:'Essential'},
    pack:['Passport','Boarding pass / e-ticket','Vaccination card','Pen for customs forms','Spare passport photos'],
    blueprint:[],
    dimensions:[],
    playlists:{
      focused:{name:'Focus Mode',description:'Steady rhythm.',tracks:[]}
    }
  },
  p6: {
    id:'p6', code:'OBJ / 06', passport:'HB-P6-001', name:'Sling Bag', price:139, category:'system', badge:'Daily system',
    image:'assets/new_products/Sling_Bag/sling_bag_1.webp', cardImage:'assets/new_products/Sling_Bag/sling_bag_1.webp', images:["assets/new_products/Sling_Bag/sling_bag_1.webp", "assets/new_products/Sling_Bag/sling_bag_2.webp", "assets/new_products/Sling_Bag/sling_bag_3.webp"],
    colors:[{name:'Standard',hex:'#000000'}], sizes:['Standard'],
    subtitle:'Premium Sling Bag', kicker:'Smart essentials',
    description:'Engineered for precision. The new Sling Bag brings intelligent design to your daily routine.',
    specs:[['Material','Premium materials'],['Warranty','Lifetime']],
    mood:{label:'Modern / Essential',quiet:50,urban:60,trip:70},
    passportData:{material:'Premium',service:'Standard',care:'Wipe clean',role:'Essential'},
    pack:['Phone & wallet','Compact camera','Travel documents','Sunglasses','Portable charger'],
    blueprint:[],
    dimensions:[],
    playlists:{
      focused:{name:'Focus Mode',description:'Steady rhythm.',tracks:[]}
    }
  },
  p7: {
    id:'p7', code:'OBJ / 07', passport:'HB-P7-001', name:'Smart Umbrella', price:149, category:'system', badge:'Module',
    image:'assets/new_products/Smart_Umbrella/smart_umbrella_1.webp', cardImage:'assets/new_products/Smart_Umbrella/smart_umbrella_1.webp', images:["assets/new_products/Smart_Umbrella/smart_umbrella_1.webp", "assets/new_products/Smart_Umbrella/smart_umbrella_2.webp", "assets/new_products/Smart_Umbrella/smart_umbrella_3.webp", "assets/new_products/Smart_Umbrella/smart_umbrella_4.webp", "assets/new_products/Smart_Umbrella/smart_umbrella_5.webp", "assets/new_products/Smart_Umbrella/smart_umbrella_6.webp"],
    colors:[{name:'Standard',hex:'#000000'}], sizes:['Standard'],
    subtitle:'Premium Smart Umbrella', kicker:'Smart essentials',
    description:'Engineered for precision. The new Smart Umbrella brings intelligent design to your daily routine.',
    specs:[['Material','Premium materials'],['Warranty','Lifetime']],
    mood:{label:'Modern / Essential',quiet:50,urban:60,trip:70},
    passportData:{material:'Premium',service:'Standard',care:'Wipe clean',role:'Essential'},
    pack:['Spare batteries','Rain cover','Wrist strap pouch','Travel-size cleaning cloth','Compact case'],
    blueprint:[],
    dimensions:[],
    playlists:{
      focused:{name:'Focus Mode',description:'Steady rhythm.',tracks:[]}
    }
  },
  p8: {
    id:'p8', code:'OBJ / 08', passport:'HB-P8-001', name:'Suitcases', price:159, category:'system', badge:'Space system',
    image:'assets/new_products/Suitcases/suitcases_1.webp', cardImage:'assets/new_products/Suitcases/suitcases_1.webp', images:["assets/new_products/Suitcases/suitcases_1.webp", "assets/new_products/Suitcases/suitcases_2.webp", "assets/new_products/Suitcases/suitcases_3.webp", "assets/new_products/Suitcases/suitcases_4.webp", "assets/new_products/Suitcases/suitcases_5.webp", "assets/new_products/Suitcases/suitcases_6.webp", "assets/new_products/Suitcases/suitcases_7.webp", "assets/new_products/Suitcases/suitcases_8.webp", "assets/new_products/Suitcases/suitcases_9.webp", "assets/new_products/Suitcases/suitcases_10.webp"],
    colors:[{name:'Standard',hex:'#000000'}], sizes:['Standard'],
    subtitle:'Premium Suitcases', kicker:'Smart essentials',
    description:'Engineered for precision. The new Suitcases brings intelligent design to your daily routine.',
    specs:[['Material','Premium materials'],['Warranty','Lifetime']],
    mood:{label:'Modern / Essential',quiet:50,urban:60,trip:70},
    passportData:{material:'Premium',service:'Standard',care:'Wipe clean',role:'Essential'},
    pack:['3–4 outfits','Toiletry kit','Shoes (2 pairs)','Packing cubes','Laundry bag'],
    blueprint:[],
    dimensions:[],
    playlists:{
      focused:{name:'Focus Mode',description:'Steady rhythm.',tracks:[]}
    }
  }
};

/**
 * Consent gate for optional client-side storage.
 * § 25 Abs. 1 TTDSG covers any storage on the user's device, not just cookies,
 * so the comparison list is only persisted once functional consent is given.
 */
function habaneConsent(){
  try{ return JSON.parse(localStorage.getItem('habane_cookie_consent')||'null'); }
  catch(e){ return null; }
}
function habaneHasConsent(category){
  const prefs=habaneConsent();
  return !!(prefs&&prefs[category]);
}

const state = {
  activeProduct:'p1',
  pdpQty:1,
  cart:JSON.parse(localStorage.getItem('habane_cart')||'[]'),
  compare:habaneHasConsent('functional')?JSON.parse(localStorage.getItem('habane_compare')||'[]'):[],
  matcher:{duration:'short',mode:'air',mood:'focused'},
  packSelected:new Set(),
  playlistMood:'focused',
  audio:{playing:false,timer:null,progress:0,trackIndex:0}
};

const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>window.habaneCurrency?window.habaneCurrency.format(n,0):new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
let lenisInstance=null;
const lock=v=>{document.body.classList.toggle('is-locked',v);if(lenisInstance){v?lenisInstance.stop():lenisInstance.start()}};
function toast(message){const el=$('[data-toast]');el.textContent=message;el.classList.add('is-visible');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('is-visible'),2200)}

if($$('[data-footer-time]').length){
  const updateFooterTime=()=>{
    const text=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
    $$('[data-footer-time]').forEach(el=>el.textContent=text);
  };
  updateFooterTime();
  setInterval(updateFooterTime,1000);
}

let blogPosts=[
  {slug:'art-of-packing-light',tag:'PACKING',date:'12 JUL 2026',readTime:'4 min read',image:'assets/products/p1-olive-skyline-duffel.webp',
    title:'The art of packing light, without leaving anything behind.',
    excerpt:'Three trips, one carry-on. How a tighter packing logic changes the way you move through an airport.',
    body:['Packing light isnΓÇÖt about owning less ΓÇö itΓÇÖs about knowing exactly what earns its place in the bag. Every object in the HAB├äNE system was designed around that idea: modular compartments, compression points, and a shape that forces a decision at the zipper rather than at the check-in counter.','Start with the base layer: two days of clothing, repeatable and neutral. Add the wildcard ΓÇö one item that only makes sense for this specific trip. Everything else is negotiable.','The result isnΓÇÖt a smaller trip. ItΓÇÖs a faster one ΓÇö through security, across a platform, into a taxi ΓÇö because the bag was never fighting you in the first place.']},
  {slug:'inside-the-workshop',tag:'CRAFT',date:'02 JUL 2026',readTime:'5 min read',image:'assets/products/p2-navy-metropolitan-duffel.webp',
    title:'Inside the workshop: what a lifetime zipper actually means.',
    excerpt:'A close look at the vault-grade hardware and stitching decisions that sit behind every HAB├äNE warranty.',
    body:['A zipper fails in one of three ways: the teeth, the pull, or the tape itΓÇÖs sewn to. Most warranties only cover one of those. Ours covers all three, because a bag thatΓÇÖs otherwise perfect is useless the moment its zipper gives out on a jet bridge.','Vault-grade hardware means oversized teeth, a reinforced pull with a secondary stitch point, and tape sewn with a box-and-cross pattern rather than a single straight line. It costs more per unit. It also means the zipper is very rarely the reason an object comes back to us.','This is the part of the object nobody photographs. ItΓÇÖs also the part that decides whether it survives ten trips or two hundred.']},
  {slug:'five-cities-metropolitan',tag:'FIELD NOTES',date:'24 JUN 2026',readTime:'6 min read',image:'assets/products/p2-navy-metropolitan-duffel.webp',
    title:'Five cities that are made for the Metropolitan Duffel.',
    excerpt:'Cabin-friendly, city-first ΓÇö a short list of departures where this object earns its name.',
    body:['Some objects are built for a single kind of trip. The Metropolitan was built for the 48-hour city loop: one cabin bag, no checked luggage, a schedule dense enough that you donΓÇÖt want to think about logistics twice.','Tokyo, for the way it rewards a bag that fits in a coin locker. Lisbon, for hills that punish anything with bad straps. Amsterdam, for a city built at bicycle scale. New York, obviously. And Berlin, where the Metropolitan was first sketched, on a napkin, on a train that was eleven minutes late.','None of this is a rule. ItΓÇÖs just where the object has quietly proven itself, trip after trip.']},
  {slug:'carry-vs-luggage',tag:'GUIDE',date:'15 JUN 2026',readTime:'4 min read',image:'assets/products/p6-midnight-rolltop.webp',
    title:'Carry or luggage? How to actually decide.',
    excerpt:'A short framework for choosing between the carry and luggage categories ΓÇö before you fall for the wrong bag.',
    body:['The honest answer is: itΓÇÖs rarely about capacity. Most people who buy luggage for a 3-day trip end up filling it anyway, because empty space invites more packing, not less.','Ask instead: does this trip involve more than one mode of movement? A carry object ΓÇö duffel, backpack, sling ΓÇö is built for trips where youΓÇÖre walking with the bag more than wheeling it. Luggage is built for the opposite: long transfers, hard floors, one main haul from door to gate.','If youΓÇÖre still unsure, our matcher on the homepage will ask you three questions and get there faster than this article will.']},
  {slug:'science-of-a-lifetime-zipper',tag:'CRAFT',date:'03 JUN 2026',readTime:'3 min read',image:'assets/products/p3-navy-voyager-duffel.webp',
    title:'Why we test every zipper to 20,000 cycles.',
    excerpt:'The unglamorous engineering behind a claim we make on every single product page.',
    body:['Twenty thousand cycles is roughly what a well-used travel bag sees over a decade of regular trips. We test to that number before a zipper ever ships on a HAB├äNE object, and we test it under load, not just open-and-close in a vacuum.','ItΓÇÖs a slow, repetitive, unglamorous part of the process. ItΓÇÖs also the reason we can put "lifetime zipper" on a product page without a line of small print underneath it.']},
  {slug:'airport-to-boarding-in-8-minutes',tag:'FIELD NOTES',date:'21 MAY 2026',readTime:'5 min read',image:'assets/products/p4-smart-duffel-ivory.webp',
    title:'Field notes: airport to boarding gate in eight minutes.',
    excerpt:'What actually changes when your carry-on is built around the security line instead of around you.',
    body:['Eight minutes, door of the taxi to seated at the gate, security included. It only works with a specific kind of preparation: laptop sleeve that opens flat without unpacking anything else, no loose cables, one liquids pouch you can see through without opening.','The SMART DuffelΓÇÖs check-in panel and dedicated laptop compartment exist because of exactly this kind of trip ΓÇö the one where youΓÇÖre not touring, youΓÇÖre moving, and every extra motion at the tray table costs you time you donΓÇÖt have.','ItΓÇÖs a small, specific kind of design problem. Most luggage ignores it entirely.']}
];
// Journal content is now served from the database (GET /api/v1/journal) —
// blogPosts above only acts as an instant-paint fallback shown before that
// fetch resolves, and if it ever fails. mapArticleToPost() reshapes a real
// API article into the exact same {slug,tag,date,readTime,image,title,
// excerpt,body} shape blogPosts always used, so the render functions below
// don't need to know or care which source they came from.
function mapArticleToPost(a){
  const d=a.published_at?new Date(a.published_at):null;
  return {
    slug: a.slug,
    tag: a.category||'FIELD NOTES',
    date: d?d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}).toUpperCase().replace(/ /g,' '):'',
    readTime: a.read_time||'',
    image: window.habaneImageUrl?window.habaneImageUrl(a.featured_image):a.featured_image,
    title: a.title,
    excerpt: a.excerpt||'',
    body: (a.content||'').split('\n\n').filter(Boolean)
  };
}
function renderBlogGrid(filter){
  const grid=$('[data-blog-grid]'); if(!grid) return;
  const list=filter&&filter!=='all'?blogPosts.filter(p=>p.tag===filter):blogPosts;
  grid.innerHTML=list.map(p=>`<article class="blog-card">
    <a class="blog-card__media" href="blog-post.html?slug=${p.slug}"><span class="blog-card__tag">${p.tag}</span><img src="${p.image}" alt="${p.title}" loading="lazy"></a>
    <div class="blog-card__body">
      <span class="blog-card__meta">${p.date} ┬╖ ${p.readTime}</span>
      <h3><a href="blog-post.html?slug=${p.slug}">${p.title}</a></h3>
      <p>${p.excerpt}</p>
      <a class="blog-card__link" href="blog-post.html?slug=${p.slug}">Read the story <span>ΓåÆ</span></a>
    </div>
  </article>`).join('');
}
if($('[data-blog-grid]')){
  renderBlogGrid('all');
  $$('[data-blog-filter]').forEach(btn=>btn.onclick=()=>{
    $$('[data-blog-filter]').forEach(b=>b.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderBlogGrid(btn.dataset.blogFilter);
  });
  if(window.habaneApi && window.habaneApi.getJournalArticles){
    window.habaneApi.getJournalArticles().then(r=>{
      const list=(r&&r.articles)||[];
      if(!list.length) return;
      blogPosts=list.map(mapArticleToPost);
      const activeBtn=$('[data-blog-filter].is-active');
      renderBlogGrid(activeBtn?activeBtn.dataset.blogFilter:'all');
    }).catch(()=>{});
  }
}
function renderBlogPost(post, others){
  $('[data-blog-post-tag]').textContent=post.tag;
  $('[data-blog-post-date]').textContent=`${post.date} ┬╖ ${post.readTime}`;
  $('[data-blog-post-title]').textContent=post.title;
  $('[data-blog-post-image]').src=post.image;
  $('[data-blog-post-image]').alt=post.title;
  $('[data-blog-post-body]').innerHTML=post.body.map(para=>`<p>${para}</p>`).join('');
  document.title=`${post.title} ΓÇö HAB├äNE Journal`;
  const moreEl=$('[data-blog-post-more]');
  if(moreEl) moreEl.innerHTML=others.map(p=>`<article class="blog-card">
    <a class="blog-card__media" href="blog-post.html?slug=${p.slug}"><span class="blog-card__tag">${p.tag}</span><img src="${p.image}" alt="${p.title}" loading="lazy"></a>
    <div class="blog-card__body">
      <span class="blog-card__meta">${p.date} ┬╖ ${p.readTime}</span>
      <h3><a href="blog-post.html?slug=${p.slug}">${p.title}</a></h3>
      <a class="blog-card__link" href="blog-post.html?slug=${p.slug}">Read the story <span>ΓåÆ</span></a>
    </div>
  </article>`).join('');
}
if($('[data-blog-post]')){
  const slug=new URLSearchParams(location.search).get('slug');
  const fallbackPost=blogPosts.find(p=>p.slug===slug)||blogPosts[0];
  renderBlogPost(fallbackPost, blogPosts.filter(p=>p.slug!==fallbackPost.slug).slice(0,3));
  if(window.habaneApi && window.habaneApi.getJournalArticle && slug){
    window.habaneApi.getJournalArticle(slug).then(r=>{
      if(!r || !r.article) return;
      renderBlogPost(mapArticleToPost(r.article), (r.related||[]).map(mapArticleToPost));
    }).catch(()=>{});
  }
}

function productPhoto(product,extraClass,src){return `<img class="product-photo${extraClass?' '+extraClass:''}" src="${src||product.image}" alt="${product.name}" loading="lazy">`}
function createProductCards(){
  const grid=$('[data-product-grid]');
  const limit=grid.dataset.limit?parseInt(grid.dataset.limit,10):Infinity;
  const list=Object.values(products).slice(0,limit);
  const total=list.length;
  grid.innerHTML=list.map((p,index)=>`<article class="product-card" data-category="${p.category}" data-product-card="${p.id}">
    <div class="product-card__media">${p.badge?`<span class="product-badge">${p.badge}</span>`:''}<button class="product-favourite" type="button" aria-label="Save ${p.name}">ΓÖí</button>${productPhoto(p,null,p.cardImage)}<div class="product-code"><span>${p.code}</span><span>${String(index+1).padStart(2,'0')} / ${String(total).padStart(2,'0')}</span></div></div>
    <div class="product-card__body"><div><h3>${p.name}</h3><p>${p.subtitle}</p></div><strong>${money(p.price)}</strong></div>
    <div class="product-card__actions"><button type="button" data-experience="${p.id}">Experience object</button><button type="button" data-card-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div>
  </article>`).join('');
  bindDynamicButtons();
}

function bindDynamicButtons(){
  $$('[data-experience]').forEach(btn=>btn.onclick=()=>location.href=`product.html?id=${btn.dataset.experience}`);
  $$('[data-card-add]').forEach(btn=>btn.onclick=()=>addToCart(btn.dataset.cardAdd));
  $$('.product-favourite').forEach(btn=>btn.onclick=()=>{btn.classList.toggle('is-saved');btn.textContent=btn.classList.contains('is-saved')?'ΓÖÑ':'ΓÖí';toast(btn.classList.contains('is-saved')?'Saved to your movement list':'Removed from movement list')});
  $$('[data-product-card] .product-card__media').forEach(media=>{
    const card=media.closest('[data-product-card]');
    media.onclick=e=>{if(e.target.closest('.product-favourite'))return;location.href=`product.html?id=${card.dataset.productCard}`};
  });
}

function renderRelated(id){
  const rel=$('[data-related-products]'); if(!rel) return;
  const others=Object.values(products).filter(p=>p.id!==id).sort(()=>.5-Math.random()).slice(0,5);
  rel.innerHTML=others.map(p=>`<article class="product-card" data-product-card="${p.id}">
    <div class="product-card__media">${p.badge?`<span class="product-badge">${p.badge}</span>`:''}${productPhoto(p,null,p.cardImage)}</div>
    <div class="product-card__body"><div><h3>${p.name}</h3><p>${p.subtitle}</p></div><strong>${money(p.price)}</strong></div>
  </article>`).join('');
  $$('[data-related-products] .product-card').forEach(card=>card.onclick=()=>location.href=`product.html?id=${card.dataset.productCard}`);
}

/**
 * Renders the PDP thumbnail strip for a set of images and wires up three
 * ways to move through them: clicking a thumbnail, the small scroll arrows
 * on the strip itself, and the left/right arrows on the main photo. All
 * three stay in sync through one selectImage() call. Safe to call again on
 * product change — it replaces the gallery's contents each time.
 */
function setupImageGallery(images,shape,gallery,scene){
  const set=(images&&images.length)?images:[shape.src];
  let active=0;

  gallery.innerHTML=set.map((src,i)=>`<button type="button" class="${i===0?'is-active':''}" data-gallery-thumb="${src}" aria-label="image ${i+1}"><img src="${src}" alt="view ${i+1}" loading="lazy" /></button>`).join('');
  const thumbs=$$('[data-gallery-thumb]',gallery);

  function selectImage(i,opts){
    active=(i+set.length)%set.length;
    shape.src=set[active];
    thumbs.forEach((b,x)=>b.classList.toggle('is-active',x===active));
    if(!opts||!opts.skipScroll){
      thumbs[active]&&thumbs[active].scrollIntoView({behavior:'smooth',inline:'nearest',block:'nearest'});
    }
  }
  thumbs.forEach((btn,i)=>btn.onclick=()=>selectImage(i));

  // Main-photo prev/next — only shown (via CSS) when there's more than one image.
  if(scene){
    scene.classList.toggle('has-multiple-images',set.length>1);
    const photoPrev=scene.querySelector('[data-photo-prev]');
    const photoNext=scene.querySelector('[data-photo-next]');
    if(photoPrev) photoPrev.onclick=()=>selectImage(active-1);
    if(photoNext) photoNext.onclick=()=>selectImage(active+1);
  }

  // Small scroll arrows on the thumbnail strip itself. The innerHTML= above
  // already wiped any arrows from a previous call, so these are built fresh
  // every time rather than searched for and reused.
  const prevBtn=document.createElement('button');
  prevBtn.type='button';
  prevBtn.className='pdp-gallery__arrow pdp-gallery__arrow--prev';
  prevBtn.setAttribute('aria-label','Scroll thumbnails left');
  prevBtn.innerHTML='&larr;';
  gallery.appendChild(prevBtn);

  const nextBtn=document.createElement('button');
  nextBtn.type='button';
  nextBtn.className='pdp-gallery__arrow pdp-gallery__arrow--next';
  nextBtn.setAttribute('aria-label','Scroll thumbnails right');
  nextBtn.innerHTML='&rarr;';
  gallery.appendChild(nextBtn);
  const thumbWidth=110; // 92px thumb + 10px gap, rounded up
  function scrollBy(dir){ gallery.scrollBy({left:dir*thumbWidth*2,behavior:'smooth'}); }
  function refreshArrowState(){
    const max=gallery.scrollWidth-gallery.clientWidth;
    prevBtn.disabled=gallery.scrollLeft<=2;
    nextBtn.disabled=gallery.scrollLeft>=max-2;
    gallery.classList.toggle('has-overflow',max>4);
  }
  prevBtn.onclick=()=>scrollBy(-1);
  nextBtn.onclick=()=>scrollBy(1);
  gallery.onscroll=refreshArrowState;
  requestAnimationFrame(refreshArrowState);
}

function openProduct(id){
  const p=products[id]; if(!p)return;
  state.activeProduct=id; state.packSelected=new Set(); state.playlistMood='focused';
  $$('[data-product-code]').forEach(el=>el.textContent=p.code);
  $('[data-product-kicker]').textContent=p.kicker;
  $('[data-product-name]').textContent=p.name;
  $('[data-product-description]').textContent=p.description;
  if($('[data-product-accordion]')){
    const spec=label=>{const s=p.specs.find(([k])=>k.toLowerCase()===label.toLowerCase());return s?s[1]:''};
    $('[data-accordion-details]').textContent=`${p.description} Built for ${p.passportData.role.toLowerCase()}, weighing ${spec('Weight')} with ${spec('Warranty').toLowerCase()}.`;
    $('[data-accordion-materials]').textContent=`${p.passportData.material}. Available in ${spec('Colors')}, sized ${spec('Sizes')}.`;
    $('[data-accordion-care]').textContent=`${p.passportData.service}. ${p.passportData.care}.`;
    if($('[data-accordion-care-faq]')) $('[data-accordion-care-faq]').textContent=`${p.passportData.service}. ${p.passportData.care}.`;
    $$('[data-accordion-panel]').forEach(panel=>panel.style.maxHeight='0px');
    $$('[data-accordion-toggle]').forEach(toggle=>toggle.setAttribute('aria-expanded','false'));
  }
  $('[data-product-price]').textContent=money(p.price);
  state.pdpQty=1;
  const qtyValue=$('[data-qty-value]'); if(qtyValue) qtyValue.textContent=state.pdpQty;
  $('[data-dialog-price]').textContent=money(p.price);
  document.title=`${p.name} ΓÇö HAB├äNE`;
  const swatches=$('[data-product-swatches]');
  if(swatches) swatches.innerHTML=p.colors.map((c,i)=>`<button type="button" class="${i===0?'is-active':''}" style="background:${c.hex}" aria-label="${c.name}"></button>`).join('');
  const shape=$('[data-product-shape]'); shape.src=p.image; shape.alt=p.name;
  const gallery=$('[data-pdp-gallery]');
  if(gallery) setupImageGallery(p.images,shape,gallery,$('[data-scene]'));
  $('[data-product-specs]').innerHTML=p.specs.map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('');
  $('[data-product-mood-label]').textContent=p.mood.label;
  $('[data-dna-quiet]').style.width=`${p.mood.quiet}%`;
  $('[data-dna-urban]').style.width=`${p.mood.urban}%`;
  $('[data-dna-trip]').style.width=`${p.mood.trip}%`;
  $('[data-passport-id]').textContent=p.passport;
  $('[data-passport-material]').textContent=p.passportData.material;
  $('[data-passport-service]').textContent=p.passportData.service;
  $('[data-passport-care]').textContent=p.passportData.care;
  $('[data-passport-role]').textContent=p.passportData.role;
  renderPackItems(); renderPlaylist(); activateTab('overview'); setScene('airport'); renderBlueprint(p); syncSoundArt(); renderRelated(id);
}
function renderBlueprint(p){
  const el=$('[data-blueprint]'); if(!el) return;
  const callouts=(p.blueprint||[]).map(b=>{
    const side=parseFloat(b.x)<50?' blueprint-callout--left':'';
    return `<span class="blueprint-callout${side}" style="left:${b.x};top:${b.y}">${b.label}</span>`;
  }).join('');
  const dims=(p.dimensions||[]).map(d=>{
    const sizeStyle=d.axis==='width'?`width:${d.w}`:`height:${d.h}`;
    return `<div class="blueprint-dim blueprint-dim--${d.axis}" style="left:${d.x};top:${d.y};${sizeStyle}"><span class="blueprint-dim__line"></span>${d.label}</div>`;
  }).join('');
  el.innerHTML=callouts+dims;
}

function reviewInitials(name){
  return (name||'?').trim().split(/\s+/).map(s=>s[0]).join('').slice(0,2).toUpperCase();
}
// .review-card__avatar has no default background in CSS (the hardcoded demo
// cards always supplied one inline) — derive a stable one per name instead.
function reviewAvatarStyle(name){
  var palette=[['#0A0F5A','#fff'],['#36D8FF','#060935'],['#5a6b3f','#fff'],['#8a4f2b','#fff'],['#6b2f6b','#fff']];
  var sum=0; for(var i=0;i<(name||'').length;i++) sum+=name.charCodeAt(i);
  var pair=palette[sum%palette.length];
  return 'background:'+pair[0]+';color:'+pair[1];
}
// Review text/name/title come straight from customer-submitted content via
// the public API — must be escaped before going into innerHTML.
function escapeHtml(str){
  return String(str==null?'':str).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
// Pulls real approved reviews for the product being viewed from the live API
// (GET /api/v1/reviews?product_id=...) — no hardcoded testimonials. The photo
// shown is always the product currently on screen, not whatever path (if
// any) the reviewer attached, per the "image should be the one when product
// selected" requirement.
function renderProductReviews(productId, productImg){
  const grid=$('[data-pdp-reviews-grid]');
  if(!grid || !window.habaneApi || !window.habaneApi.getReviews) return;
  window.habaneApi.getReviews({ product_id: productId }).then(r=>{
    const list=(r && r.reviews) || [];
    if(!list.length){ grid.innerHTML='<p class="pdp-reviews__empty">No reviews yet for this object — be the first to share yours.</p>'; return; }
    grid.innerHTML = list.slice(0,6).map(rv=>{
      const rating=Math.max(0,Math.min(5,Number(rv.rating)||0));
      const stars='★'.repeat(rating)+'☆'.repeat(5-rating);
      const title = rv.title ? `<h3>${escapeHtml(rv.title)}</h3>` : '';
      // A photo the reviewer actually uploaded takes priority; only fall
      // back to the product's own photo when they didn't attach one.
      const cardImg = (rv.photos && rv.photos[0]) ? window.habaneImageUrl(rv.photos[0]) : productImg;
      return `<article class="review-card">
        <div class="review-card__body">
          <div class="review-card__stars" aria-hidden="true">${stars}</div>
          ${title}
          <p>${escapeHtml(rv.body)}</p>
          <div class="review-card__author"><span class="review-card__avatar" style="${reviewAvatarStyle(rv.customer_name)}">${escapeHtml(reviewInitials(rv.customer_name))}</span>
            <div><b>${escapeHtml(rv.customer_name)}</b><small>${rv.is_verified_purchase ? 'Verified Buyer <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></svg>' : 'Customer'}</small></div>
          </div>
        </div>
        ${cardImg ? `<img class="review-card__photo" src="${escapeHtml(cardImg)}" alt="" loading="lazy" />` : ''}
      </article>`;
    }).join('');
  }).catch(()=>{ grid.innerHTML='<p class="pdp-reviews__empty">Reviews are unavailable right now.</p>'; });
}

function activateTab(tab){$$('[data-tab]').forEach(b=>b.classList.toggle('is-active',b.dataset.tab===tab));$$('[data-panel]').forEach(p=>p.classList.toggle('is-active',p.dataset.panel===tab))}
// `items`, when passed, is the pack-list array straight from the live API
// product (p.pack_items). With no argument, falls back to the local
// hardcoded catalogue lookup — the path openProduct() (local ?id= pages)
// still uses.
// What a customer would realistically pack with or around each kind of object.
// Matched on the product name/slug so live (backend) products get a sensible
// list even when no pack_items were entered in the admin.
const PACK_PRESETS = [
  [/tag/, ['Cabin bag','Checked suitcase','Backpack','Laptop bag','Gym / duffel bag','Camera bag']],
  [/bottle|flask|tumbler/, ['500ml water bottle','Electrolyte tablets','Collapsible cup','Bottle brush','USB-C charging cable','Travel pouch']],
  [/fan/, ['USB-C charging cable','Portable power bank','Neck strap','Travel pouch','Spare filters','Cooling towel']],
  [/track|finder|locator/, ['Spare coin cell battery','Luggage strap','Adhesive mount pad','Carabiner clip','Backup SIM tool','Spare tag loop']],
  [/passport|wallet|cardholder|document/, ['Passport','Boarding pass / e-ticket','Visa & vaccination card','Pen for customs forms','Spare passport photos','Foreign currency']],
  [/sling|crossbody|belt|waist|pouch/, ['Phone & wallet','Compact camera','Travel documents','Sunglasses','Portable charger','Earbuds']],
  [/umbrella|rain/, ['Rain cover','Wrist strap pouch','Compact towel','Spare batteries','Travel-size cleaning cloth','Light rain jacket']],
  [/suitcase|luggage|trolley|cabin|carry|duffel|trunk/, ['3–4 outfits','Toiletry kit','Shoes (2 pairs)','Packing cubes','Laundry bag','Laptop & tablet']]
];
const DEFAULT_PACK = ['Clothes','Toiletries','Shoes','Tech & chargers','Travel documents'];
// `items`: pack-list from the live API (p.pack_items), if any. `meta`: the live
// product ({name, slug, category}) used to pick a fitting list when `items` is empty.
function renderPackItems(items, meta){
  const local = products[state.activeProduct];
  const label = ((meta && (meta.name || meta.slug)) || (local && local.name) || '').toLowerCase();
  let list = (items && items.length ? items : null);
  if(!list){
    const hit = PACK_PRESETS.find(([re]) => re.test(label));
    list = hit ? hit[1] : (local && local.pack) || DEFAULT_PACK;
  }
  list = list.filter(x => x && String(x).trim());
  if(!list.length) list = DEFAULT_PACK;
  // "Essentials" always comes last.
  list = list.filter(x => String(x).trim().toLowerCase() !== 'essentials').concat('Essentials');
  state.activePackItems = list;
  $('[data-pack-items]').innerHTML=list.map((item,i)=>`<button type="button" data-pack-item="${i}">${item}</button>`).join('');
  $('[data-pack-used]').textContent='0'; $('[data-capacity-fill]').style.width='0%'; $('[data-capacity-message]').textContent='Select items to test the fit.';
  $$('[data-pack-item]').forEach(btn=>btn.onclick=()=>{const i=Number(btn.dataset.packItem);state.packSelected.has(i)?state.packSelected.delete(i):state.packSelected.add(i);btn.classList.toggle('is-active');updateCapacity()});
}
function updateCapacity(){
  const list=state.activePackItems||[]; const count=state.packSelected.size; const usage=Math.min(100,Math.round((count/Math.max(4,list.length))*100));
  $('[data-pack-used]').textContent=usage; $('[data-capacity-fill]').style.width=`${usage}%`;
  $('[data-capacity-message]').textContent=usage<45?'Room remains for the unexpected.':usage<80?'Balanced for this object.':'Near capacityΓÇöconsider a larger object or remove one layer.';
}
function renderPlaylist(){
  const p=products[state.activeProduct], list=p.playlists[state.playlistMood];
  if($('[data-playlist-name]')) $('[data-playlist-name]').textContent=list.name;
  if($('[data-playlist-description]')) $('[data-playlist-description]').textContent=list.description;
  if($('[data-track-list]')) $('[data-track-list]').innerHTML=list.tracks.map(([name,time])=>`<li><b>${name}</b><span>${time}</span></li>`).join('');
  if($('[data-mood-selector]')) $$('[data-mood]', $('[data-mood-selector]')).forEach(b=>b.classList.toggle('is-active',b.dataset.mood===state.playlistMood));
}
function setScene(scene){
  // classList add/remove rather than a full className overwrite, so other
  // state classes (e.g. has-multiple-images, set by setupImageGallery) survive
  // a scene switch instead of being silently wiped.
  const el=$('[data-scene]');
  el.classList.remove('product-scene--airport','product-scene--night','product-scene--quiet');
  el.classList.add(`product-scene--${scene}`);
  $('[data-scene-label]').textContent=scene==='airport'?'AIRPORT / 05:42':scene==='night'?'NIGHT CITY / 23:14':'QUIET HOTEL / 08:20';
  $$('[data-scene-option]').forEach(b=>b.classList.toggle('is-active',b.dataset.sceneOption===scene));
}

function recommendFromAdmin(){
  const cfg=state.matcherCfg, live=state.matcherProducts;
  if(!cfg||!live) return false;
  const answers=state.matcher;
  const rule=(cfg.rules||[]).find(r=>r.product_id&&Object.keys(r.conditions||{}).every(k=>!r.conditions[k]||answers[k]===r.conditions[k]));
  const p=live.find(x=>x.id===((rule&&rule.product_id)||cfg.default_product_id));
  if(!p) return false;
  $('[data-match-code]').textContent=p.code; $('[data-match-name]').textContent=p.name; $('[data-match-price]').textContent=money(p.price);
  const {duration,mode,mood}=answers;
  const classic=duration&&mode&&mood;
  $('[data-match-reason]').textContent=(rule&&rule.reason)||(classic?`Best for ${duration==='short'?'short':duration==='medium'?'medium-length':'extended'}, ${mood} ${mode} travel.`:'Our pick for your answers.');
  const s=$('[data-match-shape]');
  const img=(window.habaneImageUrl&&window.habaneImageUrl(p.card_image||(p.images&&p.images[0])))||'';
  if(img) s.src=img; s.alt=p.name;
  const open=$('[data-match-open]'); open.dataset.matchSlug=p.slug; delete open.dataset.matchId;
  return true;
}

function recommend(){
  if(recommendFromAdmin()) return;
  const {duration,mode,mood}=state.matcher;
  let id='p1';
  if(duration==='long') id='p13';
  else if(mode==='city'&&mood==='electric') id='p12';
  else if(mode==='city') id='p6';
  else if(mode==='rail'&&duration==='medium') id='p6';
  else if(mood==='slow'&&duration==='short') id='p6';
  else if(duration==='medium'&&mode==='air') id='p1';
  const p=products[id];
  $('[data-match-code]').textContent=p.code; $('[data-match-name]').textContent=p.name; $('[data-match-price]').textContent=money(p.price);
  $('[data-match-reason]').textContent=`Best for ${duration==='short'?'short':duration==='medium'?'medium-length':'extended'}, ${mood} ${mode} travel.`;
  const s=$('[data-match-shape]');s.src=p.image;s.alt=p.name; $('[data-match-open]').dataset.matchId=id;
}

  function addToCart(id,qty=1){
    if (window.habaneCart && products[id]) {
      const p = products[id];
      window.habaneCart.add({ product_id: p.id, quantity: qty, name: p.name, price: p.price, image: p.card_image, slug: p.slug });
      if (window.syncApiCart) window.syncApiCart();
      toast(`${p.name} added`);
    }
  }
  function updateCart(){
    if (window.syncApiCart) window.syncApiCart();
  }

function addCompare(id){if(state.compare.includes(id)){openDrawer('compare');return}if(state.compare.length>=3){toast('Compare up to three objects');return}state.compare.push(id);updateCompare();openDrawer('compare')}
function updateCompare(){
  if(habaneHasConsent('functional')){
    localStorage.setItem('habane_compare',JSON.stringify(state.compare));
  }
  $$('[data-compare-count]').forEach(el=>el.textContent=state.compare.length);
  const wrap=$('[data-compare-content]');
  if(!state.compare.length){wrap.innerHTML='<div class="compare-empty"><h3>No objects selected.</h3><p>Add up to three objects from any product experience.</p></div>';return}
  const rows=['Price','Material','Capacity','Weight','Warranty'];
  const selected=state.compare.map(id=>products[id]);
  wrap.innerHTML=`<div class="compare-table" style="--compare-count:${selected.length}"><div class="label">Object</div>${selected.map(p=>`<div class="compare-product"><h3>${p.name}</h3><button data-compare-remove="${p.id}">Remove</button></div>`).join('')}${rows.map((label,row)=>`<div class="label">${label}</div>${selected.map(p=>`<div>${row===0?money(p.price):(p.specs.find(s=>s[0]===label)||['','ΓÇö'])[1]}</div>`).join('')}`).join('')}</div>`;
  $$('[data-compare-remove]',wrap).forEach(b=>b.onclick=()=>{state.compare=state.compare.filter(id=>id!==b.dataset.compareRemove);updateCompare()});
}

function openDrawer(type){const drawer=$(`[data-${type}-drawer]`);drawer.classList.add('is-open');drawer.setAttribute('aria-hidden','false');$('[data-scrim]').classList.add('is-visible');lock(true)}
function closeDrawer(){$$('[data-cart-drawer],[data-compare-drawer]').forEach(d=>{d.classList.remove('is-open');d.setAttribute('aria-hidden','true')});$('[data-scrim]').classList.remove('is-visible');lock(false)}
function openSearch(){$('[data-search-overlay]').classList.add('is-open');$('[data-search-overlay]').setAttribute('aria-hidden','false');lock(true);renderSearchResults(Object.values(products).slice(0,6));setTimeout(()=>$('#site-search').focus(),350)}
function closeSearch(){$('[data-search-overlay]').classList.remove('is-open');$('[data-search-overlay]').setAttribute('aria-hidden','true');lock(false)}
function renderSearchResults(list){$('[data-search-results]').innerHTML=list.slice(0,6).map(p=>`<button type="button" data-search-product="${p.id}"><small>${p.code} / ${p.category}</small><b>${p.name}</b><span>${money(p.price)}</span></button>`).join('');$$('[data-search-product]').forEach(b=>b.onclick=()=>location.href=`product.html?id=${b.dataset.searchProduct}`)}

function syncSoundArt(){
  const art=$('[data-sound-art]');if(art) art.classList.toggle('is-playing',state.audio.playing);
  const btn=$('[data-playlist-play]');if(btn) btn.classList.toggle('is-playing',state.audio.playing);
  const toggle=$('[data-audio-toggle]');if(toggle) toggle.textContent=state.audio.playing?'Γàí':'Γû╢';
  const playIcon=$('#spotify-play-icon');if(playIcon) playIcon.style.display=state.audio.playing?'none':'block';
  const pauseIcon=$('#spotify-pause-icon');if(pauseIcon) pauseIcon.style.display=state.audio.playing?'block':'none';
}

// ===== SPOTIFY NAVY CARD AUDIO ENGINE =====
const SPOTIFY_CONFIG = {
  trackName: "An Ending (Ascent)",
  artistName: "Brian Eno",
  spotifyTrackUrl: "https://open.spotify.com/track/0EmagfvhCcCB6VtsBRA6qE"
};

let spotifyPreviewUrl = null;
let spotifyAudio = null;

function initSpotifyPlayer() {
  spotifyAudio = document.getElementById('spotify-audio-player');
  const playBtn = document.getElementById('spotify-play-btn');
  const progressFill = document.getElementById('spotify-progress-fill');
  const progressTrack = document.querySelector('.spotify-card__progress-track');
  const statusEl = document.getElementById('spotify-status');
  const artworkEl = document.getElementById('spotify-artwork');
  const titleEl = document.getElementById('spotify-track-title');
  const artistLink = document.getElementById('spotify-artist-link');
  const spotifyBtn = document.getElementById('spotify-link-btn');
  const cardWrap = document.querySelector('[data-spotify-card]');
  const closeBtn = document.querySelector('[data-audio-close]');

  if (!cardWrap && !spotifyAudio) return;

  if (spotifyBtn) spotifyBtn.onclick = () => window.open(SPOTIFY_CONFIG.spotifyTrackUrl, '_blank');
  if (artistLink) artistLink.href = SPOTIFY_CONFIG.spotifyTrackUrl;
  if (closeBtn) closeBtn.onclick = () => stopAudio();

  async function loadSpotifyPreview() {
    try {
      const q = encodeURIComponent(SPOTIFY_CONFIG.trackName + ' ' + SPOTIFY_CONFIG.artistName);
      const res = await fetch('https://itunes.apple.com/search?term=' + q + '&entity=song&limit=1');
      const data = await res.json();
      if (data.results && data.results[0]) {
        const track = data.results[0];
        spotifyPreviewUrl = track.previewUrl;
        if (titleEl) titleEl.textContent = track.trackName;
        if (artistLink) artistLink.textContent = track.artistName;
        if (artworkEl) artworkEl.src = track.artworkUrl100.replace('100x100', '300x300');
        if (spotifyAudio) spotifyAudio.src = spotifyPreviewUrl;
        if (statusEl) statusEl.textContent = '0:00 / 0:30 preview';
      }
    } catch (err) {
      if (statusEl) statusEl.textContent = '0:00 / 0:30 preview';
    }
  }

  loadSpotifyPreview();

  if (progressTrack && spotifyAudio) {
    progressTrack.onclick = (e) => {
      if (!spotifyAudio.duration) return;
      const rect = progressTrack.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      spotifyAudio.currentTime = pct * spotifyAudio.duration;
    };
  }

  if (spotifyAudio) {
    spotifyAudio.addEventListener('play', () => {
      state.audio.playing = true;
      syncSoundArt();
    });

    spotifyAudio.addEventListener('pause', () => {
      state.audio.playing = false;
      syncSoundArt();
    });

    spotifyAudio.addEventListener('timeupdate', () => {
      if (spotifyAudio.duration) {
        const pct = (spotifyAudio.currentTime / spotifyAudio.duration) * 100;
        if (progressFill) progressFill.style.width = pct + '%';
        if (statusEl) statusEl.textContent = Math.floor(spotifyAudio.currentTime) + 's / ' + Math.floor(spotifyAudio.duration) + 's preview';
      }
    });

    spotifyAudio.addEventListener('ended', () => {
      state.audio.playing = false;
      if (progressFill) progressFill.style.width = '0%';
      if (statusEl) statusEl.textContent = '0:00 / 0:30 preview';
      syncSoundArt();
    });
  }

  if (playBtn) {
    playBtn.onclick = () => toggleAudio();
  }
}

function openSpotifyCard() {
  const card = document.querySelector('[data-spotify-card]');
  if (card) {
    card.classList.add('is-visible');
    card.setAttribute('aria-hidden', 'false');
  }
}

function toggleAudio() {
  if (!spotifyAudio) spotifyAudio = document.getElementById('spotify-audio-player');
  openSpotifyCard();
  if (state.audio.playing) {
    if (spotifyAudio) spotifyAudio.pause();
    state.audio.playing = false;
  } else {
    if (spotifyAudio) {
      if (!spotifyAudio.src && spotifyPreviewUrl) spotifyAudio.src = spotifyPreviewUrl;
      const playPromise = spotifyAudio.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(() => {
          // If browser restricts audio, fallback to direct Spotify
          window.open(SPOTIFY_CONFIG.spotifyTrackUrl, '_blank');
        });
      }
    }
    state.audio.playing = true;
  }
  syncSoundArt();
}

function startPlaylist() {
  openSpotifyCard();
  toggleAudio();
}

function stopAudio() {
  if (spotifyAudio) spotifyAudio.pause();
  const card = document.querySelector('[data-spotify-card]');
  if (card) {
    card.classList.remove('is-visible');
    card.setAttribute('aria-hidden', 'true');
  }
  state.audio.playing = false;
  syncSoundArt();
}

let speakerAudioInstance = null;
function playBrandChime(onDone){
  let done=false;
  const finish=()=>{ if(!done){ done=true; if(onDone) onDone(); } };
  try{
    // Single tracked asset — the previous root-level WhatsApp export was
    // excluded by the *.mp3 gitignore rule and 404'd in production.
    if(!speakerAudioInstance){
      speakerAudioInstance = new Audio('assets/audio/brand-sound.mp3');
    }
    speakerAudioInstance.currentTime = 0;
    speakerAudioInstance.volume = 1.0;
    speakerAudioInstance.onended = finish;
    speakerAudioInstance.onerror = finish;
    const p = speakerAudioInstance.play();
    if(p && p.catch) p.catch(finish);
  }catch(e){ finish(); }
  setTimeout(finish, 3500);
}

if($('[data-product-grid]')) createProductCards();
updateCart(); updateCompare();
if($('[data-matcher-group]')) recommend();

// Legacy ?id=p1 links (cards, search, matcher) point at the hardcoded local
// catalogue, which has placeholder specs. Resolve the local
// product to its live record by name and switch to the real ?slug= page so the
// backend's specs and song are shown; fall back to the local copy
// only if the lookup fails or finds nothing.
function openLegacyProduct(){
  const requestedId=new URLSearchParams(location.search).get('id');
  const id=products[requestedId]?requestedId:'p1';
  const local=products[id];
  const api=window.habaneApi;
  if(!api||!api.getProducts||!local){ openProduct(id); return; }
  api.getProducts({limit:100}).then(r=>{
    const want=String(local.name).trim().toLowerCase();
    const live=((r&&r.items)||[]).find(x=>String(x.name).trim().toLowerCase()===want);
    if(live&&live.slug){ location.replace('product.html?slug='+encodeURIComponent(live.slug)); }
    else openProduct(id);
  }).catch(()=>openProduct(id));
}

if($('[data-product-name]')){
  const slug=new URLSearchParams(location.search).get('slug');
  if(slug && window.habaneApi && window.habaneApi.getProduct) {
    window.habaneApi.getProduct(slug).then(p => {
      $$('[data-product-code]').forEach(el=>el.textContent=p.code);
      if($('[data-product-kicker]')) $('[data-product-kicker]').textContent=p.subtitle || '';
      $$('[data-product-name]').forEach(el=>el.textContent=p.name);
      $$('[data-product-description]').forEach(el=>el.textContent=p.description);
      $$('[data-product-price]').forEach(el=>el.textContent=money(p.price));
      if($('[data-dialog-price]')) $('[data-dialog-price]').textContent=money(p.price);

      // Specs come straight from the product record (admin: Inventory → edit
      // item). Built with DOM nodes, not innerHTML, because they are free-text
      // admin fields.
      const specGrid=$('[data-product-specs]');
      if(specGrid){
        specGrid.textContent='';
        Object.entries(p.specs||{}).forEach(([k,v])=>{
          if(v===null||v===undefined||String(v).trim()==='') return;
          const cell=document.createElement('div'), label=document.createElement('small'), value=document.createElement('b');
          label.textContent=String(k).replace(/[_-]+/g,' ').replace(/^./,c=>c.toUpperCase());
          value.textContent=String(v);
          cell.append(label,value);
          specGrid.appendChild(cell);
        });
      }

      // Image paths from the admin's upload form are storage-relative
      // (e.g. "suitcase/gallery-xxx.png"), not absolute URLs like the
      // seeded catalogue's — must resolve through habaneImageUrl() or the
      // browser tries to load them relative to the current page and gets
      // a broken image. Seeded absolute https:// URLs pass through unchanged.
      const resolvedImages = (p.images || []).map(window.habaneImageUrl);
      const img = resolvedImages[0] || window.habaneImageUrl(p.card_image);
      const mainImg = $('[data-product-shape]');
      if(mainImg) mainImg.src = img;

      // Thumbnail strip — previously never populated on this code path, so a
      // product opened via ?slug= showed a single hero image and no minis.
      const gallery=$('[data-pdp-gallery]');
      if(gallery && mainImg) setupImageGallery(resolvedImages,mainImg,gallery,$('[data-scene]'));

      // Mood DNA, Passport tab and the three accordion sections now come
      // straight from the live product record (mood/pack_items/passport_*/
      // materials/care_instructions/product_story) instead of matching the
      // old local hardcoded catalogue by normalised name.
      const mood=p.mood||{};
      if($('[data-product-mood-label]')) $('[data-product-mood-label]').textContent=mood.label||'';
      if($('[data-dna-quiet]')) $('[data-dna-quiet]').style.width=`${mood.quiet||0}%`;
      if($('[data-dna-urban]')) $('[data-dna-urban]').style.width=`${mood.urban||0}%`;
      if($('[data-dna-trip]')) $('[data-dna-trip]').style.width=`${mood.trip||0}%`;

      if($('[data-passport-id]')) $('[data-passport-id]').textContent=p.passport_code||'';
      if($('[data-passport-material]')) $('[data-passport-material]').textContent=p.materials||'';
      if($('[data-passport-service]')) $('[data-passport-service]').textContent=p.passport_service||'';
      if($('[data-passport-care]')) $('[data-passport-care]').textContent=p.care_instructions||'';
      if($('[data-passport-role]')) $('[data-passport-role]').textContent=p.passport_role||'';

      if($('[data-accordion-details]')) $('[data-accordion-details]').textContent=p.product_story||p.description||'';
      if($('[data-accordion-materials]')) $('[data-accordion-materials]').textContent=p.materials||'';
      if($('[data-accordion-care]')) $('[data-accordion-care]').textContent=p.care_instructions||'';
      if($('[data-accordion-care-faq]')) $('[data-accordion-care-faq]').textContent=p.care_instructions||'';

      state.packSelected=new Set();
      renderPackItems(p.pack_items||[], p);
      const bp=p.blueprint||{};
      renderBlueprint({ blueprint: bp.callouts||[], dimensions: bp.dimensions||[] });
      activateTab('overview');

      state.currentProductId = p.id;
      if(window.habaneApi && window.habaneApi.trackProductView) window.habaneApi.trackProductView(p.id);
      renderProductReviews(p.id, img);
      if(window.setPdpSong) window.setPdpSong({title:p.song_title,artist:p.song_artist,artwork:p.song_artwork_url,url:p.song_url});

      state.pdpQty=1;
      const qtyValue = $('[data-qty-value]');
      if(qtyValue) qtyValue.textContent = '1';
      const addToBagBox=$('.add-to-bag-box');
      if(addToBagBox) addToBagBox.classList.remove('is-added');

      const qtyDec=$('[data-qty-dec]'), qtyInc=$('[data-qty-inc]');
      function refreshSlugQty(){ if(qtyValue) qtyValue.textContent=state.pdpQty; }
      // Once the item is in the bag the stepper edits the bag line. Minus at 1 removes it and
      // brings back the plain "Add to bag" button (the stepper hides again).
      const bagIndex=()=>window.habaneCart.get().findIndex(i=>i.product_id===p.id);
      const isAdded=()=>!!(addToBagBox && addToBagBox.classList.contains('is-added'));
      if(qtyDec) qtyDec.onclick=()=>{
        if(isAdded()){
          const idx=bagIndex();
          if(state.pdpQty<=1){
            if(idx>=0) window.habaneCart.remove(idx);
            if(window.syncApiCart) window.syncApiCart();
            addToBagBox.classList.remove('is-added');
            state.pdpQty=1; refreshSlugQty();
            toast(p.name + ' removed from bag');
            return;
          }
          state.pdpQty--;
          if(idx>=0) window.habaneCart.setQty(idx,state.pdpQty);
          if(window.syncApiCart) window.syncApiCart();
        }else{
          state.pdpQty=Math.max(1,state.pdpQty-1);
        }
        refreshSlugQty();
      };
      if(qtyInc) qtyInc.onclick=()=>{
        state.pdpQty=Math.min(9,state.pdpQty+1);
        if(isAdded()){
          const idx=bagIndex();
          if(idx>=0) window.habaneCart.setQty(idx,state.pdpQty);
          if(window.syncApiCart) window.syncApiCart();
        }
        refreshSlugQty();
      };

      const addBtn = $('[data-dialog-add]');
      if(addBtn) {
        if(p.in_stock){
          addBtn.disabled = false;
          // Only undo the "Notify me" state. Writing textContent here used to flatten the
          // label/price <span>/<b> pair into one run of text ("Add to bag109 €").
          if(addBtn.dataset.defaultHtml){
            addBtn.innerHTML = addBtn.dataset.defaultHtml;
            const priceEl=$('[data-dialog-price]'); if(priceEl) priceEl.textContent=money(p.price);
          }
          addBtn.onclick = () => {
            const q = state.pdpQty||1;
            window.habaneCart.add({ product_id: p.id, quantity: q, name: p.name, price: p.price, image: img, slug: p.slug });
            if(window.syncApiCart) window.syncApiCart();
            if(addToBagBox) addToBagBox.classList.add('is-added');
            toast(p.name + ' added to bag');
          };
        } else {
          addBtn.dataset.defaultHtml = addBtn.dataset.defaultHtml || addBtn.innerHTML;
          addBtn.textContent = 'Notify me when back in stock';
          addBtn.onclick = () => { if(window.notifyBackInStock) window.notifyBackInStock(p.id, p.name); };
        }
      }

      // "Checkout" = buy this product now: make sure it is in the bag (without
      // doubling up if "Add to bag" was already clicked), then go to the same
      // checkout page the cart uses.
      const buyNow=$('[data-dialog-checkout]');
      if(buyNow){
        buyNow.onclick=()=>{
          if(!p.in_stock){ toast(p.name + ' is out of stock'); return; }
          // Buy-now: hand just this product to the checkout page without putting it
          // in the bag, so the bag/cart count is left untouched (stays 0).
          try{ sessionStorage.setItem('habane_buynow', JSON.stringify({ product_id: p.id, quantity: state.pdpQty||1, name: p.name, price: p.price, image: img, slug: p.slug })); }
          catch(e){ window.habaneCart.add({ product_id: p.id, quantity: state.pdpQty||1, name: p.name, price: p.price, image: img, slug: p.slug }); location.href='checkout.html'; return; }
          location.href='checkout.html?buynow=1';
        };
      }
    }).catch(err => {
      console.error('Failed to load product:', err);
      // Fall back to the local catalogue rather than leaving the page blank.
      const requestedId=new URLSearchParams(location.search).get('id');
      openProduct(products[requestedId]?requestedId:'p1');
    });
  } else {
    openLegacyProduct();
  }
}

if($('[data-announcement-close]')) $('[data-announcement-close]').onclick=()=>{$('[data-announcement]').classList.add('is-hidden');document.documentElement.style.setProperty('--announcement-h','0px')};

$$('.desktop-nav a').forEach(a=>{
  a.innerHTML=a.textContent.split('').map((ch,i)=>`<span class="letter" style="--i:${i}">${ch===' '?'&nbsp;':ch}</span>`).join('');
});

(function(){
  const header=$('[data-header]');
  if(!header) return;
  const iconNavy=$$('.brand__icon--navy',header), iconWhite=$$('.brand__icon--white',header);
  const wordNavy=$$('.brand__wordmark--navy',header), wordWhite=$$('.brand__wordmark--white',header);
  const desktopNav=$('.desktop-nav',header);
  const iconButtons=$$('.icon-button',header);
  const categoryMenuBtn=$('.category-menu-btn',header);
  const regionBtn=$('.region-button',header);
  const prebookBtn=$('.prebook-button',header);
  const prebookLabel=prebookBtn?$('.prebook-button__label',prebookBtn):null;
  const prebookIcon=prebookBtn?$('.prebook-button__icon',prebookBtn):null;
  const prebookIsLogin=!!(prebookBtn&&prebookLabel&&prebookIcon);
  const menuBtn=$('.menu-button',header);
  const menuSpans=menuBtn?$$('span',menuBtn):[];
  const divider=$('.brand__divider',header);
  let prebookNaturalWidthCache=0;
  function getPrebookNaturalWidth(){
    if(!prebookBtn) return 0;
    if(!prebookNaturalWidthCache){
      const prevW=prebookBtn.style.width;
      prebookBtn.style.width='auto';
      const w=prebookBtn.getBoundingClientRect().width;
      prebookBtn.style.width=prevW;
      if(w>0) prebookNaturalWidthCache=Math.max(w,78);
    }
    return prebookNaturalWidthCache||86;
  }
  const lerp=(a,b,t)=>a+(b-a)*t;
  const rgb=(a,b,t)=>`rgb(${Math.round(lerp(a[0],b[0],t))},${Math.round(lerp(a[1],b[1],t))},${Math.round(lerp(a[2],b[2],t))})`;
  const rgba=(a,b,t)=>`rgba(${Math.round(lerp(a[0],b[0],t))},${Math.round(lerp(a[1],b[1],t))},${Math.round(lerp(a[2],b[2],t))},${lerp(a[3],b[3],t).toFixed(3)})`;
  const MIDNIGHT=[10,15,90], WHITE=[255,255,255], AURORA=[54,216,255], MIDNIGHT_DEEP=[6,9,53];
  const actionsEl=$('.header-actions',header);
  let cleared=true;
  function clearMorph(){
    if(cleared) return;
    [header,actionsEl,desktopNav,regionBtn,prebookBtn,prebookLabel,prebookIcon,menuBtn,divider,categoryMenuBtn,...iconButtons,...iconNavy,...iconWhite,...wordNavy,...wordWhite,...menuSpans].forEach(el=>{if(el) el.removeAttribute('style')});
    cleared=true;
  }
  function applyHeaderMorph(t){
    if(t<=0.001){
      clearMorph();
      return;
    }
    cleared=false;
    const vw=document.documentElement.clientWidth;
    const gap=14;
    const wFull=vw-gap*2;
    const wCondTarget=370;
    const wCond=Math.min(wCondTarget,vw*0.96);
    const w=lerp(wFull,wCond,t);
    const sideGap=(vw-w)/2;
    header.style.display='flex';
    header.style.justifyContent='space-between';
    header.style.alignItems='center';
    header.style.left=`${sideGap}px`;
    header.style.right=`${sideGap}px`;
    header.style.width=`${w}px`;
    header.style.height=`${lerp(80,58,t)}px`;
    header.style.padding=`0 ${lerp(28,16,t)}px 0 ${lerp(28,18,t)}px`;
    header.style.gap=`${lerp(14,6,t)}px`;
    header.style.borderRadius=`14px`;
    header.style.background=rgba([246,247,250,.6],[20,32,150,.72],t);
    header.style.backdropFilter=`blur(${lerp(14,18,t)}px)`;
    header.style.webkitBackdropFilter=header.style.backdropFilter;
    header.style.filter=`drop-shadow(0 ${lerp(0,22,t)}px ${lerp(0,26,t)}px rgba(6,9,53,${lerp(0,.4,t).toFixed(3)}))`;
    header.style.transform=header.classList.contains('is-menu-open')?'translateY(-8px)':'';
    if(actionsEl){
      actionsEl.style.display='flex';
      actionsEl.style.alignItems='center';
      actionsEl.style.flexShrink='0';
      actionsEl.style.gap=`${lerp(10,6,t)}px`;
    }
    iconNavy.concat(wordNavy).forEach(el=>el.style.opacity=1-t);
    iconWhite.concat(wordWhite).forEach(el=>el.style.opacity=t);
    iconNavy.forEach(el=>el.style.height=`${lerp(22,18,t)}px`);
    iconWhite.forEach(el=>el.style.height=`${lerp(22,18,t)}px`);
    wordNavy.forEach(el=>el.style.height=`${lerp(14,12,t)}px`);
    wordWhite.forEach(el=>el.style.height=`${lerp(14,12,t)}px`);
    if(desktopNav){
      desktopNav.style.opacity=1-t;
      desktopNav.style.maxWidth=`${lerp(600,0,t)}px`;
      desktopNav.style.pointerEvents=t>.5?'none':'auto';
    }
    iconButtons.forEach(btn=>{
      btn.style.width=btn.style.height=`${lerp(42,34,t)}px`;
      btn.style.color=rgb(MIDNIGHT,WHITE,t);
      btn.style.flexShrink='0';
      btn.style.margin='0';
      btn.style.padding='0';
    });
    if(regionBtn){
      regionBtn.style.width=regionBtn.style.height=`${lerp(34,28,t)}px`;
      regionBtn.style.flexShrink='0';
      regionBtn.style.margin='0';
    }
    if(categoryMenuBtn){
      const fadeT=Math.min(1,t/0.35);
      categoryMenuBtn.style.opacity=1-fadeT;
      categoryMenuBtn.style.width=categoryMenuBtn.style.height=`${Math.max(0,lerp(42,0,t))}px`;
      categoryMenuBtn.style.marginLeft=`${lerp(4,0,t)}px`;
      categoryMenuBtn.style.marginRight='0';
      categoryMenuBtn.style.padding='0';
      categoryMenuBtn.style.overflow='hidden';
      categoryMenuBtn.style.pointerEvents=t>.2?'none':'auto';
      if(t>=0.35){
        categoryMenuBtn.style.display='none';
      }else{
        categoryMenuBtn.style.display='';
      }
    }
    if(divider){
      divider.style.marginLeft=`${lerp(22,8,t)}px`;
      divider.style.height=`${lerp(24,16,t)}px`;
    }
    if(prebookBtn&&prebookIsLogin){
      const naturalW=getPrebookNaturalWidth();
      prebookBtn.style.display='inline-flex';
      prebookBtn.style.width=`${lerp(naturalW,34,t)}px`;
      prebookBtn.style.height=`${lerp(36,34,t)}px`;
      prebookBtn.style.paddingLeft=prebookBtn.style.paddingRight=`${lerp(16,0,t)}px`;
      prebookBtn.style.marginLeft=`${lerp(4,0,t)}px`;
      prebookBtn.style.marginRight='0';
      prebookBtn.style.minWidth='0';
      prebookBtn.style.flexShrink='0';
      prebookBtn.style.background=rgba([...AURORA,1],[...AURORA,0],t);
      prebookBtn.style.color=rgb(MIDNIGHT_DEEP,WHITE,t);
      prebookLabel.style.opacity=1-t;
      if(t>=0.5){
        prebookLabel.style.display='none';
      }else{
        prebookLabel.style.display='';
      }
      prebookIcon.style.opacity=t;
    }else if(prebookBtn){
      const naturalW=getPrebookNaturalWidth();
      const fadeT=Math.min(1,t/0.35);
      prebookBtn.style.opacity=1-fadeT;
      prebookBtn.style.width=`${Math.max(0,lerp(naturalW,0,t))}px`;
      prebookBtn.style.height='36px';
      prebookBtn.style.flexShrink='0';
      prebookBtn.style.borderRadius='999px';
      prebookBtn.style.paddingLeft=prebookBtn.style.paddingRight=`${lerp(16,0,t)}px`;
      prebookBtn.style.marginLeft=`${lerp(4,0,t)}px`;
      prebookBtn.style.marginRight='0';
      prebookBtn.style.pointerEvents=t>.2?'none':'auto';
      if(t>=0.35){
        prebookBtn.style.display='none';
      }else{
        prebookBtn.style.display='';
      }
    }
    if(menuBtn){
      menuBtn.style.opacity=t;
      menuBtn.style.transform=`scale(${lerp(.55,1,t)})`;
      menuBtn.style.borderColor=rgba([10,15,90,.16],[255,255,255,.3],t);
      menuBtn.style.pointerEvents=t>.5?'auto':'none';
      menuBtn.style.margin='0';
      menuBtn.style.padding='0';
      menuBtn.style.width=menuBtn.style.height=`${lerp(38,34,t)}px`;
      menuBtn.style.flexShrink='0';
      menuBtn.style.display='grid';
      menuSpans.forEach(sp=>sp.style.background=rgb(MIDNIGHT,WHITE,t));
    }
  }
  let targetT=0,currentT=0,rafId=null;
  function loop(){
    const factor=targetT<currentT?0.14:0.06;
    currentT+=(targetT-currentT)*factor;
    if(Math.abs(targetT-currentT)<0.0015) currentT=targetT;
    applyHeaderMorph(currentT);
    if(currentT!==targetT){ rafId=requestAnimationFrame(loop); } else { rafId=null; }
  }
  let isCondensed=false;
  function triggerIconSettle(){
    const els=[regionBtn,prebookBtn,menuBtn,...iconButtons].filter(Boolean);
    els.forEach(el=>{
      el.classList.remove('is-settling');
      void el.offsetWidth;
      el.classList.add('is-settling');
    });
    setTimeout(()=>els.forEach(el=>el.classList.remove('is-settling')),1850);
  }
  function requestUpdate(){
    if(window.innerWidth<=900){ clearMorph(); targetT=0; currentT=0; isCondensed=false; if(rafId){cancelAnimationFrame(rafId);rafId=null} return; }
    targetT=Math.min(1,Math.max(0,scrollY/10));
    if(targetT>=1&&!isCondensed){ isCondensed=true; triggerIconSettle(); if(typeof closeCategoryMenu==='function') closeCategoryMenu(); }
    else if(targetT<1&&isCondensed){ isCondensed=false; }
    if(!rafId) rafId=requestAnimationFrame(loop);
  }
  window.addEventListener('scroll',requestUpdate,{passive:true});
  window.addEventListener('resize',()=>{ prebookNaturalWidthCache=0; requestUpdate(); });
  requestUpdate();
  window.headerMorphUpdate=requestUpdate;
})();

function positionMobileMenu(){
  const header=$('[data-header]'), menu=$('[data-mobile-menu]');
  if(!header||!menu) return;
  const rect=header.getBoundingClientRect();
  menu.style.setProperty('--menu-top',`${Math.round(rect.bottom)+10}px`);
  menu.style.setProperty('--menu-right',`${Math.round(document.documentElement.clientWidth-rect.right)}px`);
}
function openMobileMenu(){
  positionMobileMenu();
  $('[data-mobile-menu]').classList.add('is-open');
  $('[data-mobile-menu]').setAttribute('aria-hidden','false');
  $('[data-menu-open]').classList.add('is-active');
  $('[data-header]').classList.add('is-menu-open');
  $('[data-scrim]').classList.add('is-visible');
  lock(true);
  if(window.headerMorphUpdate) window.headerMorphUpdate();
}
function closeMobileMenu(){
  $('[data-mobile-menu]').classList.remove('is-open');
  $('[data-mobile-menu]').setAttribute('aria-hidden','true');
  $('[data-menu-open]').classList.remove('is-active');
  $('[data-header]').classList.remove('is-menu-open');
  $('[data-scrim]').classList.remove('is-visible');
  lock(false);
  if(window.headerMorphUpdate) window.headerMorphUpdate();
}
if($('[data-menu-open]')) $('[data-menu-open]').onclick=()=>{$('[data-mobile-menu]').classList.contains('is-open')?closeMobileMenu():openMobileMenu()};
if($('[data-menu-close]')) $('[data-menu-close]').onclick=closeMobileMenu;
if($('[data-scrim]')) $('[data-scrim]').addEventListener('click',()=>{if($('[data-mobile-menu]') && $('[data-mobile-menu]').classList.contains('is-open'))closeMobileMenu()});
window.addEventListener('resize',()=>{if($('[data-mobile-menu]') && $('[data-mobile-menu]').classList.contains('is-open'))positionMobileMenu()});
// Email links: the mailto: still opens the visitor's mail app, but many desktops have none
// configured (the click then looks dead), so the address is also copied and a message shown.
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[href^="mailto:"]'); if(!a) return;
  const addr=decodeURIComponent((a.getAttribute('href')||'').replace(/^mailto:/i,'').split('?')[0]); if(!addr) return;
  try{
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(addr).then(()=>{ if($('[data-toast]')) toast(addr+' copied'); }).catch(()=>{});
    }
  }catch(err){}
});
$$('[data-social]').forEach(a=>a.addEventListener('click',e=>{if((a.getAttribute('href')||'#')!=='#')return;e.preventDefault();toast(`${a.dataset.social} coming soon`)}));
$$('[data-pdp-sound-more]').forEach(btn=>btn.addEventListener('click',e=>{e.preventDefault();toast('More options coming soon')}));

// --- PDP song card ---
// The song is chosen per product in the admin (Inventory -> Specs & Song). Title,
// artist, artwork and the Spotify link come with the product; the 30-second
// preview audio is looked up from the title + artist. No song -> card hidden.
(function initPdpSongCard() {
  const wrap = document.querySelector('[data-pdp-sound]');
  const audio = document.getElementById('pdp-spotify-audio');
  const playBtn = document.getElementById('pdp-spotify-play');
  if (!wrap || !audio || !playBtn) return;
  const playIcon = document.getElementById('pdp-spotify-play-icon');
  const pauseIcon = document.getElementById('pdp-spotify-pause-icon');
  const progressFill = document.getElementById('pdp-spotify-progress-fill');
  const progressTrack = document.getElementById('pdp-spotify-progress-track');
  const statusEl = document.getElementById('pdp-spotify-status');
  const artworkEl = document.getElementById('pdp-spotify-art');
  const titleEl = document.getElementById('pdp-spotify-title');
  const artistLink = document.getElementById('pdp-spotify-artist');
  const saveBtn = document.getElementById('pdp-spotify-save');

  let spotifyUrl = '';
  let previewUrl = '';
  let loadToken = 0;

  function resetUi() {
    audio.pause();
    audio.removeAttribute('src');
    previewUrl = '';
    if (progressFill) progressFill.style.width = '0%';
    if (playIcon) playIcon.style.display = 'block';
    if (pauseIcon) pauseIcon.style.display = 'none';
  }

  window.setPdpSong = function (song) {
    resetUi();
    if (!song || !song.url) { wrap.style.display = 'none'; return; }
    spotifyUrl = song.url;
    if (titleEl) titleEl.textContent = song.title || 'Spotify';
    if (artistLink) { artistLink.textContent = song.artist || ''; artistLink.href = spotifyUrl; }
    if (artworkEl) {
      if (song.artwork) { artworkEl.src = song.artwork; artworkEl.style.visibility = ''; }
      else artworkEl.style.visibility = 'hidden';
    }
    if (statusEl) statusEl.textContent = 'Tap play to listen';
    wrap.style.display = '';

    // 30-second preview audio — single tracks only (albums/playlists open Spotify).
    if (!/\/track\//.test(spotifyUrl)) return;
    const token = ++loadToken;
    const cleanTitle = String(song.title || '').split(' - ')[0].replace(/\s*\(.*?remaster.*?\)\s*/i, '').trim();
    const term = encodeURIComponent((cleanTitle + ' ' + (song.artist || '')).trim());
    fetch('https://itunes.apple.com/search?term=' + term + '&media=music&entity=song&limit=1')
      .then((r) => r.json())
      .then((d) => {
        const hit = d && d.results && d.results[0];
        if (token !== loadToken || !hit || !hit.previewUrl) return;
        previewUrl = hit.previewUrl;
        audio.src = previewUrl;
        if (statusEl) statusEl.textContent = '0:00 / 0:30 preview';
      })
      .catch(() => {});
  };

  function openSpotify() { if (spotifyUrl) window.open(spotifyUrl, '_blank', 'noopener'); }
  if (saveBtn) saveBtn.onclick = openSpotify;

  playBtn.onclick = () => {
    if (!previewUrl) { openSpotify(); return; }
    if (!audio.paused) { audio.pause(); return; }
    const p = audio.play();
    if (p && p.catch) p.catch(openSpotify);
  };

  if (progressTrack) {
    progressTrack.onclick = (e) => {
      if (!audio.duration) return;
      const rect = progressTrack.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      audio.currentTime = pct * audio.duration;
    };
  }
  audio.addEventListener('play', () => { if (playIcon) playIcon.style.display = 'none'; if (pauseIcon) pauseIcon.style.display = 'block'; });
  audio.addEventListener('pause', () => { if (playIcon) playIcon.style.display = 'block'; if (pauseIcon) pauseIcon.style.display = 'none'; });
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    if (progressFill) progressFill.style.width = (audio.currentTime / audio.duration) * 100 + '%';
    if (statusEl) statusEl.textContent = Math.floor(audio.currentTime) + 's / ' + Math.floor(audio.duration) + 's preview';
  });
  audio.addEventListener('ended', () => {
    if (progressFill) progressFill.style.width = '0%';
    if (playIcon) playIcon.style.display = 'block';
    if (pauseIcon) pauseIcon.style.display = 'none';
    if (statusEl) statusEl.textContent = '0:00 / 0:30 preview';
  });
})();
$$('.mobile-menu a').forEach(a=>a.onclick=()=>{$('[data-mobile-menu]').classList.remove('is-open');lock(false)});

if($('[data-matcher-group]')){
  $$('[data-matcher-group]').forEach(group=>$$('button',group).forEach(btn=>btn.onclick=()=>{$$('button',group).forEach(b=>b.classList.remove('is-active'));btn.classList.add('is-active');state.matcher[group.dataset.matcherGroup]=btn.dataset.value;recommend()}));
  if($('[data-match-open]')) $('[data-match-open]').onclick=e=>{const d=e.currentTarget.dataset; location.href=d.matchSlug?`product.html?slug=${encodeURIComponent(d.matchSlug)}`:`product.html?id=${d.matchId||'p1'}`;};
}

function applyShopCategoryFilter(category){
  const filterBtns=$$('[data-filter]');
  const productCards=$$('[data-product-card]');
  if(!filterBtns.length) return;
  const targetCategory=category||'all';
  filterBtns.forEach(btn=>btn.classList.toggle('is-active',btn.dataset.filter===targetCategory));
  productCards.forEach(card=>{
    const matches=targetCategory==='all'||card.dataset.category===targetCategory;
    card.classList.toggle('is-hidden',!matches);
  });
}

if($('[data-product-grid]')){
  $$('[data-filter]').forEach(btn=>btn.onclick=()=>{
    applyShopCategoryFilter(btn.dataset.filter);
    const url=new URL(location.href);
    if(btn.dataset.filter==='all') url.searchParams.delete('category');
    else url.searchParams.set('category',btn.dataset.filter);
    history.replaceState(null,'',url.toString());
  });
  if($('[data-sort]')) $('[data-sort]').onclick=()=>{const grid=$('[data-product-grid]');$$('[data-product-card]',grid).reverse().forEach(card=>grid.appendChild(card));toast('Product order reversed')};
  const initialCategory=new URLSearchParams(location.search).get('category');
  if(initialCategory) applyShopCategoryFilter(initialCategory);
}

document.addEventListener('click',e=>{
  const shopLink=e.target.closest('a[href*="shop.html?category="]');
  // Links marked data-nav-category (header dropdown / mobile menu) are global
  // navigation and must actually load shop.html, not be swallowed by the
  // in-page filter below.
  if(shopLink&&!shopLink.hasAttribute('data-nav-category')&&$('[data-product-grid]')){
    const url=new URL(shopLink.href,location.origin);
    const cat=url.searchParams.get('category');
    if(cat){
      e.preventDefault();
      applyShopCategoryFilter(cat);
      history.pushState(null,'',shopLink.href);
      window.scrollTo({top:0,behavior:'smooth'});
    }
  }
});

(function initCookieConsent(){
  const CONSENT_KEY='habane_cookie_consent';
  function getConsent(){
    try{ const raw=localStorage.getItem(CONSENT_KEY); return raw?JSON.parse(raw):null; }catch(e){ return null; }
  }
  function saveConsent(prefs){ localStorage.setItem(CONSENT_KEY,JSON.stringify(prefs)); }

  const card=document.createElement('aside');
  card.setAttribute('data-cookie-consent','');
  card.className='cookie-consent';
  card.innerHTML=`
    <div class="cookie-consent__panel" data-cookie-panel="main">
      <h3 class="cookie-consent__title">We value your privacy</h3>
      <p class="cookie-consent__text">We use cookies to ensure this website functions correctly. With your consent, we would also use optional cookies for convenience features and analytics. No analytics or marketing cookies are currently set on this site. If you are under 16, please ask a parent or legal guardian before consenting to optional cookies.</p>
      <div class="cookie-consent__links"><a href="privacy.html">Privacy Policy</a><span>|</span><a href="cookie-policy.html">Cookie Policy</a><span>|</span><a href="impressum.html">Imprint</a></div>
      <div class="cookie-consent__actions">
        <button type="button" class="cookie-consent__btn cookie-consent__btn--primary" data-cookie-action="accept-all">Accept all</button>
        <button type="button" class="cookie-consent__btn cookie-consent__btn--secondary" data-cookie-action="accept-necessary">Accept only necessary items</button>
        <button type="button" class="cookie-consent__btn cookie-consent__btn--text" data-cookie-action="open-settings">Adjust settings</button>
      </div>
    </div>
    <div class="cookie-consent__panel is-hidden" data-cookie-panel="settings">
      <h3 class="cookie-consent__title">Cookie settings</h3>
      <div class="cookie-toggle-row">
        <div class="cookie-toggle-row__head">
          <span class="cookie-toggle-row__label">Necessary</span>
          <label class="cookie-toggle is-locked"><input type="checkbox" checked disabled /><span class="cookie-toggle__track"><span class="cookie-toggle__thumb"></span></span></label>
        </div>
        <p class="cookie-toggle-row__desc">Required for cart, session and storing your consent choice. Cannot be disabled.</p>
      </div>
      <div class="cookie-toggle-row">
        <div class="cookie-toggle-row__head">
          <span class="cookie-toggle-row__label">Functional</span>
          <label class="cookie-toggle"><input type="checkbox" data-cookie-toggle="functional" /><span class="cookie-toggle__track"><span class="cookie-toggle__thumb"></span></span></label>
        </div>
        <p class="cookie-toggle-row__desc">Remembers convenience features like your product comparison list. Optional.</p>
      </div>
      <div class="cookie-toggle-row">
        <div class="cookie-toggle-row__head">
          <span class="cookie-toggle-row__label">Analytics</span>
          <label class="cookie-toggle"><input type="checkbox" data-cookie-toggle="analytics" /><span class="cookie-toggle__track"><span class="cookie-toggle__thumb"></span></span></label>
        </div>
        <p class="cookie-toggle-row__desc">Would help us understand site usage. No analytics cookies are currently set. Optional.</p>
      </div>
      <div class="cookie-toggle-row">
        <div class="cookie-toggle-row__head">
          <span class="cookie-toggle-row__label">Marketing</span>
          <label class="cookie-toggle"><input type="checkbox" data-cookie-toggle="marketing" /><span class="cookie-toggle__track"><span class="cookie-toggle__thumb"></span></span></label>
        </div>
        <p class="cookie-toggle-row__desc">Used for advertising and retargeting campaigns, if and when active. No marketing cookies are currently set.</p>
      </div>
      <div class="cookie-consent__actions">
        <button type="button" class="cookie-consent__btn cookie-consent__btn--primary" data-cookie-action="confirm-settings">Confirm my choices</button>
        <button type="button" class="cookie-consent__btn cookie-consent__btn--text" data-cookie-action="back">ΓåÉ Back</button>
      </div>
    </div>
  `;
  document.body.appendChild(card);

  function switchPanel(name){
    card.querySelectorAll('[data-cookie-panel]').forEach(p=>{
      p.classList.toggle('is-hidden',p.getAttribute('data-cookie-panel')!==name);
    });
  }
  const OPTIONAL_CATEGORIES=['functional','analytics','marketing'];
  function closeCard(){
    card.classList.remove('is-open');
  }
  function applyConsent(prefs){
    saveConsent(prefs);
    // Withdrawing a category must also remove what it stored, otherwise
    // revoking consent would leave the data in place (Art. 7(3) GDPR).
    if(!prefs.functional){
      try{ localStorage.removeItem('habane_compare'); }catch(e){}
    }
    // Hook point: only initialize the matching third-party script once its
    // category is true, e.g. if(prefs.analytics) loadGoogleAnalytics();
  }

  card.addEventListener('click',(e)=>{
    const btn=e.target.closest('[data-cookie-action]');
    if(!btn) return;
    const action=btn.dataset.cookieAction;
    if(action==='accept-all'){
      applyConsent({necessary:true,functional:true,analytics:true,marketing:true});
      closeCard();
      toast('All cookies accepted');
    } else if(action==='accept-necessary'){
      applyConsent({necessary:true,functional:false,analytics:false,marketing:false});
      closeCard();
      toast('Only necessary cookies active');
    } else if(action==='open-settings'){
      switchPanel('settings');
    } else if(action==='back'){
      switchPanel('main');
    } else if(action==='confirm-settings'){
      const prefs={necessary:true};
      OPTIONAL_CATEGORIES.forEach(cat=>{
        const input=card.querySelector(`[data-cookie-toggle="${cat}"]`);
        prefs[cat]=!!(input&&input.checked);
      });
      applyConsent(prefs);
      closeCard();
      toast('Cookie preferences saved');
    }
  });

  // Reflect the stored choice in the settings toggles so the panel opens
  // showing what is currently active rather than everything unchecked.
  function primeToggles(){
    const prefs=getConsent();
    OPTIONAL_CATEGORIES.forEach(cat=>{
      const input=card.querySelector(`[data-cookie-toggle="${cat}"]`);
      if(input) input.checked=!!(prefs&&prefs[cat]);
    });
  }

  /**
   * Reopen the banner so a visitor can change or withdraw consent at any time.
   * GDPR Art. 7(3) requires withdrawing consent to be as easy as giving it.
   */
  function openConsent(showSettings){
    primeToggles();
    switchPanel(showSettings?'settings':'main');
    card.classList.add('is-open');
  }
  window.habaneOpenCookieSettings=()=>openConsent(true);

  // Any element marked [data-cookie-settings] reopens the panel.
  document.addEventListener('click',(e)=>{
    const trigger=e.target.closest('[data-cookie-settings]');
    if(!trigger) return;
    e.preventDefault();
    openConsent(true);
  });

  if(!getConsent()){
    requestAnimationFrame(()=>card.classList.add('is-open'));
  }
})();

$$('[data-tab]').forEach(btn=>btn.onclick=()=>activateTab(btn.dataset.tab));
$$('[data-scene-option]').forEach(btn=>btn.onclick=()=>setScene(btn.dataset.sceneOption));
document.body.addEventListener('click',e=>{const btn=e.target.closest('.swatches button');if(!btn)return;$$('.swatches button').forEach(b=>b.classList.remove('is-active'));btn.classList.add('is-active')});
$$('[data-mood]').forEach(btn=>btn.onclick=()=>{state.playlistMood=btn.dataset.mood;renderPlaylist();if(state.audio.playing)startSynth(state.playlistMood)});
if($('[data-product-name]')){
  const qtyDec=$('[data-qty-dec]'),qtyInc=$('[data-qty-inc]'),qtyValueEl=$('[data-qty-value]'),addToBagBox=$('.add-to-bag-box');
  function refreshQty(){
    if(qtyValueEl) qtyValueEl.textContent=state.pdpQty;
  }
  function syncPdpCartState(){
    const item=state.cart.find(i=>i.id===state.activeProduct);
    if(item&&item.qty>0){
      state.pdpQty=item.qty;
      if(addToBagBox) addToBagBox.classList.add('is-added');
    }else{
      state.pdpQty=1;
      if(addToBagBox) addToBagBox.classList.remove('is-added');
    }
    refreshQty();
  }
  syncPdpCartState();
  if($('[data-dialog-add]')) $('[data-dialog-add]').onclick=()=>{
    addToCart(state.activeProduct,1);
    syncPdpCartState();
  };
  if(qtyDec) qtyDec.onclick=()=>{
    state.pdpQty--;
    if(state.pdpQty<=0){
      state.cart=state.cart.filter(i=>i.id!==state.activeProduct);
      updateCart();
      syncPdpCartState();
    }else{
      const item=state.cart.find(i=>i.id===state.activeProduct);
      if(item){ item.qty=state.pdpQty; updateCart(); }
      refreshQty();
    }
  };
  if(qtyInc) qtyInc.onclick=()=>{
    state.pdpQty++;
    const item=state.cart.find(i=>i.id===state.activeProduct);
    if(item){ item.qty=state.pdpQty; updateCart(); }
    refreshQty();
  };
  if($('[data-dialog-checkout]')) $('[data-dialog-checkout]').onclick=()=>{const lp=products[state.activeProduct]; if(lp){try{sessionStorage.setItem('habane_buynow',JSON.stringify({product_id:lp.id,quantity:state.pdpQty||1,name:lp.name,price:lp.price,image:lp.card_image,slug:lp.slug}));location.href='checkout.html?buynow=1';return}catch(e){}} addToCart(state.activeProduct);location.href='checkout.html'};
  if($('[data-passport-save]')) $('[data-passport-save]').onclick=()=>toast('Product passport saved to demo account');
}
// Exposed on window and re-callable: FAQ sections render dynamically from
// the API after this initial pass, so their accordion buttons need the
// same click binding applied again once that content lands.
function wireAccordionToggles(root){
  $$('[data-accordion-toggle]',root||document).forEach(toggle=>toggle.onclick=()=>{
    const panel=toggle.nextElementSibling;
    const open=toggle.getAttribute('aria-expanded')==='true';
    toggle.setAttribute('aria-expanded',String(!open));
    panel.style.maxHeight=open?'0px':panel.scrollHeight+'px';
  });
}
window.wireAccordionToggles=wireAccordionToggles;
wireAccordionToggles();

if($('[data-cart-open]')) $('[data-cart-open]').onclick=()=>openDrawer('cart');
if($('[data-cart-close]')) $('[data-cart-close]').onclick=closeDrawer;
if($('[data-compare-close]')) $('[data-compare-close]').onclick=closeDrawer;
if($('[data-scrim]')) $('[data-scrim]').onclick=closeDrawer;
if($('[data-checkout]')) $('[data-checkout]').onclick=()=>openCheckout();

if($('main') && 'IntersectionObserver' in window){
  const revealTargets=$$('main > section:not(.hero-carousel)');
  revealTargets.forEach(el=>el.classList.add('reveal'));
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){ entry.target.classList.add('is-revealed'); revealObserver.unobserve(entry.target); }
    });
  },{threshold:0,rootMargin:'0px 0px -4% 0px'});
  revealTargets.forEach(el=>revealObserver.observe(el));
}

if($('[data-search-open]')) $('[data-search-open]').onclick=openSearch;
if($('[data-search-close]')) $('[data-search-close]').onclick=closeSearch;
if($('[data-search-form]')) $('[data-search-form]').onsubmit=e=>{e.preventDefault();const term=$('#site-search').value.trim().toLowerCase();const matches=Object.values(products).filter(p=>`${p.name} ${p.subtitle} ${p.category} ${p.description}`.toLowerCase().includes(term));renderSearchResults(matches.length?matches:Object.values(products).slice(0,6))};
if($('#site-search')) $('#site-search').addEventListener('input',e=>{const term=e.target.value.trim().toLowerCase();renderSearchResults(Object.values(products).filter(p=>`${p.name} ${p.subtitle} ${p.category}`.toLowerCase().includes(term)))});

if($('[data-audio-toggle]')) $('[data-audio-toggle]').onclick=toggleAudio;
if($('[data-audio-close]')) $('[data-audio-close]').onclick=stopAudio;
initSpotifyPlayer();

document.addEventListener('click',e=>{
  const speakerBtn=e.target.closest('[data-footer-speaker]');
  if(speakerBtn){
    speakerBtn.classList.add('is-playing');
    speakerBtn.style.transform='scale(1.25)';
    playBrandChime(()=>{
      speakerBtn.classList.remove('is-playing');
      speakerBtn.style.transform='';
    });
  }
});
// "Join the movement" hero form — previously cosmetic only (reset the form
// and showed a static message with no API call at all). Now genuinely
// subscribes the email, and additionally registers for early access when
// that interest checkbox is ticked, both against the real backend.
if($('[data-newsletter-form]')) $('[data-newsletter-form]').onsubmit=e=>{
  e.preventDefault();
  const form=e.target;
  const statusEl=$('[data-newsletter-status]',form);
  const emailInput=$('#newsletter-email',form);
  const email=emailInput?emailInput.value.trim():'';
  if(!email || !window.habaneApi){ if(statusEl) statusEl.textContent='Please enter a valid email.'; return; }
  const wantsEarlyAccess=$$('input[name="interest"]',form).some(c=>c.value==='early'&&c.checked);
  if(statusEl) statusEl.textContent='Joining…';
  window.habaneApi.subscribeNewsletter({ email, consent_text:'I agree to receive HABÄNE updates.', source:'newsletter-hero' })
    .then(()=> wantsEarlyAccess ? window.habaneApi.registerEarlyAccess({ email, source:'newsletter-hero' }).catch(()=>{}) : null)
    .then(()=>{ if(statusEl) statusEl.textContent='You are inside the movement.'; form.reset(); })
    .catch(err=>{ if(statusEl) statusEl.textContent=(err && err.message) || 'Could not join right now.'; });
};

document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('[data-search-overlay]').classList.contains('is-open'))closeSearch();else if($('[data-cart-drawer]').classList.contains('is-open')||$('[data-compare-drawer]').classList.contains('is-open'))closeDrawer();else if($('[data-mobile-menu]').classList.contains('is-open'))closeMobileMenu()}});

if($$('[data-region]').length){
  const regionBtns=$$('[data-region]');
  let regionName='Germany';
  function setRegion(code,loc,applyFx){
    const cleanCode=(code||'DE').toUpperCase().replace(/[^A-Z]/g,'').slice(0,2)||'DE';
    window.__habaneCountry=cleanCode;
    try{ regionName=new Intl.DisplayNames([loc||'en'],{type:'region'}).of(cleanCode)||cleanCode; }catch(e){ regionName=cleanCode; }
    const flagSrc=`https://flagcdn.com/w40/${cleanCode.toLowerCase()}.png`;
    regionBtns.forEach(btn=>{
      const img=btn.querySelector('img');
      if(img){ img.src=flagSrc; img.alt=regionName; }
      else{ btn.innerHTML=`<img src="${flagSrc}" alt="${regionName}" width="20" height="15" style="border-radius:2px;object-fit:cover;display:block" onerror="this.onerror=null;this.style.display='none';this.parentElement.textContent='≡ƒîì';" />`; }
      btn.setAttribute('aria-label',`Shipping region: ${regionName}`);
    });
    $$('[data-menu-region]').forEach(el=>el.textContent=regionName);
  }
  const loc=navigator.language||'en-US';
  let fallbackCode=(loc.split('-')[1]||'DE').toUpperCase();
  if(!fallbackCode||fallbackCode.length!==2) fallbackCode='DE';
  setRegion(fallbackCode,loc);

  // The flag is detected automatically from the visitor's location, but clicking it lets
  // them pick a country instead; that choice is remembered (and can be reset to automatic).
  const REGION_KEY='habane_region';
  const REGION_CODES='DE AT CH FR NL BE IT ES PT IE LU PL CZ SK HU RO BG GR HR SI EE LV LT MT CY DK SE NO FI IS GB US CA MX BR AR CL AU NZ IN JP KR CN HK SG AE SA IL TR ZA EG NG'.split(' ');
  const readSaved=()=>{ try{ return localStorage.getItem(REGION_KEY); }catch(e){ return null; } };
  const writeSaved=code=>{ try{ if(code) localStorage.setItem(REGION_KEY,code); else localStorage.removeItem(REGION_KEY); }catch(e){} };

  function detectRegion(){
    fetch('https://get.geojs.io/v1/ip/geo.json',{signal:AbortSignal.timeout?AbortSignal.timeout(4000):undefined})
      .then(r=>r.ok?r.json():Promise.reject())
      .then(data=>{ if(data&&data.country_code&&!readSaved()) setRegion(data.country_code,loc,true); })
      .catch(()=>{ if(!readSaved()) setRegion('DE','de-DE',true); });
  }

  const saved=readSaved();
  if(saved) setRegion(saved,loc,true); else detectRegion();

  let picker=null;
  function buildPicker(){
    let names;
    try{ names=new Intl.DisplayNames([loc],{type:'region'}); }catch(e){ names={of:c=>c}; }
    const entries=REGION_CODES.map(c=>({code:c,name:names.of(c)||c})).sort((a,b)=>a.name.localeCompare(b.name));
    picker=document.createElement('div');
    picker.className='region-picker';
    picker.hidden=true;
    picker.innerHTML='<div class="region-picker__scrim" data-region-close></div>'
      +'<div class="region-picker__panel" role="dialog" aria-modal="true" aria-label="Choose your country">'
      +'<div class="region-picker__head"><strong>Shipping region</strong><button type="button" data-region-close aria-label="Close">×</button></div>'
      +'<input type="search" class="region-picker__search" placeholder="Search country" aria-label="Search country" />'
      +'<button type="button" class="region-picker__auto" data-region-auto>Detect automatically</button>'
      +'<ul class="region-picker__list"></ul></div>';
    const list=picker.querySelector('.region-picker__list');
    entries.forEach(e=>{
      const li=document.createElement('li'); const b=document.createElement('button'); b.type='button'; b.dataset.code=e.code;
      const img=document.createElement('img'); img.src='https://flagcdn.com/w40/'+e.code.toLowerCase()+'.png'; img.alt=''; img.width=20; img.height=15; img.loading='lazy';
      b.appendChild(img); b.appendChild(document.createTextNode(e.name)); li.appendChild(b); list.appendChild(li);
    });
    const search=picker.querySelector('.region-picker__search');
    search.addEventListener('input',()=>{
      const q=search.value.trim().toLowerCase();
      list.querySelectorAll('li').forEach(li=>{ li.hidden=!!q&&li.textContent.toLowerCase().indexOf(q)===-1; });
    });
    picker.addEventListener('click',e=>{
      if(e.target.closest('[data-region-close]')){ closePicker(); return; }
      if(e.target.closest('[data-region-auto]')){ writeSaved(null); detectRegion(); closePicker(); toast('Shipping region: detecting automatically'); return; }
      const b=e.target.closest('button[data-code]');
      if(b){ writeSaved(b.dataset.code); setRegion(b.dataset.code,loc,true); closePicker(); toast('Shipping region set to '+regionName); }
    });
    document.body.appendChild(picker);
  }
  function openPicker(){
    if(!picker) buildPicker();
    picker.hidden=false;
    const s=picker.querySelector('.region-picker__search'); s.value=''; s.dispatchEvent(new Event('input'));
    setTimeout(()=>s.focus(),0);
  }
  function closePicker(){ if(picker) picker.hidden=true; }
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') closePicker(); });
  regionBtns.forEach(btn=>btn.onclick=openPicker);
}
if($('[data-prebook]')){
  if($('[data-product-name]')) $('[data-prebook]').onclick=()=>{addToCart(state.activeProduct);openCheckout()};
  else $('[data-prebook]').onclick=()=>toast('Pre-booking opens soon ΓÇö join the movement to get notified.');
}

// The 3 slides in the HTML (and heroSlidesData below) are the no-JS/instant
// -paint fallback. If GET /api/v1/homepage returns real hero_slides, the DOM
// is rebuilt from that data (same elements/classes, just a different count
// and content) before the carousel logic below ever reads a single element
// — so whichever source wins, initHeroCarousel() always runs exactly once,
// against whatever is currently in the DOM.
function rebuildHeroSlidesDom(slides){
  const anchor=$('.hero-carousel__grid');
  const thumbsWrap=$('[data-hero-thumbs]');
  if(!anchor||!thumbsWrap) return false;
  $$('[data-hero-slide]').forEach(el=>el.remove());
  $$('[data-hero-thumb]').forEach(el=>el.remove());
  slides.forEach((s,i)=>{
    const slideEl=document.createElement('div');
    slideEl.className='hero-carousel__slide'+(i===0?' is-active':'');
    slideEl.setAttribute('data-hero-slide','');
    const img=document.createElement('img');
    img.src=window.habaneImageUrl?window.habaneImageUrl(s.image_url):s.image_url;
    img.alt='HABÄNE';
    img.loading=i===0?'eager':'lazy';
    slideEl.appendChild(img);
    anchor.parentNode.insertBefore(slideEl,anchor);

    const thumb=document.createElement('button');
    thumb.type='button';
    if(i===0) thumb.className='is-active';
    thumb.setAttribute('data-hero-thumb',String(i));
    thumb.setAttribute('aria-label','Show slide '+(i+1));
    const thumbImg=document.createElement('img');
    thumbImg.src=img.src; thumbImg.alt=''; thumbImg.loading='lazy';
    thumb.appendChild(thumbImg);
    thumbsWrap.appendChild(thumb);
  });
  return true;
}
function initHeroCarousel(heroSlidesData){
  const heroSlides=$$('[data-hero-slide]');
  const heroThumbs=$$('[data-hero-thumb]');
  const heroThumbsIndex=$('[data-hero-thumbs-index]');
  if(!heroSlides.length||heroSlides.length!==heroThumbs.length) return;
  let heroIndex=0,heroTimer,heroFadeTimer;
  function replayHeroReveal(){
    const content=$('.hero-carousel__content'); if(!content) return;
    content.classList.remove('is-revealed');
    void content.offsetWidth;
    content.classList.add('is-revealed');
  }
  function showHero(i,skipSlideAnim){
    const prevSlide=heroSlides[heroIndex];
    heroThumbs[heroIndex].classList.remove('is-active');
    heroIndex=(i+heroSlides.length)%heroSlides.length;
    const nextSlide=heroSlides[heroIndex];
    heroThumbs[heroIndex].classList.add('is-active');
    if(heroThumbsIndex){
      heroThumbsIndex.textContent=String(heroIndex+1).padStart(2,'0');
      heroThumbsIndex.classList.remove('is-changing');
      void heroThumbsIndex.offsetWidth;
      heroThumbsIndex.classList.add('is-changing');
    }
    const d=heroSlidesData[heroIndex];
    $('[data-hero-eyebrow]').textContent=d.eyebrow;
    $('[data-hero-heading]').innerHTML=d.heading;
    $('[data-hero-sub]').textContent=d.sub;
    if(!skipSlideAnim) replayHeroReveal();
    if(prevSlide!==nextSlide){
      if(skipSlideAnim){
        clearTimeout(heroFadeTimer);
        heroSlides.forEach(s=>{s.style.transition='none';s.style.opacity='';s.style.zIndex=''});
        nextSlide.style.transform='translateX(0)';
        nextSlide.style.opacity='0';
        nextSlide.style.zIndex='2';
        prevSlide.style.zIndex='1';
        void nextSlide.offsetWidth;
        nextSlide.style.transition='opacity .4s ease';
        nextSlide.style.opacity='1';
        prevSlide.classList.remove('is-active');
        heroFadeTimer=setTimeout(()=>{
          nextSlide.classList.add('is-active');
          heroSlides.forEach(s=>{s.style.transition='';s.style.transform='';s.style.opacity='';s.style.zIndex=''});
        },420);
      } else {
        prevSlide.classList.remove('is-active');
        prevSlide.classList.add('is-leaving');
        nextSlide.classList.add('is-active');
        setTimeout(()=>prevSlide.classList.remove('is-leaving'),1050);
      }
    }
  }
  function nextHero(){showHero(heroIndex+1)}
  function restartHeroTimer(){clearInterval(heroTimer);heroTimer=setInterval(nextHero,6000)}
  heroThumbs.forEach((thumb,i)=>{
    thumb.onclick=()=>{showHero(i);restartHeroTimer()};
    thumb.addEventListener('mouseenter',()=>{clearInterval(heroTimer);showHero(i,true)});
    thumb.addEventListener('focus',()=>{clearInterval(heroTimer);showHero(i,true)});
  });
  const heroThumbsWrap=$('[data-hero-thumbs]');
  if(heroThumbsWrap){
    heroThumbsWrap.addEventListener('mouseleave',restartHeroTimer);
    heroThumbsWrap.addEventListener('focusout',restartHeroTimer);
  }
  const initialImg=heroSlides[heroIndex]&&$('img',heroSlides[heroIndex]);
  if(initialImg&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    initialImg.classList.add('is-intro');
    setTimeout(replayHeroReveal,850);
  } else {
    replayHeroReveal();
  }
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) restartHeroTimer();
}
// Shared by the hero carousel, the homepage reviews count and the featured-
// products grid below — one fetch, three consumers, instead of three
// separate round trips to the same endpoint.
window._homepageDataPromise = (window.habaneApi && window.habaneApi.getHomepage)
  ? window.habaneApi.getHomepage().catch(()=>null)
  : Promise.resolve(null);

// --- Visitor insights: time on page + scroll depth ---------------------------------
// Only for visitors who accepted "Analytics" in the cookie banner. One visit = one page
// load; chunks of time are sent when the page is hidden/left and summed server-side.
(function trackPageVisit(){
  if(!habaneHasConsent('analytics')) return;
  const api=window.habaneApi;
  if(!api||!api.trackPageVisit||!window.habaneSession) return;
  const file=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  const TYPES={'index.html':'home','shop.html':'shop','product.html':'product','checkout.html':'checkout','checkout-success.html':'checkout','blog.html':'journal','blog-post.html':'journal'};
  const pageType=TYPES[file]||'info';
  const visitId=Math.random().toString(36).slice(2)+Date.now().toString(36);
  const ua=navigator.userAgent||'';
  const device=/iPad|Tablet/i.test(ua)?'tablet':/Mobi|Android|iPhone/i.test(ua)?'mobile':'desktop';
  let shownAt=document.visibilityState==='visible'?Date.now():0, accMs=0, sentMs=0, maxScroll=0, sentOnce=false;
  function scrollPct(){
    const el=document.documentElement, total=el.scrollHeight-window.innerHeight;
    if(total<=0) return 100;
    return Math.min(100,Math.round((window.scrollY/total)*100));
  }
  window.addEventListener('scroll',()=>{ maxScroll=Math.max(maxScroll,scrollPct()); },{passive:true});
  function flush(){
    if(shownAt){ accMs+=Date.now()-shownAt; shownAt=0; }
    const deltaSec=Math.round((accMs-sentMs)/1000);
    if(sentOnce&&deltaSec<1) return;
    sentMs+=deltaSec*1000; sentOnce=true;
    api.trackPageVisit({
      visit_id:visitId, session_id:window.habaneSession.id(), page_type:pageType, path:'/'+file,
      product_id:pageType==='product'?(state.currentProductId||null):null,
      seconds:deltaSec, max_scroll:Math.max(maxScroll,scrollPct()),
      referrer:document.referrer||null, device, country_code:window.__habaneCountry||null
    });
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='hidden') flush(); else shownAt=Date.now();
  });
  window.addEventListener('pagehide',flush);
})();

// --- Find Your Object: the questions, answers and recommendation rules are managed in the
// admin (Content -> Find Your Object). With no saved config the page keeps its built-in questions.
function buildMatcherFromConfig(cfg){
  const steps=document.querySelector('.matcher__steps');
  const questions=(cfg&&cfg.questions)||[];
  if(!steps||!Array.isArray(questions)||!questions.length) return false;
  // Older saved shape: { duration:{title,options:{short:'..'}}, ... }
  const list=questions.map?questions:[];
  const setLast=(el,text)=>{ const n=el&&el.lastChild; if(n&&n.nodeType===3) n.textContent=text; };
  const existing={};
  $$('[data-matcher-group]',steps).forEach(g=>{ existing[g.dataset.matcherGroup]=g; });
  const template=Object.values(existing)[0];
  if(!template) return false;
  const used={};
  list.forEach((q,idx)=>{
    let group=existing[q.id];
    if(!group){
      group=template.cloneNode(true);
      group.dataset.matcherGroup=q.id;
      group.querySelectorAll('svg').forEach(x=>x.remove());
      steps.appendChild(group);
    }
    used[q.id]=true;
    setLast(group.querySelector('.matcher__legend'),q.title||'');
    const num=group.querySelector('legend > span'); if(num) num.textContent=String(idx+1).padStart(2,'0');
    const btnTemplate=group.querySelector('button[data-value]');
    const current=[...group.querySelectorAll('button[data-value]')];
    (q.options||[]).forEach(o=>{
      let b=group.querySelector('button[data-value="'+o.value+'"]');
      if(!b){
        b=btnTemplate.cloneNode(true);
        b.querySelectorAll('svg').forEach(x=>x.remove());
        b.dataset.value=o.value; b.classList.remove('is-active');
        group.appendChild(b);
      }
      setLast(b,o.label||'');
    });
    current.forEach(b=>{ if(!(q.options||[]).some(o=>o.value===b.dataset.value)) b.remove(); });
    (q.options||[]).forEach(o=>group.appendChild(group.querySelector('button[data-value="'+o.value+'"]')));
    if(!group.querySelector('button.is-active')){ const f=group.querySelector('button[data-value]'); if(f) f.classList.add('is-active'); }
  });
  Object.keys(existing).forEach(id=>{ if(!used[id]) existing[id].remove(); });
  list.forEach(q=>{ const g=steps.querySelector('[data-matcher-group="'+q.id+'"]'); if(g) steps.appendChild(g); });
  // answers state + click handling for every question (old and new)
  state.matcher={};
  $$('[data-matcher-group]',steps).forEach(group=>{
    const act=group.querySelector('button.is-active'); state.matcher[group.dataset.matcherGroup]=act?act.dataset.value:'';
    $$('button',group).forEach(btn=>btn.onclick=()=>{
      $$('button',group).forEach(b=>b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.matcher[group.dataset.matcherGroup]=btn.dataset.value;
      recommend();
    });
  });
  return true;
}
if($('[data-matcher-group]')){
  window._homepageDataPromise.then(hp=>{
    const cfg=hp&&hp.matcher;
    if(!cfg||!Array.isArray(cfg.questions)) return;
    if(!buildMatcherFromConfig(cfg)) return;
    state.matcherCfg=cfg;
    if(window.habaneApi&&window.habaneApi.getProducts&&((cfg.rules||[]).length||cfg.default_product_id)){
      window.habaneApi.getProducts({limit:100}).then(r=>{ state.matcherProducts=(r&&r.items)||[]; recommend(); }).catch(()=>{});
    }
  }).catch(()=>{});
}

if($('[data-hero-carousel]')){
  const defaultHeroSlidesData=[
    {eyebrow:'01 / SIGNATURE CARRY',heading:'Travel<br><em>Intelligently.</em>',sub:'Fifteen objects engineered as one coherent movement system.'},
    {eyebrow:'02 / CITY TO CITY',heading:'Travel<br><em>Intelligently.</em>',sub:'Water-repellent canvas, vault-grade hardware, lifetime service paths.'},
    {eyebrow:'03 / DEPARTURE READY',heading:'Travel<br><em>Intelligently.</em>',sub:'Modular systems that adapt from a weekend to a full departure.'}
  ];
  function startDefaultHero(){ initHeroCarousel(defaultHeroSlidesData); }
  window._homepageDataPromise.then(r=>{
    const slides=(r&&r.hero_slides)||[];
    if(slides.length && rebuildHeroSlidesDom(slides)){
      initHeroCarousel(slides.map(s=>({eyebrow:s.eyebrow||'',heading:s.heading||'',sub:s.sub||''})));
    } else {
      startDefaultHero();
    }
  }).catch(startDefaultHero);
}

// --- Smooth scroll (Lenis ΓÇö the same engine veonn.framer.website runs) ---
// Native-scroll-based (calls window.scrollTo under the hood), so
// position:sticky, anchor links and the IntersectionObserver reveal below
// all keep working untouched. Off for touch (native momentum is already
// great) and prefers-reduced-motion.
if(window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches && !matchMedia('(pointer: coarse)').matches){
  lenisInstance=new Lenis({
    duration:1.2,
    easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),
    wheelMultiplier:1,
    autoRaf:true
  });
  $$('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href=a.getAttribute('href');
      if(href.length<2) return;
      const target=$(href);
      if(!target) return;
      e.preventDefault();
      lenisInstance.scrollTo(target,{offset:-parseFloat(getComputedStyle(target).scrollMarginTop||0)});
    });
  });
}

// --- Guest checkout (no account required) ---
function ensureCheckoutModal(){
  if($('[data-checkout-modal]')) return;
  document.body.insertAdjacentHTML('beforeend',`
    <div class="checkout-modal" data-checkout-modal aria-hidden="true">
      <div class="checkout-modal__scrim" data-checkout-close></div>
      <div class="checkout-modal__card" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Guest checkout">
        <button type="button" class="checkout-modal__close" data-checkout-close aria-label="Close checkout">├ù</button>
        <div data-checkout-step="form">
          <p class="checkout-modal__eyebrow">GUEST CHECKOUT ┬╖ NO ACCOUNT NEEDED</p>
          <h3>Complete your order</h3>
          <div class="checkout-modal__summary" data-checkout-summary></div>
          <form data-checkout-form>
            <label>Full name<input type="text" name="name" required /></label>
            <label>Email<input type="email" name="email" required /></label>
            <label>Shipping address<input type="text" name="address" required /></label>
            <div class="checkout-modal__row">
              <label>City<input type="text" name="city" required /></label>
              <label>Postal code<input type="text" name="postcode" required /></label>
            </div>
            <p class="checkout-modal__note" style="margin-bottom: 8px;">Total price includes applicable VAT. Shipping costs are calculated based on your delivery method.</p>
            <button type="submit" class="button button--primary checkout-modal__submit" data-checkout-submit>zahlungspflichtig bestellen <span data-checkout-total></span></button>
            <p class="checkout-modal__note">No account required. SECURE PAYMENT VIA STRIPE.</p>
          </form>
        </div>
        <div data-checkout-step="success" hidden>
          <p class="checkout-modal__eyebrow">ORDER CONFIRMED</p>
          <h3>You're on the move.</h3>
          <p class="checkout-modal__confirm">A confirmation has been sent to <b data-checkout-email></b>. Order <b data-checkout-order-id></b>.</p>
          <button type="button" class="button button--primary" data-checkout-done>Continue browsing</button>
        </div>
      </div>
    </div>`);
  const modal=$('[data-checkout-modal]');
  $$('[data-checkout-close]',modal).forEach(el=>el.onclick=closeCheckout);
  $('[data-checkout-form]',modal).addEventListener('submit',e=>{
    e.preventDefault();
    if(!state.cart.length) return;
    const email=e.target.email.value;
    $('[data-checkout-email]',modal).textContent=email;
    $('[data-checkout-order-id]',modal).textContent='HB-'+Math.random().toString(36).slice(2,8).toUpperCase();
    modal.querySelector('[data-checkout-step="form"]').hidden=true;
    modal.querySelector('[data-checkout-step="success"]').hidden=false;
    state.cart=[]; updateCart();
    e.target.reset();
  });
  $('[data-checkout-done]',modal).onclick=closeCheckout;
}
function openCheckout(){
  ensureCheckoutModal();
  const modal=$('[data-checkout-modal]');
  const subtotal=state.cart.reduce((a,b)=>a+products[b.id].price*b.qty,0);
  const summary=$('[data-checkout-summary]',modal), submit=$('[data-checkout-submit]',modal);
  if(!state.cart.length){
    summary.innerHTML='<p class="checkout-modal__empty">Your bag is empty ΓÇö add an object before checking out.</p>';
    submit.disabled=true;
  } else {
    summary.innerHTML=state.cart.map(i=>`<div class="checkout-modal__line"><span>${products[i.id].name} ├ù ${i.qty}</span><b>${money(products[i.id].price*i.qty)}</b></div>`).join('');
    submit.disabled=false;
  }
  $('[data-checkout-total]',modal).textContent=`ΓÇö ${money(subtotal)}`;
  modal.querySelector('[data-checkout-step="form"]').hidden=false;
  modal.querySelector('[data-checkout-step="success"]').hidden=true;
  closeDrawer();
  modal.classList.add('is-open'); modal.setAttribute('aria-hidden','false'); lock(true);
}
function closeCheckout(){
  const modal=$('[data-checkout-modal]'); if(!modal) return;
  modal.classList.remove('is-open'); modal.setAttribute('aria-hidden','true'); lock(false);
}


// --- Trusted Origin Scrolling Ribbon (Placed Above Footer) ---
(function initOriginRibbon(){
  if(document.querySelector('.origin-ribbon')) return;
  const footer=document.querySelector('.site-footer, footer');
  if(!footer) return;
  const ribbonHTML=`
  <section class="origin-ribbon" aria-label="Trusted Origin">
    <div class="origin-ribbon__header">
      <span class="origin-ribbon__line"></span>
      <h4 class="origin-ribbon__title">TRUSTED ORIGIN. BUILT WITH PURPOSE.</h4>
      <span class="origin-ribbon__line"></span>
    </div>
    <div class="origin-ribbon__track-wrap">
      <div class="origin-ribbon__track">
        <div class="origin-badge">
          <span class="origin-badge__head">DEVELOPED AT</span>
          <div class="origin-badge__content">
            <svg class="origin-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M20 5L35 31H5L20 5Z"/><path d="M20 12L29 27H11L20 12Z"/><circle cx="20" cy="21" r="2.5" fill="currentColor"/></svg>
            <div class="origin-badge__text">
              <strong>TH OWL</strong>
              <small>Lemgo, Germany</small>
            </div>
          </div>
        </div>
        <div class="origin-divider"></div>

        <div class="origin-badge">
          <span class="origin-badge__head">ALUMNI OF</span>
          <div class="origin-badge__content">
            <svg class="origin-icon" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="4" fill="#ffffff"/><path d="M10 30L30 10M30 10H16M30 10V24" stroke="#060935" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 10L19 19" stroke="#060935" stroke-width="3.5" stroke-linecap="round"/></svg>
            <div class="origin-badge__text">
              <strong>THE MIGRANT ACCELERATOR</strong>
              <small>TMA Alumni</small>
            </div>
          </div>
        </div>
        <div class="origin-divider"></div>

        <div class="origin-badge">
          <span class="origin-badge__head">&nbsp;</span>
          <div class="origin-badge__content">
            <svg class="origin-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14C10 8 15 6 20 10C25 6 30 8 30 14C30 26 26 34 20 34C14 34 10 26 10 14Z" stroke-linecap="round"/><circle cx="15.5" cy="16" r="3.5"/><circle cx="24.5" cy="16" r="3.5"/><circle cx="15.5" cy="16" r="1.2" fill="currentColor"/><circle cx="24.5" cy="16" r="1.2" fill="currentColor"/><path d="M18.5 20L20 22.5L21.5 20" stroke-linecap="round"/></svg>
            <div class="origin-badge__text">
              <strong>TH OWL ORIGINS</strong>
              <small>Innovation Network</small>
            </div>
          </div>
        </div>
        <div class="origin-divider"></div>

        <div class="origin-badge">
          <span class="origin-badge__head">DEVELOPED IN</span>
          <div class="origin-badge__content">
            <svg class="origin-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="20" cy="20" r="18"/><path d="M13 28V20L20 13L27 20V28H13Z"/><path d="M20 13V9M17 9H23"/><path d="M17 28V23H23V28"/><circle cx="20" cy="18" r="2"/></svg>
            <div class="origin-badge__text">
              <strong>LEMGO</strong>
              <small>North Rhine-Westphalia</small>
            </div>
          </div>
        </div>
        <div class="origin-divider"></div>

        <div class="origin-badge">
          <span class="origin-badge__head">DESIGNED IN</span>
          <div class="origin-badge__content">
            <svg class="origin-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M18 6L22 4L26 5L28 8L26 11L30 13L32 17L30 21L34 25L32 29L28 32L26 36L22 35L19 32L15 34L12 30L14 26L10 24L8 20L11 16L9 12L13 9L15 11L18 6Z"/></svg>
            <div class="origin-badge__text">
              <strong>GERMANY</strong>
              <small>HAB├äNE Studio</small>
            </div>
          </div>
        </div>
        <div class="origin-divider"></div>

        <div class="origin-badge">
          <span class="origin-badge__head">DEVELOPED AT</span>
          <div class="origin-badge__content">
            <svg class="origin-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M20 5L35 31H5L20 5Z"/><path d="M20 12L29 27H11L20 12Z"/><circle cx="20" cy="21" r="2.5" fill="currentColor"/></svg>
            <div class="origin-badge__text">
              <strong>TH OWL</strong>
              <small>Lemgo, Germany</small>
            </div>
          </div>
        </div>
        <div class="origin-divider"></div>

        <div class="origin-badge">
          <span class="origin-badge__head">ALUMNI OF</span>
          <div class="origin-badge__content">
            <svg class="origin-icon" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="4" fill="#ffffff"/><path d="M10 30L30 10M30 10H16M30 10V24" stroke="#060935" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 10L19 19" stroke="#060935" stroke-width="3.5" stroke-linecap="round"/></svg>
            <div class="origin-badge__text">
              <strong>THE MIGRANT ACCELERATOR</strong>
              <small>TMA Alumni</small>
            </div>
          </div>
        </div>
        <div class="origin-divider"></div>

        <div class="origin-badge">
          <span class="origin-badge__head">&nbsp;</span>
          <div class="origin-badge__content">
            <svg class="origin-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14C10 8 15 6 20 10C25 6 30 8 30 14C30 26 26 34 20 34C14 34 10 26 10 14Z" stroke-linecap="round"/><circle cx="15.5" cy="16" r="3.5"/><circle cx="24.5" cy="16" r="3.5"/><circle cx="15.5" cy="16" r="1.2" fill="currentColor"/><circle cx="24.5" cy="16" r="1.2" fill="currentColor"/><path d="M18.5 20L20 22.5L21.5 20" stroke-linecap="round"/></svg>
            <div class="origin-badge__text">
              <strong>TH OWL ORIGINS</strong>
              <small>Innovation Network</small>
            </div>
          </div>
        </div>
        <div class="origin-divider"></div>

        <div class="origin-badge">
          <span class="origin-badge__head">DEVELOPED IN</span>
          <div class="origin-badge__content">
            <svg class="origin-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="20" cy="20" r="18"/><path d="M13 28V20L20 13L27 20V28H13Z"/><path d="M20 13V9M17 9H23"/><path d="M17 28V23H23V28"/><circle cx="20" cy="18" r="2"/></svg>
            <div class="origin-badge__text">
              <strong>LEMGO</strong>
              <small>North Rhine-Westphalia</small>
            </div>
          </div>
        </div>
        <div class="origin-divider"></div>

        <div class="origin-badge">
          <span class="origin-badge__head">DESIGNED IN</span>
          <div class="origin-badge__content">
            <svg class="origin-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M18 6L22 4L26 5L28 8L26 11L30 13L32 17L30 21L34 25L32 29L28 32L26 36L22 35L19 32L15 34L12 30L14 26L10 24L8 20L11 16L9 12L13 9L15 11L18 6Z"/></svg>
            <div class="origin-badge__text">
              <strong>GERMANY</strong>
              <small>HAB├äNE Studio</small>
            </div>
          </div>
        </div>
        <div class="origin-divider"></div>
      </div>
    </div>
  </section>`;
  footer.insertAdjacentHTML('beforebegin',ribbonHTML);
})();



// --- Category quick-menu (beside login) ---
function ensureCategoryMenu(){
  if($('[data-category-menu]')) return $('[data-category-menu]');
  document.body.insertAdjacentHTML('beforeend',`
    <div class="category-menu" data-category-menu aria-hidden="true">
      <a href="shop.html?category=luggage" class="category-menu__link" data-nav-category>Luggage <i>ΓåÆ</i></a>
      <a href="shop.html?category=carry" class="category-menu__link" data-nav-category>Carry <i>ΓåÆ</i></a>
      <a href="shop.html?category=system" class="category-menu__link" data-nav-category>System <i>ΓåÆ</i></a>
      <a href="shop.html?category=accessory" class="category-menu__link" data-nav-category>Accessories <i>ΓåÆ</i></a>
      <button type="button" class="category-menu__join" data-join-open>Join community <span>ΓåÆ</span></button>
    </div>`);
  return $('[data-category-menu]');
}
function positionCategoryMenu(btn,menu){
  const header=$('[data-header]');
  const b=btn.getBoundingClientRect();
  // Start the panel ABOVE the navbar's bottom edge so its top slides behind the
  // bar (the panel sits at a lower z-index). That hides the seam and the header's
  // rounded corners, making the panel look like it grows out of the navbar.
  const h=header?header.getBoundingClientRect():b;
  // Overlap the bar's bottom edge by 1px so subpixel rounding can never leave a
  // hairline gap between the two surfaces.
  menu.style.setProperty('--cm-top',`${Math.round(h.bottom)-1}px`);
  // Align the panel's right edge flush with the navbar's, clamped within the bar.
  const mw=menu.offsetWidth||180;
  let left=b.left+b.width/2-mw/2;
  left=Math.max(h.left,Math.min(left,h.right-mw));
  menu.style.setProperty('--cm-left',`${Math.round(left)}px`);
}
function positionCategoryMenuOnResize(){
  const menu=$('[data-category-menu]'), btn=$('[data-category-menu-open]');
  if(menu&&btn&&menu.classList.contains('is-open')) positionCategoryMenu(btn,menu);
}
function closeCategoryMenu(){
  const menu=$('[data-category-menu]');
  const header=$('[data-header]');
  if(header) header.classList.remove('is-category-open');
  if(!menu) return;
  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden','true');
}
$$('[data-category-menu-open]').forEach(btn=>btn.addEventListener('click',e=>{
  e.stopPropagation();
  const menu=ensureCategoryMenu();
  const willOpen=!menu.classList.contains('is-open');
  closeCategoryMenu();
  if(willOpen){
    positionCategoryMenu(btn,menu);
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden','false');
    const header=$('[data-header]');
    if(header) header.classList.add('is-category-open');
  }
}));
document.addEventListener('click',e=>{
  // Choosing a category closes the panel and lets the link navigate.
  if(e.target.closest('[data-category-menu] a')) { closeCategoryMenu(); return; }
  if(!e.target.closest('[data-category-menu]') && !e.target.closest('[data-category-menu-open]')) closeCategoryMenu();
});
window.addEventListener('resize',()=>{
  const menu=$('[data-category-menu]');
  const btn=$('[data-category-menu-open]');
  if(menu && btn && menu.classList.contains('is-open')) positionCategoryMenu(btn,menu);
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeCategoryMenu(); });

// --- Join community + downloadable membership passport ---
function renderPassport(canvas,{name,email,country}){
  const ctx=canvas.getContext('2d');
  const W=canvas.width,H=canvas.height;
  ctx.clearRect(0,0,W,H);
  const grad=ctx.createLinearGradient(0,0,W,H);
  grad.addColorStop(0,'#0A0F5A');
  grad.addColorStop(1,'#060935');
  ctx.fillStyle=grad;
  ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='rgba(255,255,255,.25)';
  ctx.lineWidth=2;
  ctx.strokeRect(16,16,W-32,H-32);
  ctx.fillStyle='#36D8FF';
  ctx.font='700 22px Arial';
  ctx.fillText('HAB├äNE', 48, 66);
  ctx.fillStyle='rgba(255,255,255,.55)';
  ctx.font='400 12px Arial';
  ctx.fillText('MOVEMENT PASSPORT', 48, 88);
  ctx.strokeStyle='rgba(255,255,255,.18)';
  ctx.beginPath();ctx.moveTo(48,110);ctx.lineTo(W-48,110);ctx.stroke();
  const memberId='HB-'+Math.random().toString(36).slice(2,8).toUpperCase();
  const issueDate=new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
  function field(label,value,y){
    ctx.fillStyle='rgba(255,255,255,.45)';
    ctx.font='700 10px Arial';
    ctx.fillText(label.toUpperCase(), 48, y);
    ctx.fillStyle='#fff';
    ctx.font='600 22px Arial';
    ctx.fillText(value||'ΓÇö', 48, y+28);
  }
  field('Member name', name, 165);
  field('Member ID', memberId, 235);
  field('Country', country, 305);
  field('Issued', issueDate, 375);
  ctx.fillStyle='rgba(255,255,255,.4)';
  ctx.font='400 11px Arial';
  ctx.fillText(email||'', 48, H-40);
  ctx.textAlign='right';
  ctx.fillText('habane.de', W-48, H-40);
  ctx.textAlign='left';
}
function ensureJoinModal(){
  if($('[data-join-modal]')) return;
  document.body.insertAdjacentHTML('beforeend',`
    <div class="join-modal" data-join-modal aria-hidden="true">
      <div class="join-modal__scrim" data-join-close></div>
      <div class="join-modal__card" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Join the HAB├äNE community">
        <button type="button" class="join-modal__close" data-join-close aria-label="Close">├ù</button>
        <div data-join-panel="form">
          <p class="join-modal__eyebrow">HAB├äNE COMMUNITY</p>
          <h3>Join the movement</h3>
          <form data-join-form>
            <label>Full name<input type="text" name="name" required /></label>
            <label>Email<input type="email" name="email" required /></label>
            <label>Country<input type="text" name="country" required /></label>
            <button type="submit" class="button button--primary join-modal__submit">Generate my passport</button>
          </form>
        </div>
        <div data-join-panel="passport" class="is-hidden">
          <p class="join-modal__eyebrow">WELCOME TO HAB├äNE</p>
          <h3>Your passport is ready</h3>
          <canvas data-passport-canvas width="900" height="560"></canvas>
          <div class="join-modal__passport-actions">
            <button type="button" class="button button--primary join-modal__submit" data-passport-download>Download passport</button>
            <button type="button" class="login-modal__guest" data-join-done>Done <span>Γåù</span></button>
          </div>
        </div>
      </div>
    </div>`);
  const modal=$('[data-join-modal]');
  $$('[data-join-close]',modal).forEach(el=>el.onclick=closeJoin);
  $('[data-join-form]',modal).addEventListener('submit',e=>{
    e.preventDefault();
    const data=new FormData(e.target);
    const details={name:(data.get('name')||'').trim(),email:(data.get('email')||'').trim(),country:(data.get('country')||'').trim()};
    renderPassport($('[data-passport-canvas]',modal),details);
    $('[data-join-panel="form"]',modal).classList.add('is-hidden');
    $('[data-join-panel="passport"]',modal).classList.remove('is-hidden');
  });
  $('[data-passport-download]',modal).onclick=()=>{
    const canvas=$('[data-passport-canvas]',modal);
    const link=document.createElement('a');
    link.download='habane-passport.png';
    link.href=canvas.toDataURL('image/png');
    link.click();
    toast('Passport downloaded');
  };
  $('[data-join-done]',modal).onclick=closeJoin;
}
function openJoin(){
  ensureJoinModal();
  closeCategoryMenu();
  const modal=$('[data-join-modal]');
  $('[data-join-panel="form"]',modal).classList.remove('is-hidden');
  $('[data-join-panel="passport"]',modal).classList.add('is-hidden');
  $('[data-join-form]',modal).reset();
  modal.classList.add('is-open'); modal.setAttribute('aria-hidden','false'); lock(true);
}
function closeJoin(){
  const modal=$('[data-join-modal]'); if(!modal) return;
  modal.classList.remove('is-open'); modal.setAttribute('aria-hidden','true'); lock(false);
}
document.addEventListener('click',e=>{
  const trigger=e.target.closest('[data-join-open]');
  if(trigger){ e.preventDefault(); openJoin(); }
});


/* ═══════════════════════════════════════════════════════════════════════
   HABÄNE — Backend Integration Layer
   Connects the static frontend to the Ember Commerce REST API (api.js).
   Requires: assets/api.js loaded BEFORE assets/app.js
═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (typeof window.habaneApi === 'undefined') {
    console.warn('[HABÄNE] api.js not loaded — backend features disabled.');
    return;
  }
  var api  = window.habaneApi;
  var cart = window.habaneCart;
  var auth = window.habaneAuth;
  var fmt  = window.habaneFormatPrice;

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  function bestImage(p) {
    // card_image/images[] may be a bucket-relative path from the admin's
    // upload form (e.g. "suitcase/gallery-xxx.png") rather than an absolute
    // URL like the seeded catalogue's — must resolve or the shop grid shows
    // a broken/blank image for anything uploaded through Inventory.
    if (p.card_image) return window.habaneImageUrl(p.card_image);
    if (p.images && p.images.length) return window.habaneImageUrl(p.images[0]);
    var name = p.name.replace(/\s+/g, '_');
    return 'assets/new_products/' + name + '/' + name.toLowerCase() + '_1.png';
  }

  function buildProductCard(p, index, total) {
    var img   = bestImage(p);
    var price = fmt(p.price, p.currency || 'EUR');
    var badgeText = p.badge || ({carry:'Carry',luggage:'Luggage',system:'Travel system',tech:'Tech Layer',accessories:'Accessories'}[String(p.category||'').toLowerCase()]) || (p.category ? String(p.category).replace(/[-_]/g,' ').replace(/^./,function(c){return c.toUpperCase();}) : 'Object');
    var badge = '<span class="product-badge">' + badgeText + '</span>';
    var num   = String(index + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
    var code  = p.code || 'OBJ / ' + String(index + 1).padStart(2, '0');
    var oos   = !p.in_stock ? ' product-card--out-of-stock' : '';
    var saved = wishlistMap[p.id] ? ' is-saved' : '';
    return '<article class="product-card' + oos + '" data-category="' + p.category + '" data-api-slug="' + p.slug + '" data-product-card="' + p.id + '">' +
      '<div class="product-card__media">' + badge +
        '<button class="product-favourite' + saved + '" type="button" data-wishlist-id="' + p.id + '" data-wishlist-name="' + p.name.replace(/"/g, '&quot;') + '" aria-label="Save ' + p.name + '">' + (saved ? '♥' : '♡') + '</button>' +
        '<img class="product-photo" src="' + img + '" alt="' + p.name + '" loading="lazy" />' +
        '<div class="product-code"><span>' + code + '</span><span>' + num + '</span></div>' +
      '</div>' +
      '<div class="product-card__body"><div><h3>' + p.name + '</h3><p>' + (p.subtitle || '') + '</p></div><strong>' + price + '</strong></div>' +
      '<div class="product-card__actions">' +
        '<button type="button" data-api-open="' + p.slug + '">View product</button>' +
        (p.in_stock
          ? '<button type="button" data-api-add="' + p.id + '" data-api-name="' + p.name.replace(/"/g, '&quot;') + '" data-api-price="' + p.price + '" data-api-img="' + img + '" data-api-slug="' + p.slug + '" aria-label="Add ' + p.name + ' to bag">+</button>'
          : '<button type="button" class="is-out-of-stock" data-notify-id="' + p.id + '" data-notify-name="' + p.name.replace(/"/g, '&quot;') + '">Notify me</button>') +
      '</div></article>';
  }

  function bindApiCards(container) {
    qsa('[data-api-open]', container).forEach(function (b) {
      b.onclick = function () { location.href = 'product.html?slug=' + encodeURIComponent(b.dataset.apiOpen); };
    });
    qsa('[data-api-add]', container).forEach(function (b) {
      b.onclick = function () {
        cart.add({ product_id: b.dataset.apiAdd, quantity: 1, name: b.dataset.apiName, price: parseFloat(b.dataset.apiPrice) || 0, image: b.dataset.apiImg || null, slug: b.dataset.apiSlug || null });
        syncApiCart(); toast(b.dataset.apiName + ' added');
      };
    });
    qsa('[data-product-card] .product-card__media', container).forEach(function (m) {
      m.onclick = function (e) {
        if (e.target.closest('.product-favourite')) return;
        var card = m.closest('[data-api-slug]');
        if (card) location.href = 'product.html?slug=' + encodeURIComponent(card.dataset.apiSlug);
      };
    });
    qsa('[data-notify-id]', container).forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        notifyBackInStock(b.dataset.notifyId, b.dataset.notifyName || '');
      };
    });
    qsa('.product-favourite', container).forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        var pid = b.dataset.wishlistId;
        if (!pid) { b.classList.toggle('is-saved'); b.textContent = b.classList.contains('is-saved') ? '♥' : '♡'; return; }
        var user = auth.getUser();
        if (!user) {
          var loginTrigger = qs('[data-login-open]');
          if (loginTrigger) loginTrigger.click();
          toast('Sign in to save items to your wishlist');
          return;
        }
        var existingRowId = wishlistMap[pid];
        b.disabled = true;
        if (existingRowId) {
          api.removeWishlist(existingRowId).then(function () {
            delete wishlistMap[pid];
            b.classList.remove('is-saved'); b.textContent = '♡';
            toast('Removed from your wishlist');
          }).catch(function (err) { toast(err.message || 'Could not remove'); })
            .then(function () { b.disabled = false; });
        } else {
          api.addWishlist({ customer_email: user.email, product_id: pid, product_name: b.dataset.wishlistName || '' }).then(function (row) {
            wishlistMap[pid] = row.id;
            b.classList.add('is-saved'); b.textContent = '♥';
            toast('Saved to your wishlist');
          }).catch(function (err) { toast(err.message || 'Could not save'); })
            .then(function () { b.disabled = false; });
        }
      };
    });
  }

  // Product id → wishlist row id, for the signed-in customer. Populated from
  // the real wishlists table (not local-only state) so hearts stay correct
  // across devices/sessions.
  var wishlistMap = {};
  function applyWishlistState() {
    qsa('.product-favourite').forEach(function (b) {
      var saved = !!wishlistMap[b.dataset.wishlistId];
      b.classList.toggle('is-saved', saved);
      b.textContent = saved ? '♥' : '♡';
    });
  }
  function refreshWishlist() {
    var user = auth.getUser();
    if (!user) { wishlistMap = {}; applyWishlistState(); return; }
    api.getWishlist(user.email).then(function (r) {
      wishlistMap = {};
      (r.items || []).forEach(function (i) { wishlistMap[i.product_id] = i.id; });
      applyWishlistState();
    }).catch(function () {});
  }
  refreshWishlist();
  if (auth.onAuthChange) auth.onAuthChange(refreshWishlist);

  // "Notify me" on out-of-stock products — real POST /api/v1/back-in-stock,
  // shared by the shop grid and the PDP add-to-bag area (exposed on window
  // since the live-API product-detail handler runs outside this IIFE).
  window.notifyBackInStock = notifyBackInStock;
  function notifyBackInStock(productId, productName){
    var user = auth.getUser();
    var email = window.prompt('Enter your email and we will let you know when ' + (productName || 'this item') + ' is back in stock:', (user && user.email) || '');
    if(!email) return;
    email = email.trim();
    if(!email) return;
    api.registerBackInStock({ email: email, product_id: productId }).then(function(){
      toast('We will email you when it is back.');
    }).catch(function(err){
      toast((err && err.message) || 'Could not save your request.');
    });
  }

  // Homepage "Customer Reviews" section (index.html) — real average rating,
  // review count, happy-customer/photo counts and the review grid itself,
  // each card's photo being that review's actual product image.
  function renderHomepageReviews() {
    var grid = qs('[data-reviews-grid]');
    if (!grid) return;

    api.getReviewStats().then(function (stats) {
      var avg = Number(stats.average || 0);
      var avgEl = qs('[data-reviews-average]'); if (avgEl) avgEl.textContent = avg.toFixed(1);
      var countEl = qs('[data-reviews-count]');
      if (countEl) countEl.textContent = 'Based on ' + Number(stats.count || 0).toLocaleString() + ' review' + (stats.count === 1 ? '' : 's');
      var statAvg = qs('[data-stat-average]'); if (statAvg) statAvg.textContent = avg.toFixed(1) + '/5';
      var statCustomers = qs('[data-stat-customers]');
      if (statCustomers && stats.happy_customers_count != null) statCustomers.textContent = Number(stats.happy_customers_count).toLocaleString() + '+';
      var statPhotos = qs('[data-stat-photos]');
      if (statPhotos) statPhotos.textContent = Number(stats.photos_count || 0).toLocaleString() + '+';
    }).catch(function () {});

    (window._homepageDataPromise || Promise.resolve(null)).catch(function () { return null; }).then(function (hp) {
      var reviewsLimit = (hp && hp.reviews_count) || 8;
      return api.getReviews({ limit: reviewsLimit });
    }).then(function (r) {
      var list = (r && r.reviews) || [];
      if (!list.length) { grid.innerHTML = '<p class="pdp-reviews__empty">No reviews yet — be the first to share yours.</p>'; return; }
      grid.innerHTML = list.map(function (rv) {
        var rating = Math.max(0, Math.min(5, Number(rv.rating) || 0));
        var stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
        var title = rv.title ? '<h3>' + escapeHtml(rv.title) + '</h3>' : '';
        // A photo the reviewer actually uploaded takes priority; only fall
        // back to the product's own photo when they didn't attach one.
        var img = (rv.photos && rv.photos[0]) ? window.habaneImageUrl(rv.photos[0])
          : (rv.products && rv.products.card_image ? window.habaneImageUrl(rv.products.card_image) : null);
        return '<article class="review-card">' +
          '<div class="review-card__body">' +
            '<div class="review-card__stars" aria-hidden="true">' + stars + '</div>' +
            title +
            '<p>' + escapeHtml(rv.body) + '</p>' +
            '<div class="review-card__author"><span class="review-card__avatar" style="' + reviewAvatarStyle(rv.customer_name) + '">' + escapeHtml(reviewInitials(rv.customer_name)) + '</span>' +
              '<div><b>' + escapeHtml(rv.customer_name) + '</b><small>' + (rv.is_verified_purchase ? 'Verified Buyer <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></svg>' : 'Customer') + '</small></div>' +
            '</div>' +
          '</div>' +
          (img ? '<img class="review-card__photo" src="' + escapeHtml(img) + '" alt="" loading="lazy" />' : '') +
        '</article>';
      }).join('');
    }).catch(function () { grid.innerHTML = '<p class="pdp-reviews__empty">Reviews are unavailable right now.</p>'; });
  }
  renderHomepageReviews();

  // FAQ — homepage shows all 5 "general" items with their icon badges;
  // the PDP's first two accordion items (delivery/returns, generic across
  // every product) reuse the same two, leaving its third (care) item alone
  // since that's already populated per-product from product data elsewhere.
  var FAQ_ICONS = [
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="7" width="14" height="10" rx="1" /><path d="M15 10h4l3 3v4h-7z" /><circle cx="6" cy="19" r="1.6" /><circle cx="17.5" cy="19" r="1.6" /></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-5 9 5-9 5-9-5z" /><path d="M3 9v7l9 5 9-5V9" /><path d="M8.5 13.5l-2 2 2 2" /><path d="M6.5 15.5H10" /></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16L16 3l5 5-13 13H3v-5z" /><path d="M13 6l5 5" /><path d="M9 10l1.5 1.5M6 13l1.5 1.5" /></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10z" /><path d="M17 5l1 1.6-1 1.6" /><path d="M19.5 4.4l.7 1.2-.7 1.2" /></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18M4.5 7.5h15M4.5 16.5h15" /></svg>'
  ];
  function renderFaqList(container, items, withIcons){
    if(!container || !items.length) return;
    container.innerHTML = items.map(function (f, i) {
      var badge = withIcons ? '<span class="accordion-item__icon-badge" aria-hidden="true">' + FAQ_ICONS[i % FAQ_ICONS.length] + '</span>' : '';
      var qText = withIcons ? '<span class="accordion-item__q">' + escapeHtml(f.question) + '</span>' : escapeHtml(f.question);
      return '<div class="accordion-item">' +
        '<button class="accordion-item__toggle" type="button" data-accordion-toggle aria-expanded="false">' + badge + qText + '<span class="accordion-item__icon" aria-hidden="true"><i></i><i></i></span></button>' +
        '<div class="accordion-item__panel" data-accordion-panel><p>' + escapeHtml(f.answer) + '</p></div>' +
      '</div>';
    }).join('');
    wireAccordionToggles(container);
  }
  var homeFaqList = qs('[data-faq-list]');
  var pdpFaqGeneral = qs('[data-pdp-faq-general]');
  if ((homeFaqList || pdpFaqGeneral) && api.getFaqItems) {
    api.getFaqItems({ category: 'general' }).then(function (r) {
      var items = (r && r.faqs) || [];
      if (homeFaqList) renderFaqList(homeFaqList, items, true);
      if (pdpFaqGeneral) renderFaqList(pdpFaqGeneral, items.slice(0, 2), false);
    }).catch(function () {});
  }

  // "Write a review" form (product.html only — no-ops elsewhere since the
  // elements don't exist). Submits straight to POST /api/v1/reviews; the
  // review lands as 'pending' and only appears once an admin approves it.
  (function wireReviewForm(){
    var form = qs('[data-write-review-form]');
    var toggle = qs('[data-write-review-toggle]');
    if(!form || !toggle) return;

    toggle.onclick = function(){
      var hidden = form.hasAttribute('hidden');
      if(hidden){
        form.removeAttribute('hidden');
        var user = auth.getUser();
        if(user){
          var nameInput = form.querySelector('[name="name"]');
          var emailInput = form.querySelector('[name="email"]');
          var fullName = (user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name)) || '';
          if(nameInput && !nameInput.value) nameInput.value = fullName;
          if(emailInput && !emailInput.value) emailInput.value = user.email || '';
        }
      } else {
        form.setAttribute('hidden', '');
      }
    };

    var rating = 0;
    var starButtons = qsa('[data-star]', form);
    starButtons.forEach(function(btn){
      btn.onclick = function(){
        rating = Number(btn.dataset.star);
        starButtons.forEach(function(b){ b.classList.toggle('is-active', Number(b.dataset.star) <= rating); });
      };
    });

    var photoInput = qs('[data-review-photo-input]', form);
    var photoPreviews = qs('[data-review-photo-previews]', form);
    if(photoInput){
      photoInput.onchange = function(){
        var files = Array.prototype.slice.call(photoInput.files || []).slice(0, 3);
        if(photoInput.files && photoInput.files.length > 3){
          // DataTransfer lets us trim the input's own file list down to 3.
          var dt = new DataTransfer();
          files.forEach(function(f){ dt.items.add(f); });
          photoInput.files = dt.files;
        }
        if(photoPreviews){
          photoPreviews.innerHTML = '';
          files.forEach(function(f){
            var img = document.createElement('img');
            img.src = URL.createObjectURL(f);
            img.alt = '';
            photoPreviews.appendChild(img);
          });
        }
      };
    }

    form.addEventListener('submit', function(e){
      e.preventDefault();
      var note = qs('[data-review-form-note]', form);
      function setNote(text, cls){
        if(!note) return;
        note.textContent = text || '';
        note.className = 'pdp-review-form__note' + (cls ? ' ' + cls : '');
      }

      var productId = state.currentProductId;
      if(!productId){ setNote('Could not determine which product this review is for.', 'is-error'); return; }
      if(!rating){ setNote('Please select a star rating.', 'is-error'); return; }

      var title = form.querySelector('[name="title"]').value.trim();
      var body = form.querySelector('[name="body"]').value.trim();
      var name = form.querySelector('[name="name"]').value.trim();
      var email = form.querySelector('[name="email"]').value.trim();
      var orderNumber = form.querySelector('[name="order_number"]').value.trim();

      if(body.length < 10){ setNote('Please write a few more words about your experience.', 'is-error'); return; }

      var submitBtn = form.querySelector('.pdp-review-form__submit');
      submitBtn.disabled = true; submitBtn.textContent = 'Submitting…';
      setNote('');

      var selectedPhotos = (photoInput && photoInput.files) ? Array.prototype.slice.call(photoInput.files) : [];
      var photosUpload = selectedPhotos.length
        ? (submitBtn.textContent = 'Uploading photos…',
           Promise.all(selectedPhotos.map(function(f){ return api.uploadReviewPhoto(f).then(function(r){ return r.url; }); })))
        : Promise.resolve([]);

      function send(args){
        var orderId = args[0], photoUrls = args[1];
        submitBtn.textContent = 'Submitting…';
        var payload = { product_id: productId, customer_name: name, customer_email: email, rating: rating, body: body };
        if(title) payload.title = title;
        if(orderId) payload.order_id = orderId;
        if(photoUrls && photoUrls.length) payload.photos = photoUrls;
        return api.submitReview(payload);
      }

      var lookup = orderNumber ? api.getOrder(orderNumber, email).then(function(o){ return o.id; }).catch(function(){ return null; }) : Promise.resolve(null);

      Promise.all([lookup, photosUpload]).then(send).then(function(){
        setNote('Thanks! Your review has been submitted and will appear once approved.', 'is-success');
        form.reset();
        rating = 0;
        starButtons.forEach(function(b){ b.classList.remove('is-active'); });
        if(photoPreviews) photoPreviews.innerHTML = '';
      }).catch(function(err){
        setNote(err.message || 'Could not submit your review. Please try again.', 'is-error');
      }).then(function(){
        submitBtn.disabled = false; submitBtn.textContent = 'Submit review';
      });
    });
  })();

  function renderGridSkeleton(n) {
    var h = '';
    for (var i = 0; i < n; i++) h += '<article class="product-card product-card--skeleton"><div class="product-card__media"><div style="height:280px;border-radius:4px;background:rgba(255,255,255,0.07);animation:skPulse 1.4s ease-in-out infinite alternate"></div></div><div class="product-card__body"><div><div style="height:14px;width:70%;background:rgba(255,255,255,0.07);margin-bottom:8px;border-radius:3px;animation:skPulse 1.4s ease-in-out infinite alternate"></div><div style="height:10px;width:45%;background:rgba(255,255,255,0.07);border-radius:3px;animation:skPulse 1.4s ease-in-out infinite alternate"></div></div><div style="height:14px;width:30%;background:rgba(255,255,255,0.07);border-radius:3px;animation:skPulse 1.4s ease-in-out infinite alternate"></div></div></article>';
    return h;
  }
  (function () {
    if (document.getElementById('hb-sk')) return;
    var s = document.createElement('style'); s.id = 'hb-sk';
    s.textContent = '@keyframes skPulse{from{opacity:.4}to{opacity:.85}}';
    document.head.appendChild(s);
  })();

  var _allApiProducts = null;

  function loadProductGrid(grid, params) {
    if (!grid) return;
    var limit = parseInt(grid.dataset.limit, 10) || 50;
    grid.innerHTML = renderGridSkeleton(Math.min(limit, 8));
    api.getProducts(Object.assign({ limit: limit }, params || {}))
      .then(function (r) {
        if (!r.items || !r.items.length) {
          grid.innerHTML = '<div class="empty-state" style="padding:3rem;text-align:center;grid-column:1/-1"><span>00</span><h3>No products found.</h3><p>Try a different filter.</p></div>';
          return;
        }
        _allApiProducts = r.items;
        var total = r.items.length;
        grid.innerHTML = r.items.map(function (p, i) { return buildProductCard(p, i, total); }).join('');
        bindApiCards(grid);
        qsa('[data-filter="all"]').forEach(function (b) { b.textContent = 'All / ' + r.total; });
      })
      .catch(function () {
        if (typeof createProductCards === 'function') { try { createProductCards(); } catch (e) {} }
      });
  }

  function wireFilterButtons(grid) {
    function bind(btn) {
      btn.onclick = function () {
        qsa('[data-filter]').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var cat = btn.dataset.filter;
        loadProductGrid(grid, cat === 'all' ? {} : { category: cat });
      };
    }
    qsa('[data-filter]').forEach(bind);

    // Categories added in the admin get a filter button automatically.
    if (!api.getCategories) return;
    api.getCategories().then(function (r) {
      var buttons = qsa('[data-filter]');
      if (!buttons.length) return;
      var last = buttons[buttons.length - 1];
      var have = {};
      buttons.forEach(function (b) { have[b.dataset.filter] = true; });
      (r.items || []).forEach(function (name) {
        if (have[name]) return;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.filter = name;
        btn.textContent = name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, ' ');
        last.insertAdjacentElement('afterend', btn);
        last = btn;
        bind(btn);
      });
    }).catch(function () {});
  }

  var _searchDebounce = null;
  function setupApiSearch() {
    var inp = qs('#site-search');
    if (!inp) return;
    inp.addEventListener('input', function () {
      clearTimeout(_searchDebounce);
      var q = inp.value.trim();
      _searchDebounce = setTimeout(function () {
        if (!q) { renderApiSearchResults(_allApiProducts ? _allApiProducts.slice(0, 6) : []); return; }
        if (_allApiProducts) {
          renderApiSearchResults(_allApiProducts.filter(function (p) {
            return (p.name + ' ' + (p.subtitle || '') + ' ' + p.code).toLowerCase().indexOf(q.toLowerCase()) !== -1;
          }).slice(0, 6));
        }
        api.getProducts({ search: q, limit: 6 }).then(function (r) { renderApiSearchResults(r.items || []); }).catch(function () {});
      }, 200);
    });
  }

  function renderApiSearchResults(items) {
    var el = qs('[data-search-results]');
    if (!el) return;
    if (!items.length) { el.innerHTML = '<p style="opacity:.5;padding:1rem">No results for this query.</p>'; return; }
    el.innerHTML = items.map(function (p) {
      return '<button type="button" data-api-search-go="' + p.slug + '"><small>' + p.code + ' / ' + p.category + '</small><b>' + p.name + '</b><span>' + fmt(p.price) + '</span></button>';
    }).join('');
    qsa('[data-api-search-go]', el).forEach(function (b) {
      b.onclick = function () { location.href = 'product.html?slug=' + encodeURIComponent(b.dataset.apiSearchGo); };
    });
  }

  function syncApiCart() {
    var items = cart.get(), count = cart.count(), subtotal = cart.subtotal();
    qsa('[data-cart-count]').forEach(function (el) { el.textContent = count; });
    var itemsEl = qs('[data-cart-items]'), summaryEl = qs('[data-cart-summary]');
    if (!itemsEl) return;
    if (!count) {
      itemsEl.innerHTML = '<div class="empty-state"><span>00</span><h3>Your movement system is empty.</h3><button type="button" data-empty-shop>Explore the objects →</button></div>';
      if (summaryEl) summaryEl.hidden = true;
      var prog = qs('[data-cart-progress]'), lbl = qs('[data-cart-progress-label]');
      if (prog) prog.style.width = '0%';
      if (lbl) lbl.textContent = 'Add €250 for complimentary EU delivery.';
      var es = qs('[data-empty-shop]');
      if (es) es.onclick = function () { closeDrawer(); location.hash = 'shop'; };
      return;
    }
    itemsEl.innerHTML = items.map(function (item, idx) {
      var img = item.image ? '<img src="' + item.image + '" alt="' + item.name + '" loading="lazy" />' : '';
      var meta = [item.color, item.size].filter(Boolean).join(' / ') || '—';
      return '<article class="cart-item"><div class="cart-item__image">' + img + '</div><div><h3>' + item.name + '</h3><p>' + meta + '</p><div class="cart-item__qty"><button data-api-dec="' + idx + '">−</button><span>' + item.quantity + '</span><button data-api-inc="' + idx + '">+</button></div></div><div class="cart-item__end"><strong>' + fmt(item.price * item.quantity) + '</strong><button data-api-remove="' + idx + '">Remove</button></div></article>';
    }).join('');
    if (summaryEl) {
      summaryEl.hidden = false;
      var se = qs('[data-cart-subtotal]'); if (se) se.textContent = fmt(subtotal);
      var p2 = qs('[data-cart-progress]'), l2 = qs('[data-cart-progress-label]');
      if (p2) p2.style.width = Math.min(100, subtotal / 250 * 100) + '%';
      if (l2) l2.textContent = subtotal >= 250 ? 'Complimentary EU delivery unlocked.' : 'Add ' + fmt(250 - subtotal) + ' for complimentary EU delivery.';
    }
    qsa('[data-api-inc]', itemsEl).forEach(function (b) { b.onclick = function () { cart.setQty(+b.dataset.apiInc, items[+b.dataset.apiInc].quantity + 1); syncApiCart(); }; });
    qsa('[data-api-dec]', itemsEl).forEach(function (b) { b.onclick = function () { cart.setQty(+b.dataset.apiDec, items[+b.dataset.apiDec].quantity - 1); syncApiCart(); }; });
    qsa('[data-api-remove]', itemsEl).forEach(function (b) { b.onclick = function () { cart.remove(+b.dataset.apiRemove); syncApiCart(); }; });
  }
  window.syncApiCart = syncApiCart;

  qsa('[data-checkout]').forEach(function (btn) {
    btn.onclick = function () { if (!cart.count()) { toast('Your bag is empty'); return; } location.href = 'checkout.html'; };
  });

  function syncAuthUI() {
    var user = auth.getUser();
    qsa('[data-login-open]').forEach(function (btn) {
      var label = btn.querySelector('.prebook-button__label');
      if (label) label.textContent = user ? (user.email ? user.email.split('@')[0] : 'Account') : 'Log in';
    });
  }
  auth.onAuthChange(function () { syncAuthUI(); });
  syncAuthUI();

  var ICON_GOOGLE = '<svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 15.9 18.9 13 24 13c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 7 29.6 5 24 5c-7.6 0-14.1 4.3-17.4 10.6z"/><path fill="#4CAF50" d="M24 44c5.5 0 10.4-1.9 14.2-5.1l-6.6-5.6c-2 1.5-4.6 2.4-7.6 2.4-5.3 0-9.7-3.4-11.3-8.1l-6.6 5.1C9.8 39.6 16.3 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.6 5.6C40.9 36.6 44 31 44 24c0-1.3-.1-2.7-.4-3.5z"/></svg>';
  var ICON_MAIL = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/></svg>';
  // ICON_PHONE / phone-OTP UI removed for now (no SMS provider configured yet —
  // see assets/api.js's sendPhoneOtp/verifyPhoneOtp, still intact for when it's added).

  function ensureLoginModal() {
    if (qs('[data-login-modal]')) return;
    var div = document.createElement('div');
    div.innerHTML = '<div class="join-modal" data-login-modal aria-hidden="true" style="z-index:9002"><div class="join-modal__scrim" data-login-modal-close></div><div class="join-modal__card" data-lenis-prevent role="dialog" aria-modal="true" aria-label="HABÄNE Account"><button type="button" class="join-modal__close" data-login-modal-close aria-label="Close">×</button>' +

      '<div data-login-panel="choose"><p class="join-modal__eyebrow">HABÄNE ACCOUNT</p><h3>Log in</h3>' +
      '<button type="button" class="login-modal__guest" data-auth-google>' + ICON_GOOGLE + ' Continue with Google</button>' +
      '<p class="login-modal__divider">or</p>' +
      '<button type="button" class="login-modal__guest" data-login-switch="email-request">' + ICON_MAIL + ' Continue with email</button>' +
      '<p id="hb-choose-err" style="color:#ff6b6b;font-size:13px;margin-top:.75rem;display:none"></p>' +
      '<button type="button" class="login-modal__guest" data-login-modal-close style="margin-top:1.5rem">Continue as guest <span>→</span></button></div>' +

      '<div data-login-panel="email-request" style="display:none"><p class="join-modal__eyebrow">HABÄNE ACCOUNT</p><h3>Continue with email</h3><p id="hb-email-req-err" style="color:#ff6b6b;font-size:13px;margin-bottom:.5rem;display:none"></p><form data-email-request-form><label>Email<input type="email" name="email" required autocomplete="email" /></label><button type="submit" class="button button--primary join-modal__submit" data-email-request-submit>Send code <span>→</span></button></form><p class="login-modal__note"><button type="button" data-login-switch="choose" style="background:none;border:none;color:inherit;cursor:pointer;text-decoration:underline">Back</button></p></div>' +

      '<div data-login-panel="email-verify" style="display:none"><p class="join-modal__eyebrow">HABÄNE ACCOUNT</p><h3>Enter code</h3><p class="login-modal__note" data-email-verify-sent-to style="margin:0 0 1rem;text-align:left"></p><p id="hb-email-verify-err" style="color:#ff6b6b;font-size:13px;margin-bottom:.5rem;display:none"></p><form data-email-verify-form><label>6-digit code<input type="text" name="token" inputmode="numeric" pattern="[0-9]*" maxlength="6" required autocomplete="one-time-code" /></label><button type="submit" class="button button--primary join-modal__submit" data-email-verify-submit>Verify <span>→</span></button></form><p class="login-modal__note"><button type="button" data-email-resend style="background:none;border:none;color:inherit;cursor:pointer;text-decoration:underline">Resend code</button> · <button type="button" data-login-switch="choose" style="background:none;border:none;color:inherit;cursor:pointer;text-decoration:underline">Use a different method</button></p></div>' +

      '<div data-login-panel="account" style="display:none"><p class="join-modal__eyebrow">HABÄNE ACCOUNT</p><h3>Welcome back</h3><p data-account-email style="opacity:.7;font-size:14px;margin-bottom:1.5rem"></p><a href="track-order.html" class="button button--primary" style="display:block;text-align:center;margin-bottom:1rem">Track an order →</a><a href="withdrawal.html" class="button button--light" style="display:block;text-align:center;margin-bottom:1.5rem">Returns &amp; withdrawals →</a><button type="button" class="login-modal__guest" data-logout>Log out <span>→</span></button></div>' +

      '</div></div>';
    document.body.appendChild(div.firstChild);
    var modal = qs('[data-login-modal]');
    var pendingEmail = '';

    function closeLoginModal() { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); if (typeof lock === 'function') lock(false); }
    function showPanel(name) { qsa('[data-login-panel]', modal).forEach(function (p) { p.style.display = 'none'; }); var panel = qs('[data-login-panel="' + name + '"]', modal); if (panel) panel.style.display = ''; }
    function setErr(id, message) { var el = qs('#' + id, modal); if (!el) return; if (message) { el.textContent = message; el.style.display = 'block'; } else { el.style.display = 'none'; } }

    qsa('[data-login-modal-close]', modal).forEach(function (el) { el.onclick = closeLoginModal; });
    qsa('[data-login-switch]', modal).forEach(function (el) { el.onclick = function () { showPanel(el.getAttribute('data-login-switch')); }; });

    var googleBtn = qs('[data-auth-google]', modal);
    if (googleBtn) googleBtn.onclick = function () {
      setErr('hb-choose-err', '');
      googleBtn.disabled = true;
      auth.signInWithGoogle().catch(function (err) { setErr('hb-choose-err', err.message || 'Google sign-in is not available yet.'); googleBtn.disabled = false; });
    };

    qs('[data-email-request-form]', modal).onsubmit = function (e) {
      e.preventDefault();
      var email = new FormData(e.target).get('email'), btn = qs('[data-email-request-submit]', modal);
      btn.disabled = true; btn.textContent = 'Sending…'; setErr('hb-email-req-err', '');
      auth.sendEmailOtp(email).then(function () {
        pendingEmail = email;
        qs('[data-email-verify-sent-to]', modal).textContent = 'Code sent to ' + email;
        btn.disabled = false; btn.textContent = 'Send code →';
        showPanel('email-verify');
      }).catch(function (err) { setErr('hb-email-req-err', err.message || 'Could not send code.'); btn.disabled = false; btn.textContent = 'Send code →'; });
    };
    qs('[data-email-verify-form]', modal).onsubmit = function (e) {
      e.preventDefault();
      var token = new FormData(e.target).get('token'), btn = qs('[data-email-verify-submit]', modal);
      btn.disabled = true; btn.textContent = 'Verifying…'; setErr('hb-email-verify-err', '');
      auth.verifyEmailOtp(pendingEmail, token).then(function () {
        syncAuthUI();
        var user = auth.getUser(); var ae = qs('[data-account-email]', modal); if (ae && user) ae.textContent = user.email;
        showPanel('account'); toast('Welcome back!');
      }).catch(function (err) { setErr('hb-email-verify-err', err.message || 'Invalid code.'); btn.disabled = false; btn.textContent = 'Verify →'; });
    };
    var emailResend = qs('[data-email-resend]', modal);
    if (emailResend) emailResend.onclick = function () { if (pendingEmail) auth.sendEmailOtp(pendingEmail).then(function () { toast('Code resent'); }); };

    var logoutBtn = qs('[data-logout]', modal);
    if (logoutBtn) logoutBtn.onclick = function () { auth.signOut().then(function () { syncAuthUI(); closeLoginModal(); toast('Logged out'); }); };
    modal._close = closeLoginModal; modal._showPanel = showPanel;
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-login-open]');
    if (!trigger) return;
    e.preventDefault();
    ensureLoginModal();
    var modal = qs('[data-login-modal]');
    var user = auth.getUser();
    if (user) { var ae = qs('[data-account-email]', modal); if (ae) ae.textContent = (user.email || user.phone || ''); modal._showPanel('account'); }
    else modal._showPanel('choose');
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
    if (typeof lock === 'function') lock(true);
  });

  // Newsletter forms (footer forms etc.)
  qsa('form').forEach(function (form) {
    if (form.closest('[data-join-modal]') || form.closest('[data-login-modal]')) return;
    var emailInput = form.querySelector('input[type="email"]');
    if (!emailInput) return;
    var btn = form.querySelector('[type="submit"]');
    // Only auto-wire if the form doesn't already have a submit handler
    if (form.dataset.newsletterWired) return;
    form.dataset.newsletterWired = '1';
    // Check if this is a newsletter form (has no action attribute or has newsletter-ish class)
    var isNewsletter = !form.action || form.action === window.location.href || form.classList.contains('newsletter-form') || form.closest('.newsletter') || form.closest('[data-newsletter]');
    if (!isNewsletter) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = emailInput.value.trim();
      if (!email) return;
      var orig = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'Subscribing…'; }
      api.subscribeNewsletter({ email: email, consent_text: 'I agree to receive the HABÄNE newsletter.', source: 'footer' })
        .then(function () { toast('You\'re subscribed!'); emailInput.value = ''; if (btn) { btn.disabled = false; btn.textContent = orig; } })
        .catch(function (err) { toast(err.code === 'rate_limited' ? 'Too many attempts — try again shortly.' : (err.message || 'Subscription failed.')); if (btn) { btn.disabled = false; btn.textContent = orig; } });
    });
  });

  // Listen for cart changes
  cart.onChange(function () { syncApiCart(); });

  // Init product grid if present. On the homepage specifically (identified
  // by the hero carousel, since shop.html uses this same [data-product-grid]
  // hook for full-catalogue browsing), an admin-curated featured-products
  // list from the homepage CMS takes over rendering instead of the default
  // "whatever's live" grid — but only when no category filter is active and
  // the admin has actually picked something.
  var apiGrid = qs('[data-product-grid]');
  if (apiGrid) {
    var urlCat = new URLSearchParams(location.search).get('category');
    var isHomepage = !!qs('[data-hero-carousel]');
    if (isHomepage && !urlCat && window._homepageDataPromise) {
      window._homepageDataPromise.then(function (hp) {
        var featured = (hp && hp.featured_products) || [];
        if (!featured.length) { loadProductGrid(apiGrid, {}); wireFilterButtons(apiGrid); return; }
        var total = featured.length;
        _allApiProducts = featured;
        apiGrid.innerHTML = featured.map(function (p, i) { return buildProductCard(p, i, total); }).join('');
        bindApiCards(apiGrid);
      }).catch(function () { loadProductGrid(apiGrid, {}); wireFilterButtons(apiGrid); });
    } else {
      loadProductGrid(apiGrid, urlCat ? { category: urlCat } : {});
      wireFilterButtons(apiGrid);
    }
  }

  // Init search
  setupApiSearch();

  // Sync cart drawer on load
  syncApiCart();

  // Announcement bar — the messages are managed in the admin (Homepage → Announcement bar).
  // If the request fails, the static messages already in the page stay as they are.
  (function applyAnnouncements() {
    var bar = qs('[data-announcement]'), box = qs('[data-announcement-rotator]');
    if (!bar || !box || !api.getAnnouncements) return;
    function safeUrl(u) {
      if (!u) return '';
      try {
        var parsed = new URL(u, location.href);
        return /^(https?:|mailto:)$/.test(parsed.protocol) ? u : '';
      } catch (e) { return ''; }
    }
    api.getAnnouncements().then(function (r) {
      var list = (r && r.announcements) || [];
      if (!list.length) {
        bar.classList.add('is-hidden');
        document.documentElement.style.setProperty('--announcement-h', '0px');
        return;
      }
      box.textContent = '';
      box.classList.add('announcement__rotator--dynamic');
      list.forEach(function (a, i) {
        var slide = document.createElement('span');
        slide.className = 'announcement__slide' + (i === 0 ? ' is-active' : '');
        slide.appendChild(document.createTextNode(a.message));
        var href = safeUrl(a.link_url);
        if (href) {
          var link = document.createElement('a');
          link.href = href;
          link.textContent = a.link_text || 'Shop now';
          slide.appendChild(link);
        }
        box.appendChild(slide);
      });
      var slides = box.children, current = 0;
      if (slides.length > 1) {
        setInterval(function () {
          slides[current].classList.remove('is-active');
          current = (current + 1) % slides.length;
          slides[current].classList.add('is-active');
        }, 4500);
      }
    }).catch(function () {});
  })();

  // Fetch and apply store settings
  api.getStoreSettings().then(function (store) {
    var threshold = store.free_shipping_threshold || 250;
    qsa('[data-store-email]').forEach(function (el) { el.textContent = store.support_email; if (el.tagName === 'A') el.href = 'mailto:' + store.support_email; });
  }).catch(function () {});

})();

/* Parallax media: images inside cards drift slightly against the scroll. */
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ticking=false;
  function update(){
    ticking=false;
    var vh=window.innerHeight;
    document.querySelectorAll('.product-card__media img.product-photo,.blog-card__media img,[data-parallax]').forEach(function(img){
      var host=img.parentElement; if(!host) return;
      var r=host.getBoundingClientRect();
      if(r.bottom<-100||r.top>vh+100) return;
      var p=((r.top+r.height/2)-vh/2)/vh; // -1..1
      img.style.setProperty('--py',(p*-18).toFixed(1)+'px');
    });
  }
  function req(){ if(!ticking){ ticking=true; requestAnimationFrame(update); } }
  window.addEventListener('scroll',req,{passive:true});
  window.addEventListener('resize',req);
  setInterval(req,1500); // picks up cards rendered later by the API
  req();
})();
