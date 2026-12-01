// Site content. Numbers come from Kaydn's resume and project notes (2026-12-01).
window.BUILT = [
  { title: "Gonger's Auroras", client: "Vintage Story · Mod DB", kind: "Released mod",
    stat: "v1.2", statLabel: "live on the Mod DB", tools: "C# · GLSL · Harmony",
    line: "Auroras built from the physics: green oxygen curtains, red tops, folds and rays, and light cast on the land.",
    media: "media/auroras.mp4", still: "media/auroras.jpg", href: "https://mods.vintagestory.at/gongersauroras" },
  { title: "ClipFactory", client: "Own product", kind: "AI video pipeline",
    stat: "2.47M", statLabel: "channel views, live", live: "views", tools: "Python · Whisper · vision + local LLMs",
    line: "Watches four-hour livestreams, finds the moments chat lost it over, and cuts them into captioned Shorts. It runs the Scrambled Egg channel: <span data-live=\"videos\">767</span> videos so far.",
    embed: "media/clipfactory-iso/index.html?demo" },
  { title: "Gonger's Eclipses", client: "Vintage Story · Mod DB", kind: "Released mod",
    stat: "v1.3", statLabel: "live on the Mod DB", tools: "C# · GLSL",
    line: "Solar and lunar eclipses as real world events, down to the corona and the diamond ring. Strange crops sprout after totality.",
    media: "media/eclipses.mp4", still: "media/eclipses.jpg", href: "https://mods.vintagestory.at/eclipses" },
  { title: "Balloon Studio", client: "Browser tool", kind: "Real-time 3D",
    stat: "61K", statLabel: "vertices simulated live", tools: "three.js · GPU physics · PBR",
    line: "Type a word, load an SVG or draw a shape and it inflates into a balloon, with pressure-cloth physics, PBR materials and live reaction-diffusion patterns.",
    still: "media/balloons.jpg" },
  { title: "Telescopes & Sunglasses", client: "Vintage Story · Mod DB", kind: "Released mod",
    stat: "v1.1", statLabel: "live on the Mod DB", tools: "C# · GLSL · Blockbench",
    line: "Point a telescope at the sun and you see granulation and sunspots that drift day to day.",
    still: "media/telescope.jpg", href: "https://mods.vintagestory.at/gongerstelescopes" },
  { title: "PortalCraft", client: "Open source · GitHub", kind: "Game mod",
    stat: "2", statLabel: "engines, one game", tools: "Java · Fabric · Source plugin",
    line: "Play Valve's Portal as Minecraft's Steve, with installer releases anyone can run.",
    media: "media/portalcraft-gun.mp4", still: "media/portalcraft.jpg", href: "https://github.com/GongerNonger/portalcraft" },
  { title: "Machina Musica", client: "Film series in progress", kind: "3D / motion",
    stat: "MIDI", statLabel: "drives every frame", tools: "MIDI-driven animation · Unreal Engine 5",
    line: "Music films where the score itself moves every mallet, light and petal.",
    media: "media/machina.mp4", still: "media/machina.jpg" },
];

window.CAMPAIGNS = [
  { title: "Scrambled Egg", client: "YouTube channel", kind: "Channel growth",
    stat: "635K", statLabel: "views in 6 weeks",
    line: "A clip channel grown from zero, now at <span data-live="views-full">2,474,768</span> views. Retention data showed compilations earned 3.4x more subscribers per view, so I rebuilt the schedule around them.",
    still: "media/scrambled-egg-banner.jpg" },
  { title: "Milk Worth Crying Over", client: "Spylt", kind: "Social campaign",
    stat: "108K", statLabel: "TikTok views",
    line: "Concept, copy and creative direction. The brand pinned the main cut to the top of its own TikTok.",
    still: "media/spylt.jpg" },
  { title: "Gift a Heartfelt Story", client: "The Flower Letters", kind: "Video ad",
    stat: "74K", statLabel: "YouTube views",
    line: "A comedic product ad, taken through eight drafts of the concept.",
    still: "media/flower-letters.jpg" },
];

window.CONTACT = {
  email: "kdizzle20001@gmail.com",
  linkedin: "https://www.linkedin.com/in/kaydn-roberts/",
  github: "https://github.com/GongerNonger",
  resume: "Kaydn_Roberts_Resume.pdf",
};

window.tileMedia = (w) => w.embed
  ? `<iframe src="${w.embed}" title="${w.title}" loading="lazy" tabindex="-1" style="position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none;background:#0b0d12"></iframe>`
  : w.media
  ? `<video src="${w.media}" muted loop playsinline preload="metadata" ${w.still ? `poster="${w.still}"` : ""} aria-label="${w.title}"></video>`
  : `<img src="${w.still}" alt="${w.title}" loading="lazy">`;

// Play videos only while on screen.
window.autoplayInView = (root = document) => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
  }), { threshold: 0.25 });
  root.querySelectorAll("video").forEach((v) => io.observe(v));
};
