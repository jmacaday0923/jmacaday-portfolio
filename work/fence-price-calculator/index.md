# Fence Price Calculator: A rough price before anyone picks up the phone.

Customers pick a fence, a height and a length, and see a price range that changes with every choice. If it looks right, they send it. The owner gets an enquiry with the details already filled in, and can change any price in WordPress without touching code.

This is my own project, not client work. Post & Paling, the fencing company in the demo, is made up, and so are its prices.

- Role: Idea, design, build and testing
- Stack: PHP, JavaScript, WordPress blocks, REST API, Playwright
- Tested on: A demo site for a made-up fencing company
- Code: https://github.com/jmacaday0923/fence-price-calculator
- Try it in your browser: https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/jmacaday0923/fence-price-calculator/main/blueprint.json
- Built by: John Macaday, https://johnmacaday.com/

## The brief

"How much will it cost?" is often a customer's first question, and many trade websites only answer with a contact form. I wanted a plugin that gives an honest range straight away, makes clear it isn't a quote, and leaves the owner in charge of the prices.

## What I built

A plugin with its own block, so it can go on any page. It counts the type of fence, height, length, gates, taking away an old fence and sloping ground. It also draws the fence to scale next to a person, so 1.8 metres means something. The owner can add or remove fences, heights and gates, and sees an example price change while typing.

## Three things it has to get right

- **A price you can trust**: The browser works out the price so it changes at once. The server then works it out again before saving, so nobody can send in a price they made up.
- **No lost enquiries**: Each enquiry is saved in WordPress before the email goes out. If the email fails, the enquiry is still there, with a note telling the owner it wasn't sent.
- **Easy on a phone**: On a small screen the price stays at the bottom while you choose, so you never scroll to see what changed. It works with a keyboard too.

## The result

All 51 automated checks pass, using the calculator as a customer and as the owner. One of them prices 1,000 random fences in the browser and on the server, and every price matches. It's a demo for now, and no fencing company uses it yet. The same idea would suit other trades that price by size, such as painting, paving or cleaning.
