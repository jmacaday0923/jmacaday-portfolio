import type { Step } from "./site";

export type ProjectImage = { src: string; alt: string };

export type ProjectFilter = "build" | "custom" | "seo" | "design";

/** A short looping film. Each `src` is an MP4 in public/media. */
export type ProjectFilm = {
  src: string;
  smallSrc: string;
  poster: string;
  smallPoster: string;
  label: string;
};

/**
 * An image that may not be added yet. Until the file exists in public/,
 * the page shows a labelled placeholder in its place.
 */
export type PendingImage = ProjectImage & { placeholder: string };

/** A live build of a concept, with its code and write-up. */
export type ConceptBuild = {
  name: string;
  href: string;
  host: string;
  repo: string;
  docs: string;
  text: string;
  scores: string;
};

export type ConceptStudy = {
  title: string;
  intro: string;
  notice: string;
  metaDescription: string;
  role: string;
  tools: string;
  year: string;
  /** Used in link previews. */
  shareImage: ProjectImage;
  film: ProjectFilm;
  problem: string;
  idea: {
    text: string;
    layers: { name: string; color: string; text: string }[];
    page: PendingImage;
  };
  finder: { text: string; image: PendingImage };
  motion: { text: string; frames: ProjectImage[] };
  booking: { text: string; image: PendingImage };
  mobile: { text: string; page: PendingImage };
  styleGuide: { text: string; topics: string[]; page: PendingImage };
  builds: { text: string; items: ConceptBuild[]; connection: string };
  prototypes: { label: string; href: string }[];
  closing: { label: string; title: string };
  updated: string;
};

export type CaseStudy = {
  title: string;
  intro: string;
  /** Shown under the intro when the project isn't client work. */
  notice?: string;
  /** A tool of mine rather than a website. `url` is then its code, and `market` is what it was tested on. */
  ownTool?: boolean;
  metaDescription: string;
  role: string;
  stack: string;
  market: string;
  cover: ProjectImage;
  /** Plays in place of the cover, which becomes its poster. */
  video?: { src: string; label: string };
  brief: string;
  built: string;
  feature: { label: string; title: string; steps: Step[] };
  gallery: ProjectImage[];
  result?: string;
  quote?: { text: string; name: string; role: string };
  /** Links shown under the project details, such as the code. */
  links?: { label: string; href: string }[];
  closing: { label: string; title: string };
  updated: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  filters: ProjectFilter[];
  image: ProjectImage;
  url: string;
  /** Plays in place of the image on the card. */
  film?: ProjectFilm;
  caseStudy?: CaseStudy;
  concept?: ConceptStudy;
};

export type CaseStudyProject = Project & { caseStudy: CaseStudy };
export type ConceptProject = Project & { concept: ConceptStudy };

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: "build", label: "Full builds" },
  { id: "custom", label: "Custom dev" },
  { id: "seo", label: "SEO & automation" },
  { id: "design", label: "Design" },
];

const underglowFilm: ProjectFilm = {
  src: "/media/underglow-film-1440.mp4",
  smallSrc: "/media/underglow-film-960.mp4",
  poster: "/media/underglow-poster-1440.jpg",
  smallPoster: "/media/underglow-poster-960.jpg",
  label:
    "Film of the Underglow homepage: skin layers rise into place, a line travels down and names each layer, then the treatment finder moves a probe to each layer in turn.",
};

