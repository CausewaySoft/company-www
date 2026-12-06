---
publishDate: 2026-12-06T00:00:00Z
author: Matthew
title: 'Google Fonts: You Don’t Need Them. Host Your Fonts Yourself'
excerpt: Loading fonts from Google makes your website slower, sends your visitors’ IP addresses to Google, and has already cost one German site owner in court. Hosting the same fonts yourself fixes all three.
category: Web Development
tags:
  - Web Performance
  - Privacy
  - GDPR
  - Web Design
  - Websites

metadata:
  canonical: https://causewaysoft.com/blog/self-host-fonts-instead-of-google-fonts
---

Lots of websites still load their fonts from Google with a single line in the page header. It's free, it's easy, and it used to be the sensible choice.

It isn't any more. The same fonts are free to download, and hosting them alongside the rest of your website is **faster, more private and simpler legally**. There's no trade-off.

## Faster

When fonts come from Google, the browser has to connect to two extra servers before your text appears in the right font: `fonts.googleapis.com` for the stylesheet, then `fonts.gstatic.com` for the font files. Each new connection means a DNS lookup, a TCP connection and a TLS handshake. On a phone with a weak signal, that delay is easy to see. Text shows in a fallback font and then jumps, or doesn't appear at all for a moment.

When you host the fonts yourself, they come from the same server and over the same connection as the page. On a host such as Cloudflare Pages, they're also cached on servers close to your visitors around the world.

The old argument for Google was that visitors would already have the fonts cached from other websites. That stopped being true in 2020. Chrome, Firefox and Safari now keep each website's cache separate for privacy reasons, so a font downloaded on someone else's site is downloaded again on yours. **Google gives you no speed advantage any more.**

## Private

Every time a browser fetches a font from Google, it sends the visitor's IP address to Google, along with the browser and the page it came from. Your visitors didn't agree to that, and most don't know it happens.

Host the fonts yourself and that stops completely. Your privacy policy gets shorter too: there's no "Google Fonts" section to write, keep up to date or explain.

## Simpler legally

In January 2022, a regional court in Munich (Landgericht München I) ruled that a website owner had broken GDPR by loading Google Fonts. The site had passed a visitor's IP address to Google without consent, and the court ordered the owner to pay the visitor damages. Thousands of warning letters demanding payment were sent to other German site owners soon after.

The amount was small, but the principle applies across the EU, and UK GDPR rests on the same rules. You could add a consent banner just for fonts, but that's silly when the fix is free. **If the fonts come from your own server, there's nothing to consent to and nothing to defend.**

## How to switch

It's usually an hour's work, not a project:

1. **Get the font files.** Use [Fontsource](https://fontsource.org), which packages every Google Font for self-hosting, or download them from Google Fonts directly. Use only the `.woff2` format; every modern browser supports it.
2. **Keep only what you use.** Pick the weights and character sets you actually need. A variable font often replaces four or five separate files.
3. **Add an `@font-face` rule** pointing at your own files, with `font-display: swap` so text is readable straight away.
4. **Preload the main font** so the browser starts fetching it right away.
5. **Remove the Google Fonts `<link>` tags** and any `preconnect` hints for Google's domains, then check your browser's network tab to confirm nothing goes to Google.
6. **Update your privacy policy.**

This website does exactly that: every font you're reading is served from our own domain.

## Small details add up

Fonts are a small detail. But a website is made of hundreds of small details like this, and visitors feel the result even if they never look at the network tab. The page appears straight away. Nothing jumps around. No data goes anywhere it shouldn't.

That's how we build websites at CausewaySoft. Self-hosted fonts, no needless third-party requests, analytics that respect your visitors, and a privacy policy that matches what the site really does. These are part of [our production standard](/services/websites), the checklist every website we launch must pass, not extras you have to ask for.

**Want a website that's fast, private and built properly down to the fonts?**

[📩 **Tell us about your project and we’ll show you what we’d do.**](/contact)
