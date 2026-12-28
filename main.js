const { siteData } = window;

document.documentElement.lang = siteData.page.language;
document.title = siteData.page.title;
document.getElementById("site-title").textContent = siteData.profile.name;

const descriptionMeta = document.querySelector('meta[name="description"]');
if (descriptionMeta) {
  descriptionMeta.setAttribute("content", siteData.page.description);
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text) {
    node.textContent = text;
  }
  return node;
}

function opensInNewTab(href) {
  try {
    const url = new URL(href, window.location.href);
    return ["http:", "https:"].includes(url.protocol) && url.origin !== window.location.origin;
  } catch {
    return false;
  }
}

function configureLink(anchor, label, href, options = {}) {
  const newTab = opensInNewTab(href);
  const contextualLabel = options.accessibleLabel || label;

  anchor.href = href;
  anchor.target = newTab ? "_blank" : "_self";

  if (newTab) {
    anchor.rel = "noopener noreferrer";
  } else {
    anchor.removeAttribute("rel");
  }

  const accessibleLabel = newTab
    ? `${contextualLabel} (opens in a new tab)`
    : contextualLabel;

  if (accessibleLabel !== label) {
    anchor.setAttribute("aria-label", accessibleLabel);
  } else {
    anchor.removeAttribute("aria-label");
  }

  return anchor;
}

function link(label, href, className, options = {}) {
  const anchor = el("a", className, label);
  return configureLink(anchor, label, href, options);
}

function smartLink(label, href, className, options = {}) {
  if (!href) {
    return el("p", className, label);
  }

  return link(label, href, className, options);
}

function configureImage(image, options) {
  image.src = options.src;
  image.alt = options.alt;
  image.decoding = "async";
  image.loading = options.loading || "lazy";

  if (options.width && options.height) {
    image.width = options.width;
    image.height = options.height;
  }

  if (options.fetchPriority) {
    image.fetchPriority = options.fetchPriority;
  }

  return image;
}

function richParagraphNode(paragraph) {
  const node = el("p");

  if (typeof paragraph === "string") {
    node.textContent = paragraph;
    return node;
  }

  paragraph.forEach((segment) => {
    if (typeof segment === "string") {
      node.appendChild(document.createTextNode(segment));
      return;
    }

    node.appendChild(link(
      segment.label,
      segment.href,
      segment.className || "intro-link",
      { accessibleLabel: segment.accessibleLabel || segment.label },
    ));
  });

  return node;
}

function timelineSubtitle(item, secondaryKey) {
  if (secondaryKey === "organization" && item.organizationLinkLabel) {
    const subtitle = el("p", "item-subtitle");

    if (item.organizationPrefix) {
      subtitle.appendChild(document.createTextNode(item.organizationPrefix));
    }

    subtitle.appendChild(link(
      item.organizationLinkLabel,
      item.organizationLinkUrl,
      "item-subtitle-link",
      { accessibleLabel: `${item.organizationLinkLabel} for ${item.title}` },
    ));

    if (item.organizationSuffix) {
      subtitle.appendChild(document.createTextNode(item.organizationSuffix));
    }

    return subtitle;
  }

  return smartLink(
    item[secondaryKey],
    item.organizationUrl || item.subtitleUrl,
    "item-subtitle",
  );
}

function linkWithIcon(item, className) {
  const iconClassMap = {
    file: "fa-regular fa-file-lines",
    mail: "fa-regular fa-envelope",
    linkedin: "fa-brands fa-linkedin",
    github: "fa-brands fa-github",
    home: "fa-solid fa-house",
  };

  const anchor = document.createElement("a");
  anchor.className = className;
  anchor.dataset.icon = item.icon || "";
  configureLink(anchor, item.label, item.href, {
    accessibleLabel: `${siteData.profile.name} ${item.label}`,
  });

  if (item.icon) {
    const icon = document.createElement("i");
    icon.className = `${iconClassMap[item.icon] || ""} link-icon`;
    icon.setAttribute("aria-hidden", "true");
    anchor.appendChild(icon);
  }

  anchor.appendChild(el("span", "link-text", item.label));
  return anchor;
}

