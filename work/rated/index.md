# Rated: A safety gear store you shop by the job, not the product.

People buying safety gear think about the work first: I'm cutting steel tomorrow, so what do I need? I built Rated around that. Pick the job, get the kit, and see the safety standard on every product. It runs on WooCommerce with free Elementor, and it's live.

This is a concept project. Rated is a fictional supplier, its products and prices are made up, and no payment is taken.

- Role: Concept, design, build and launch
- Stack: WooCommerce, Elementor, ACF, Tailwind CSS
- Market: New Zealand and Australia
- Live site: https://rated.johnmacaday.com/
- See the code: https://github.com/jmacaday0923/rated-store
- How it was built: https://github.com/jmacaday0923/rated-store/blob/main/docs/HOW-IT-WAS-BUILT.md
- Built by: John Macaday, https://johnmacaday.com/

## The brief

Most safety gear stores sort products by type: gloves on one page, glasses on another. That's not how people buy it. Someone kitting out a crew needs everything for the job, needs to know it passes the right standard, and often needs a trade price or a quote before they pay. I wanted a store that does all of that without a stack of paid plugins.

## What I built

A complete WooCommerce store: 17 products with sizes and stock, shipping for New Zealand and Australia, and GST. The home page is built in free Elementor with two widgets I wrote. Everything the store does lives in its own plugin, so the look can change without losing features, and Elementor Pro can be added later without a rebuild.

## What makes it work

- **Pick the job, get the kit**: Choose a job like roadwork or working at height. The kit for it appears with the main items ticked, and one button adds the lot to the cart. It still works with JavaScript turned off.
- **The standard on every product**: Each product shows the AS/NZS standard it's tested to, like the stamp on real gear. The shop filters by job, type, standard and size without reloading the page.
- **Trade prices and quotes**: Businesses apply for a trade account and see 15% off everywhere, from the shop to the checkout. Buyers can also send their cart as a quote request, saved as an order the team can follow up.

## The result

Rated is live on Hostinger. On Google PageSpeed it scores 95 on phone and 100 on desktop for performance, with 100 for accessibility and best practices on both. The code is public, along with a plain-language write-up of how each part was built.
