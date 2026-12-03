/* Forum Romanum portfolio — rendering and behaviour. Content comes from data.js. */
(function () {
  "use strict";
  var D = window.PORTFOLIO;
  var doc = document;
  var root = doc.documentElement;
  var page = doc.body.getAttribute("data-page") || "home";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse = window.matchMedia("(pointer: coarse)").matches;
  var lenis = null;

  /* ------------------------------------------------------------ helpers */
  function toRoman(n) {
    var map = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    var out = "";
    n = Math.floor(n);
    if (n <= 0) return "N";
    map.forEach(function (m) { while (n >= m[0]) { out += m[1]; n -= m[0]; } });
    return out;
  }
  window.toRoman = toRoman;
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function plain(html) { var t = doc.createElement("div"); t.innerHTML = html; return t.textContent; }
  function initials(name) { return name.split(/\s+/).map(function (w) { return w.charAt(0); }).join("").toUpperCase(); }
  function statValue(s) { return typeof s.value === "function" ? s.value(D) : s.value; }
  function ext(url) { return /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""; }

  /* ------------------------------------------------------------ icons (thin-stroke, hand drawn) */
  var P = {
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7.5 10.5v6M7.5 7.5v.01M11.5 16.5v-6M11.5 13a2.5 2.5 0 0 1 5 0v3.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3.5 6.5 12 13l8.5-6.5"/>',
    appstore: '<circle cx="12" cy="12" r="9"/><path d="M8.5 16 12 8.5l3.5 7.5M9.7 13.4h4.6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    play: '<path d="M7 5l12 7-12 7z"/>',
    menu: '<path d="M4 7h16M6 12h12M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    leaf: '<path d="M5 19C5 11 11 5 19 5c0 8-6 14-14 14zM5 19l7.5-7.5"/>',
    flow: '<rect x="3" y="4" width="7" height="5"/><rect x="14" y="15" width="7" height="5"/><path d="M6.5 9v3.5a2 2 0 0 0 2 2H14M17.5 15v-3"/><circle cx="17.5" cy="9" r="2.5"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4.5"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    brain: '<path d="M9.5 4A3 3 0 0 0 6.5 7a3 3 0 0 0-2 5.2 3 3 0 0 0 2 5A3 3 0 0 0 12 18V5.5A3 3 0 0 0 9.5 4zM14.5 4A3 3 0 0 1 17.5 7a3 3 0 0 1 2 5.2 3 3 0 0 1-2 5A3 3 0 0 1 12 18"/>',
    scroll: '<path d="M7 4h11a2 2 0 0 1 0 4h-1v10a2 2 0 0 1-2 2H6a2 2 0 0 1 0-4h1z"/><path d="M10 8.5h4.5M10 11.5h4.5M10 14.5h3"/>',
    server: '<rect x="4" y="4" width="16" height="6.5" rx="1"/><rect x="4" y="13.5" width="16" height="6.5" rx="1"/><path d="M8 7.2h.01M8 16.8h.01M12 7.2h4M12 16.8h4"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4.5l-4 15"/>',
    window: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01"/>',
    tools: '<path d="M14.7 6.3a4 4 0 0 0 5 5l-8.4 8.4a2.1 2.1 0 1 1-3-3l8.4-8.4a4 4 0 0 0-2-2zM14.7 6.3 17 4"/>',
    chart: '<path d="M4 20h16M7 16.5v-4M12 16.5V7.5M17 16.5v-7"/>',
    sun: '<path d="M4.6 19.4a10 10 0 0 1-.9-12.2M19.4 19.4a10 10 0 0 0 .9-12.2M4 15.5l-1.6.4M3.6 11.2 2 10.4M20 15.5l1.6.4M20.4 11.2l1.6-.8"/><circle cx="12" cy="12" r="3.2"/><path d="M12 5.8v1.4M12 16.8v1.4M5.8 12h1.4M16.8 12h1.4M7.7 7.7l1 1M15.3 15.3l1 1M16.3 7.7l-1 1M8.7 15.3l-1 1"/>',
    moon: '<path d="M4.6 19.4a10 10 0 0 1-.9-12.2M19.4 19.4a10 10 0 0 0 .9-12.2M4 15.5l-1.6.4M3.6 11.2 2 10.4M20 15.5l1.6.4M20.4 11.2l1.6-.8"/><path d="M16 14.6A5 5 0 0 1 9.4 8a5 5 0 1 0 6.6 6.6z"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (P[name] || "") + "</svg>";
  }

  /* ------------------------------------------------------------ ornaments */
  function leaves(cx, cy, r, a0, a1, n, flip) {
    var out = "";
    for (var i = 0; i < n; i++) {
      var a = (a0 + (a1 - a0) * (i + 0.5) / n) * Math.PI / 180;
      var x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      var rot = (a * 180 / Math.PI) + (flip ? -55 : 55);
      out += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="3.6" ry="1.5" transform="rotate(' + rot.toFixed(0) + " " + x.toFixed(1) + " " + y.toFixed(1) + ')"/>';
    }
    return out;
  }
  function wreath(size) {
    var c = size / 2, r = size / 2 - 6;
    return '<svg viewBox="0 0 ' + size + " " + size + '" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1">' +
      '<path d="M' + (c - 4) + " " + (size - 4) + "A" + r + " " + r + " 0 0 1 " + (c - 6) + ' 5"/><path d="M' + (c + 4) + " " + (size - 4) + "A" + r + " " + r + " 0 0 0 " + (c + 6) + ' 5"/></g>' +
      '<g fill="currentColor" opacity=".85">' + leaves(c, c, r, 100, 255, 8, false) + leaves(c, c, r, 80, -75, 8, true) + "</g></svg>";
  }
  function laurel() {
    var l = "", i;
    for (i = 0; i < 6; i++) {
      var x = 52 - i * 8, y = 17 - Math.sin(i * 0.45) * 5;
      l += '<ellipse cx="' + x + '" cy="' + (y - 4).toFixed(1) + '" rx="4.4" ry="1.6" transform="rotate(-30 ' + x + " " + (y - 4).toFixed(1) + ')"/>';
      l += '<ellipse cx="' + (x - 2) + '" cy="' + (y + 4).toFixed(1) + '" rx="4.4" ry="1.6" transform="rotate(30 ' + (x - 2) + " " + (y + 4).toFixed(1) + ')"/>';
    }
    var stem = '<path d="M56 17 Q30 17 6 9" fill="none" stroke="currentColor" stroke-width="1"/>';
    return '<svg viewBox="0 0 120 34" aria-hidden="true"><g fill="currentColor">' + stem + l + '</g><g fill="currentColor" transform="matrix(-1 0 0 1 120 0)">' + stem + l +
      '</g><rect x="57" y="14" width="6" height="6" transform="rotate(45 60 17)" fill="none" stroke="currentColor"/></svg>';
  }
  function pediment(mono) {
    return '<svg class="pediment" viewBox="0 0 980 150" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1">' +
      '<path d="M2 148 L490 6 L978 148 Z"/><path d="M58 140 L490 24 L922 140 Z" opacity=".55"/><path d="M2 148h976" stroke-width="2"/>' +
      (mono ? '<g transform="translate(460 74)">' + wreath(60).replace("<svg ", '<svg width="60" height="60" ') + "</g>" : "") + "</svg>";
  }
  function columnHTML() { return '<div class="column" aria-hidden="true"><span class="capital"></span><span class="shaft"></span><span class="base"></span></div>'; }
  var KEYSTONE = '<span class="keystone" aria-hidden="true"><svg viewBox="0 0 36 44" fill="none" stroke="currentColor" stroke-width="1"><path d="M1 1h34l-7 42H8z"/><path d="M6 5h24l-5.6 34H11.6z" opacity=".55"/></svg></span>';
  function inscription() { return plain(D.site.name).toUpperCase().replace(/U/g, "V").split(/\s+/).join(" · "); }
  var capitalSVG = '<svg viewBox="0 0 40 22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M3 5h34M8 5c-5 0-6 4-4 6s5 0 4-2-3-1-3 0M32 5c5 0 6 4 4 6s-5 0-4-2 3-1 3 0M11 12h18M13 12v10M27 12v10M17 12v10M23 12v10"/></svg>';
  function plate(p, n) {
    return '<svg class="plate" viewBox="0 0 860 420" role="img" aria-label="Engraved plate for ' + plain(p.title) + ' (no screenshot yet)">' +
      '<g fill="none" stroke="currentColor" stroke-width="1"><rect x="14" y="14" width="832" height="392"/><rect x="24" y="24" width="812" height="372" opacity=".5"/>' +
      '<path d="M290 360V190a140 140 0 0 1 280 0v170"/><path d="M302 360V192a128 128 0 0 1 256 0v168" opacity=".5"/><path d="M250 360h360M240 372h380"/></g>' +
      '<text x="430" y="250" text-anchor="middle" font-size="64" letter-spacing="6">' + n + '</text>' +
      '<text x="430" y="300" text-anchor="middle" font-size="16" letter-spacing="5">' + plain(p.title).toUpperCase() + "</text></svg>";
  }

  /* ------------------------------------------------------------ shared pieces */
  function secHead(id, la, en, lead) {
    return '<header class="sec-head" data-reveal><div class="entablature" aria-hidden="true"></div><span class="eyebrow">' + la + '</span><h2 class="sec-title" id="' + id + '-title">' + en +
      '</h2><span class="rule" aria-hidden="true"></span>' + (lead ? '<p class="sec-lead">' + lead + "</p>" : "") + "</header>";
  }
  function laurelDivider() { return '<div class="laurel" aria-hidden="true">' + laurel() + "</div>"; }
  function label(la, en) { return '<p class="label"><span class="la">' + la + '</span><span class="en">' + en + "</span></p>"; }
  function socials() {
    var L = D.links;
    return '<a href="' + L.github + '" target="_blank" rel="noopener" aria-label="GitHub">' + icon("github") + "</a>" +
      '<a href="' + L.linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn">' + icon("linkedin") + "</a>" +
      '<a href="' + L.email + '" aria-label="Email ' + L.emailText + '">' + icon("mail") + "</a>";
  }
  function proofStrip() {
    return '<div class="proof" data-reveal>' + D.stats.map(function (s) {
      var v = statValue(s), suf = s.suffix || "";
      return '<div class="proof-item"><span class="numeral" aria-hidden="true">' + toRoman(v) + suf + '</span><span class="arabic">' + v + suf + " " + s.label + "</span></div>";
    }).join("") + "</div>";
  }
  function numeralOf(p) { return toRoman(D.projects.indexOf(p) + 1); }
  function linkKindIcon(k) { return k === "github" ? "github" : k === "appstore" ? "appstore" : k === "linkedin" ? "linkedin" : "arrow"; }

  /* ------------------------------------------------------------ chrome: nav + footer */
  function renderChrome() {
    $$("[data-site-name]").forEach(function (el) { el.innerHTML = D.site.name; });
    $$("[data-monogram]").forEach(function (el) {
      el.innerHTML = '<span class="sr-only">Home: </span>' + wreath(60) + "<span>" + initials(plain(D.site.name)) + "</span>";
      el.setAttribute("aria-label", plain(D.site.name) + " — home");
    });
    $$("[data-socials]").forEach(function (el) { el.innerHTML = socials(); });
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    $$("[data-capital]").forEach(function (el) { el.insertAdjacentHTML("afterbegin", capitalSVG); });
    $$("[data-icon]").forEach(function (el) { el.insertAdjacentHTML("afterbegin", icon(el.getAttribute("data-icon"))); });
    $$("[data-laurel]").forEach(function (el) { el.innerHTML = laurel(); });
    $$("[data-pediment]").forEach(function (el) { el.outerHTML = pediment(true); });
    $$(".theme-toggle").forEach(function (t) { t.innerHTML = icon("sun", "t-sun") + icon("moon", "t-moon"); });
  }

  /* ------------------------------------------------------------ home */
  function renderHome() {
    var S = D.site, L = D.links;
    var featured = D.projects.filter(function (p) { return p.featured; });
    var html = "";

    html += '<section id="home" class="facade" aria-labelledby="hero-name"><div class="wrap"><div class="temple">' + pediment(true) +
      '<div class="frieze"><h1 class="hero-name" id="hero-name"><span class="hero-greet" data-enter style="--i:0">Hi, I\'m</span>' + S.name + "</h1></div>" +
      '<div class="cella"><div class="col-flank col-flank--l">' + columnHTML() + '</div><div class="col-flank col-flank--r">' + columnHTML() + "</div>" +
      '<p class="hero-role" data-enter style="--i:1">' + S.role + '</p><p class="hero-summary" data-enter style="--i:2">' + S.summary + "</p>" +
      '<div class="btn-row" data-enter style="--i:3"><a class="btn btn--primary" href="projects.html">View My Work ' + icon("arrow") + '</a><a class="btn btn--ghost" href="#contact">Get In Touch</a></div>' +
      '<div class="socials" data-enter style="--i:4">' + socials() + "</div></div>" +
      '<div class="stylobate" aria-hidden="true"></div></div>' + proofStrip() +
      '<a class="scroll-cue" href="#about" aria-label="Scroll to About">' + capitalSVG + "<i></i></a></div></section>";

    html += laurelDivider();

    // About
    var ph = S.photo;
    html += '<section id="about" class="section" aria-labelledby="about-title"><div class="wrap">' + secHead("about", "De Me", "About") +
      '<figure class="niche" data-reveal><picture><source srcset="' + ph.src + '" type="image/webp"><img src="' + ph.fallback + '" width="' + ph.width + '" height="' + ph.height + '" alt="' + ph.alt + '" loading="lazy" decoding="async"></picture></figure>' +
      '<div class="bio" data-reveal>' + D.about.map(function (p) {
        return typeof p === "string" ? "<p>" + p + "</p>" :
          "<p>" + p.intro + '</p><ul class="eventus bio-list">' + p.items.map(function (it) { return "<li>" + icon("leaf", "leaf") + "<span>" + it + "</span></li>"; }).join("") + "</ul>";
      }).join("") + "</div>" +
      '<div class="tabula" data-reveal><h3>Education</h3>' + D.education.map(function (e) {
        return '<p class="degree"><strong>' + e.degree + "</strong><span>" + e.school + ' <span class="nowrap">· ' + e.date + "</span></span></p>";
      }).join("") + "</div>" +
      '<details class="curriculum" data-reveal><summary><span class="plus" aria-hidden="true"></span>Curriculum<span class="plus" aria-hidden="true"></span></summary><div class="cw">' +
      D.coursework.map(function (g) { return "<h4>" + g.group + "</h4><ul>" + g.courses.map(function (c) { return "<li>" + c + "</li>"; }).join("") + "</ul>"; }).join("") +
      "</div></details></div></section>";

    html += laurelDivider();

    // Featured
    html += '<section id="projects" class="section" aria-labelledby="projects-title"><div class="wrap">' + secHead("projects", "Opera", "Featured Projects") +
      '<div class="forum">' + featured.map(function (p, i) {
        var tag = p.cardTagline || p.tagline;
        return '<a class="coffer" href="projects.html#' + p.slug + '" data-reveal style="--i:' + (i % 3) + '">' +
          (p.cardBadge ? '<span class="badge">' + p.cardBadge + "</span>" : "") +
          '<span class="opus-num">Opus ' + numeralOf(p) + '</span><div class="h3wrap"><h3>' + p.title + "</h3></div><p>" + tag + "</p>" +
          '<div class="stats">' + (p.cardStats || []).slice(0, 2).map(function (s) { return '<span class="stat">' + s + "</span>"; }).join("") + "</div>" +
          '<ul class="chips">' + (p.cardTech || p.tech.slice(0, 4)).map(function (t) { return '<li class="chip">' + t + "</li>"; }).join("") + "</ul>" +
          '<span class="foot"><span>' + p.date + '</span><span class="more">Details →</span></span></a>';
      }).join("") + "</div>" +
      '<div class="see-all"><a class="btn btn--ghost" href="projects.html">See All ' + D.projects.length + " Projects " + icon("arrow") + "</a></div></div></section>";

    html += laurelDivider();

    // Skills
    html += '<section id="skills" class="section" aria-labelledby="skills-title"><div class="wrap">' + secHead("skills", "Artes", "Skills") +
      '<div class="colonnade">' + D.skills.map(function (s, i) {
        return '<div class="pillar" data-reveal style="--i:' + (i % 5) + '"><span class="cap" aria-hidden="true"></span><div class="shaft">' + icon(s.icon) + "<h3>" + s.title + "</h3><p>" + s.tools + '</p></div><span class="base" aria-hidden="true"></span></div>';
      }).join("") + "</div></div></section>";

    html += laurelDivider();

    // Experience
    html += '<section id="experience" class="section" aria-labelledby="experience-title"><div class="wrap">' + secHead("experience", "Cursus", "Experience") +
      '<div class="cursus">' + D.experience.map(function (e) {
        var co = e.companyUrl ? '<a class="u-link" href="' + e.companyUrl + '" target="_blank" rel="noopener">' + e.company + "</a>" : e.company;
        return '<article class="station" data-reveal><span class="node" aria-hidden="true">' + wreath(30) + "</span><h3>" + e.role + '</h3><p class="co">' + co + " · " + e.place + '</p><p class="when">' + e.dates + "</p><ul>" +
          e.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul></article>";
      }).join("") + "</div></div></section>";

    html += laurelDivider();

    // Contact
    html += '<section id="contact" class="section" aria-labelledby="contact-title"><div class="wrap"><div class="triumph" data-reveal><div class="attic" aria-hidden="true">' + inscription() + '</div>' +
      '<div class="opening">' + KEYSTONE + '<span class="eyebrow">Epistula</span><h2 class="sec-title" id="contact-title">Let\'s Work Together</h2><p class="sec-lead">' + S.lookingFor + "</p>" +
      '<div class="btn-row"><a class="btn btn--primary" href="' + L.email + '">' + icon("mail") + ' Email Me</a><a class="btn btn--ghost" href="' + L.linkedin + '" target="_blank" rel="noopener">' + icon("linkedin") +
      ' LinkedIn</a><a class="btn btn--ghost" href="' + L.github + '" target="_blank" rel="noopener">' + icon("github") + " GitHub</a></div></div></div></div></section>";

    $("#main").innerHTML = html;
  }

  /* ------------------------------------------------------------ projects */
  function renderProjects() {
    var S = D.site;
    var html = '<section class="basilica-hero" aria-labelledby="page-title"><div class="wrap">' + pediment(true) +
      '<span class="eyebrow" style="margin-top:22px">Opera</span><h1 class="page-title" id="page-title">My Projects</h1><span class="rule" aria-hidden="true" style="margin-top:0"></span>' +
      '<p class="sec-lead">' + S.projectsSubtitle + "</p>" + proofStrip() + "</div></section>";

    html += '<nav class="via" aria-label="Filter projects"><div class="wrap"><div class="via-tabs" role="toolbar">' + D.categories.map(function (c) {
      var n = c.id === "all" ? D.projects.length : D.projects.filter(function (p) { return p.category.indexOf(c.id) > -1; }).length;
      return '<button type="button" class="via-tab" data-filter="' + c.id + '" aria-pressed="' + (c.id === "all") + '">' + c.label + ' <span class="n" aria-label="(' + n + ' projects)">' + toRoman(n) + "</span></button>";
    }).join("") + "</div></div></nav>";

    html += '<div class="wrap" id="opera">' + D.projects.map(function (p, i) {
      var n = toRoman(i + 1);
      var cats = p.category.map(function (c) { var f = D.categories.filter(function (x) { return x.id === c; })[0]; return f ? f.label : c; }).join(" &amp; ");
      var meta = [cats, p.date].concat(p.meta || []).join('<span class="sep" aria-hidden="true">◆</span>');
      var links = p.links.slice();
      if (p.demo) links.unshift({ kind: "demo", label: "Live Demo", url: p.demo });
      // `image` may be one screenshot or a list; the first gets the pediment, the rest follow as smaller plates.
      var imgs = p.image ? [].concat(p.image) : [];
      var img = imgs.length
        ? imgs.map(function (im, k) {
            return '<figure class="tabula-img' + (k ? " tabula-img--extra" : "") + '" data-reveal>' +
              (k ? "" : '<svg class="pedi" viewBox="0 0 860 34" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor"><path d="M0 33.5 L430 1 L860 33.5" vector-effect="non-scaling-stroke"/></svg>') +
              '<div class="frame"><img src="' + im.src + '" width="' + im.width + '" height="' + im.height + '" alt="' + im.alt + '" loading="lazy" decoding="async"></div>' +
              (im.caption ? "<figcaption>" + im.caption + "</figcaption>" : "") + "</figure>";
          }).join("")
        : '<figure class="tabula-img tabula-img--plate" data-reveal><div class="frame">' + plate(p, n) + "</div></figure>";
      return (i ? laurelDivider() : "") +
        '<article class="opus" id="' + p.slug + '" data-category="' + p.category.join(" ") + '" aria-labelledby="' + p.slug + '-t">' +
        '<header class="opus-head" data-reveal><div class="medallion" aria-hidden="true"><span>' + n + '</span></div><p class="opus-meta"><span class="sr-only">Project ' + (i + 1) + ". </span>" + meta + "</p>" +
        (p.badge ? '<span class="opus-badge">' + p.badge + "</span>" : "") + "</header>" +
        '<div class="split"><div class="half half--l" data-reveal><h2 class="opus-title" id="' + p.slug + '-t">' + p.title + '</h2><p class="opus-tagline">' + p.tagline + '</p><div class="half-block">' +
        label("Problema", "The Problem") + "<p>" + p.problem + '</p></div></div><div class="axis-col" data-rise>' + columnHTML() + '</div><div class="half half--r" data-reveal style="--i:1"><div class="half-block">' +
        label("Solutio", p.solutionLabel || "What I Built") + "<p>" + p.solution + "</p></div></div></div>" + img +
        (p.metrics && p.metrics.length ? '<div class="opus-block" data-reveal>' + label("Numeri", "By the Numbers") + '<div class="numeri">' + p.metrics.map(function (m) { return '<div class="tile"><strong>' + m.value + "</strong><span>" + m.label + "</span></div>"; }).join("") + "</div></div>" : "") +
        (p.results && p.results.length ? '<div class="opus-block" data-reveal>' + label("Eventus", "Results") + '<ul class="eventus">' + p.results.map(function (r) { return "<li>" + icon("leaf", "leaf") + "<span>" + r + "</span></li>"; }).join("") + "</ul></div>" : "") +
        '<div class="opus-block" data-reveal>' + label("Instrumenta", "Technologies") + '<ul class="chips">' + p.tech.map(function (t) { return '<li class="chip">' + t + "</li>"; }).join("") + "</ul></div>" +
        '<div class="opus-block" data-reveal>' + label("Viae", "Links") + '<div class="viae">' + links.map(function (l, k) {
          return '<a class="btn ' + (k ? "btn--ghost" : "btn--primary") + '" href="' + l.url + '"' + ext(l.url) + ">" + icon(l.kind === "demo" ? "play" : linkKindIcon(l.kind)) + " " + l.label + "</a>";
        }).join("") + "</div></div></article>";
    }).join("") + "</div>";

    html += '<section class="section cta-arch" aria-labelledby="contact-title"><div class="wrap"><div class="triumph" data-reveal><div class="attic" aria-hidden="true">' + inscription() + '</div><div class="opening">' + KEYSTONE + '' +
      '<span class="eyebrow">Epistula</span><h2 class="sec-title" id="contact-title">Interested in Working Together?</h2><p class="sec-lead">' + S.projectsCta + '</p><div class="btn-row"><a class="btn btn--primary" href="index.html#contact">Get In Touch</a></div></div></div></div></section>';

    $("#main").innerHTML = html;
  }

  /* ------------------------------------------------------------ JSON-LD (from data) */
  function jsonLd() {
    var s = doc.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "Person", name: plain(D.site.name), url: D.site.url,
      jobTitle: plain(D.site.role.split("|")[0]).trim(), image: D.site.url + D.site.photo.fallback,
      email: D.links.email, address: { "@type": "PostalAddress", addressLocality: "Boston", addressRegion: "MA", addressCountry: "US" },
      alumniOf: D.education.filter(function (e) { return e.alumni !== false; }).map(function (e) { return { "@type": "CollegeOrUniversity", name: e.school }; }),
      sameAs: [D.links.github, D.links.linkedin]
    });
    doc.head.appendChild(s);
  }

  /* ------------------------------------------------------------ theme */
  function initTheme() {
    var btn = $(".theme-toggle");
    function set(t, store) {
      root.setAttribute("data-theme", t);
      if (btn) { btn.setAttribute("aria-label", t === "night" ? "Switch to day theme" : "Switch to night theme"); btn.setAttribute("aria-pressed", t === "night"); }
      var m = $('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "night" ? "#14110E" : "#F5F0E6");
      if (store) { try { localStorage.setItem("theme", t); } catch (e) { /* storage blocked */ } }
    }
    set(root.getAttribute("data-theme") || "day", false);
    $$(".theme-toggle").forEach(function (b) { b.addEventListener("click", function () { set(root.getAttribute("data-theme") === "night" ? "day" : "night", true); }); });
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function (e) { var saved = null; try { saved = localStorage.getItem("theme"); } catch (x) { /* */ } if (!saved) set(e.matches ? "night" : "day", false); };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
  }

  /* ------------------------------------------------------------ scrolling */
  function offset() {
    var nav = $(".site-header"), via = $(".via");
    return (nav ? nav.offsetHeight : 0) + (via ? via.offsetHeight : 0) + 12;
  }
  function scrollToEl(el, instant) {
    if (!el) return;
    if (lenis && !instant) { lenis.scrollTo(el, { offset: -offset() }); return; }
    var y = el.getBoundingClientRect().top + window.pageYOffset - offset();
    if (lenis) lenis.scrollTo(Math.max(0, y), { immediate: true });
    else window.scrollTo({ top: Math.max(0, y), behavior: instant || reduced ? "auto" : "smooth" });
  }
  function initLenis() {
    if (!window.Lenis || reduced || coarse) return;
    try {
      lenis = new window.Lenis({ lerp: 0.08, smoothWheel: true });
      lenis.on("scroll", onScroll);
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    } catch (e) { lenis = null; }
  }
  function initAnchors() {
    doc.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      var href = a.getAttribute("href");
      var hash = null;
      if (href.charAt(0) === "#") hash = href;
      else if (page === "home" && href.indexOf("index.html#") === 0) hash = href.slice(10);
      if (!hash || hash === "#") return;
      var el = hash === "#top" ? doc.body : doc.getElementById(hash.slice(1));
      if (!el) return;
      e.preventDefault();
      closeAtrium();
      if (hash === "#top") { if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); }
      else scrollToEl(el);
      if (history.pushState) history.pushState(null, "", hash);
    });
  }

  var header, progress, spyLinks = [], spyTargets = [];
  function onScroll() {
    var y = window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 20);
    if (progress) {
      var h = doc.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (h > 0 ? Math.min(1, y / h) : 0) + ")";
    }
    if (spyTargets.length) {
      var mark = y + window.innerHeight * 0.35, current = null;
      spyTargets.forEach(function (t) { if (t.el.offsetTop <= mark) current = t.id; });
      spyLinks.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("data-spy") === current); });
    }
  }
  function initScrollUI() {
    header = $(".site-header");
    progress = $(".progress");
    if (page === "home") {
      spyLinks = $$("[data-spy]");
      spyTargets = spyLinks.map(function (l) { var id = l.getAttribute("data-spy"); return { id: id, el: doc.getElementById(id) }; })
        .filter(function (t, i, a) { return t.el && a.map(function (x) { return x.id; }).indexOf(t.id) === i; });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    $$(".to-top").forEach(function (b) { b.addEventListener("click", function () { if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); }); });
  }

  /* ------------------------------------------------------------ reveal */
  function initReveal() {
    var els = $$("[data-reveal], [data-rise]");
    if (!("IntersectionObserver" in window) || reduced) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ------------------------------------------------------------ atrium (mobile menu) */
  var atrium, burger, lastFocus;
  function openAtrium() {
    if (!atrium) return;
    lastFocus = doc.activeElement;
    atrium.classList.add("is-open"); atrium.removeAttribute("inert"); atrium.setAttribute("aria-hidden", "false");
    burger.setAttribute("aria-expanded", "true");
    if (lenis) lenis.stop();
    root.style.overflow = "hidden";
    var first = $("a, button", atrium); if (first) first.focus();
  }
  function closeAtrium() {
    if (!atrium || !atrium.classList.contains("is-open")) return;
    atrium.classList.remove("is-open"); atrium.setAttribute("inert", ""); atrium.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false");
    if (lenis) lenis.start();
    root.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function initAtrium() {
    atrium = $("#atrium"); burger = $(".nav-burger");
    if (!atrium || !burger) return;
    atrium.setAttribute("inert", "");
    burger.addEventListener("click", openAtrium);
    $$("[data-close-atrium]").forEach(function (b) { b.addEventListener("click", closeAtrium); });
    $$("a", atrium).forEach(function (a) { a.addEventListener("click", function () { if (a.getAttribute("href").charAt(0) !== "#") closeAtrium(); }); });
    doc.addEventListener("keydown", function (e) {
      if (!atrium.classList.contains("is-open")) return;
      if (e.key === "Escape") { closeAtrium(); return; }
      if (e.key === "Tab") {
        var f = $$("a, button", atrium); var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && doc.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && doc.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 820) closeAtrium(); });
  }

  /* ------------------------------------------------------------ filter (projects page) */
  function applyFilter(id, updateHash) {
    var tabs = $$(".via-tab");
    if (!tabs.some(function (t) { return t.getAttribute("data-filter") === id; })) id = "all";
    tabs.forEach(function (t) { t.setAttribute("aria-pressed", String(t.getAttribute("data-filter") === id)); });
    var ops = $$(".opus"), dividers = $$("#opera > .laurel");
    ops.forEach(function (o) { o.classList.add("is-fading"); });
    setTimeout(function () {
      var shown = 0;
      ops.forEach(function (o, i) {
        var show = id === "all" || o.getAttribute("data-category").split(" ").indexOf(id) > -1;
        o.classList.toggle("is-hidden", !show);
        if (dividers[i - 1]) dividers[i - 1].style.display = show && shown ? "" : "none";
        if (show) { shown++; o.querySelectorAll("[data-reveal],[data-rise]").forEach(function (e) { e.classList.add("is-in"); }); }
      });
      requestAnimationFrame(function () { ops.forEach(function (o) { o.classList.remove("is-fading"); }); if (lenis) lenis.resize(); onScroll(); });
    }, reduced ? 0 : 220);
    if (updateHash && history.replaceState) history.replaceState(null, "", id === "all" ? location.pathname + location.search : "#via-" + id);
  }
  function initFilter() {
    $$(".via-tab").forEach(function (t) {
      t.addEventListener("click", function () {
        applyFilter(t.getAttribute("data-filter"), true);
        var first = $("#opera"); if (first && window.pageYOffset > first.offsetTop) scrollToEl(first);
      });
    });
  }
  function initialHash() {
    var h = decodeURIComponent(location.hash.slice(1));
    if (!h) return;
    if (page === "projects" && h.indexOf("via-") === 0) { applyFilter(h.slice(4), false); return; }
    var el = doc.getElementById(h);
    if (el) { el.querySelectorAll("[data-reveal],[data-rise]").forEach(function (e) { e.classList.add("is-in"); }); scrollToEl(el, true); }
  }

  /* ------------------------------------------------------------ loader */
  function initLoader() {
    var L = $("#loader");
    var done = function () { root.classList.remove("is-loading"); root.classList.add("is-ready"); initialHash(); };
    if (!L) { done(); return; }
    var num = $(".ld-num", L), bar = $(".ld-progress i", L);
    var MIN = reduced ? 800 : 2900, CAP = 3950, SKIP = 1000; // CAP + 520ms "AVE" hold keeps gates opening under 4.5s
    var t0 = performance.now(), loaded = doc.readyState === "complete", fonts = !doc.fonts, finished = false;
    window.addEventListener("load", function () { loaded = true; });
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { fonts = true; });
    initialHash();
    function finish(skipped) {
      if (finished) return; finished = true;
      if (num) num.textContent = "AVE";
      if (bar) bar.style.transform = "scaleX(1)";
      setTimeout(function () {
        if (location.hash && location.hash.indexOf("#via-") !== 0) initialHash(); // re-aim after fonts/layout settle
        L.classList.add("is-opening");
        root.classList.remove("is-loading");
        setTimeout(function () { root.classList.add("is-ready"); }, reduced ? 200 : 450);
        setTimeout(function () { L.parentNode && L.parentNode.removeChild(L); }, reduced ? 900 : 1300);
      }, skipped ? 120 : 520);
      ["click", "touchstart", "keydown"].forEach(function (ev) { doc.removeEventListener(ev, skip, true); });
    }
    function tick() {
      if (finished) return;
      var el = performance.now() - t0;
      var ready = loaded && fonts;
      var p = Math.min(el / MIN, ready ? 1 : 0.96);
      if (num) num.textContent = toRoman(Math.max(1, Math.round(p * 100)));
      if (bar) bar.style.transform = "scaleX(" + p + ")";
      if ((el >= MIN && ready) || el >= CAP) { finish(false); return; }
      requestAnimationFrame(tick);
    }
    function skip(e) {
      if (performance.now() - t0 < SKIP) return;
      if (e.type === "keydown" && e.key !== "Escape" && e.key !== "Enter") return;
      finish(true);
    }
    ["click", "touchstart", "keydown"].forEach(function (ev) { doc.addEventListener(ev, skip, true); });
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------ boot */
  root.classList.add("js");
  renderChrome();
  if (page === "home") renderHome();
  else if (page === "projects") renderProjects();
  jsonLd();
  initTheme();
  initAtrium();
  initAnchors();
  initScrollUI();
  initReveal();
  if (page === "projects") initFilter();
  initLoader();
  if (window.Lenis) initLenis(); else window.addEventListener("load", initLenis);
})();