function tagToneClass(tagText) {
  const normalized = tagText.trim().toLowerCase();
  let hash = 0;

  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }

  return `tag--tone-${(hash % 6) + 1}`;
}

function resourceLink(item, contextLabel) {
  const normalizedLabel = item.label.toLowerCase();
  const normalizedHref = item.href.toLowerCase();
  const isReport = normalizedLabel.includes("report") || normalizedHref.includes(".pdf");
  const isGitHub = !isReport && (normalizedHref.includes("github.com") || normalizedLabel === "github");
  const anchor = document.createElement("a");
  anchor.className = [
    "text-link",
    isGitHub ? "text-link--github" : "",
    isReport ? "text-link--report" : "",
  ].filter(Boolean).join(" ");
  configureLink(anchor, item.label, item.href, {
    accessibleLabel: `${item.label} for ${contextLabel}`,
  });

  const icon = document.createElement("i");
  icon.className = [
    isGitHub
      ? "fa-brands fa-github"
      : isReport
        ? "fa-regular fa-file-lines"
        : "fa-solid fa-arrow-up-right-from-square",
    "text-link__icon",
  ].join(" ");
  icon.setAttribute("aria-hidden", "true");
  anchor.appendChild(icon);
  anchor.appendChild(el("span", "", item.label));
  return anchor;
}

function renderAvatar() {
  const avatar = document.getElementById("avatar");
  if (siteData.profile.photo) {
    const img = document.createElement("img");
    configureImage(img, {
      src: siteData.profile.photo,
      alt: siteData.profile.photoAlt || siteData.profile.name,
      width: siteData.profile.photoWidth,
      height: siteData.profile.photoHeight,
      loading: "eager",
      fetchPriority: "high",
    });
    avatar.appendChild(img);
    return;
  }

  avatar.textContent = siteData.profile.initials;
}

function renderProfile() {
  const eyebrow = document.getElementById("profile-eyebrow");
  eyebrow.textContent = siteData.profile.eyebrow;
  eyebrow.hidden = !siteData.profile.eyebrow;
  document.getElementById("profile-name").textContent = siteData.profile.name;
  document.getElementById("profile-role").textContent = siteData.profile.role;
  const profileBio = document.getElementById("profile-bio");
  profileBio.textContent = siteData.profile.bio;
  profileBio.hidden = !siteData.profile.bio;

  const meta = document.getElementById("profile-meta");
  [
    {
      icon: "fa-solid fa-location-dot",
      text: siteData.profile.location,
      href: "",
    },
    {
      icon: "fa-solid fa-building-columns",
      text: siteData.profile.affiliation,
      href: "",
    },
    {
      icon: "fa-regular fa-envelope",
      text: siteData.profile.email,
      href: `mailto:${siteData.profile.email}`,
    },
  ].filter((item) => item.text).forEach((item) => {
    const li = document.createElement("li");
    const icon = document.createElement("i");
    icon.className = `${item.icon} meta-icon`;
    icon.setAttribute("aria-hidden", "true");
    li.appendChild(icon);

    if (item.href) {
      li.appendChild(link(item.text, item.href, "meta-link", {
        accessibleLabel: `Email ${siteData.profile.name} at ${item.text}`,
      }));
    } else {
      li.appendChild(el("span", "meta-text", item.text));
    }
    meta.appendChild(li);
  });

  const actionRow = document.getElementById("action-row");
  siteData.profile.primaryLinks.forEach((item) => {
    const className = item.style === "primary" ? "button button--primary" : "button button--secondary";
    actionRow.appendChild(linkWithIcon(item, className));
  });
  actionRow.hidden = siteData.profile.primaryLinks.length === 0;

  const socialRow = document.getElementById("social-row");
  siteData.profile.socialLinks.forEach((item) => {
    socialRow.appendChild(link(item.label, item.href, "pill", {
      accessibleLabel: `${siteData.profile.name} ${item.label}`,
    }));
  });
  socialRow.hidden = siteData.profile.socialLinks.length === 0;

  renderAvatar();
}

