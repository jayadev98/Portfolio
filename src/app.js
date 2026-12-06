import { CONTENT } from "./data/content.js";

const d = CONTENT;
const root = document.getElementById("app");
const siteBase = new URL("../", import.meta.url);
const pageBase = siteBase.href;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const basePath = siteBase.pathname.replace(/\/+$/, "").toLowerCase();
const currentPath = window.location.pathname.replace(/\/+$/, "").toLowerCase();
const isNotFound = currentPath !== basePath && currentPath !== basePath + "/index.html";

document.title = isNotFound ? "404 · " + d.name : d.name + ": " + d.jobTitle;
document.querySelector('link[rel="icon"]').href = new URL("assets/favicon.svg", pageBase).href;
document.querySelector('meta[name="theme-color"]').content = "#0b0b0c";

function markSvg(className) {
  return '<svg class="' + className + '" viewBox="0 0 96 88" aria-hidden="true" focusable="false"><circle cx="36" cy="31" r="25" class="mark-user"/><circle cx="60" cy="31" r="25" class="mark-engineering"/><circle cx="48" cy="55" r="25" class="mark-business"/></svg>';
}

function heroMarkSvg() {
  return '<svg class="hero-mark" viewBox="0 0 96 88" aria-hidden="true" focusable="false"><circle cx="36" cy="31" r="25" class="mark-user"/><circle cx="60" cy="31" r="25" class="mark-engineering"/><circle cx="48" cy="55" r="25" class="mark-business"/><text x="26" y="32" class="hero-mark-label">QA</text><text x="70" y="32" class="hero-mark-label">PD</text><text x="48" y="69" class="hero-mark-label">BA</text><circle cx="48" cy="42" r="8.5" class="hero-mark-core"/><text x="48" y="42.5" class="hero-mark-label hero-mark-label-center">PM</text></svg>';
}

function iconSvg(name) {
  const paths = {
    linkedin: '<path d="M5 8.2h3.4V19H5zM6.7 6.7a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8ZM11 8.2h3.2v1.5h.1a3.5 3.5 0 0 1 3.2-1.8c3.4 0 4 2.2 4 5.1V19h-3.4v-5.3c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V19H11z"/>',
    github: '<path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.9.1-.6.3-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.8 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5.1 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.7-2.3 4.6-4.5 4.8.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z"/>',
    email: '<path d="M4 6.5h16v11H4z"/><path d="m4.5 7 7.5 6 7.5-6"/>',
    mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21m-4 0h8"/>',
    pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/>',
    user: '<circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c.4-3.7 2.6-5.6 6.5-5.6s6.1 1.9 6.5 5.6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    copy: '<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    moon: '<path d="M20.3 15.4A8.5 8.5 0 0 1 8.6 3.7 8.5 8.5 0 1 0 20.3 15.4Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  const filled = name === "linkedin" || name === "github";
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' + (filled ? 'class="icon-fill"' : 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"') + '>' + paths[name] + '</svg>';
}

function externalLink(label, url, icon) {
  const target = url && !url.startsWith("mailto:") ? 'href="' + url + '" target="_blank" rel="noopener noreferrer"' : 'href="' + (url || (icon === "email" ? "mailto:" + d.email : "#")) + '"';
  return '<a class="social-link" ' + target + ' aria-label="' + label + '" title="' + label + '">' + iconSvg(icon) + '<span class="sr-only">' + label + '</span></a>';
}

function resumeControl(className, label) {
  if (d.links.resume) return '<a class="' + className + '" href="' + d.links.resume + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
  return '<button class="' + className + ' disabled-control" type="button" disabled title="Link coming soon">' + label + '<span class="sr-only">Link coming soon</span></button>';
}

