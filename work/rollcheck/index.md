# Rollcheck: Plugin updates, checked the way a customer shops.

A plugin update can hide the Add to cart button while every page still loads, so the site looks fine until sales stop. Rollcheck updates one plugin at a time, opens the site in a real browser and tries to buy something. If it can't, it puts the site back. Then it writes a report the client can read.

This is my own project, not client work. It runs on copies of two demo sites I built, and I made three test plugins that break on purpose.

- Role: Idea, build and testing
- Stack: Python, Playwright, WP-CLI, MySQL, GitHub Actions
- Tested on: A WooCommerce store and an Elementor site
- Code: https://github.com/jmacaday0923/Rollcheck
- See a sample report: https://jmacaday0923.github.io/Rollcheck/
- See the test runs: https://github.com/jmacaday0923/Rollcheck/actions
- Built by: John Macaday, https://johnmacaday.com/

## The brief

I look after 10 to 20+ WordPress sites, and their plugins always need updates. Most go fine. The risky ones break something that's easy to miss, like a hidden button or a wrong price. Services like ManageWP can already undo a bad update. I wanted to look closer at the part that earns money: can a customer still buy?

## What I built

A Python tool that backs up every file and the whole database, updates one plugin, then adds a product to the cart the way a customer would. It also compares photos of each page, on a computer and a phone, and reads the error log. If something fails, it restores the backup and checks again. If only the design changed, the client sees before and after photos and decides.

## Three bad updates it has to catch

- **A crash on one page**: The first plugin crashes the cart page, while the home and shop pages still work. Rollcheck opens the cart, finds the crash, and names the plugin, the file and the line.
- **A missing button**: The second hides the Add to cart button. The page loads and the button is still in its code, so a check that only reads the page would miss it. Rollcheck tries to click it.
- **A wrong price**: The third changes prices in the database, so putting back the old files isn't enough. Rollcheck restores the database too, and the test proves it's needed.

## The result

On the test store, Rollcheck kept three real updates and undid all three bad ones, each for the right reason. Checking each site five more times, with nothing changed, raised no false alarms. Testing also caught a gap of my own: the cart check missed a wrong price because delivery cost the same, so now it looks only at the item. For now it works on copies, not live stores, because restoring an old database would erase the newest orders.
