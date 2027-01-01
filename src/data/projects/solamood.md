---
title: Sola Mood
kind: Mobile app
description: A calm, private mood tracker for iOS, Android and the web. Check in with one tap, then see your moods on a calendar and in simple charts over time.
outcome: People who want to understand their moods without giving their data away.
tags: [iOS, Android, PWA, Offline-first, End-to-end encryption, 25 languages]
ownership: own
order: 4
deliverables:
  - service: mobile-app
    linkLabel: Visit solamood.com
    href: https://solamood.com
    image: ../../assets/images/portfolio/solamood-mobile-app.png
    alt: Three iPhones showing the Sola Mood calendar, check-in and patterns screens
---

## The brief

Most mood trackers ask for an account, show ads or turn feelings into scores. Sola Mood is the opposite: a quiet place to note how you feel in a second, and look back on it later. Each mood is a little sun, from rain clouds to a bright, smiling sun, so checking in feels light rather than clinical.

## What we built

- **The app** for iPhone, Android and the web, from one codebase. Pick one of five moods, add a note if you like, and check in as often as you want. History shows a calendar and a timeline; Patterns shows the daily average, the mood mix and how a period compares with the one before.
- **Home-screen widgets** on iOS and Android. On iOS 17 and later, tapping a mood on the widget saves the check-in without opening the app.
- **Optional sync** between phone, tablet and laptop, set up by scanning a QR code or typing a 12-word recovery phrase.
- **The website**, solamood.com, with a blog, pricing and the privacy and terms pages.

## Decisions worth noting

- **Offline-first.** Check-ins are stored on the device and the app works fully without a connection. The web version installs like an app and keeps working offline.
- **Only you can read it.** There are no accounts and no analytics. Sync is end-to-end encrypted on the device, so the server, hosted in the EU, only ever stores data it can't read.
- **One codebase, three platforms.** Astro for the web app, wrapped with Capacitor for iOS and Android, with small native plugins so the app and the widgets share the same check-ins.
- **25 languages from day one,** including Arabic, which runs right to left. The app follows the phone's language, or you can pick one.
- **Free to start.** The app is free, and early users keep sync free for good.