function renderNav() {
  const links = d.nav.items.map(function (item) {
    return '<a class="nav-link" href="' + item.href + '" data-section-link>' + item.label + '</a>';
  }).join("");
  const mobileLinks = d.nav.items.map(function (item, i) {
    return '<a href="' + item.href + '" style="--i:' + i + '" data-mobile-link><span class="mobile-link-index">0' + (i + 1) + '</span>' + item.label + '<span class="mobile-arrow">↗</span></a>';
  }).join("");
  return '<header class="site-header"><nav class="nav-pill" aria-label="' + d.nav.aria + '"><a class="brand" href="#top" aria-label="Jayadev Krishnan home">' + markSvg("brand-mark") + '</a><div class="nav-links">' + links + '<span class="nav-active-pill" aria-hidden="true"></span></div><div class="nav-actions"><button class="theme-toggle" type="button" data-theme-toggle aria-label="' + d.nav.theme + '" aria-pressed="false"><span class="theme-sun">' + iconSvg("sun") + '</span><span class="theme-moon">' + iconSvg("moon") + '</span></button>' + resumeControl("button button-small nav-resume", d.nav.resume) + '<button class="mobile-menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-label="' + d.nav.openMenu + '">' + iconSvg("menu") + '</button></div></nav><div class="mobile-sheet" data-mobile-sheet hidden><div class="mobile-sheet-top"><span class="sr-only">' + d.nav.aria + '</span><button class="theme-toggle" type="button" data-theme-toggle aria-label="' + d.nav.theme + '">' + iconSvg("sun") + '</button></div><div class="mobile-links">' + mobileLinks + '</div><div class="mobile-sheet-bottom">' + resumeControl("button button-secondary", d.nav.resume) + '<button class="mobile-command" type="button" data-open-palette>' + d.nav.commandHint + '</button></div></div></header>';
}

function renderHero() {
  const journey = d.hero.journey.map(function (item, i) {
    return '<span class="journey-step ' + (i === d.hero.journey.length - 1 ? "journey-current" : "") + '"><span>' + item + '</span></span>';
  }).join('<span class="journey-connector" aria-hidden="true"><i></i></span>');
  const headline = '<span>I turn </span><span class="messy-word" data-messy aria-hidden="true">messy,</span><span class="sr-only">messy,</span><span> real-world<br class="desktop-break" /> problems into products people </span><span class="underline-word">actually use<svg viewBox="0 0 260 18" preserveAspectRatio="none" aria-hidden="true"><path d="M3 13C57 6 171 2 255 9"/></svg></span><span>.</span>';
  return '<section class="hero" id="top" aria-labelledby="hero-title"><div class="hero-orbs" aria-hidden="true"><span class="orb orb-user"></span><span class="orb orb-engineering"></span><span class="orb orb-business"></span><span class="orb-core"></span></div><div class="hero-grid"><div class="hero-copy"><div class="hero-eyebrow reveal"><span class="eyebrow-dot"></span>' + d.hero.eyebrow + '</div><div class="availability reveal"><span class="availability-dot"></span>' + d.hero.availability + '</div><h1 id="hero-title" class="hero-title reveal" aria-label="' + d.hero.headline + '">' + headline + '</h1><p class="hero-subline reveal">' + d.hero.subline + '</p><div class="career-path reveal" aria-label="' + d.hero.journey.join(" to ") + '">' + journey + '</div><div class="hero-actions reveal"><a class="button button-primary magnetic" href="#projects" data-magnetic>' + d.hero.primaryCta + '</a>' + resumeControl("button button-secondary", d.hero.resumeCta) + '<div class="social-row">' + externalLink("LinkedIn", d.links.linkedin, "linkedin") + externalLink("GitHub", d.links.github, "github") + externalLink("Email", "mailto:" + d.email, "email") + '</div></div></div><div class="hero-orbit-wrap" aria-hidden="true"><div class="hero-ring hero-ring-one"></div><div class="hero-ring hero-ring-two"></div>' + heroMarkSvg() + '</div></div><div class="hero-bottom"><div class="local-time"><span class="live-dot"></span><span>' + d.hero.city + ' · <time data-local-time></time> ' + d.hero.timeSuffix + '</span></div><a class="scroll-cue" href="#projects"><span>' + d.hero.scroll + '</span><i aria-hidden="true"></i></a></div></section>';
}

