// The live projects, in page order.
// To add one: put a 1400 x 875 screenshot in shots/, copy an entry and change it.
// ground and ink are the band's background and text colors.
const PROJECTS = [
  {
    "name": "mikalmorello.com",
    "line": "Personal portfolio site.",
    "site": "https://mikalmorello.com/",
    "repo": "https://github.com/mikalmorello/mikalmorello.com",
    "shot": "shots/mikalmorello.jpg",
    "ground": "#ece8e1",
    "ink": "#1c1719"
  },
  {
    "name": "Stereotype",
    "line": "Music discovery through playlists tied to people.",
    "site": "https://mikalmorello.github.io/stereotype/",
    "repo": "https://github.com/mikalmorello/stereotype",
    "shot": "shots/stereotype.webp",
    "ground": "#e2b154",
    "ink": "#1d1407",
    "note": "Beta"
  },
  {
    "name": "Cape Explorer",
    "line": "Map of places and itineraries on Cape Cod.",
    "site": "https://mikalmorello.github.io/cape-explorer/",
    "repo": "https://github.com/mikalmorello/cape-explorer",
    "shot": "shots/cape-explorer.webp",
    "ground": "#aedbd4",
    "ink": "#0f2b27"
  },
  {
    "name": "Magical Minis",
    "line": "Online shop for miniature goods.",
    "site": "https://magicalminishop.com/",
    "repo": "https://github.com/mikalmorello/magicalminis",
    "shot": "shots/magicalminis.webp",
    "ground": "#f8cfe8",
    "ink": "#3a1230"
  },
  {
    "name": "Ebb Tide",
    "line": "Tide times from NOAA predictions.",
    "site": "https://ebbtide.app/",
    "repo": "https://github.com/mikalmorello/ebb-tide",
    "shot": "shots/ebb-tide.webp",
    "ground": "#0f6f66",
    "ink": "#ffffff"
  },
  {
    "name": "Stockpile",
    "line": "Tracks the performance of grouped stocks.",
    "site": "https://mikalmorello.github.io/stockpile/",
    "repo": "https://github.com/mikalmorello/stockpile",
    "shot": "shots/stockpile.webp",
    "ground": "#faae98",
    "ink": "#34120a",
    "note": "Sample data. Any username and password works."
  },
  {
    "name": "Squiiids",
    "line": "Finds the ID of a YouTube, Vimeo or SoundCloud link.",
    "site": "https://mikalmorello.github.io/squiiids/",
    "repo": "https://github.com/mikalmorello/squiiids",
    "shot": "shots/squiiids.jpg",
    "ground": "#83c5be",
    "ink": "#0c2a27"
  },
  {
    "name": "Accessible Media Analytics",
    "line": "Caption and transcript coverage across media channels.",
    "site": "https://mikalmorello.github.io/media-captioning-demo/",
    "repo": "https://github.com/mikalmorello/media-captioning-demo",
    "shot": "shots/media-captioning-demo.jpg",
    "ground": "#cfe3e8",
    "ink": "#0d2b33",
    "note": "Sample data"
  },
  {
    "name": "Recipes",
    "line": "Recipe search.",
    "site": "https://mikalmorello.github.io/GeneralAssem-Edama-Feeds/",
    "repo": "https://github.com/mikalmorello/GeneralAssem-Edama-Feeds",
    "shot": "shots/recipes.jpg",
    "ground": "#f2c879",
    "ink": "#2b1a04",
    "note": "Sample data"
  },
  {
    "name": "Harvard Accessibility Liaisons",
    "line": "Directory of accessibility liaisons and their areas.",
    "site": "https://mikalmorello.github.io/harvard-accessibility-liaisons/",
    "repo": "https://github.com/mikalmorello/harvard-accessibility-liaisons",
    "shot": "shots/harvard-accessibility-liaisons.jpg",
    "ground": "#7d1428",
    "ink": "#ffffff",
    "note": "Class project, sample data"
  },
  {
    "name": "Buoy",
    "line": "DigitalOcean guide for Node projects.",
    "site": "https://mikalmorello.github.io/buoy/",
    "repo": "https://github.com/mikalmorello/buoy",
    "shot": "shots/buoy.jpg",
    "ground": "#b9dcd8",
    "ink": "#0f2b27"
  },
  {
    "name": "Accessibility Analytics",
    "line": "Tracks use of accessibility features on a page.",
    "site": "https://mikalmorello.github.io/accessibility-analytics/",
    "repo": "https://github.com/mikalmorello/accessibility-analytics",
    "shot": "shots/accessibility-analytics.jpg",
    "ground": "#3f8f7c",
    "ink": "#ffffff",
    "note": "Built with Ramiro Oliva"
  },
  {
    "name": "Tufts Interactive Design",
    "line": "Search for university web projects.",
    "site": "https://mikalmorello.github.io/tufts-interactive-design/",
    "repo": "https://github.com/mikalmorello/tufts-interactive-design",
    "shot": "shots/tufts-interactive-design.jpg",
    "ground": "#dfe8ee",
    "ink": "#14222c",
    "note": "Class project, sample data"
  },
  {
    "name": "Sheldon Farm Baskets",
    "line": "Site for a handmade basket business.",
    "site": "https://mikalmorello.github.io/sheldon-farm/",
    "repo": "https://github.com/mikalmorello/sheldon-farm",
    "shot": "shots/sheldon-farm.jpg",
    "ground": "#6b4a37",
    "ink": "#ffffff",
    "note": "Ordering is off"
  },
  {
    "name": "2016 portfolio",
    "line": "Earlier portfolio design.",
    "site": "https://mikalmorello.github.io/portfolio-2016/",
    "repo": "https://github.com/mikalmorello/portfolio-2016",
    "shot": "shots/portfolio-2016.jpg",
    "ground": "#2c2a2e",
    "ink": "#f4eeee",
    "note": "Placeholder content"
  },
  {
    "name": "MicaGrafica",
    "line": "2009 digital résumé with Flash.",
    "site": "https://mikalmorello.github.io/micagrafica-2009/",
    "repo": "https://github.com/mikalmorello/micagrafica-2009",
    "shot": "shots/micagrafica-2009.jpg",
    "ground": "#a8742f",
    "ink": "#ffffff"
  },
  {
    "name": "MeusDesign",
    "line": "Flash site for art and design work.",
    "site": "https://mikalmorello.github.io/meusdesign/",
    "repo": "https://github.com/mikalmorello/meusdesign",
    "shot": "shots/meusdesign.jpg",
    "ground": "#b2ad97",
    "ink": "#1f1d16"
  },
  {
    "name": "Joe Ledoux Magic",
    "line": "Website for a Boston magician.",
    "site": "https://mikalmorello.github.io/joe-ledoux-magic/",
    "repo": "https://github.com/mikalmorello/joe-ledoux-magic",
    "shot": "shots/joe-ledoux-magic.jpg",
    "ground": "#3d0f4e",
    "ink": "#f4e3b2"
  },
  {
    "name": "MicaGrafica Scroll",
    "line": "Single-page portfolio from 2009.",
    "site": "https://mikalmorello.github.io/micagrafica-scroll/",
    "repo": "https://github.com/mikalmorello/micagrafica-scroll",
    "shot": "shots/micagrafica-scroll.jpg",
    "ground": "#9c451c",
    "ink": "#ffffff",
    "note": "Placeholder content"
  },
  {
    "name": "unstruct1",
    "line": "Flash portfolio for freelance design.",
    "site": "https://mikalmorello.github.io/unstruct1/",
    "repo": "https://github.com/mikalmorello/unstruct1",
    "shot": "shots/unstruct1.jpg",
    "ground": "#f2b800",
    "ink": "#1f1a05"
  },
  {
    "name": "MicaGrafica 2010",
    "line": "Freelance design portfolio from 2010.",
    "site": "https://mikalmorello.github.io/micagrafica-2010/",
    "repo": "https://github.com/mikalmorello/micagrafica-2010",
    "shot": "shots/micagrafica-2010.jpg",
    "ground": "#2b2b2b",
    "ink": "#ffffff"
  }
];