export const projects: Project[] = [
  {
    slug: "applied-instruments",
    title: "Applied Instruments",
    description:
      "I built the whole site. Its live product filter combines categories and tags on a custom product type, so buyers narrow the catalogue in a few clicks.",
    tags: [
      "Full build",
      "Custom dev",
      "WPBakery",
      "ACF Pro",
      "New Zealand",
      "Via agency",
    ],
    filters: ["build", "custom"],
    image: {
      src: "/images/applied-instruments.jpg",
      alt: "Applied Instruments website",
    },
    url: "https://appliedinstruments.co.nz/",
    caseStudy: {
      title: "A product catalogue buyers can narrow down in a few clicks.",
      intro:
        "I built the whole site for Applied Instruments in New Zealand, working through an agency. The centrepiece is a live product filter that lets visitors find the right instrument without digging through menus.",
      metaDescription:
        "How I built the Applied Instruments WordPress site, with a live product filter that combines categories and tags on a custom post type.",
      role: "Full site build, via agency",
      stack: "WordPress, WPBakery, ACF Pro, PHP, JavaScript",
      market: "New Zealand",
      cover: {
        src: "/images/applied-cover.jpg",
        alt: "Applied Instruments product range with its filter sidebar",
      },
      brief:
        "Applied Instruments' old website was outdated, and buyers had no easy way to search or filter the products. They needed a modern site that makes the right instrument easy to find.",
      built:
        "The full WordPress site, from page templates to the product catalogue. Products live in their own custom post type, so the team adds and edits instruments the same way they edit any page.",
      feature: {
        label: "Under the hood",
        title: "How the live filter works",
        steps: [
          {
            title: "Products as their own type",
            text: "Every instrument is a custom post type entry, kept apart from pages and posts and easy for staff to manage.",
          },
          {
            title: "Categories and tags",
            text: "Each product is described by a category and a set of tags, so one instrument can be found from more than one direction.",
          },
          {
            title: "One combined filter",
            text: "The filter combines both at once and updates the results live, with no page reload between choices.",
          },
        ],
      },
      gallery: [
        {
          src: "/images/applied-filter.jpg",
          alt: "Close-up of the product filter, with keyword search and categories",
        },
        {
          src: "/images/applied-product.jpg",
          alt: "Applied Instruments product page with a summary, tags and manual downloads",
        },
      ],
      closing: {
        label: "Need something like this?",
        title: "Let's talk about your catalogue.",
      },
      updated: "2026-12-24",
    },
  },
  {
    slug: "underglow",
    title: "Underglow",
    description:
      "A skin clinic site I designed in Figma, then built twice: once in WordPress with Elementor, once in Next.js. Both are live and score 99 to 100 on Google PageSpeed.",
    tags: ["Concept", "Design", "WordPress + Elementor", "Next.js"],
    filters: ["build", "custom", "design"],
    image: {
      src: "/images/underglow-cover.jpg",
      alt: "Underglow homepage, with an illustration of skin cut away to show its layers",
    },
    film: underglowFilm,
    url: "https://underglow-wp.johnmacaday.com/",
    concept: {
      title: "A skin clinic website that starts below the surface.",
      intro:
        "Most clinic sites lean on stock photos of faces. I designed this one around a single illustration of skin, cut away to show its layers, so visitors can see how deep each treatment works. Then I built it for real, twice: once in WordPress with Elementor, and once in Next.js.",
      notice:
        "This is a concept project. Underglow is a fictional clinic, its prices and treatment details are placeholders, and the booking form doesn't take real bookings.",
      metaDescription:
        "Underglow, a website concept for a fictional skin clinic, designed in Figma and built twice: in WordPress with Elementor, and in Next.js. Both live versions score 99 to 100 on PageSpeed.",
      role: "Design, build and launch",
      tools: "Figma, WordPress, Elementor, ACF, Next.js, Claude",
      year: "2026",
      shareImage: {
        src: "/images/underglow-motion-2.jpg",
        alt: "Underglow homepage: the headline Good skin work starts below the surface, above an illustration of skin layers",
      },
      film: underglowFilm,
      problem:
        "People booking skin treatments usually get a list of names and prices. Little on the page explains what each treatment does, or why one costs more than another.",
      idea: {
        text: "I organized the whole site by depth. Five layers, from the surface down to the muscle, set the colors, the price list and the animation.",
        layers: [
          {
            name: "Surface",
            color: "#cdb9e8",
            text: "What you see in the mirror",
          },
          { name: "Epidermis", color: "#b24c9c", text: "Tone and glow" },
          { name: "Dermis", color: "#f48fb4", text: "Scars and firmness" },
          { name: "Fat", color: "#fff1f4", text: "Volume and shape" },
          { name: "Muscle", color: "#c9356f", text: "Lines when you move" },
        ],
        page: {
          src: "/images/underglow-desktop.png",
          alt: "The full Underglow desktop homepage, from the layered skin hero down to the footer",
          placeholder: "Home / Desktop, full page (PNG)",
        },
      },
      finder: {
        text: "Choose a concern and a probe moves down to the layer it sits in. The panel beside it then shows the treatment, how long the visit takes, the recovery time and the price.",
        image: {
          src: "/images/underglow-finder.png",
          alt: "Treatment finder with acne scars selected. The probe rests in the dermis, about 1.5 mm down, and the panel shows microneedling: 60 minutes, 1 to 3 days of redness, 3 to 6 visits, from $320.",
          placeholder: "Treatment finder close-up (PNG)",
        },
      },
      motion: {
        text: "The skin layers rise into place, then a line travels down and names each one. On this site, movement always means depth.",
        frames: [
          {
            src: "/images/underglow-motion-1.jpg",
            alt: "Opening frame: the skin layers begin to rise from the bottom of the hero",
          },
          {
            src: "/images/underglow-motion-2.jpg",
            alt: "The layers settle and a line starts to drop through them",
          },
          {
            src: "/images/underglow-cover.jpg",
            alt: "The line reaches the muscle, with a label on each layer it passed",
          },
        ],
      },
      booking: {
        text: "Pick a day and a time, and the button updates to match, so you always know what you are about to book. A confirmation follows.",
        image: {
          src: "/images/underglow-booking.png",
          alt: "Booking: Thursday 14 at 10:15 AM is picked and the button reads Book Thursday at 10:15 AM. Beside it, the confirmation says You're booked in.",
          placeholder: "Booking confirmation close-up (PNG)",
        },
      },
      mobile: {
        text: "The same layers, finder and booking flow, sized for a phone.",
        page: {
          src: "/images/underglow-mobile.png",
          alt: "Underglow homepage on a phone",
          placeholder: "Home / Mobile, full page (PNG)",
        },
      },
      styleGuide: {
        text: "I documented the system in a style guide, so the site stays consistent as it grows. The text color pairs in it meet the 4.5 to 1 contrast guideline.",
        topics: [
          "Color",
          "Type",
          "Spacing",
          "Buttons",
          "Components",
          "Illustration",
          "Motion",
          "Voice",
        ],
        page: {
          src: "/images/underglow-style-guide.png",
          alt: "The Underglow style guide: wordmark, color with contrast-checked text pairs, type, spacing and shape, buttons, page components, the treatment finder, illustration, motion and voice",
          placeholder: "Style guide, full page (PNG)",
        },
      },
      builds: {
        text: "The design didn't stop in Figma. I built the same site two ways, so you can compare them. Both are live, and the code is public.",
        items: [
          {
            name: "WordPress + Elementor",
            href: "https://underglow-wp.johnmacaday.com/",
            host: "underglow-wp.johnmacaday.com",
            repo: "https://github.com/jmacaday0923/underglow-wp",
            docs: "https://github.com/jmacaday0923/underglow-wp/blob/main/docs/HOW-IT-WAS-BUILT.md",
            text: "For a clinic that wants to edit everything itself. Prices live in WordPress, and the page is built in Elementor, with five widgets I wrote for the illustration, finder and booking form. No Pro license to renew.",
            scores: "PageSpeed 100 on phone, 99 on desktop",
          },
          {
            name: "Next.js",
            href: "https://underglow.johnmacaday.com/",
            host: "underglow.johnmacaday.com",
            repo: "https://github.com/jmacaday0923/underglow-next",
            docs: "https://github.com/jmacaday0923/underglow-next/blob/main/docs/HOW-IT-WAS-BUILT.md",
            text: "For the fastest site possible. It's built into plain files, so there's no server code to patch and hosting costs very little.",
            scores: "PageSpeed 100 on phone, 99 on desktop",
          },
        ],
        connection:
          "The two are connected. Change a price in WordPress, and the Next.js site rebuilds itself with the new price a couple of minutes later.",
      },
      prototypes: [
        {
          label: "Try the desktop prototype",
          href: "https://www.figma.com/proto/GtDX05CTnSCx2eQkmaD4eJ/Underglow?node-id=6-2&starting-point-node-id=6%3A2&scaling=scale-down-width&hide-ui=1",
        },
        {
          label: "Try the mobile prototype",
          href: "https://www.figma.com/proto/GtDX05CTnSCx2eQkmaD4eJ/Underglow?node-id=7-1041&starting-point-node-id=7%3A1041&scaling=min-zoom&hide-ui=1",
        },
      ],
      closing: {
        label: "Like how this works?",
        title: "Let's talk about your site.",
      },
      updated: "2026-12-19",
    },
  },
  {
    slug: "rated",
    title: "Rated",
    description:
      "A safety gear store I built in WooCommerce and Elementor. Shop by the job, see the safety standard on every product, and get trade prices or a quote. It scores 95 to 100 on Google PageSpeed.",
    tags: ["Concept", "WooCommerce", "Elementor", "Custom dev"],
    filters: ["build", "custom"],
    image: {
      src: "/images/rated.jpg",
      alt: "Rated homepage: Gear rated for the job you're doing, over a photo of workers in hard hats and hi-vis",
    },
    url: "https://rated.johnmacaday.com/",
    caseStudy: {
      title: "A safety gear store you shop by the job, not the product.",
      intro:
        "People buying safety gear think about the work first: I'm cutting steel tomorrow, so what do I need? I built Rated around that. Pick the job, get the kit, and see the safety standard on every product. It runs on WooCommerce with Elementor, and it's live.",
      notice:
        "This is a concept project. Rated is a fictional supplier, its products and prices are made up, and no payment is taken.",
      metaDescription:
        "Rated, a concept WooCommerce store for safety gear in New Zealand and Australia, built with WordPress, Elementor and ACF. Shop by the job, trade prices and quote requests. PageSpeed 95 on phone, 100 on desktop.",
      role: "Concept, design, build and launch",
      stack: "WooCommerce, Elementor, ACF, Tailwind CSS",
      market: "New Zealand and Australia",
      cover: {
        src: "/images/rated-cover.jpg",
        alt: "Rated homepage: the headline Gear rated for the job you're doing, over a photo of two workers in hard hats and hi-vis",
      },
      brief:
        "Most safety gear stores sort products by type: gloves on one page, glasses on another. That's not how people buy it. Someone kitting out a crew needs everything for the job, needs to know it passes the right standard, and often needs a trade price or a quote before they pay. I wanted a store that does all of that without a stack of paid plugins.",
      built:
        "A complete WooCommerce store: 17 products with sizes and stock, shipping for New Zealand and Australia, and GST. The home page is built in Elementor with two widgets I wrote. Everything the store does lives in its own plugin, so the look can change without losing features, and Elementor Pro can be added later without a rebuild.",
      feature: {
        label: "Under the hood",
        title: "What makes it work",
        steps: [
          {
            title: "Pick the job, get the kit",
            text: "Choose a job like roadwork or working at height. The kit for it appears with the main items ticked, and one button adds the lot to the cart. It still works with JavaScript turned off.",
          },
          {
            title: "The standard on every product",
            text: "Each product shows the AS/NZS standard it's tested to, like the stamp on real gear. The shop filters by job, type, standard and size without reloading the page.",
          },
          {
            title: "Trade prices and quotes",
            text: "Businesses apply for a trade account and see 15% off everywhere, from the shop to the checkout. Buyers can also send their cart as a quote request, saved as an order the team can follow up.",
          },
        ],
      },
      gallery: [
        {
          src: "/images/rated-finder.jpg",
          alt: "The job finder with Roadwork near traffic picked: a roadwork photo, then the kit with a hard hat, glasses and earplugs ticked, each with its AS/NZS label",
        },
        {
          src: "/images/rated-shop.jpg",
          alt: "The shop filtered to Roadwork near traffic, showing 7 products, with the job and type of gear filters on the left",
        },
        {
          src: "/images/rated-product.jpg",
          alt: "Steel cap lace-up boot product page with the labels Tested to AS/NZS 2210.3 and 200 J toe cap, sizes UK 7 to 13 with UK 9 sold out",
        },
        {
          src: "/images/rated-cart.jpg",
          alt: "The cart with trade prices on: each item shows the normal price crossed out, the trade price and the saving",
        },
      ],
      result:
        "Rated is live on Hostinger. On Google PageSpeed it scores 95 on phone and 100 on desktop for performance, with 100 for accessibility and best practices on both. The code is public, along with a plain-language write-up of how each part was built.",
      links: [
        {
          label: "See the code",
          href: "https://github.com/jmacaday0923/rated-store",
        },
        {
          label: "How it was built",
          href: "https://github.com/jmacaday0923/rated-store/blob/main/docs/HOW-IT-WAS-BUILT.md",
        },
      ],
      closing: {
        label: "Selling online?",
        title: "Let's talk about your store.",
      },
      updated: "2026-12-20",
    },
  },
  {
    slug: "rollcheck",
    title: "Rollcheck",
    description:
      "A tool I built to make plugin updates safer. It updates one plugin, tries to buy something in a real browser, and undoes the update if a customer couldn't.",
    tags: ["Own project", "Automation", "Python", "WooCommerce"],
    filters: ["custom", "seo"],
    image: {
      src: "/images/rollcheck.jpg",
      alt: "Rollcheck finds that an update has removed the Add to cart button from a product page",
    },
    url: "https://github.com/jmacaday0923/Rollcheck",
    caseStudy: {
      title: "Plugin updates, checked the way a customer shops.",
      intro:
        "A plugin update can hide the Add to cart button while every page still loads, so the site looks fine until sales stop. Rollcheck updates one plugin at a time, opens the site in a real browser and tries to buy something. If it can't, it puts the site back. Then it writes a report the client can read.",
      notice:
        "This is my own project, not client work. It runs on copies of two demo sites I built, and I made three test plugins that break on purpose.",
      metaDescription:
        "Rollcheck, a tool I built that updates WordPress plugins one at a time, tries to buy something in a real browser, and undoes any update that breaks the site.",
      role: "Idea, build and testing",
      stack: "Python, Playwright, WP-CLI, MySQL, GitHub Actions",
      market: "A WooCommerce store and an Elementor site",
      ownTool: true,
      cover: {
        src: "/images/rollcheck-cover.jpg",
        alt: "Rollcheck finds that an update has removed the Add to cart button from a product page",
      },
      video: {
        src: "/media/rollcheck.mp4",
        label:
          "Video, 43 seconds, no sound: an update hides the Add to cart button on a demo store. Rollcheck tries to buy, finds the button gone, undoes the update and checks that the cart works again.",
      },
      brief:
        "I look after 10 to 20+ WordPress sites, and their plugins always need updates. Most go fine. The risky ones break something that's easy to miss, like a hidden button or a wrong price. Services like ManageWP can already undo a bad update. I wanted to look closer at the part that earns money: can a customer still buy?",
      built:
        "A Python tool that backs up every file and the whole database, updates one plugin, then adds a product to the cart the way a customer would. It also compares photos of each page, on a computer and a phone, and reads the error log. If something fails, it restores the backup and checks again. If only the design changed, the client sees before and after photos and decides.",
      feature: {
        label: "Under the hood",
        title: "Three bad updates it has to catch",
        steps: [
          {
            title: "A crash on one page",
            text: "The first plugin crashes the cart page, while the home and shop pages still work. Rollcheck opens the cart, finds the crash, and names the plugin, the file and the line.",
          },
          {
            title: "A missing button",
            text: "The second hides the Add to cart button. The page loads and the button is still in its code, so a check that only reads the page would miss it. Rollcheck tries to click it.",
          },
          {
            title: "A wrong price",
            text: "The third changes prices in the database, so putting back the old files isn't enough. Rollcheck restores the database too, and the test proves it's needed.",
          },
        ],
      },
      gallery: [
        {
          src: "/images/rollcheck-report.jpg",
          alt: "The top of a sample client report: 3 of 6 updates worked, 3 broke something and were undone, and the site passes every check",
        },
        {
          src: "/images/rollcheck-undone.jpg",
          alt: "Part of the report for an undone update, with photos of the product page before, with the Add to cart button, and after, without it",
        },
      ],
      result:
        "On the test store, Rollcheck kept three real updates and undid all three bad ones, each for the right reason. Checking each site five more times, with nothing changed, raised no false alarms. Testing also caught a gap of my own: the cart check missed a wrong price because delivery cost the same, so now it looks only at the item. For now it works on copies, not live stores, because restoring an old database would erase the newest orders.",
      links: [
        {
          label: "See a sample report",
          href: "https://jmacaday0923.github.io/Rollcheck/",
        },
        {
          label: "See the test runs",
          href: "https://github.com/jmacaday0923/Rollcheck/actions",
        },
      ],
      closing: {
        label: "Worried about your next update?",
        title: "Let's talk about your site.",
      },
      updated: "2026-12-25",
    },
  },
  {
    slug: "fence-price-calculator",
    title: "Fence Price Calculator",
    description:
      "A WordPress plugin that answers \"how much?\" on the spot. Customers pick a fence, see a rough price and send it as an enquiry. The owner sets the prices.",
    tags: ["Own project", "Custom plugin", "PHP", "JavaScript"],
    filters: ["custom"],
    image: {
      src: "/images/fence-calculator.jpg",
      alt: "The price calculator on a demo site: a picket fence with a gate, drawn next to a person, with a rough price of $1,750 to $2,500",
    },
    url: "https://github.com/jmacaday0923/fence-price-calculator",
    caseStudy: {
      title: "A rough price before anyone picks up the phone.",
      intro:
        "Customers pick a fence, a height and a length, and see a price range that changes with every choice. If it looks right, they send it. The owner gets an enquiry with the details already filled in, and can change any price in WordPress without touching code.",
      notice:
        "This is my own project, not client work. Post & Paling, the fencing company in the demo, is made up, and so are its prices.",
      metaDescription:
        "A WordPress plugin I built that shows customers a rough price for a fence, draws it to scale and sends the owner an enquiry. The owner sets every price.",
      role: "Idea, design, build and testing",
      stack: "PHP, JavaScript, WordPress blocks, REST API, Playwright",
      market: "A demo site for a made-up fencing company",
      ownTool: true,
      cover: {
        src: "/images/fence-calculator-cover.jpg",
        alt: "A 1.8 metre slat fence with a side gate and a driveway gate, drawn next to a person, above the choices and a rough price of $6,500 to $9,050",
      },
      brief:
        "\"How much will it cost?\" is often a customer's first question, and many trade websites only answer with a contact form. I wanted a plugin that gives an honest range straight away, makes clear it isn't a quote, and leaves the owner in charge of the prices.",
      built:
        "A plugin with its own block, so it can go on any page. It counts the type of fence, height, length, gates, taking away an old fence and sloping ground. It also draws the fence to scale next to a person, so 1.8 metres means something. The owner can add or remove fences, heights and gates, and sees an example price change while typing.",
      feature: {
        label: "Under the hood",
        title: "Three things it has to get right",
        steps: [
          {
            title: "A price you can trust",
            text: "The browser works out the price so it changes at once. The server then works it out again before saving, so nobody can send in a price they made up.",
          },
          {
            title: "No lost enquiries",
            text: "Each enquiry is saved in WordPress before the email goes out. If the email fails, the enquiry is still there, with a note telling the owner it wasn't sent.",
          },
          {
            title: "Easy on a phone",
            text: "On a small screen the price stays at the bottom while you choose, so you never scroll to see what changed. It works with a keyboard too.",
          },
        ],
      },
      gallery: [
        {
          src: "/images/fence-calculator-prices.jpg",
          alt: "The owner's price screen in WordPress, with a table of fence types, a table of heights and an example price next to the Save button",
        },
        {
          src: "/images/fence-calculator-enquiry.jpg",
          alt: "A sample enquiry in WordPress, listing the fence, height, length, gates, price shown and the customer's message",
        },
      ],
      result:
        "All 51 automated checks pass, using the calculator as a customer and as the owner. One of them prices 1,000 random fences in the browser and on the server, and every price matches. It's a demo for now, and no fencing company uses it yet. The same idea would suit other trades that price by size, such as painting, paving or cleaning.",
      links: [
        {
          label: "Try it in your browser",
          href: "https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/jmacaday0923/fence-price-calculator/main/blueprint.json",
        },
      ],
      closing: {
        label: "Do customers keep asking how much?",
        title: "Let's build your calculator.",
      },
      updated: "2026-12-25",
    },
  },
  {
    slug: "hazardco",
    title: "HazardCo",
    description:
      "Helped turn a NZ-only site into a multisite that launched Australia while protecting rankings. Built the GA4 and Salesforce link behind free-trial signups, and fixed the issues a full crawl audit found.",
    tags: [
      "Custom dev",
      "SEO & speed",
      "WPBakery",
      "ACF Pro",
      "NZ + AU",
      "Via agency",
    ],
    filters: ["custom", "seo"],
    image: { src: "/images/hazardco.jpg", alt: "HazardCo website" },
    url: "https://hazardco.com/nz/",
    caseStudy: {
      title: "Taking a New Zealand site to Australia, with its rankings in mind.",
      intro:
        "HazardCo gives builders and trade businesses a health and safety system. Working through an agency, I helped turn its New Zealand site into a multisite for the Australian launch, linked free trial signups to Google Analytics and Salesforce, and fixed what a full crawl audit found.",
      metaDescription:
        "How I helped HazardCo launch in Australia on a WordPress multisite, linked free trial signups to GA4 and Salesforce, and fixed pages that were not indexed.",
      role: "Custom development and technical SEO, via agency",
      stack: "WordPress multisite, WPBakery, ACF Pro, GA4, Salesforce",
      market: "New Zealand and Australia",
      cover: {
        src: "/images/hazardco-cover.jpg",
        alt: "The HazardCo New Zealand and Australian homepages side by side, each with its own free trial form",
      },
      brief:
        "HazardCo had one website, built for New Zealand, and wanted to launch in Australia without putting its search rankings at risk. The team also wanted campaigns based on the pages people visited before they started a free trial. And some pages were not being indexed by Google.",
      built:
        "I helped move the site to a WordPress multisite, so each country has its own site. I built the link between free trial signups, GA4 and Salesforce. Then I worked through the crawl audit: I linked orphan pages, replaced placeholder menu links, reduced oversized images and built a custom accessible sitemap page.",
      feature: {
        label: "Under the hood",
        title: "How a signup connects to the pages behind it",
        steps: [
          {
            title: "Remember the visitor",
            text: "A cookie keeps the visitor's Google ID, the same ID that Google Analytics uses to group their page views.",
          },
          {
            title: "Save it with the signup",
            text: "When someone starts a free trial, a custom plugin saves that ID along with their details.",
          },
          {
            title: "Build better campaigns",
            text: "With the ID linking GA4 and Salesforce, HazardCo could build campaigns from the pages each person visited most.",
          },
        ],
      },
      gallery: [
        {
          src: "/images/hazardco-signup.jpg",
          alt: "The HazardCo free trial form, asking for name, email, company, phone number and type of business",
        },
        {
          src: "/images/hazardco-sitemap.jpg",
          alt: "The HazardCo sitemap page, listing links to its pages and posts in two columns",
        },
      ],
      result:
        "HazardCo has separate New Zealand and Australian sites, and both are live. Each has a sitemap page that gives visitors and search engines a plain link to its pages and posts.",
      links: [
        {
          label: "Visit the Australian site",
          href: "https://www.hazardco.com/au/",
        },
        {
          label: "See the sitemap page",
          href: "https://www.hazardco.com/nz/sitemap/",
        },
      ],
      closing: {
        label: "Launching in a new country?",
        title: "Let's talk about your site.",
      },
      updated: "2026-12-24",
    },
  },
  {
    slug: "rangitoto-college",
    title: "Rangitoto College",
    description:
      "New Zealand's largest secondary school. Homepage blocks built with ACF, custom post types, and a feed that fills the Mailchimp newsletter on its own. Staff just hit send.",
    tags: [
      "Custom dev",
      "Automation",
      "WPBakery",
      "ACF Pro",
      "Education",
      "Via agency",
    ],
    filters: ["custom", "seo"],
    image: { src: "/images/rangitoto.jpg", alt: "Rangitoto College website" },
    url: "https://www.rangitoto.school.nz/",
    caseStudy: {
      title: "A school newsletter that fills itself in.",
      intro:
        "Rangitoto College is New Zealand's largest secondary school. Working through an agency, I built homepage blocks and custom post types for its website, and a feed that fills the school's email newsletter from its articles, so staff only press send.",
      metaDescription:
        "How I built ACF homepage blocks, custom post types and a custom RSS feed for Rangitoto College, so its Mailchimp newsletter fills itself in from the website.",
      role: "Custom development and automation, via agency",
      stack: "WordPress, WPBakery, ACF Pro, PHP, RSS, Mailchimp",
      market: "New Zealand",
      cover: {
        src: "/images/rangitoto-cover.jpg",
        alt: "Two parts of the Rangitoto College website: a homepage block inviting visitors to tour the campus, and an issue of its newsletter, Vista",
      },
      brief:
        "A school this size always has news: awards, sport, shows and events. Its newsletter, Vista, goes on the website and out by email. Without a link between the two, staff would have to put every issue together twice.",
      built:
        "I built homepage blocks with ACF, so staff change the words, pictures and links in simple fields and the design stays in place. Custom post types keep newsletter articles apart from the rest of the site. Then I built a custom RSS feed that passes those articles to Mailchimp.",
      feature: {
        label: "Under the hood",
        title: "How the newsletter fills itself in",
        steps: [
          {
            title: "Write it once",
            text: "Staff add each story to the website as an article. It has its own post type, so it doesn't get mixed up with the school's other pages.",
          },
          {
            title: "The feed collects it",
            text: "A custom RSS feed lists the articles in a format that Mailchimp can read.",
          },
          {
            title: "Press send",
            text: "Mailchimp fills the newsletter from the feed. Nobody has to copy and paste the stories into an email.",
          },
        ],
      },
      gallery: [
        {
          src: "/images/rangitoto-vista.jpg",
          alt: "Two articles in an issue of Vista, each with a picture, a headline and a short summary",
        },
        {
          src: "/images/rangitoto-results.jpg",
          alt: "Part of a homepage block with the school's results: 348 NZQA scholarships, and a sixth year as top achieving school in New Zealand",
        },
      ],
      result:
        "Vista is still going. By December 2026 the website held 26 issues and more than 600 articles, going back to late 2021. The school publishes each issue online and emails it to its community.",
      links: [
        {
          label: "Read the newsletter",
          href: "https://www.rangitoto.school.nz/vista/",
        },
      ],
      closing: {
        label: "Doing the same job twice?",
        title: "Let's talk about your site.",
      },
      updated: "2026-12-25",
    },
  },
  {
    slug: "kinsley-group",
    title: "Kinsley Group",
    description:
      "A full redesign I designed and built on my own in Elementor Pro: new look, new structure, and global styles that keep every page consistent as the site grows.",
    tags: ["Design", "Full build", "Elementor Pro", "Via agency"],
    filters: ["build", "design"],
    image: { src: "/images/kinsley.jpg", alt: "Kinsley Group website" },
    url: "https://kinsleygroup.com/",
  },
  {
    slug: "dt-construction-consultants",
    title: "DT Construction Consultants",
    description:
      "Designed and built in Squarespace for a construction management consultant in the Bahamas. One page covers the services, past projects and client testimonials, with a clear way to get in touch.",
    tags: ["Design", "Full build", "Squarespace", "Direct client"],
    filters: ["build", "design"],
    image: {
      src: "/images/dt-construction.jpg",
      alt: "DT Construction Consultants website",
    },
    url: "https://www.dtconstructionconsultants.com/",
  },
];

export const caseStudies = projects.filter(
  (project): project is CaseStudyProject => project.caseStudy !== undefined,
);

export function getCaseStudy(slug: string) {
  return caseStudies.find((project) => project.slug === slug);
}

export const conceptStudies = projects.filter(
  (project): project is ConceptProject => project.concept !== undefined,
);

export function getConceptStudy(slug: string) {
  return conceptStudies.find((project) => project.slug === slug);
}

/** Every project with its own page under /work/. */
export const studySlugs = [...caseStudies, ...conceptStudies].map(
  ({ slug }) => slug,
);