function projectVisual(type) {
  if (type === "progress") return '<div class="project-visual progress-visual" aria-hidden="true"><div class="progress-orbit"><svg viewBox="0 0 200 200"><circle class="progress-track" cx="100" cy="100" r="78"/><circle class="progress-fill" cx="100" cy="100" r="78"/></svg><span class="progress-core"><i></i><b></b></span><span class="companion-dot"></span><span class="orbit-glint"></span></div></div>';
  if (type === "waveform") {
    const bars = Array.from({ length: 28 }, function (_, i) { return '<i style="--bar:' + i + '" aria-hidden="true"></i>'; }).join("");
    return '<div class="project-visual waveform-visual" aria-hidden="true"><div class="waveform">' + bars + '</div><div class="wave-mic"><i></i><i></i>' + iconSvg("mic") + '</div></div>';
  }
  return '<div class="project-visual path-visual" aria-hidden="true"><svg class="onboarding-path" viewBox="0 0 330 132"><path class="path-track" d="M18 70H84C113 70 112 28 145 28H191C222 28 222 105 255 105H311"/><path class="path-fix" d="M18 70H84C113 70 112 28 145 28H191C222 28 222 105 255 105H311"/><circle class="path-node" cx="18" cy="70" r="7"/><circle class="path-node" cx="84" cy="70" r="7"/><circle class="path-node path-node-lost" cx="145" cy="28" r="7"/><circle class="path-node" cx="222" cy="72" r="7"/><circle class="path-node" cx="311" cy="105" r="7"/><circle class="user-dot" cx="145" cy="28" r="5"/></svg></div>';
}

function renderProjects() {
  const cards = d.projects.map(function (project) {
    const visual = projectVisual(project.visual);
    const cta = project.url
      ? '<a class="project-cta" href="' + project.url + '" target="_blank" rel="noopener noreferrer">' + project.cta + '<span aria-hidden="true">↗</span></a><a class="stretched-link" href="' + project.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + project.cta.replace("↗", "") + ': ' + project.title + '"></a>'
      : '<button class="project-cta is-disabled" type="button" disabled title="Link coming soon">' + project.cta + '<span aria-hidden="true">↗</span><span class="sr-only">Link coming soon</span></button>';
    return '<article class="project-card project-' + project.visual + ' spotlight-card tilt-card reveal" data-project-card><div class="project-card-top"><span class="project-index">' + project.index + '</span><span class="project-tag">' + project.tag + '</span></div>' + visual + '<div class="project-copy"><h3>' + project.title + '</h3><p>' + project.description + '</p><div class="project-bottom">' + cta + '</div></div></article>';
  }).join("");
  return '<section class="section projects-section" id="projects" aria-labelledby="projects-title"><div class="section-heading reveal"><div class="section-eyebrow"><span>' + d.sections.projects.number + '</span><span>/</span><span>' + d.sections.projects.eyebrow + '</span></div><h2 id="projects-title">' + d.sections.projects.titleLead + '<em>' + d.sections.projects.titleAccent + '</em></h2></div><div class="projects-grid">' + cards + '</div></section>';
}

function highlighted(text, phrases) {
  let output = text;
  phrases.forEach(function (phrase) {
    output = output.split(phrase).join('<span class="marker-underline">' + phrase + '</span>');
  });
  return output;
}

