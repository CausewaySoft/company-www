---
title: BasketOwl
kind: Mobile app
description: An iOS and Android app that reads shopping receipts on the phone, itemises every product and shows where the money goes, shop by shop and category by category.
outcome: Shoppers who want item-level spending, privately and offline.
tags: [iOS, Android, Offline-first, On-device OCR, Sync API]
ownership: own
order: 3
deliverables:
  - service: mobile-app
    linkLabel: Visit basketowl.com
    href: https://basketowl.com
    image: ../../assets/images/portfolio/basketowl-mobile-app-uk.png
    alt: Three iPhones showing BasketOwl photographing a receipt, the spending dashboard and the receipt’s items checked against its total
---

## The brief

Most expense trackers stop at the total on the receipt. BasketOwl goes one level down, to the products themselves: how much milk has cost over six months, which shop sells it cheaper, and where the receipt is when something needs returning.

## What we built

- **The app** for iOS and Android. Take a photo of a receipt and the phone reads every line, fixes the letters text recognition tends to lose, matches each line to a product and sorts it into a category. The dashboard shows spending by category and by shop.
- **A sync service**: an optional email account that keeps receipts and photos in step across devices.
- **The website**, basketowl.com, with pricing, a blog and a launch email list.

## Decisions worth noting

- **Offline-first.** Everything is stored on the phone, so the app works fully without a connection. Sync is an extra, not a requirement.
- **Private by design.** Receipts are read on the device, with Apple Vision on iOS and ML Kit on Android, so photos don't have to leave the phone to be processed.
- **Products, not receipts.** A line such as "MLEKO 1L" isn't automatically a known product. The app matches lines to products and lets the user confirm, so price history stays accurate.
- **One codebase.** React Native and Expo for both platforms, with a small native module for text recognition and document scanning.
