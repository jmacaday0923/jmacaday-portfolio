# Underglow: A skin clinic website that starts below the surface.

Most clinic sites lean on stock photos of faces. I designed this one around a single illustration of skin, cut away to show its layers, so visitors can see how deep each treatment works. Then I built it for real, twice: once in WordPress with Elementor, and once in Next.js.

This is a concept project. Underglow is a fictional clinic, its prices and treatment details are placeholders, and the booking form doesn't take real bookings.

- Role: Design, build and launch
- Tools: Figma, WordPress, Elementor, ACF, Next.js, Claude
- Year: 2026
- Live site, WordPress + Elementor: https://underglow-wp.johnmacaday.com/
- Live site, Next.js: https://underglow.johnmacaday.com/
- Try the desktop prototype: https://www.figma.com/proto/GtDX05CTnSCx2eQkmaD4eJ/Underglow?node-id=6-2&starting-point-node-id=6%3A2&scaling=scale-down-width&hide-ui=1
- Try the mobile prototype: https://www.figma.com/proto/GtDX05CTnSCx2eQkmaD4eJ/Underglow?node-id=7-1041&starting-point-node-id=7%3A1041&scaling=min-zoom&hide-ui=1
- Designed by: John Macaday, https://johnmacaday.com/

## The problem

People booking skin treatments usually get a list of names and prices. Little on the page explains what each treatment does, or why one costs more than another.

## The idea

I organized the whole site by depth. Five layers, from the surface down to the muscle, set the colors, the price list and the animation.

- **Surface**: What you see in the mirror
- **Epidermis**: Tone and glow
- **Dermis**: Scars and firmness
- **Fat**: Volume and shape
- **Muscle**: Lines when you move

## Treatment finder

Choose a concern and a probe moves down to the layer it sits in. The panel beside it then shows the treatment, how long the visit takes, the recovery time and the price.

## Motion

The skin layers rise into place, then a line travels down and names each one. On this site, movement always means depth.

## Booking

Pick a day and a time, and the button updates to match, so you always know what you are about to book. A confirmation follows.

## Mobile

The same layers, finder and booking flow, sized for a phone.

## Style guide

I documented the system in a style guide, so the site stays consistent as it grows. The text color pairs in it meet the 4.5 to 1 contrast guideline.

Covers: Color, Type, Spacing, Buttons, Components, Illustration, Motion, Voice.

## Built for real

The design didn't stop in Figma. I built the same site two ways, so you can compare them. Both are live, and the code is public.

- **WordPress + Elementor** (https://underglow-wp.johnmacaday.com/): For a clinic that wants to edit everything itself. Prices live in WordPress, and the page is built in free Elementor, with five widgets I wrote for the illustration, finder and booking form. No Pro license to renew. PageSpeed 100 on phone, 99 on desktop. Code: https://github.com/jmacaday0923/underglow-wp. How it was built: https://github.com/jmacaday0923/underglow-wp/blob/main/docs/HOW-IT-WAS-BUILT.md
- **Next.js** (https://underglow.johnmacaday.com/): For the fastest site possible. It's built into plain files, so there's no server code to patch and hosting costs very little. PageSpeed 100 on phone, 99 on desktop. Code: https://github.com/jmacaday0923/underglow-next. How it was built: https://github.com/jmacaday0923/underglow-next/blob/main/docs/HOW-IT-WAS-BUILT.md

The two are connected. Change a price in WordPress, and the Next.js site rebuilds itself with the new price a couple of minutes later.