function renderAbout() {
  const img = d.links.photo ? new URL(d.links.photo.replace(/^\.\//, ""), pageBase).href : "";
  const image = d.links.photo ? '<img src="' + img + '" alt="' + d.about.portraitAlt + '" loading="lazy" />' : '<div class="portrait-placeholder" aria-hidden="true">' + iconSvg("user") + '<span>' + d.about.photoPlaceholder + '</span></div>';
  const p1 = highlighted(d.about.paragraphOne, ["QA engineer", "product designer", "business analyst"]);
  const p2 = highlighted(d.about.paragraphTwo, ["what the user struggles with", "what engineering can realistically build", "what the business needs to measure"]);
  return '<section class="section about-section" id="about" aria-labelledby="about-title"><div class="section-heading reveal"><div class="section-eyebrow"><span>' + d.sections.about.number + '</span><span>/</span><span>' + d.sections.about.eyebrow + '</span></div><h2 id="about-title">' + d.sections.about.titleLead + '<em>' + d.sections.about.titleAccent + '</em></h2></div><div class="about-grid"><div class="portrait-column reveal"><div class="portrait-frame tilt-card" data-portrait><div class="portrait-outline"></div><div class="portrait-orbs" aria-hidden="true"><span></span><span></span><span></span></div>' + image + '<div class="portrait-glass-chip">' + iconSvg("pin") + '<span>' + d.about.place + '</span></div></div></div><div class="about-copy"><p class="about-paragraph reveal">' + p1 + '</p><p class="about-paragraph reveal">' + p2 + '</p></div></div></section>';
}

function renderExperience() {
  const filters = d.filters.map(function (filter, i) {
    return '<button class="filter-chip ' + (i === 0 ? "active" : "") + '" type="button" data-filter="' + filter + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + filter + '</button>';
  }).join("");
  const roles = d.experience.map(function (item, i) {
    return '<article class="timeline-item spotlight-card reveal" data-lens="' + item.lens + '"><span class="timeline-node lens-' + item.lens.toLowerCase() + '" aria-hidden="true"></span><div class="timeline-card"><div class="timeline-index">0' + (i + 1) + '</div><div class="timeline-main"><h3>' + item.role + '</h3><p>' + item.company + '</p></div><div class="timeline-meta"><span class="lens-pill lens-' + item.lens.toLowerCase() + '">' + item.lens + '</span><time>' + item.dates + '</time></div></div></article>';
  }).join("");
  return '<section class="section experience-section" id="experience" aria-labelledby="experience-title"><div class="section-heading reveal"><div class="section-eyebrow"><span>' + d.sections.experience.number + '</span><span>/</span><span>' + d.sections.experience.eyebrow + '</span></div><h2 id="experience-title">' + d.sections.experience.titleLead + '<em>' + d.sections.experience.titleAccent + '</em></h2></div><div class="experience-tools reveal"><div class="filter-group" role="group" aria-label="Filter work experience">' + filters + '<span class="filter-active-pill" aria-hidden="true"></span></div></div><div class="timeline-list"><div class="timeline-rail" aria-hidden="true"><span></span></div>' + roles + '</div></section>';
}

function renderEducationCard(item, extraClass) {
  const status = item.status ? '<span class="status-pill"><i></i>' + item.status + '</span>' : "";
  return '<article class="education-card ' + extraClass + ' spotlight-card reveal"><div class="education-card-top"><span class="monogram">' + item.monogram + '</span>' + status + '</div><div class="education-card-copy"><p class="education-institution">' + item.institution + '</p><h3>' + item.programme + '</h3><time>' + item.dates + '</time></div></article>';
}

function renderEducation() {
  const degrees = d.education.map(function (item) { return renderEducationCard(item, "degree-card"); }).join("");
  const certs = d.certifications.map(function (item) { return renderEducationCard(item, "cert-card"); }).join("");
  return '<section class="section education-section" id="education" aria-labelledby="education-title"><div class="section-heading reveal"><div class="section-eyebrow"><span>' + d.sections.education.number + '</span><span>/</span><span>' + d.sections.education.eyebrow + '</span></div><h2 id="education-title">' + d.sections.education.titleLead + '<em>' + d.sections.education.titleAccent + '</em></h2></div><div class="education-grid"><div class="degree-grid">' + degrees + '</div><div class="cert-grid">' + certs + '</div></div></section>';
}

function renderContact() {
  return '<section class="section contact-section" id="contact" aria-labelledby="contact-title"><div class="contact-orb" aria-hidden="true">' + markSvg("contact-mark") + '</div><div class="section-eyebrow reveal"><span>' + d.sections.contact.number + '</span><span>/</span><span>' + d.sections.contact.eyebrow + '</span></div><h2 id="contact-title" class="contact-title reveal">' + d.sections.contact.titleLead + '<em>' + d.sections.contact.titleAccent + '</em></h2><div class="contact-content reveal"><a class="email-link" href="mailto:' + d.email + '">' + d.email + '<svg viewBox="0 0 420 18" preserveAspectRatio="none" aria-hidden="true"><path d="M2 12C92 3 304 3 418 10"/></svg></a><button class="copy-button" type="button" data-copy-email><span class="copy-icon">' + iconSvg("copy") + '</span><span>' + d.contact.copyEmail + '</span></button></div><div class="contact-links reveal"><a class="contact-link-card" href="' + d.links.linkedin + '" target="_blank" rel="noopener noreferrer"><span class="contact-link-icon">' + iconSvg("linkedin") + '</span><span>' + d.contact.linkedin + '</span><span class="contact-link-arrow">↗</span></a><a class="contact-link-card" href="' + d.links.github + '" target="_blank" rel="noopener noreferrer"><span class="contact-link-icon">' + iconSvg("github") + '</span><span>' + d.contact.github + '</span><span class="contact-link-arrow">↗</span></a>' + (d.links.resume ? '<a class="contact-link-card" href="' + d.links.resume + '" target="_blank" rel="noopener noreferrer"><span class="contact-link-icon">' + iconSvg("arrow") + '</span><span>' + d.contact.resume + '</span><span class="contact-link-arrow">↗</span></a>' : '<button class="contact-link-card disabled-control" type="button" disabled title="Link coming soon"><span class="contact-link-icon">' + iconSvg("arrow") + '</span><span>' + d.contact.resume + '</span><span class="contact-link-arrow">↗</span><span class="sr-only">Link coming soon</span></button>') + '</div></section>';
}

function renderFooter() {
  return '<footer class="site-footer"><div class="footer-watermark" aria-hidden="true">' + markSvg("footer-mark") + '</div><div class="footer-left"><span>' + d.footer.rights + ' <span data-year></span> ' + d.name + '</span><span class="footer-separator">' + d.footer.separator + '</span><span>' + d.hero.city + '</span><span class="footer-separator">' + d.footer.separator + '</span><span data-footer-time></span> ' + d.hero.timeSuffix + '</div><a class="back-top" href="#top">' + d.footer.backToTop + '</a></footer>';
}

function renderPalette() {
  return '<dialog class="command-dialog" data-command-dialog aria-labelledby="command-title"><div class="command-box"><div class="command-title-row"><span class="command-spark" aria-hidden="true">⌘</span><h2 id="command-title">' + d.nav.commandHint + '</h2><kbd>ESC</kbd></div><label class="sr-only" for="command-input">' + d.palette.placeholder + '</label><input id="command-input" class="command-input" type="search" placeholder="' + d.palette.placeholder + '" autocomplete="off" /><div class="command-results" data-command-results></div></div></dialog>';
}

function renderNotFound() {
  return '<div class="not-found-page"><div class="not-found-art" aria-hidden="true"><div class="not-found-orbit orbit-a"></div><div class="not-found-orbit orbit-b"></div><div class="not-found-orbit orbit-c"></div>' + markSvg("not-found-mark") + '<span>404</span></div><div class="not-found-copy"><h1>' + d.notFound.title + '</h1><p>' + d.notFound.detail + '</p><a class="button button-primary" href="' + pageBase + '">' + d.notFound.home + '</a></div></div>';
}

if (isNotFound) {
  root.innerHTML = renderNotFound();
} else {
  root.innerHTML = renderNav() + '<main id="main">' + renderHero() + renderProjects() + renderAbout() + renderExperience() + renderEducation() + renderContact() + '</main>' + renderFooter() + renderPalette();
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": d.name,
    "jobTitle": d.jobTitle,
    "address": { "@type": "PostalAddress", "addressLocality": "Chennai", "addressCountry": "IN" },
    "sameAs": [d.links.linkedin, d.links.github]
  };
  const jsonLd = document.createElement("script");
  jsonLd.type = "application/ld+json";
  jsonLd.textContent = JSON.stringify(person);
  document.head.appendChild(jsonLd);
  initializePage();
}

function initializePage() {
  initializeTheme();
  initializeTime();
  initializeNavigation();
  initializeReveal();
  initializeHeroMotion();
  initializeProjectMotion();
  initializeFilters();
  initializeCopyEmail();
  initializeMobileMenu();
  initializeCommandPalette();
}

function initializeTheme() {
  const saved = localStorage.getItem("jayadev-theme");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = saved || (systemDark ? "dark" : "light");
  document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      const rect = button.getBoundingClientRect();
      document.documentElement.style.setProperty("--theme-x", rect.left + rect.width / 2 + "px");
      document.documentElement.style.setProperty("--theme-y", rect.top + rect.height / 2 + "px");
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      const apply = function () {
        document.documentElement.dataset.theme = next;
        localStorage.setItem("jayadev-theme", next);
        document.querySelectorAll("[data-theme-toggle]").forEach(function (control) { control.setAttribute("aria-pressed", String(next === "dark")); });
      };
      if (!reducedMotion.matches && document.startViewTransition) document.startViewTransition(apply);
      else {
        document.documentElement.classList.add("theme-transition");
        apply();
        window.setTimeout(function () { document.documentElement.classList.remove("theme-transition"); }, 260);
      }
    });
  });
  document.querySelectorAll("[data-theme-toggle]").forEach(function (button) { button.setAttribute("aria-pressed", String(document.documentElement.dataset.theme === "dark")); });
}

