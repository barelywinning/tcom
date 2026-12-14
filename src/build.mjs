import {readFileSync,writeFileSync} from "node:fs";
function renderPage(dataset,data){const {solutions,nordenCategories,nordenProductFamilies,avalonCategories,avalonProductFamilies,planetCategories,planetProductFamilies,industryGroups,industrialPastOrganizations,enterprisePastOrganizations,solutionDivisions}=data;const document={body:{dataset}};
function isSolutionPage() {
  return document.body.dataset.page === "solution";
}

function basePath() {
  return isSolutionPage() ? "../" : "";
}

function solutionHref(id) {
  return `${basePath()}solutions/${id}.html`;
}

function navLink(path, label, active) {
  return `<a href="${basePath()}${path}"${active ? ' aria-current="page"' : ""}>${label}</a>`;
}

function renderHeader() {
  const active = document.body.dataset.page;
  const detailLinks = solutions.map(item => `<a href="${solutionHref(item.id)}">${item.title}</a>`).join("");
  return `
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="${basePath()}index.html" aria-label="TechFusionGulf home">
          <span class="brand-mark"><img class="brand-logo" src="${basePath()}assets/brand/tfg-logo.png" alt=""></span>
          <span class="brand-name"><strong>TechFusionGulf</strong><span>Technology. Infrastructure. Engineering.</span><span class="brand-location">Muscat, GCC and Beyond</span></span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open navigation">☰</button>
        <nav class="primary-nav" id="primary-nav" aria-label="Main navigation">
          ${navLink("index.html", "Home", active === "home")}
          <details class="nav-dropdown"${active === "solutions" || active === "solution" ? " open" : ""}>
            <summary${active === "solutions" || active === "solution" ? ' aria-current="page"' : ""}>Solutions</summary>
            <div class="dropdown-panel">
              ${navLink("solutions.html", "All divisions", active === "solutions")}
              ${detailLinks}
            </div>
          </details>
          ${navLink("industries.html", "Industries", active === "industries")}
          <details class="nav-dropdown product-dropdown">
            <summary${["planet","avalon","norden"].includes(active) ? ' class="nav-current"' : ""}>Products</summary>
            <div class="dropdown-panel">
              ${navLink("planet.html", "PLANET", active === "planet")}
              ${navLink("avalon.html", "Avalon", active === "avalon")}
              ${navLink("norden.html", "Norden", active === "norden")}
            </div>
          </details>
          ${navLink("experience.html", "Experience", active === "experience")}
          ${navLink("about.html", "About", active === "about")}
          ${navLink("contact.html", "Contact", active === "contact")}
        </nav>
        <a class="header-cta" href="${basePath()}contact.html">Discuss a project <span aria-hidden="true">↗</span></a>
      </div>
    </header>`;

}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-top">
          <div class="footer-brand">
            <a class="brand" href="${basePath()}index.html">
              <span class="brand-mark"><img class="brand-logo" src="${basePath()}assets/brand/tfg-logo.png" alt=""></span>
              <span class="brand-name"><strong>TechFusionGulf</strong><span>Technology. Infrastructure. Engineering.</span><span class="brand-location">Muscat, GCC and Beyond</span></span>
            </a>
            <p>A multidisciplinary ICT, engineering and technology solutions company based in Muscat, Sultanate of Oman.</p>
          </div>
          <div class="footer-column"><strong>Explore</strong>
            <a href="${basePath()}solutions.html">Solutions</a>
            <a href="${basePath()}industries.html">Industries</a>
            <a href="${basePath()}planet.html">PLANET products</a>
            <a href="${basePath()}avalon.html">Avalon products</a>
            <a href="${basePath()}norden.html">Norden products</a>
            <a href="${basePath()}experience.html">Experience</a>
          </div>
          <div class="footer-column"><strong>Company</strong>
            <a href="${basePath()}about.html">About TFG</a>
            <a href="${basePath()}contact.html">Contact</a>
            <span>Established 2023</span>
          </div>
          <div class="footer-column"><strong>Get in touch</strong>
            <a href="mailto:sales@techfusiongulf.com">sales@techfusiongulf.com</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} TechFusionGulf LLC</span>
          <span>Technology · Infrastructure · Engineering</span>
        </div>
      </div>
    </footer>`;

}

function hero(label, title, lead, aside = "") {
  return `<section class="page-hero"><div class="container page-hero-grid">
    <div><span class="eyebrow section-kicker">${label}</span><h1>${title}</h1><p class="lead">${lead}</p></div>
    ${aside ? `<aside class="page-aside">${aside}</aside>` : ""}
  </div></section>`;
}

function renderHome() {
  return `
    <section class="hero"><div class="container hero-grid">
      <div class="hero-copy">
        <span class="eyebrow section-kicker">Technology · Infrastructure · Engineering</span>
        <h1>Technology.<br>Infrastructure.<br><span>Engineering.</span></h1>
        <h2 class="hero-subheading">Connecting enterprise technology with industrial systems.</h2>
        <p class="lead">From enterprise infrastructure to industrial automation, we bring together the technologies and engineering capabilities that keep businesses operating.</p>
        <div class="hero-actions"><a class="button" href="solutions.html">Explore our capabilities <span aria-hidden="true">↗</span></a><a class="button button-secondary" href="contact.html">Discuss a project</a></div>
      </div>
      <div class="hero-image"><img src="assets/cover/factory-engineering.jpg" alt="Workers operating machinery on a manufacturing factory floor" width="1400" height="788" fetchpriority="high" decoding="async"></div>
    </div></section>
    <div class="stats-strip"><div class="container stats-inner">
      <div class="stat"><span class="stat-index" aria-hidden="true">01</span><strong>Technology &amp; Infrastructure</strong><span>Networks, communications &amp; enterprise IT</span></div>
      <div class="stat"><span class="stat-index" aria-hidden="true">02</span><strong>Industrial Technologies</strong><span>Automation, control &amp; process systems</span></div>
      <div class="stat"><span class="stat-index" aria-hidden="true">03</span><strong>Engineering &amp; Instrumentation</strong><span>Design, integration &amp; field services</span></div>
      <div class="stat"><span class="stat-index" aria-hidden="true">04</span><strong>Building &amp; Digital Solutions</strong><span>Building systems, ELV &amp; software</span></div>
    </div></div>
    <section class="section norden-home-feature"><div class="container norden-feature-grid">
      <div class="norden-feature-copy">
        <span class="eyebrow section-kicker">Authorized distribution portfolio · Oman</span>
        <h2>Think PLANET Technology.<br>Think TechFusionGulf.</h2>
        <p class="body-copy">Explore PLANET's portfolio of enterprise networking, industrial Ethernet, Power over Ethernet and intelligent automation products available through TechFusionGulf in Oman.</p>
        <a class="text-link" href="planet.html">Explore the PLANET catalogue →</a>
      </div>
      <div class="norden-feature-categories" aria-label="PLANET product categories">
        <figure class="norden-feature-image">
          <img src="assets/cover/industrial-automation.jpg" alt="Industrial automation environment" width="1200" height="675" loading="lazy" decoding="async">
          <figcaption><span>INTELLIGENT NETWORKING</span><strong>Connect. Power. Automate.</strong></figcaption>
        </figure>
        <a href="planet.html?category=lan#catalogue"><span>01</span><strong>Enterprise networking</strong><b>↗</b></a>
        <a href="planet.html?category=industrial#catalogue"><span>02</span><strong>Industrial Ethernet</strong><b>↗</b></a>
        <a href="planet.html?category=poe#catalogue"><span>03</span><strong>Power over Ethernet</strong><b>↗</b></a>
        <a href="planet.html?category=automation#catalogue"><span>04</span><strong>Industrial automation &amp; IoT</strong><b>↗</b></a>
      </div>
    </div></section>
    <section class="section norden-home-feature"><div class="container norden-feature-grid">
      <div class="norden-feature-categories" aria-label="Avalon product categories">
        <figure class="norden-feature-image">
          <img src="assets/avalon/avalon-hero.png" alt="Enterprise network rack with organized color-coded structured cabling" width="1024" height="1024" loading="lazy" decoding="async">
          <figcaption><span>PASSIVE NETWORK INFRASTRUCTURE</span><strong>Connect. Organise. Scale.</strong></figcaption>
        </figure>
        <a href="avalon.html#catalogue"><span>01</span><strong>Structured cabling</strong><b>↗</b></a>
        <a href="avalon.html#catalogue"><span>02</span><strong>Fiber optics</strong><b>↗</b></a>
        <a href="avalon.html#catalogue"><span>03</span><strong>Racks &amp; cabinets</strong><b>↗</b></a>
        <a href="avalon.html#catalogue"><span>04</span><strong>Connectivity accessories</strong><b>↗</b></a>
      </div>
      <div class="norden-feature-copy">
        <span class="eyebrow section-kicker">Passive network infrastructure · Oman</span>
        <h2>Avalon products.<br>Through TechFusionGulf.</h2>
        <p class="body-copy">Explore Avalon Networks copper cabling, fiber optic connectivity, racks and cabinets through TechFusionGulf in Oman.</p>
        <a class="text-link" href="avalon.html">Explore the Avalon catalogue →</a>
      </div>
    </div></section>
    <section class="section norden-home-feature"><div class="container norden-feature-grid">
      <div class="norden-feature-copy">
        <span class="eyebrow section-kicker">Authorized distribution portfolio · Oman</span>
        <h2>Norden products.<br>Through TechFusionGulf.</h2>
        <p class="body-copy">Explore Norden's portfolio of surveillance, connectivity, professional AV, power and building technology products available through TechFusionGulf in Oman.</p>
        <a class="text-link" href="norden.html">Explore the Norden catalogue →</a>
      </div>
      <div class="norden-feature-categories" aria-label="Norden product categories">
        <figure class="norden-feature-image">
          <img src="assets/norden/Norden-Communication-cctv-camera.jpg" alt="Norden surveillance cameras designed to protect connected spaces" width="1920" height="1080" loading="lazy" decoding="async">
          <figcaption><span>SECURITY SYSTEMS</span><strong>See more. Secure more.</strong></figcaption>
        </figure>
        <a href="norden.html#catalogue"><span>01</span><strong>Surveillance systems</strong><b>↗</b></a>
        <a href="norden.html#catalogue"><span>02</span><strong>Cabling solutions</strong><b>↗</b></a>
        <a href="norden.html#catalogue"><span>03</span><strong>Pro AV &amp; communications</strong><b>↗</b></a>
        <a href="norden.html#catalogue"><span>04</span><strong>Power &amp; infrastructure</strong><b>↗</b></a>
      </div>
    </div></section>
    <section class="section section-compact"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">What we do</span><h2>Connected disciplines.<br>Practical delivery.</h2></div><p>Bring together the capabilities required for a project, from infrastructure and control systems to engineering and software.</p></div>
      <div class="division-grid">${solutionDivisions.map((division, index) => `<a class="division-card" href="solutions.html#${division.id}"><span class="card-index">${String(index + 1).padStart(2, "0")}</span><h3>${division.title}</h3><p>${division.description}</p><span class="card-arrow">Explore division →</span></a>`).join("")}</div>
    </div></section>
    <section class="section"><div class="container intro-grid">
      <div><span class="eyebrow section-kicker">About TechFusionGulf</span><h2>Technology that connects operational needs.</h2></div>
      <div class="intro-aside"><strong>One multidisciplinary portfolio across enterprise ICT, industrial systems, automation and software.</strong>
        <p class="body-copy">TechFusionGulf LLC helps organisations monitor, manage and secure their digital enterprise, while delivering industrial automation, engineering design, integration and software. Based in Muscat and established in 2023, TFG brings these capabilities together around the requirements of each engagement.</p>
        <a class="text-link" href="about.html">More about the company →</a>
      </div>
    </div></section>
    <section class="section industry-band"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Industry focus</span><h2>Technology for complex operating environments.</h2></div><p>Our work spans industrial operations, enterprise infrastructure, public services and digital businesses. Engagements are shaped around the requirements of each environment.</p></div>
      <div class="industry-list">${industryGroups[0].industries.map(name => `<a href="industries.html">${name}</a>`).join("")}</div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Past experience</span><h2>Experience our team brings to today's work.</h2></div><p>Our team has worked across industrial and digital environments. Explore the experience behind TechFusionGulf's capabilities.</p></div>
      <p><a class="text-link" href="experience.html">Explore our experience →</a></p>
    </div></section>
    <section class="section section-compact"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">How we engage</span><h2>From requirements to support.</h2></div><p>Engagements can include the phases below, with the work shaped to the agreed scope and customer requirements.</p></div>
      <div class="process-grid">
        <div class="process-step"><span class="process-number">01 / PROOF OF CONCEPT</span><h3>Validate the approach</h3><p>Test assumptions and demonstrate the proposed direction before finalising scope.</p></div>
        <div class="process-step"><span class="process-number">02 / PLANNING</span><h3>Design the work</h3><p>Architecture, specifications, system selection and schedule planning.</p></div>
        <div class="process-step"><span class="process-number">03 / DELIVERY</span><h3>Coordinate implementation</h3><p>Project management, configuration, integration and installation where included.</p></div>
        <div class="process-step"><span class="process-number">04 / SUPPORT</span><h3>Commission and support</h3><p>Commissioning, troubleshooting and maintenance support according to scope.</p></div>
      </div>
    </div></section>
    ${ctaBand("Have a project or technical requirement?", "Tell us what you need to connect, automate or improve.", "contact.html", "Contact TFG")}`;
}

function pastExperienceOrganizations() {
  const groups = [
    { title: "Industrial & Energy", organizations: industrialPastOrganizations },
    { title: "Enterprise & Digital", organizations: enterprisePastOrganizations }
  ];
  return `<div class="company-ecosystem">${groups.map(group => `
    <section class="ecosystem-group" aria-labelledby="ecosystem-${group.title.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and")}">
      <div class="ecosystem-heading"><h3 id="ecosystem-${group.title.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and")}">${group.title}</h3><span>${group.organizations.length} organisations</span></div>
      <ul class="company-wall">${group.organizations.map(({ name, logo, website }) => `
        <li class="company-card">
          ${website ? `<a class="company-link" href="${website}" target="_blank" rel="noopener noreferrer" aria-label="Visit the official ${name} website">` : '<div class="company-link">' }
            ${logo ? `<span class="company-mark"><img src="${basePath()}assets/companies/${logo}" alt="${name} logo" loading="lazy" decoding="async"></span>` : ""}
            <span class="company-copy"><span class="company-name">${name}</span></span>
          ${website ? "</a>" : "</div>"}
        </li>`).join("")}
      </ul>
    </section>`).join("")}
  </div>`;
}

function ctaBand(title, copy, href, label) {
  return `<section class="cta-band"><div class="container cta-inner"><div><span class="eyebrow section-kicker">${title}</span><h2>${copy}</h2></div><a class="button" href="${href}">${label} <span aria-hidden="true">↗</span></a></div></section>`;
}

function renderSolutions() {
  return `${hero("Solutions", "Four divisions. One connected portfolio.", "Bring together enterprise technology, industrial systems and engineering disciplines around the needs of your operation.", `<strong>Scope-led delivery</strong>Technical scope, platforms and delivery responsibilities are agreed for each engagement.`)}
    <section class="section"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Capabilities</span><h2>Four divisions, eight disciplines.</h2></div><p>Explore the technical areas below. Each solution page outlines relevant systems, services and delivery considerations.</p></div>
      <div class="solution-divisions">${solutionDivisions.map((division, divisionIndex) => `<section class="solution-division" id="${division.id}" aria-labelledby="${division.id}-title">
        <div class="solution-division-heading"><span class="card-index">${String(divisionIndex + 1).padStart(2, "0")}</span><div><h2 id="${division.id}-title">${division.title}</h2><p>${division.description}</p></div></div>
        <div class="solutions-grid${division.solutions.length === 1 ? " solution-grid-single" : ""}">${division.solutions.map(id => {
          const item = solutions.find(solution => solution.id === id);
          const index = solutions.indexOf(item) + 1;
          return `<a class="solution-card" href="${solutionHref(item.id)}"><span class="card-index">${String(index).padStart(2, "0")}</span><span><h3>${item.title}</h3><p>${item.short}</p><span class="text-link">Explore capability →</span></span></a>`;
        }).join("")}</div>
      </section>`).join("")}</div>
      <div class="scope-note scope-note-spaced"><strong>How scope works.</strong> Project scope and delivery responsibilities are shaped around customer requirements, operating conditions and agreed outcomes.</div>
    </div></section>
    ${ctaBand("Start with the requirement", "We can help map the right capabilities to your project.", "contact.html", "Discuss a project")}`;
}

function renderSolutionDetail() {
  const item = solutions.find(solution => solution.id === document.body.dataset.solution);
  if (!item) {
    document.querySelector("#main-content").innerHTML = `${hero("Solutions", "Capability not found", "This solution page is unavailable.")}`;
    return;
  }
  const idx = solutions.indexOf(item) + 1;
  const division = solutionDivisions.find(group => group.id === item.division);
  return `${hero(`${division.title}  /  ${String(idx).padStart(2, "0")}`, item.title, item.short, `<strong>TechFusionGulf</strong>Muscat, Oman`) }
    <section class="section"><div class="container details-layout">
      <aside class="detail-sidebar"><span class="eyebrow">At a glance</span><h3>${item.title}</h3><p>${item.short}</p></aside>
      <div class="detail-content"><span class="eyebrow section-kicker">Capability overview</span><h2>Defined around your operating context.</h2><p>${item.intro}</p>
        <h3>Systems and services</h3>
        <ul class="item-grid">${item.items.map(text => `<li>${text}</li>`).join("")}</ul>
        <div class="scope-note"><strong>Additional detail.</strong> ${item.related}</div>
        <p class="detail-link"><a class="text-link" href="../experience.html">Explore our team's experience →</a></p>
      </div>
    </div></section>
    ${ctaBand("Discuss a scope", "Talk to TFG about your requirements and delivery context.", "../contact.html", "Contact TFG")}`;
}

function renderIndustries() {
  return `${hero("Industries", "Built around the environments customers operate in.", "From plant floors and energy systems to enterprise, public services and digital commerce, TFG brings relevant technology and engineering disciplines together.", `<strong>Sector-led thinking</strong>Every operating environment has different priorities. We shape the conversation around the systems, people and outcomes involved.`)}
    <section class="section"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Industry landscape</span><h2>Capabilities for distinct sectors.</h2></div><p>Our portfolio spans industrial operations, financial services, public institutions and customer-facing digital businesses.</p></div>
      <div class="industry-groups">${industryGroups.map((group, groupIndex) => `<section class="industry-group${group.prominent ? " industry-group-featured" : ""}" aria-labelledby="industry-group-${groupIndex}">
        <div class="industry-group-heading"><span class="card-index">${String(groupIndex + 1).padStart(2, "0")}</span><h3 id="industry-group-${groupIndex}">${group.title}</h3></div>
        <div class="industry-tags">${group.industries.map(name => `<span>${name}</span>`).join("")}</div>
      </section>`).join("")}</div>
    </div></section>
    <section class="section section-compact"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">A connected portfolio</span><h2>Enterprise and operational technology.</h2></div><p>TFG combines ICT, ELV, automation, instrumentation, engineering and software for enterprise IT and operational technology environments.</p></div>
      <div class="category-grid">${solutionDivisions.map(division => `<article class="category-panel"><h3>${division.title}</h3><p>${division.description}</p></article>`).join("")}</div>
    </div></section>
    ${ctaBand("Sector requirements differ", "Share your operating context and the outcomes you need.", "contact.html", "Make an enquiry")}`;
}

function renderExperience() {
  return `${hero("Our experience", "Experience across industry and enterprise.", "Our team brings experience across industrial automation, enterprise technology and engineering. That breadth informs how we understand requirements and approach complex projects.", `<strong>Team experience</strong>Professional experience across industrial, commercial and enterprise environments.`)}
    <section class="section"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Experience</span><h2>Experience across organisations and sectors.</h2></div><p>The organisations below reflect our team's prior professional experience, not a list of TFG clients or official partnerships.</p></div>
      ${pastExperienceOrganizations()}<p class="company-note">Logos and trademarks belong to their respective owners.</p>
    </div></section>
    <section class="section section-compact"><div class="container">
      <div class="experience-feature">
        <div><span class="eyebrow section-kicker">Project experience</span><h2>Automation work across several regions.</h2><p class="body-copy">Our team members have delivered automation project work in India and internationally, including in Canada, the United Kingdom, the United States, Oman and the Philippines.</p></div>
        <div class="scope-note"><strong>Regional experience</strong><p>India · Canada · United Kingdom · United States · Oman · Philippines</p></div>
      </div>
    </div></section>
    ${ctaBand("Experience relevant to your project", "Tell us what you need to deliver and we can discuss the closest matching capabilities.", "contact.html", "Talk to TFG")}`;
}

function renderAbout() {
  const values = [
    ["Ethics", "Conduct business with integrity and accountability."],
    ["Commitment", "Follow through on responsibilities and customer requirements."],
    ["Nurturing", "Support people and foster their development."],
    ["Respect for all", "Treat people fairly and with consideration."],
    ["Right the first time", "Value quality and correctness in delivery."],
    ["Learning & sharing", "Build a culture of learning and sharing knowledge."]
  ];
  return `${hero("About TechFusionGulf", "A multidisciplinary technology company, based in Muscat.", "TechFusionGulf is an Oman-based ICT, engineering and technology solutions company established in 2023.")}
    <section class="section"><div class="container intro-grid">
      <div><span class="eyebrow section-kicker">Company introduction</span><h2>Connecting digital enterprise and operational technology.</h2></div>
      <div class="intro-aside"><strong>Connecting digital enterprise with operational technology.</strong><p class="body-copy">TechFusionGulf delivers enterprise ICT, industrial automation, engineering design, integration and software. By bringing digital systems and plant technologies into one conversation, we help customers plan practical solutions for their operating context.</p><p class="body-copy">Our mission is to enable customer growth through engineering services built on automated solutions—shortening engineering cycles and improving productivity, accuracy and standardisation.</p></div>
    </div></section>
    <section class="section section-compact"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Vision &amp; approach</span><h2>Value through engineering.</h2></div><p>Our vision is to be a leading ICT, IT security, automation and data integration solutions provider—adding value and enhancing return on customer investment.</p></div>
      <div class="process-grid">
        <div class="process-step"><span class="process-number">01 / UNDERSTAND</span><h3>Start with requirements</h3><p>Align the engagement with the customer's needs and operating environment.</p></div>
        <div class="process-step"><span class="process-number">02 / DESIGN</span><h3>Plan the solution</h3><p>Engineering design, architecture and system selection as scope requires.</p></div>
        <div class="process-step"><span class="process-number">03 / IMPLEMENT</span><h3>Integrate and deliver</h3><p>Configuration, integration, installation and commissioning where applicable.</p></div>
        <div class="process-step"><span class="process-number">04 / SUPPORT</span><h3>Support operations</h3><p>Troubleshooting and maintenance support according to the agreed engagement.</p></div>
      </div>
    </div></section>
    <section class="section section-compact"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Values</span><h2>How we aim to work.</h2></div></div>
      <div class="values-grid">${values.map(([title, copy]) => `<article class="value-card"><h3>${title}</h3><p>${copy}</p></article>`).join("")}</div>
      <div class="scope-note scope-note-spaced"><strong>Safety &amp; health.</strong> We are committed to preventing harm and providing a healthy work environment.</div>
    </div></section>
    ${ctaBand("Based in Muscat", "Connect with TechFusionGulf about your project or enquiry.", "contact.html", "Contact the team")}`;
}


function renderAvalon() {
  const categoryCards = avalonCategories.map((category, index) => `
    <a class="norden-category-card" href="#catalogue" data-category-link="${category.id}">
      <span class="card-index">${String(index + 1).padStart(2, "0")}</span>
      <h3>${category.title}</h3>
      <p>${category.description}</p>
      <span class="card-arrow">Explore products →</span>
    </a>`).join("");
  const productCards = avalonProductFamilies.map(product => {
    const category = avalonCategories.find(item => item.id === product.category);
    return `
      <article class="norden-product-card" data-category="${product.category}" data-search="${(product.title + " " + product.description + " " + category.title).toLowerCase()}">
        <span class="norden-product-category">${category.title}</span>
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <a class="text-link" href="${basePath()}contact.html?topic=Avalon&amp;product=${encodeURIComponent(product.title)}">Enquire about this product →</a>
      </article>`;
  }).join("");
  return `${hero("Avalon Networks · Product enquiries in Oman", "Avalon Networks, through TechFusionGulf.", "Explore structured copper cabling, fiber optic connectivity, equipment racks and cabinet accessories.", `<strong>Product enquiries</strong>Contact TechFusionGulf for product information, model-specific specifications, datasheets and quotation requests in Oman.`)}
    <section class="section section-compact"><div class="container">
      <div class="norden-intro-panel">
        <span class="eyebrow section-kicker">Avalon at TechFusionGulf</span>
        <h2>Passive infrastructure for connected environments.</h2>
        <p class="body-copy">Contact TechFusionGulf for Avalon Networks product enquiries in Oman. Browse the product families below and contact our team for model selection, current documentation, availability and quotations.</p>
        <a class="button" href="${basePath()}contact.html?topic=Avalon">Enquire about Avalon <span aria-hidden="true">↗</span></a>
      </div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Product portfolio</span><h2>Explore by category.</h2></div><p>Browse the main product areas within Avalon's portfolio. Select a category to view its product families.</p></div>
      <div class="norden-category-grid">${categoryCards}</div>
    </div></section>
    <section class="section section-compact" id="catalogue"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Avalon catalogue</span><h2>Browse product families.</h2></div><p>Use the search and category filter to find a product family, then send an enquiry directly to TechFusionGulf.</p></div>
      <div class="norden-catalogue-controls">
        <label class="norden-search-label" for="norden-search">Search catalogue
          <input id="norden-search" type="search" placeholder="Search products or categories" autocomplete="off">
        </label>
        <label class="norden-filter-label" for="norden-category-filter">Category
          <select id="norden-category-filter">
            <option value="all">All categories</option>
            ${avalonCategories.map(category => `<option value="${category.id}">${category.title}</option>`).join("")}
          </select>
        </label>
      </div>
      <p class="norden-results-count" id="norden-results-count" aria-live="polite">${avalonProductFamilies.length} product families</p>
      <div class="norden-product-grid" id="norden-product-grid">${productCards}</div>
      <p class="norden-empty-state" id="norden-empty-state" hidden>No product families match that search. Try another term or category.</p>
      <p class="company-note">This catalogue presents product families, not a live stock list. Exact models, technical specifications, datasheets, compatibility and availability are confirmed against current Avalon documentation for each enquiry. <a href="https://www.avalonnetworks.co.uk/" target="_blank" rel="noopener noreferrer">Manufacturer website ↗</a>.</p>
    </div></section>
    ${ctaBand("Avalon product enquiries", "Looking for a particular product or specification?", "contact.html?topic=Avalon", "Enquire with TFG")}`;
}

function renderNorden() {
  const portfolioHighlights = [
    { title: "Intelligent surveillance", image: "Norden-Communication-cctv-camera.jpg", alt: "Norden CCTV camera products" },
    { title: "Critical power", image: "Norden-Communication-ups.jpg", alt: "Norden uninterruptible power supply products" },
    { title: "Data centre cabinets", image: "Norden-Floor-Stand-Cabinet.webp", alt: "Norden floor-standing network cabinet" },
    { title: "Structured cabling", image: "Structured-Cabling-Solutions-from-Norden-Communication.png", alt: "Norden structured cabling and network connectivity products" }
  ];
  const categoryCards = nordenCategories.map((category, index) => `
    <a class="norden-category-card" href="#catalogue" data-category-link="${category.id}">
      <span class="card-index">${String(index + 1).padStart(2, "0")}</span>
      <h3>${category.title}</h3>
      <p>${category.description}</p>
      <span class="card-arrow">Explore products →</span>
    </a>`).join("");
  const productCards = nordenProductFamilies.map(product => {
    const category = nordenCategories.find(item => item.id === product.category);
    return `
      <article class="norden-product-card" data-category="${product.category}" data-search="${(product.title + " " + product.description + " " + category.title).toLowerCase()}">
        <span class="norden-product-category">${category.title}</span>
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <a class="text-link" href="${basePath()}contact.html?topic=Norden&amp;product=${encodeURIComponent(product.title)}">Enquire about this product →</a>
      </article>`;
  }).join("");
  return `${hero("Norden · Authorized distributor in Oman", "Norden technology, through TechFusionGulf.", "Explore Norden's portfolio of products across surveillance, cabling, professional AV, power, access control, fire safety and data-centre infrastructure.", `<strong>Product enquiries</strong>Contact TechFusionGulf for product information, model-specific specifications, datasheets and quotation requests in Oman.`)}
    <section class="section section-compact"><div class="container">
      <div class="norden-intro-panel">
        <span class="eyebrow section-kicker">Norden at TechFusionGulf</span>
        <h2>Technology for connected, secure and operational environments.</h2>
        <p class="body-copy">TechFusionGulf is an authorized distributor of Norden products in Oman. Browse the product families below and contact our team for model selection, current documentation, availability and quotations.</p>
        <a class="button" href="${basePath()}contact.html?topic=Norden">Enquire about Norden <span aria-hidden="true">↗</span></a>
      </div>
    </div></section>
    <section class="section section-compact"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Norden portfolio</span><h2>A closer look at selected product ranges.</h2></div><p>Explore selected product ranges and send your enquiry directly to TechFusionGulf.</p></div>
      <div class="norden-portfolio-grid">${portfolioHighlights.map(item => `
        <figure class="norden-portfolio-card">
          <div class="norden-portfolio-image">
            <img src="${basePath()}assets/norden/${item.image}" alt="${item.alt}" loading="lazy" decoding="async">
          </div>
          <figcaption><span>${item.title}</span><span class="norden-portfolio-label">Enquire through TechFusionGulf</span></figcaption>
        </figure>`).join("")}</div>
      <p class="company-note">Product imagery: Norden Communication.</p>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Product portfolio</span><h2>Explore by category.</h2></div><p>Browse the main product areas within Norden's portfolio. Select a category to view its product families.</p></div>
      <div class="norden-category-grid">${categoryCards}</div>
    </div></section>
    <section class="section section-compact" id="catalogue"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Norden catalogue</span><h2>Browse product families.</h2></div><p>Use the search and category filter to find a product family, then send an enquiry directly to TechFusionGulf.</p></div>
      <div class="norden-catalogue-controls">
        <label class="norden-search-label" for="norden-search">Search catalogue
          <input id="norden-search" type="search" placeholder="Search products or categories" autocomplete="off">
        </label>
        <label class="norden-filter-label" for="norden-category-filter">Category
          <select id="norden-category-filter">
            <option value="all">All categories</option>
            ${nordenCategories.map(category => `<option value="${category.id}">${category.title}</option>`).join("")}
          </select>
        </label>
      </div>
      <p class="norden-results-count" id="norden-results-count" aria-live="polite">${nordenProductFamilies.length} product families</p>
      <div class="norden-product-grid" id="norden-product-grid">${productCards}</div>
      <p class="norden-empty-state" id="norden-empty-state" hidden>No product families match that search. Try another term or category.</p>
      <p class="company-note">This catalogue presents product families, not a live stock list. Exact models, technical specifications, datasheets, compatibility and availability are confirmed against current Norden documentation for each enquiry.</p>
    </div></section>
    ${ctaBand("Norden product enquiries", "Looking for a particular product or specification?", "contact.html?topic=Norden", "Enquire with TFG")}`;
}

function renderPlanet() {
  const portfolioHighlights = [
  {
    "title": "Enterprise networking",
    "image": "assets/planet/enterprise.svg",
    "alt": "Illustrative networking equipment"
  },
  {
    "title": "Industrial Ethernet",
    "image": "assets/planet/industrial.svg",
    "alt": "Illustrative networking equipment"
  },
  {
    "title": "Power over Ethernet",
    "image": "assets/planet/poe.svg",
    "alt": "Illustrative networking equipment"
  },
  {
    "title": "AI surveillance",
    "image": "assets/planet/surveillance.svg",
    "alt": "Illustrative networking equipment"
  }
];
  const categoryCards = planetCategories.map((category, index) => `
    <a class="norden-category-card" href="#catalogue" data-category-link="${category.id}">
      <span class="card-index">${String(index + 1).padStart(2, "0")}</span>
      <h3>${category.title}</h3>
      <p>${category.description}</p>
      <span class="card-arrow">Explore products →</span>
    </a>`).join("");
  const productCards = planetProductFamilies.map(product => {
    const category = planetCategories.find(item => item.id === product.category);
    return `
      <article class="norden-product-card" data-category="${product.category}" data-search="${(product.title + " " + product.description + " " + category.title).toLowerCase()}">
        <span class="norden-product-category">${category.title}</span>
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <a class="text-link" href="${basePath()}contact.html?topic=PLANET&amp;product=${encodeURIComponent(product.title)}">Enquire about this product →</a>
      </article>`;
  }).join("");
  return `${hero("PLANET · Authorized distributor in Oman", "Think PLANET Technology. Think TechFusionGulf.", "Explore PLANET Technology's portfolio of enterprise networking, industrial Ethernet, Power over Ethernet, network security and industrial automation.", `<strong>Product enquiries</strong>Contact TechFusionGulf for product information, model-specific specifications, datasheets and quotation requests in Oman.`)}
    <section class="section section-compact"><div class="container">
      <div class="norden-intro-panel">
        <span class="eyebrow section-kicker">PLANET at TechFusionGulf</span>
        <h2>Intelligent connectivity for enterprise and industrial environments.</h2>
        <p class="body-copy">TechFusionGulf is an authorized distributor of PLANET Technology products in Oman. Browse the product families below and contact our team for model selection, current documentation, availability and quotations.</p>
        <a class="button" href="${basePath()}contact.html?topic=PLANET">Enquire about PLANET <span aria-hidden="true">↗</span></a>
      </div>
    </div></section>
    <section class="section section-compact"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">PLANET portfolio</span><h2>A closer look at selected product ranges.</h2></div><p>Explore selected product ranges and send your enquiry directly to TechFusionGulf.</p></div>
      <div class="norden-portfolio-grid">${portfolioHighlights.map(item => `
        <figure class="norden-portfolio-card">
          <div class="norden-portfolio-image">
            <img src="${item.image}" width="800" height="450" alt="${item.alt}" loading="lazy" decoding="async">
          </div>
          <figcaption><span>${item.title}</span><span class="norden-portfolio-label">Enquire through TechFusionGulf</span></figcaption>
        </figure>`).join("")}</div>
      <p class="company-note">Illustrative networking graphics; manufacturer photography pending. <a href="https://www.planet.com.tw/en" target="_blank" rel="noopener noreferrer">Manufacturer website ↗</a>.</p>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">Product portfolio</span><h2>Explore by category.</h2></div><p>Browse the main product areas within PLANET's portfolio. Select a category to view its product families.</p></div>
      <div class="norden-category-grid">${categoryCards}</div>
    </div></section>
    <section class="section section-compact" id="catalogue"><div class="container">
      <div class="section-heading"><div><span class="eyebrow section-kicker">PLANET catalogue</span><h2>Browse product families.</h2></div><p>Use the search and category filter to find a product family, then send an enquiry directly to TechFusionGulf.</p></div>
      <div class="norden-catalogue-controls">
        <label class="norden-search-label" for="norden-search">Search catalogue
          <input id="norden-search" type="search" placeholder="Search products or categories" autocomplete="off">
        </label>
        <label class="norden-filter-label" for="norden-category-filter">Category
          <select id="norden-category-filter">
            <option value="all">All categories</option>
            ${planetCategories.map(category => `<option value="${category.id}">${category.title}</option>`).join("")}
          </select>
        </label>
      </div>
      <p class="norden-results-count" id="norden-results-count" aria-live="polite">${planetProductFamilies.length} product families</p>
      <div class="norden-product-grid" id="norden-product-grid">${productCards}</div>
      <p class="norden-empty-state" id="norden-empty-state" hidden>No product families match that search. Try another term or category.</p>
      <p class="company-note">This catalogue presents product families, not a live stock list. Exact models, technical specifications, datasheets, compatibility and availability are confirmed against current PLANET documentation for each enquiry.</p>
    </div></section>
    ${ctaBand("PLANET product enquiries", "Looking for a particular product or specification?", "contact.html?topic=PLANET", "Enquire with TFG")}`;
}

function renderContact(){return `${hero("Contact","Start with a conversation.","Share a project, service or technology enquiry with TechFusionGulf.")}
<section class="section"><div class="container contact-grid"><div class="contact-details"><span class="eyebrow section-kicker">Reach TechFusionGulf</span><h2>Tell us about your requirement.</h2>
<form id="enquiry-form" class="enquiry-form" method="post"><div class="enquiry-fields"><label>Name<input name="name" autocomplete="name" required></label><label>Organisation<input name="organisation" autocomplete="organization" required></label><label>Business email<input name="email" type="email" autocomplete="email" required></label><label>Phone (optional)<input name="phone" type="tel" autocomplete="tel"></label><label>Nature of enquiry<select name="nature"><option>Request a quotation</option><option>Technical assistance</option><option>Project requirement</option><option>Business partnership</option></select></label><label>Topic<select name="topic"><option>Technology &amp; Infrastructure</option><option>Industrial</option><option>Engineering</option><option>Building &amp; Digital</option><option>PLANET</option><option>Avalon</option><option>Norden</option><option>Other</option></select></label></div><label>Product / model (optional)<input name="product"></label><label>Message<textarea name="message" rows="5" required placeholder="Model numbers, quantities, specifications or project requirements"></textarea></label><div class="enquiry-trap" aria-hidden="true"><label>Leave blank<input name="_gotcha" tabindex="-1" autocomplete="off"></label></div><button type="submit" class="button">Prepare enquiry ↗</button><p role="status" aria-live="polite" id="enquiry-status">Send your enquiry using your email application.</p><noscript><p>Please use the email address alongside this form if JavaScript is disabled.</p></noscript></form></div><aside class="contact-card"><strong>Business Enquiries</strong><a href="mailto:sales@techfusiongulf.com">sales@techfusiongulf.com</a><p>Muscat, Sultanate of Oman.</p><p>For BOQs, RFQs and technical specifications, attach your files when emailing us.</p></aside></div></section>`;}
const pages = {
  home: renderHome,
  solutions: renderSolutions,
  solution: renderSolutionDetail,
  industries: renderIndustries,
  experience: renderExperience,
  about: renderAbout,
  planet: renderPlanet,
  avalon: renderAvalon,
  norden: renderNorden,
  contact: renderContact
};


return {header:renderHeader(),footer:renderFooter(),main:pages[dataset.page]()};}
function esc(s){return String(s).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;")}
function generate(p,data,site,endpoint=""){const {path,dataset,title,description}=p,base=path.includes("/")?"../":"",url=site+"/"+(path==="index.html"?"":path),image=site+"/assets/brand/tfg-social-preview.png",socialTitle=dataset.page==="home"?"TechFusionGulf | Value-Added Technology Distributor":title,socialDescription=dataset.page==="home"?"Delivering enterprise technology, network infrastructure and industrial solutions across Oman and beyond.":description,r=renderPage(dataset,data);const body=r.main.replace('<form id="enquiry-form"','<form id="enquiry-form"'+(endpoint?' data-endpoint="'+esc(endpoint)+'" action="'+esc(endpoint)+'"':'')).replace(endpoint?'Prepare enquiry':'__no_match__','Submit enquiry').replace(endpoint?'Send your enquiry using your email application.':'__no_match__','Submit your enquiry directly to our team.');const schema=dataset.page==="home"?{"@context":"https://schema.org","@type":"Organization",name:"TechFusionGulf",url:site,email:"sales@techfusiongulf.com",logo:site+"/assets/brand/tfg-logo.png"}:dataset.page==="solution"?{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:site},{"@type":"ListItem",position:2,name:"Solutions",item:site+"/solutions.html"},{"@type":"ListItem",position:3,name:title,item:url}]}:null;return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#F6EEE5"><title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'"><link rel="canonical" href="'+esc(url)+'"><meta property="og:title" content="'+esc(socialTitle)+'"><meta property="og:description" content="'+esc(socialDescription)+'"><meta property="og:url" content="'+esc(url)+'"><meta property="og:type" content="website"><meta property="og:site_name" content="TechFusionGulf"><meta property="og:image" content="'+esc(image)+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/png"><meta property="og:image:alt" content="TechFusionGulf — Technology. Infrastructure. Engineering."><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(socialTitle)+'"><meta name="twitter:description" content="'+esc(socialDescription)+'"><meta name="twitter:image" content="'+esc(image)+'"><link rel="icon" href="'+base+'assets/brand/tfg-logo.png"><link rel="stylesheet" href="'+base+'styles.css"><script defer src="'+base+'site.js"></script>'+(schema?'<script type="application/ld+json">'+JSON.stringify(schema).replaceAll("<","\\u003c")+'</script>':'')+'</head><body data-page="'+esc(dataset.page)+'"'+(dataset.solution?' data-solution="'+esc(dataset.solution)+'"':'')+'><a class="skip-link" href="#main-content">Skip to content</a><div id="site-header">'+r.header+'</div><main id="main-content">'+body+'</main><div id="site-footer">'+r.footer+'</div></body></html>\n'}
function sitemap(specs,site){return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+specs.map(p=>'<url><loc>'+site+'/'+(p.path==="index.html"?"":p.path)+'</loc></url>').join("")+'</urlset>\n'}

const data=JSON.parse(readFileSync(new URL("./data.json",import.meta.url),"utf8")),specs=JSON.parse(readFileSync(new URL("./pages.json",import.meta.url),"utf8")),site=(process.env.SITE_URL||"https://techfusiongulf.com").replace(/\/$/,"");for(const p of specs)writeFileSync(new URL("../"+p.path,import.meta.url),generate(p,data,site,process.env.PUBLIC_FORM_ENDPOINT||""));writeFileSync(new URL("../sitemap.xml",import.meta.url),sitemap(specs,site));writeFileSync(new URL("../robots.txt",import.meta.url),"User-agent: *\nAllow: /\nSitemap: "+site+"/sitemap.xml\n");console.log("Generated "+specs.length+" static pages");