function renderIntro() {
  const introHeadline = document.getElementById("intro-headline");
  introHeadline.textContent = siteData.intro.headline || "About";

  const introCopy = document.getElementById("intro-copy");
  siteData.intro.paragraphs.forEach((paragraph) => {
    introCopy.appendChild(richParagraphNode(paragraph));
  });

  const focusList = document.getElementById("focus-list");
  siteData.intro.focusItems.forEach((item, index) => {
    const li = document.createElement("li");
    li.appendChild(el("span", "", `0${index + 1}`));
    li.appendChild(el("span", "", item));
    focusList.appendChild(li);
  });
  focusList.hidden = siteData.intro.focusItems.length === 0;
}

function toggleSection(sectionId, hasContent) {
  const section = document.getElementById(sectionId);
  section.hidden = !hasContent;
}

function itemTitleNode(item) {
  const title = el("h3", item.logo ? "item-title item-title--with-logo" : "item-title");

  if (item.logo) {
    const logoBadge = el(
      "span",
      item.logoVariant ? `item-logo-badge item-logo-badge--${item.logoVariant}` : "item-logo-badge",
    );
    const logo = document.createElement("img");
    logo.className = item.logoVariant ? `item-logo item-logo--${item.logoVariant}` : "item-logo";
    configureImage(logo, {
      src: item.logo,
      alt: item.logoAlt || `${item.title} logo`,
      width: item.logoWidth,
      height: item.logoHeight,
    });
    logoBadge.appendChild(logo);
    title.appendChild(logoBadge);
  }

  title.appendChild(el("span", "item-title__text", item.title));
  return title;
}

function renderTimeline(items, targetId, secondaryKey) {
  const target = document.getElementById(targetId);

  items.forEach((item) => {
    const card = el("article", "timeline-item");
    const topline = el("div", "item-topline");

    topline.appendChild(itemTitleNode(item));
    topline.appendChild(el("span", "item-period", item.period));
    card.appendChild(topline);

    if (item[secondaryKey] || (secondaryKey === "organization" && item.organizationLinkLabel)) {
      const subtitleNode = timelineSubtitle(item, secondaryKey);
      card.appendChild(subtitleNode);
    }

    if (item.description) {
      card.appendChild(el("p", "item-copy", item.description));
    }

    if (item.highlights?.length) {
      const list = el("ul", "item-list");
      item.highlights.forEach((highlight) => {
        const li = el("li", "item-list__entry", highlight);
        list.appendChild(li);
      });
      card.appendChild(list);
    }

    if (item.tags?.length) {
      const tagRow = el("div", "tag-row");
      item.tags.forEach((tagText) => {
        tagRow.appendChild(el("span", `tag ${tagToneClass(tagText)}`, tagText));
      });
      card.appendChild(tagRow);
    }

    target.appendChild(card);
  });
}