function initializeTime() {
  const format = new Intl.DateTimeFormat("en-IN", { timeZone: d.hero.timezone, hour: "2-digit", minute: "2-digit", hour12: true });
  const update = function () {
    const value = format.format(new Date());
    const heroTime = document.querySelector("[data-local-time]");
    const footerTime = document.querySelector("[data-footer-time]");
    if (heroTime) heroTime.textContent = value;
    if (footerTime) footerTime.textContent = value;
  };
  update();
  window.setInterval(update, 30000);
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
}

function initializeNavigation() {
  const progress = document.querySelector(".scroll-progress span");
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll("[data-section-link]"));
  const activePill = document.querySelector(".nav-active-pill");
  const update = function () {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
    let current = "projects";
    sections.forEach(function (section) { if (section.getBoundingClientRect().top < window.innerHeight * .42) current = section.id; });
    navLinks.forEach(function (link) {
      const active = link.getAttribute("href") === "#" + current;
      link.classList.toggle("is-active", active);
      if (active && activePill) {
        activePill.style.width = link.offsetWidth + "px";
        activePill.style.transform = "translateX(" + link.offsetLeft + "px)";
      }
    });
    updateHeroOrbs();
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

function initializeReveal() {
  const elements = document.querySelectorAll(".reveal");
  document.querySelectorAll(".hero .reveal").forEach(function (el) { el.classList.add("is-visible"); });
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    elements.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  elements.forEach(function (el) {
    if (!el.closest(".hero")) el.classList.add("will-reveal");
    observer.observe(el);
  });
  window.setTimeout(function () { elements.forEach(function (el) { el.classList.add("is-visible"); }); }, 1600);
  document.querySelectorAll(".project-card, .timeline-item, .education-card, .contact-link-card").forEach(function (el, index) { el.style.transitionDelay = (index % 4) * 60 + "ms"; });
}

let pointerX = 0;
let pointerY = 0;
function updateHeroOrbs() {
  if (reducedMotion.matches || window.innerWidth <= 760) return;
  const scrollPull = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1) * 20;
  document.querySelectorAll(".orb").forEach(function (orb, index) {
    const side = index === 0 ? 1 : index === 1 ? -1 : 0;
    const vertical = index === 2 ? -1 : 1;
    const x = pointerX * (index === 0 ? -.018 : index === 1 ? .018 : -.009) + side * scrollPull;
    const y = pointerY * (index === 2 ? -.018 : .014) + vertical * scrollPull;
    orb.style.transform = "translate3d(" + x + "px," + y + "px,0)";
  });
}

