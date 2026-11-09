# Catalogue migration audit

Audited the current navigation and all 30 linked category pages on 9 November 2026. Preserved 128 rendered product/service listings, 431 product images, 10 video links, 53 minimum-order details and all published specification tables except conflicting fields identified below.

## Coverage

| Original category                                                                                 | Navigation count | Listings retrieved | New category URL                             |
| ------------------------------------------------------------------------------------------------- | ---------------: | -----------------: | -------------------------------------------- |
| [Online UPS](https://www.gelsonspower.in/online-ups.html)                                         |               42 |                 40 | `/catalogue/online-ups/`                     |
| [Inverter Batteries](https://www.gelsonspower.in/inverter-batteries.html)                         |               15 |                 15 | `/catalogue/inverter-batteries/`             |
| [Voltage Stabilizer](https://www.gelsonspower.in/voltage-stabilizer.html)                         |               14 |                 13 | `/catalogue/voltage-stabilizer/`             |
| [UPS Battery](https://www.gelsonspower.in/ups-battery.html)                                       |               11 |                 11 | `/catalogue/ups-battery/`                    |
| [Servo Voltage Stabilizer](https://www.gelsonspower.in/servo-voltage-stabilizer.html)             |                6 |                  6 | `/catalogue/servo-voltage-stabilizer/`       |
| [UPS](https://www.gelsonspower.in/ups.html)                                                       |                5 |                  5 | `/catalogue/ups/`                            |
| [SMF Battery](https://www.gelsonspower.in/smf-battery.html)                                       |                4 |                  4 | `/catalogue/smf-battery/`                    |
| [UPS Inverter](https://www.gelsonspower.in/ups-inverter.html)                                     |                4 |                  4 | `/catalogue/ups-inverter/`                   |
| [Isolation Transformer](https://www.gelsonspower.in/isolation-transformer.html)                   |                3 |                  3 | `/catalogue/isolation-transformer/`          |
| [Tubular Battery](https://www.gelsonspower.in/tubular-battery.html)                               |                3 |                  3 | `/catalogue/tubular-battery/`                |
| [Computer UPS](https://www.gelsonspower.in/computer-ups.html)                                     |                2 |                  2 | `/catalogue/computer-ups/`                   |
| [Sine Wave Inverter](https://www.gelsonspower.in/sine-wave-inverter.html)                         |                2 |                  2 | `/catalogue/sine-wave-inverter/`             |
| [Exide Battery](https://www.gelsonspower.in/exide-battery.html)                                   |                2 |                  2 | `/catalogue/exide-battery/`                  |
| [Golf Cart Batteries](https://www.gelsonspower.in/golf-cart-batteries.html)                       |                2 |                  2 | `/catalogue/golf-cart-batteries/`            |
| [Delta Online UPS](https://www.gelsonspower.in/delta-online-ups.html)                             |                1 |                  1 | `/catalogue/delta-online-ups/`               |
| [Home Inverter](https://www.gelsonspower.in/home-inverter.html)                                   |                1 |                  1 | `/catalogue/home-inverter/`                  |
| [Traction Battery](https://www.gelsonspower.in/traction-battery.html)                             |                1 |                  1 | `/catalogue/traction-battery/`               |
| [UPS Rental Service](https://www.gelsonspower.in/ups-rental-service.html)                         |                1 |                  1 | `/catalogue/ups-rental-service/`             |
| [IGBT Online UPS](https://www.gelsonspower.in/igbt-online-ups.html)                               |                1 |                  1 | `/catalogue/igbt-online-ups/`                |
| [Lead Acid Battery](https://www.gelsonspower.in/lead-acid-battery.html)                           |                1 |                  1 | `/catalogue/lead-acid-battery/`              |
| [Microtek Inverters](https://www.gelsonspower.in/microtek-inverters.html)                         |                1 |                  1 | `/catalogue/microtek-inverters/`             |
| [Repairing Service](https://www.gelsonspower.in/repairing-service.html)                           |                1 |                  1 | `/catalogue/repairing-service/`              |
| [Power Capacitor](https://www.gelsonspower.in/power-capacitor.html)                               |                1 |                  1 | `/catalogue/power-capacitor/`                |
| [Uninterruptible Power Supply](https://www.gelsonspower.in/uninterruptible-power-supply.html)     |                1 |                  1 | `/catalogue/uninterruptible-power-supply/`   |
| [AMC Service](https://www.gelsonspower.in/amc-service.html)                                       |                1 |                  1 | `/catalogue/amc-service/`                    |
| [Automatic Voltage Regulator](https://www.gelsonspower.in/automatic-voltage-regulator.html)       |                1 |                  1 | `/catalogue/automatic-voltage-regulator/`    |
| [Battery](https://www.gelsonspower.in/battery.html)                                               |                1 |                  1 | `/catalogue/battery/`                        |
| [BPE UPS](https://www.gelsonspower.in/bpe-ups.html)                                               |                1 |                  1 | `/catalogue/bpe-ups/`                        |
| [Inverters](https://www.gelsonspower.in/inverters.html)                                           |                1 |                  1 | `/catalogue/inverters/`                      |
| [Three Phase Online UPS Systems](https://www.gelsonspower.in/three-phase-online-ups-systems.html) |                1 |                  1 | `/catalogue/three-phase-online-ups-systems/` |

## Source count discrepancies

The source navigation advertises 42 online UPS listings, while its current HTML contains 40 product cards. It advertises 14 voltage stabilizer listings, while the current page contains 13 cards. All rendered cards were transferred. No extra products were invented to match stale navigation counts. The older sitemap contains names and counts that differ from the current pages; the live category cards are the migration source.

Repeated product names are preserved as separate listings when their specifications or images differ. Variant labels and unique canonical URLs distinguish them; they are not claimed to be 128 unique manufacturer models.

## Details requiring client confirmation

Eight listings contain contradictory or malformed topology, phase or brand values. Those fields are retained in `catalogue-review.json`, withheld from public tables/schema, and replaced with a targeted confirmation notice.

| Listing                                                                | Confirm                          |
| ---------------------------------------------------------------------- | -------------------------------- |
| [Numeric Online UPS](/product/numeric-online-ups/)                     | UPS topology                     |
| [Online UPS System](/product/online-ups-system/)                       | input/output phase configuration |
| [Single Phase Online UPS](/product/single-phase-online-ups/)           | UPS topology                     |
| [Socomec Online UPS](/product/socomec-online-ups/)                     | input/output phase configuration |
| [Microtek Inverter Battery](/product/microtek-inverter-battery/)       | brand                            |
| [Vertiv Computer UPS](/product/vertiv-computer-ups/)                   | brand                            |
| [Used Online UPS](/product/used-online-ups-reputed-make-up-to-50-kva/) | UPS topology                     |
| [IGBT Online UPS](/product/igbt-online-ups/)                           | input/output phase configuration |

## Brochures and pricing

All 92 original brochure endpoints were requested. They returned HTML rather than PDF data; the inspected response is an IndiaMART mobile-number/OTP sign-in page. The new site therefore offers **Request brochure by phone**, not an unverified PDF download. Original links remain in the audit JSON and `catalogue-brochure-checks.json`. Client-supplied PDFs can replace these requests later.

Source prices are retained as clearly labelled indicative catalogue prices, with their source unit. Confirm current prices, GST, configuration, delivery and availability before a sale. No stock status, current warranty guarantee, authorisation claim, fabricated review or payment facility has been added.

## Navigation and SEO

- Desktop Products menu groups all 30 categories under six solution headings. Mobile navigation includes the same categories.
- `/catalogue/` supports product/model/capacity search, solution/category/brand filters and A?Z sorting. Category pages show all their imported listings.
- `/product/<slug>/` gives each listing a canonical detail page with image gallery, specifications, indicative price, minimum order when provided, original video when available, and a product-specific call brief link.
- The five existing solution-family pages now show real catalogue listings. Services include rental and used UPS enquiries.
- All 30 old category `.html` URLs permanently redirect to the matching new category. The sitemap includes every new page.
- Product/Service, CollectionPage/ItemList and breadcrumb schema describe the actual content. No unverified Offer/availability schema is emitted.

## Source and reproducibility

`catalogue-audit.json` records each source page, card index, image URL, brochure endpoint, source price and raw specifications. `asset-sources.json` records each local catalogue image source. Audit/import/optimisation scripts live under `scripts/`; raw snapshots remain in ignored `.sites-runtime/`.