function renderStack(items, targetId, subtitleBuilder) {
  const target = document.getElementById(targetId);

  items.forEach((item) => {
    const card = el("article", targetId === "project-list" ? "project-card" : "work-card");
    const topline = el("div", "item-topline");
    topline.appendChild(itemTitleNode(item));
    if (item.period) {
      topline.appendChild(el("span", "item-period", item.period));
    }
    card.appendChild(topline);

    const contentWrap = el("div", item.image ? "card-content card-content--with-media" : "card-content");
    const contentMain = el("div", "card-content__main");

    const subtitle = subtitleBuilder(item);
    if (subtitle || item.accentLabel) {
      const subtitleRow = el("div", "item-subtitle-row");
      if (subtitle) {
        subtitleRow.appendChild(el("p", "item-subtitle", subtitle));
      }
      if (item.accentLabel) {
        subtitleRow.appendChild(el("span", "item-accent", item.accentLabel));
      }
      contentMain.appendChild(subtitleRow);
    }

    if (item.links?.length || item.resourceAccentLabel) {
      const resourceRow = el("div", "resource-row");
      item.links?.forEach((itemLink) => {
        resourceRow.appendChild(resourceLink(itemLink, item.title));
      });
      if (item.resourceAccentLabel) {
        resourceRow.appendChild(el("span", "item-accent", item.resourceAccentLabel));
      }
      contentMain.appendChild(resourceRow);
    }

    if (item.description) {
      contentMain.appendChild(el("p", "item-copy", item.description));
    }

    if (item.highlights?.length) {
      const list = el("ul", "item-list");
      item.highlights.forEach((highlight) => {
        const li = el("li", "item-list__entry", highlight);
        list.appendChild(li);
      });
      contentMain.appendChild(list);
    }

    if (item.tags?.length) {
      const tagRow = el("div", "tag-row");
      item.tags.forEach((tagText) => {
        tagRow.appendChild(el("span", `tag ${tagToneClass(tagText)}`, tagText));
      });
      contentMain.appendChild(tagRow);
    }

    if (item.image) {
      const mediaClass = item.imageStyle ? `card-media card-media--${item.imageStyle}` : "card-media";
      const media = el("div", mediaClass);
      const frame = el("div", "card-media__frame");
      const img = document.createElement("img");
      img.className = "card-media__image";
      configureImage(img, {
        src: item.image,
        alt: item.imageAlt || item.title,
        width: item.imageWidth,
        height: item.imageHeight,
      });
      if (item.imagePosition) {
        img.style.objectPosition = item.imagePosition;
      }
      frame.appendChild(img);
      media.appendChild(frame);
      contentWrap.appendChild(media);
    }

    contentWrap.appendChild(contentMain);
    card.appendChild(contentWrap);

    target.appendChild(card);
  });
}

function renderNav() {
  const siteNav = document.getElementById("site-nav");
  const navSections = [
    { id: "education-section", label: "Education" },
    { id: "experience-section", label: "Research" },
    { id: "publication-section", label: "Publications" },
    { id: "project-section", label: "Projects" },
  ];

  navSections
    .filter((item) => {
      const section = document.getElementById(item.id);
      return section && !section.hidden;
    })
    .forEach((item) => {
      siteNav.appendChild(link(item.label, `#${item.id}`, "site-nav__link"));
    });

  siteNav.hidden = siteNav.childElementCount === 0;
}

function renderContact() {
  toggleSection("contact-section", Boolean(siteData.contact.text && siteData.contact.emailHref));
  if (!siteData.contact.text || !siteData.contact.emailHref) {
    return;
  }

  document.getElementById("contact-copy").textContent = siteData.contact.text;

  const contactLink = document.getElementById("contact-link");
  contactLink.textContent = siteData.contact.emailLabel;
  configureLink(contactLink, siteData.contact.emailLabel, siteData.contact.emailHref, {
    accessibleLabel: `Email ${siteData.profile.name}`,
  });
}

renderProfile();
renderIntro();
renderTimeline(siteData.education, "education-list", "institution");
toggleSection("education-section", siteData.education.length > 0);
renderTimeline(siteData.experience, "experience-list", "organization");
toggleSection("experience-section", siteData.experience.length > 0);
renderStack(
  siteData.publications,
  "publication-list",
  (item) => `${item.authors} · ${item.venue}`,
);
toggleSection("publication-section", siteData.publications.length > 0);
renderStack(
  siteData.projects,
  "project-list",
  (item) => item.subtitle,
);
toggleSection("project-section", siteData.projects.length > 0);
renderStack(
  siteData.otherExperience,
  "other-experience-list",
  (item) => item.subtitle,
);
toggleSection("other-experience-section", siteData.otherExperience.length > 0);
renderStack(
  siteData.skills,
  "skills-list",
  () => "",
);
toggleSection("skills-section", siteData.skills.length > 0);
renderContact();
renderNav();