function initializeHeroMotion() {
  const messy = document.querySelector("[data-messy]");
  const letters = messy ? Array.from(messy.textContent) : [];
  if (messy && !reducedMotion.matches) {
    messy.innerHTML = letters.map(function (letter, i) { return '<span style="--letter:' + i + '">' + letter + '</span>'; }).join("");
    requestAnimationFrame(function () { messy.classList.add("settled"); });
    messy.addEventListener("mouseenter", function () { messy.classList.remove("settled"); });
    messy.addEventListener("mouseleave", function () { requestAnimationFrame(function () { messy.classList.add("settled"); }); });
  }
  if (!reducedMotion.matches && window.innerWidth > 760) {
    window.addEventListener("pointermove", function (event) {
      pointerX = (event.clientX / window.innerWidth - .5) * 48;
      pointerY = (event.clientY / window.innerHeight - .5) * 48;
      updateHeroOrbs();
    }, { passive: true });
  }
  document.querySelectorAll("[data-magnetic]").forEach(function (button) {
    button.addEventListener("pointermove", function (event) {
      if (reducedMotion.matches || window.innerWidth <= 760) return;
      const rect = button.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy);
      if (distance > 80) return;
      button.style.transform = "translate(" + dx * .1 + "px," + dy * .1 + "px)";
    });
    button.addEventListener("pointerleave", function () { button.style.transform = ""; });
  });
}

