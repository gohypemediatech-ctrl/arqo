export function applyBranding(html: string) {
  let h = html;

  // ── Logos ──
  h = h.replaceAll('/media/capezzone-v2/Capezzone_architecture_Blanc.svg', '/brand/arqo-lockup-horizontal-reverse.svg');
  h = h.replaceAll('/media/capezzone-v2/Capezzone_architecture.svg', '/brand/arqo-lockup-horizontal.svg');
  h = h.replaceAll('aria-label="Capezzone Architecture, home"', 'aria-label="ARQO, home"');
  h = h.replaceAll('alt="Capezzone Architecture"', 'alt="ARQO"');

  // ── Nav links ──
  h = h.replaceAll('<a href="/agency/" class="ulink">Agency</a>', '<a href="#value" class="ulink">About</a>');
  h = h.replaceAll('<a href="/projects/" class="ulink">Projects</a>', '<a href="#featured" class="ulink">Designs</a>');
  h = h.replaceAll('<a href="/careers/" class="ulink">Careers</a>', '<a href="#figures" class="ulink">How it works</a>');
  h = h.replaceAll('<a href="/contact/" class="ulink">Contact</a>', '<a href="#contact" class="ulink">Contact</a>');

  // Remove language switcher
  h = h.replace(/<div class="nav__lang"[^]*?<\/div>/, '');

  // ── Hero ──
  h = h.replace('Architecture &amp; design studio', 'Studios &amp; granny flats &middot; 24&ndash;70 m&sup2;');
  h = h.replace(
    '<span class="sr-only">Luxury interior architecture in Courchevel, the Alps and beyond</span>',
    '<span class="sr-only">More home. Less mortgage. Granny flats and studios across NSW and WA.</span>'
  );
  h = h.replace(
    '<span class="line" aria-hidden="true"><span>From concept</span></span><span class="line" aria-hidden="true"><span><em>to</em> creation</span></span>',
    '<span class="line" aria-hidden="true"><span>More home.</span></span><span class="line" aria-hidden="true"><span><em>Less</em> mortgage.</span></span>'
  );
  h = h.replace('alt="Capezzone Architecture — architectural interiors"', 'alt="ARQO — granny flats and studios"');

  // ── Manifesto / About ──
  h = h.replace('About us', 'Why a granny flat');
  h = h.replace('Est. in the French Alps', 'NSW &middot; WA &middot; QLD &amp; VIC coming soon');
  h = h.replace(
    '<span class="row--1 row">From the first sketch</span><span class="row--2 row">to the last object.</span>',
    '<span class="row--1 row">Your backyard.</span><span class="row--2 row">Their new home.</span>'
  );
  h = h.replace(
    'alt="Portrait of Thomas Capezzone, architect and founder of Capezzone Architecture"',
    'alt="ARQO granny flat — Scandinavian style"'
  );
  h = h.replace('Thomas Capezzone, founder', 'Architecturally designed, fixed price');

  // Replace word-by-word manifesto text
  const oldWords = '<span class="w">Capezzone</span> <span class="w">Architecture</span> <span class="w">is</span> <span class="w">an</span> <span class="w">architecture</span> <span class="w">and</span> <span class="w">interior</span> <span class="w">design</span> <span class="w">studio</span> <span class="w">founded</span> <span class="w">by</span> <span class="w">Thomas</span> <span class="w">Capezzone,</span> <span class="w">with</span> <span class="w">offices</span> <span class="w">in</span> <span class="w">Courchevel,</span> <span class="w">Val</span> <span class="w">d\'Isère</span> <span class="w">and</span> <span class="w">Annecy.</span>';
  const newWords1 = '<span class="w">ARQO</span> <span class="w">designs</span> <span class="w">and</span> <span class="w">builds</span> <span class="w">self-contained</span> <span class="w">granny</span> <span class="w">flats</span> <span class="w">and</span> <span class="w">studios</span> <span class="w">that</span> <span class="w">add</span> <span class="w">a</span> <span class="w">real</span> <span class="w">home</span> <span class="w">to</span> <span class="w">your</span> <span class="w">block,</span> <span class="w">and</span> <span class="w">a</span> <span class="w">second</span> <span class="w">income</span> <span class="w">that</span> <span class="w">can</span> <span class="w">help</span> <span class="w">pay</span> <span class="w">off</span> <span class="w">your</span> <span class="w">mortgage.</span>';
  h = h.replace(oldWords, newWords1);

  const oldWords2 = new RegExp('<span class="w-para" aria-hidden="true"></span><span class="w">We</span>[\\s\\S]*?<span class="w">object\\.</span>');
  const newWords2 = '<span class="w-para" aria-hidden="true"></span><span class="w">Australia</span> <span class="w">is</span> <span class="w">short</span> <span class="w">of</span> <span class="w">homes.</span> <span class="w">Many</span> <span class="w">backyards</span> <span class="w">aren\'t.</span> <span class="w">A</span> <span class="w">granny</span> <span class="w">flat</span> <span class="w">adds</span> <span class="w">a</span> <span class="w">home</span> <span class="w">on</span> <span class="w">land</span> <span class="w">that</span> <span class="w">already</span> <span class="w">has</span> <span class="w">roads,</span> <span class="w">water,</span> <span class="w">power</span> <span class="w">and</span> <span class="w">transport.</span> <span class="w">For</span> <span class="w">you,</span> <span class="w">it</span> <span class="w">turns</span> <span class="w">unused</span> <span class="w">space</span> <span class="w">into</span> <span class="w">an</span> <span class="w">asset:</span> <span class="w">a</span> <span class="w">rental</span> <span class="w">that</span> <span class="w">earns</span> <span class="w">every</span> <span class="w">week.</span>';
  h = h.replace(oldWords2, newWords2);

  h = h.replace(
    '<p>Our in-house team of architects, interior designers and 3D artists brings each project to life through a seamless, highly personal and fully integrated creative process.</p>',
    '<p>Licensed builder in NSW and WA. Statutory warranties of 6 years for major defects and 2 years for other defects. Fixed-price HIA contract from site check to keys.</p>'
  );
  h = h.replace('<span>Discover the agency</span>', '<span>See the range</span>');
  h = h.replace('href="/agency/"', 'href="#featured"');

  // ── Featured projects → ARQO designs ──
  h = h.replace('Selected projects', '5 designs in NSW');
  h = h.replace(
    '<span class="line"><span>Luxury hospitality</span></span><span class="line"><span>&amp; private residences</span></span>',
    '<span class="line"><span>Studios</span></span><span class="line"><span>&amp; granny flats.</span></span>'
  );
  h = h.replace(
    /From luxury hospitality to exclusive private residences, Capezzone Architecture creates bespoke environments that redefine luxury\./,
    'From 24 m² studios to 60 m² two-bedroom granny flats. Scandinavian, Traditional or A-frame style. Fixed price, start to keys.'
  );

  // Replace featured slides
  h = h.replace('Private residences, Val d\'Isère - France', 'Studio &middot; 24 m²');
  h = h.replace(/<h3 class="fslide__title title-caps"><span class="line"><span>BALMÂ<\/span><\/span><\/h3>/, '<h3 class="fslide__title title-caps"><span class="line"><span>ARQO Studio 24</span></span></h3>');
  h = h.replace('alt="BALMÂ, private residences in Val d\'Isère"', 'alt="ARQO Studio 24"');
  h = h.replace(/href="\/projects\/balma\/"/, 'href="#contact"');
  h = h.replace('<span>View project<span class="sr-only">: BALMÂ</span></span>', '<span>From $119,900</span>');

  h = h.replace('Hotel Le K2 Palace, Courchevel - France', 'Studio &middot; 36 m²');
  h = h.replace(/<h3 class="fslide__title title-caps"><span class="line"><span>Kids World<\/span><\/span><\/h3>/, '<h3 class="fslide__title title-caps"><span class="line"><span>ARQO Studio 36</span></span></h3>');
  h = h.replace(/alt="Blue arcade with neon arches[^"]*"/, 'alt="ARQO Studio 36"');
  h = h.replace(/href="\/projects\/le-k2-palace-new-kids-world\/"/, 'href="#contact"');
  h = h.replace('<span>View project<span class="sr-only">: Kids World</span></span>', '<span>From $149,900</span>');

  h = h.replace('New resort, North Malé Atoll - Maldives', 'Granny flat &middot; 45 m²');
  h = h.replace(/<h3 class="fslide__title title-caps"><span class="line"><span>Le K2 Maldives<\/span><\/span><\/h3>/, '<h3 class="fslide__title title-caps"><span class="line"><span>ARQO One 45</span></span></h3>');
  h = h.replace(/alt="Aerial masterplan[^"]*"/, 'alt="ARQO One 45"');
  h = h.replace(/href="\/projects\/le-k2-maldives\/"/, 'href="#contact"');
  h = h.replace('<span>View project<span class="sr-only">: Le K2 Maldives</span></span>', '<span>From $169,900</span>');

  h = h.replace('Le K2 Palace extension, Courchevel - France', 'Granny flat &middot; 60 m²');
  h = h.replace(/<h3 class="fslide__title title-caps"><span class="line"><span>5 suites-chalets<\/span><\/span><\/h3>/, '<h3 class="fslide__title title-caps"><span class="line"><span>ARQO Two 60</span></span></h3>');
  h = h.replace(/alt="Suite-Chalet Le K2 Palace[^"]*"/, 'alt="ARQO Two 60"');
  h = h.replace(/href="\/projects\/extension-k2-palace\/"/, 'href="#contact"');
  h = h.replace('<span>View project<span class="sr-only">: 5 suites-chalets</span></span>', '<span>From $199,900</span>');

  // ── Key figures → How it works ──
  h = h.replace('Key figures', 'How it works');
  h = h.replace(
    'The design partner of Le K2 Collections, shaping exceptional properties from the French Alps to destinations around the world.',
    'One team, start to keys. Free site check, fixed-price contract, licensed build, handover with occupation certificate.'
  );
  h = h.replace('<span data-odometer>2016</span>', '<span data-odometer>01</span>');
  h = h.replace('<strong>First milestone</strong><span>Le K2 Altitude, Courchevel: the opening entry of our architectural timeline.</span>', '<strong>Check the backyard</strong><span>Access, privacy, drainage, lot size, zoning and setbacks. Free.</span>');
  h = h.replace('<strong>Le K2 Collections addresses</strong><span>Palace, Altitude, Djola and Chogori, with further destinations and projects soon to come.</span>', '<strong>Agree the scope</strong><span>A written, site-specific fixed price with inclusions, connections and approval path.</span>');
  h = h.replace('<span data-odometer>50 000</span><small>sqm</small>', '<span data-odometer>06</span><small>steps</small>');
  h = h.replace('<strong>Largest commission</strong><span>Le K2 Maldives: masterplan, architecture and interiors of a 56-villa resort.</span>', '<strong>Build &amp; handover</strong><span>Inspections during the build, then keys, manuals and occupation certificate.</span>');

  // ── Skills section → Use cases ──
  h = h.replace('<span class="wedo__word wedo__word--1" aria-hidden="true">Our</span>', '<span class="wedo__word wedo__word--1" aria-hidden="true">One</span>');
  h = h.replace('<span class="wedo__word wedo__word--2" aria-hidden="true">Skills</span>', '<span class="wedo__word wedo__word--2" aria-hidden="true">Backyard</span>');
  h = h.replace('>Hotel</a>', '>Rent it out</a>');
  h = h.replace('>Residential</a>', '>House family</a>');
  h = h.replace('>Commercial</a>', '>Work or create</a>');
  h = h.replace('<span>View all projects</span>', '<span>See all designs</span>');
  h = h.replace('href="/projects/"', 'href="#featured"');
  // Update skill filter hrefs
  h = h.replace('href="/projects/?cat=hotel"', 'href="#contact"');
  h = h.replace('href="/projects/?cat=residential"', 'href="#contact"');
  h = h.replace('href="/projects/?cat=commercial"', 'href="#contact"');

  // ── Quote section ──
  h = h.replace(
    '<span class="line"><span>An elegant beauty, carefully created and curated.</span></span><span class="line"><span><em>You\'re here. Home.</em></span></span>',
    '<span class="line"><span>Your tenants enjoy luxury living.</span></span><span class="line"><span><em>You enjoy the best possible rent.</em></span></span>'
  );
  h = h.replace('>Le K2 Maldives</span>', '>Fixed-price, licensed, insured</span>');
  h = h.replace(
    'alt="Entrance of a one-bedroom villa among palm trees, Le K2 Maldives resort (3D visualisation)"',
    'alt="ARQO granny flat exterior"'
  );

  // ── Instagram → NSW rules ──
  h = h.replace(
    new RegExp('<section class="igsheet"[\\s\\S]*?<\\/section>'),
    `<section class="igsheet" aria-label="NSW rules at a glance">
      <header class="igsheet__head">
        <div class="igsheet__intro" data-fade>
          <p class="igsheet__label">Regulations</p>
          <span class="igsheet__follow">New South Wales</span>
        </div>
        <span class="igsheet__handle" data-fade>The rules where you live, in plain English</span>
      </header>
      <span class="igsheet__rule" data-grow></span>
      <ul class="igsheet__strip">
        <li class="igframe"><span class="igframe__link" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;">
          <span style="font-size:clamp(28px,4vw,48px);font-weight:800;line-height:1;">450 m²</span>
          <span style="font-size:13px;opacity:.6;margin-top:8px;">Min lot size for CDC</span>
        </span></li>
        <li class="igframe"><span class="igframe__link" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;">
          <span style="font-size:clamp(28px,4vw,48px);font-weight:800;line-height:1;">60 m²</span>
          <span style="font-size:13px;opacity:.6;margin-top:8px;">Max floor area</span>
        </span></li>
        <li class="igframe"><span class="igframe__link" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;">
          <span style="font-size:clamp(28px,4vw,48px);font-weight:800;line-height:1;">1 + 1</span>
          <span style="font-size:13px;opacity:.6;margin-top:8px;">House + granny flat per lot</span>
        </span></li>
        <li class="igframe"><span class="igframe__link" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;">
          <span style="font-size:clamp(28px,4vw,48px);font-weight:800;line-height:1;">Anyone</span>
          <span style="font-size:13px;opacity:.6;margin-top:8px;">Can live in it</span>
        </span></li>
      </ul>
      <p class="igsheet__legend" data-fade>
        <span class="igsheet__caption">Each state has its own fast-track path. Local controls still vary, which is why our site check is free.</span>
      </p>
    </section>`
  );

  // ── Contact section ──
  h = h.replace(
    /Let's <em>talk<\/em>/,
    "Start with <em>your address</em>"
  );
  h = h.replace(
    'Hotels, chalets, villas, resorts, boutiques: tell us about your project and its location. We answer every request personally.',
    'We\'ll check your block, then come back with a design option, a fixed-price estimate and a local rental appraisal. Free, no obligation.'
  );
  h = h.replace('welcome@capezzonearchitecture.com', 'hello@arqo.com.au');
  h = h.replaceAll('welcome@capezzonearchitecture.com', 'hello@arqo.com.au');
  h = h.replace('+33 (0)4 79 40 08 80', '1300 ARQO AU');
  h = h.replaceAll('tel:+33479400880', 'tel:1300027768');
  h = h.replace('>New projects</strong>', '>New enquiries</strong>');
  h = h.replace('>Headquarters</strong>', '>Where we build</strong>');
  h = h.replace(
    '<address><span>Annecy Office</span>110 impasse du Bois,<br>74210 Doussard, France</address>',
    '<address><span>NSW</span>Sydney metro &amp; regional</address>'
  );
  h = h.replace('>Studios</strong>', '>Also building in</strong>');
  h = h.replace(
    /<div class="contact__offices"><address><span>Val d'Isère Office<\/span>[^]*?<\/address><address><span>Courchevel Office<\/span>[^]*?<\/address><\/div>/,
    '<div class="contact__offices"><address><span>WA</span>Perth metro</address><address><span>QLD &amp; VIC</span>Coming soon</address></div>'
  );
  h = h.replace('<span>Write to us</span>', '<span>Request my site review</span>');
  h = h.replace('href="/contact/"', 'href="#contact"');

  // ── Footer ──
  h = h.replace(/alt="KDEKO"[^>]*>/, 'alt="" style="display:none">');
  h = h.replace(
    /Copyright © 2026 <a href="https:\/\/www\.creative-altitude\.com"[^>]*>Creative Altitude<\/a> x Capezzone Architecture/,
    '© 2027 ARQO &middot; A brand of BTQE Constructions Pty Ltd'
  );
  h = h.replace('Terms &amp; privacy policy', 'Privacy &middot; Terms');
  h = h.replace('href="/legal-notice-privacy-policy/"', 'href="#"');

  // ── Intro logo ──
  h = h.replace('alt="Capezzone Architecture"', 'alt="ARQO"');

  return h;
}