function initializeProjectMotion() {
  document.querySelectorAll("[data-project-card]").forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--mx", x + "px");
      card.style.setProperty("--my", y + "px");
      if (reducedMotion.matches || window.innerWidth <= 760) return;
      const rx = (y / rect.height - .5) * -8;
      const ry = (x / rect.width - .5) * 8;
      card.style.transform = "perspective(1000px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-4px)";
      const bars = card.querySelectorAll(".waveform i");
      if (bars.length) bars.forEach(function (bar, i) {
        const proximity = Math.max(0, 1 - Math.abs(i / bars.length - x / rect.width) * 3);
        bar.style.setProperty("--bar-height", (5 + proximity * 43) + "px");
      });
    });
    card.addEventListener("pointerleave", function () {
      card.style.transform = "";
      card.querySelectorAll(".waveform i").forEach(function (bar) { bar.style.removeProperty("--bar-height"); });
    });
  });
  const portrait = document.querySelector("[data-portrait]");
  if (portrait) {
    portrait.addEventListener("pointermove", function (event) {
      if (reducedMotion.matches || window.innerWidth <= 760) return;
      const rect = portrait.getBoundingClientRect();
      const rx = (event.clientY - rect.top) / rect.height - .5;
      const ry = (event.clientX - rect.left) / rect.width - .5;
      portrait.style.transform = "perspective(900px) rotateX(" + rx * -12 + "deg) rotateY(" + ry * 12 + "deg)";
    });
    portrait.addEventListener("pointerleave", function () { portrait.style.transform = ""; });
  }
}

function initializeFilters() {
  const group = document.querySelector(".filter-group");
  if (!group) return;
  const chips = Array.from(group.querySelectorAll("[data-filter]"));
  const pill = group.querySelector(".filter-active-pill");
  function select(button) {
    const selected = button.dataset.filter;
    chips.forEach(function (chip) { chip.classList.toggle("active", chip === button); chip.setAttribute("aria-pressed", String(chip === button)); });
    pill.style.width = button.offsetWidth + "px";
    pill.style.transform = "translateX(" + (button.offsetLeft - group.firstElementChild.offsetLeft) + "px)";
    document.querySelectorAll(".timeline-item").forEach(function (item) {
      const match = selected === "All" || item.dataset.lens === selected;
      item.classList.toggle("is-muted", !match);
    });
  }
  chips.forEach(function (chip) { chip.addEventListener("click", function () { select(chip); }); });
  requestAnimationFrame(function () { select(chips[0]); });
}

function showToast(message) {
  const toast = document.querySelector(".toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(function () { toast.classList.remove("show"); }, 2400);
}

function initializeCopyEmail() {
  const button = document.querySelector("[data-copy-email]");
  if (!button) return;
  button.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(d.email);
      button.classList.add("copied");
      button.querySelector(".copy-icon").innerHTML = iconSvg("check");
      button.querySelector("span:last-child").textContent = d.contact.copied;
      showToast(d.contact.copied);
      window.setTimeout(function () {
        button.classList.remove("copied");
        button.querySelector(".copy-icon").innerHTML = iconSvg("copy");
        button.querySelector("span:last-child").textContent = d.contact.copyEmail;
      }, 2200);
    } catch (error) {
      window.location.href = "mailto:" + d.email;
    }
  });
}

function initializeMobileMenu() {
  const trigger = document.querySelector("[data-menu-toggle]");
  const sheet = document.querySelector("[data-mobile-sheet]");
  if (!trigger || !sheet) return;
  function close() {
    sheet.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-label", d.nav.openMenu);
    trigger.innerHTML = iconSvg("menu");
    document.body.classList.remove("menu-open");
  }
  trigger.addEventListener("click", function () {
    const open = trigger.getAttribute("aria-expanded") !== "true";
    trigger.setAttribute("aria-expanded", String(open));
    trigger.setAttribute("aria-label", open ? d.nav.closeMenu : d.nav.openMenu);
    trigger.innerHTML = iconSvg(open ? "close" : "menu");
    sheet.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  });
  sheet.querySelectorAll("[data-mobile-link]").forEach(function (link) { link.addEventListener("click", close); });
  window.addEventListener("keydown", function (event) { if (event.key === "Escape") close(); });
}

function initializeCommandPalette() {
  const dialog = document.querySelector("[data-command-dialog]");
  const input = document.querySelector("#command-input");
  const results = document.querySelector("[data-command-results]");
  const commands = [];
  d.nav.items.forEach(function (item) { commands.push({ group: d.palette.groupNavigate, label: item.label, run: function () { document.querySelector(item.href).scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" }); } }); });
  commands.push({ group: d.palette.groupLinks, label: "LinkedIn", run: function () { window.open(d.links.linkedin, "_blank", "noopener,noreferrer"); } });
  commands.push({ group: d.palette.groupLinks, label: "GitHub", run: function () { window.open(d.links.github, "_blank", "noopener,noreferrer"); } });
  if (d.links.resume) commands.push({ group: d.palette.groupLinks, label: d.nav.resume, run: function () { window.open(d.links.resume, "_blank", "noopener,noreferrer"); } });
  commands.push({ group: d.palette.groupActions, label: d.palette.copyEmail, run: async function () { await navigator.clipboard.writeText(d.email); showToast(d.contact.copied); } });
  commands.push({ group: d.palette.groupActions, label: d.palette.toggleTheme, run: function () { const button = document.querySelector("[data-theme-toggle]"); button.click(); } });
  let selected = 0;
  function drawCommands() {
    const query = input.value.trim().toLowerCase();
    const visible = commands.filter(function (command) { return (command.label + " " + command.group).toLowerCase().includes(query); });
    if (!visible.length) {
      results.innerHTML = "";
      return;
    }
    const groups = Array.from(new Set(visible.map(function (command) { return command.group; })));
    results.innerHTML = groups.map(function (group) {
      const groupItems = visible.filter(function (command) { return command.group === group; });
      return '<div class="command-group"><p>' + group + '</p>' + groupItems.map(function (command) {
        const index = visible.indexOf(command);
        return '<button type="button" class="command-option ' + (index === selected ? "selected" : "") + '" data-command-index="' + index + '"><span>' + command.label + '</span><span class="command-enter">↵</span></button>';
      }).join("") + '</div>';
    }).join("");
    results.querySelectorAll("[data-command-index]").forEach(function (button) {
      button.addEventListener("click", function () { const command = visible[Number(button.dataset.commandIndex)]; dialog.close(); command.run(); });
      button.addEventListener("mouseenter", function () { selected = Number(button.dataset.commandIndex); drawCommands(); });
    });
  }
  function open() { dialog.showModal(); input.value = ""; selected = 0; drawCommands(); window.setTimeout(function () { input.focus(); }, 20); }
  document.querySelectorAll("[data-open-palette]").forEach(function (button) { button.addEventListener("click", open); });
  document.addEventListener("keydown", function (event) { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); if (!dialog.open) open(); } });
  input.addEventListener("input", function () { selected = 0; drawCommands(); });
  input.addEventListener("keydown", function (event) {
    const count = results.querySelectorAll("[data-command-index]").length;
    if (event.key === "ArrowDown") { event.preventDefault(); selected = (selected + 1) % Math.max(count, 1); drawCommands(); }
    if (event.key === "ArrowUp") { event.preventDefault(); selected = (selected - 1 + count) % Math.max(count, 1); drawCommands(); }
    if (event.key === "Enter") { event.preventDefault(); const option = results.querySelectorAll("[data-command-index]")[selected]; if (option) option.click(); }
  });
  dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });
}

if (isNotFound) {
  const back = root.querySelector(".button-primary");
  if (back) back.href = pageBase;
  document.body.classList.add("not-found-body");
}
