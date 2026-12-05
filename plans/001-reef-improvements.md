# No. 001 Reef: improvement plan

Review of 5 December 2026. I screenshotted every region at 1280×800, Indo-Pacific and Caribbean at night, the loader on desktop, and the Red Sea title card on a 390×844 phone. I also read the species tables, the field-guide facts and the About panel.

Effort: **S** about an hour · **M** half a day · **L** a day or more.

## What already works

- The fish themselves: flexing spines, foreshortening, translucent fins, red lost with depth. The field-guide card with its live portrait.
- The species lists are carefully chosen by region: no clownfish in Hawaiʻi or the Caribbean, endemics such as the milletseed butterflyfish, the Red Sea clownfish and the masked butterflyfish, and a different shark and ray for each region.
- The loader showing each region's cast. The light shafts. The green, rocky Eastern Pacific, which is the most convincing region.

## What holds it back

1. **The coral reads as confetti.** In the Indo-Pacific, Aquarium and Caribbean screenshots the reef is one horizontal band of similar-sized, saturated purple, pink and blue specks. There are no large colonies and no clear size order, and it looks like an aquarium rather than a reef. Real reef-building corals are mostly browns, olives, tans and creams, with colour at the tips.
2. **It looks flat.** The reef is a single strip across the screen with open blue above it. There are no distant reef shapes fading into the blue, no fish far away, and nothing to hide under.
3. **The light on the sand is too regular.** It is an even, sharp net of bright lines that looks the same near and far, so it reads more like a swimming pool than like 10 m of seawater. The sand has no ripples, rubble or broken coral.
4. **Night only dims the picture.** Nothing changes except the brightness, yet night is when a real reef changes most.
5. **Too few fish, too small.** About 21–28 fish, mostly in mid-water. On a phone they are specks.
6. **Phone title card is unreadable.** On the Red Sea title, the serif title and description sit right over the busy reef wall.
7. **Hawaiʻi arch** still reads as a slab on two posts.
8. **Moorish idol in the Red Sea** is doubtful. Sources disagree: the Australian Faunal Directory includes the Red Sea, but the Kahaku Andaman Sea guide says the idol is absent there.
9. **Only fish teach anything.** Corals, sponges, urchins and the anemone are scenery. Tapping them does nothing.

---

## Phase 1: Fixes and quick wins

| # | Change | Effort |
|---|---|---|
| 1.1 | Put a bottom gradient behind the title card on phones and move it lower, so the title and description are readable over any reef | S |
| 1.2 | Raise the contrast of "Tap to dive in" on the loader | S |
| 1.3 | Rebuild the Hawaiʻi arch as one continuous lava mass with a ragged hole worn through it, or as an overhanging ledge, instead of a slab on posts | M |
| 1.4 | In the Red Sea, swap the Moorish idol for the **Red Sea bannerfish** (*Heniochus intermedius*), found only in the Red Sea and Gulf of Aden. It has a similar tall shape and adds an endemic | S |
| 1.5 | The contact-sheet step in the `web-art-piece` skill uses Python's PIL, which isn't installed here. Switch it to a canvas-based or `sips`-only method | S |

## Phase 2: Visually accurate

| # | Change | Effort |
|---|---|---|
| 2.1 | **Natural coral colours per region.** Real reef-building corals get their browns and greens from the algae living in them: olive, tan, cream and mustard bases, with blue, purple or green tips used sparingly. Keep the bright colours for the Aquarium mix and for the Red Sea's genuinely vivid soft corals (*Dendronephthya*). Fish then become the colour accents they are on a real reef | M |
| 2.2 | **Coral structure and scale.** Give each region a few big centrepieces: *Porites* boulders metres across, table *Acropora* shelves casting shadows, staghorn thickets. Add mid-sized colonies, then fine detail. Add overhangs and caves with dark shadow beneath, where fish shelter | L |
| 2.3 | **Depth.** Add 3–4 rows of reef outlines that fade into the water colour toward the distance, plus faint schools of fish far off in the blue. Small, cheap images are enough for these | M |
| 2.4 | **Light on the sand.** Make the pattern finer and sharper near the surface, broader and fainter with distance and depth, and weaker on rock faces than on sand facing up. Add sand ripples, coral rubble and shells, and soft shadows under fish | M |
| 2.5 | **The surface from below.** Add a bright circle of sky light overhead, with a silvery mirror of the reef around it beyond that circle | M |
| 2.6 | **Fish true to size and in greater numbers.** Use real relative sizes (a 31 cm blue tang beside 8 cm chromis), 2–3× the fish using simpler drawing for distant ones, and a second distant school | M |
| 2.7 | **Swimming by species.** Wrasses, chromis, tangs and butterflyfish mostly row with their pectoral fins and use the tail for bursts. Triggerfish ripple their dorsal and anal fins. Puffers scull with their small fins. Sharks sweep the whole body. Today every fish swims with the same body wave | L |
| 2.8 | **Light by time of day.** Set the sun angle from local time, with low warm light at dawn and dusk and the odd passing cloud shadow | S |

## Phase 3: A reef that behaves like one

| # | Change | Effort |
|---|---|---|
| 3.1 | **Feeding by diet.** Chromis and anthias pick food in the water column. Tangs graze algae off the rock with visible pecks. Butterflyfish pick at coral. Fish that eat plankton rush the flakes and the grazers mostly ignore them | M |
| 3.2 | **Shelter.** Startled chromis dive into the nearest branching coral (they really do) and come out again a few seconds later. Fish shelter under the new overhangs | M |
| 3.3 | **Cleaning station.** Use the right cleaner for each region: *Labroides dimidiatus* in the Indo-Pacific and Red Sea, *L. phthirophagus* (endemic) in Hawaiʻi, and cleaning gobies in the Caribbean. Visiting fish hover head-up with gills flared while the cleaner works | M |
| 3.4 | **Territory and social life.** Damselfish chase intruders away from their patch. Male anthias display to their harems. The anemone's tentacles close around the clownfish when it dives in | M |
| 3.5 | **Parrotfish.** They graze with an audible crunch and drop puffs of fine sand. Parrotfish produce much of the white sand on reefs, which makes a great card fact | M |
| 3.6 | **Visitors that behave.** Rays settle and partly bury themselves in the sand, turtles rest under a ledge or graze, and sharks patrol low over the reef | M |

## Phase 4: Interact and learn

| # | Feature | Why it teaches | Effort |
|---|---|---|---|
| 4.1 | **Field logbook.** Every species you meet is stamped in a logbook kept only on your device: "7 of 11 found in the Red Sea". Visitors and night species are rare finds. Each completed region gives a shareable card | Turns exploring into collecting, and shows how different each region's fish are | M |
| 4.2 | **Tap anything.** Corals, sponges, urchins, sea fans and anemones get field-guide cards: coral types, what the algae living inside corals do, why sponges are animals, what urchins graze | The scenery is half of what makes up a reef | M |
| 4.3 | **Night dive.** A torch beam follows your finger. Daytime fish go to sleep: parrotfish wrap themselves in a mucus cocoon and chromis hide in the coral. The night cast comes out: squirrelfish, soldierfish, cardinalfish, a moray, an octopus, a lobster in the Caribbean. Coral polyps open to feed. A blue-light button makes the corals fluoresce, and a swipe leaves sparks of glowing plankton | Shows the reef's night shift; best for clips and Instagram | L |
| 4.4 | **Depth slider (5 → 60 m).** Reds fade first, then orange and yellow, and the light dims. Corals flatten into plates as you go deeper, and the deeper-reef species appear. A dive-light button brings back true colours | Explains why underwater photos look blue and why fish are coloured as they are | M |
| 4.5 | **Reef health slider.** Warm the water using NOAA's heat-stress scale. Real bleaching starts when the water is 1 °C over the normal summer maximum, becomes significant at 4 °C-weeks and becomes reef-wide with coral deaths at 8+. Corals fade to white as they expel their algae, fish thin out and the reef goes quieter. Cooling it brings a slow recovery, with a clear label that years have been squeezed into seconds | The most important reef story right now, told with real numbers and without preaching | L |
| 4.6 | **Reef soundscape.** The crackle of snapping shrimp, parrotfish crunching, damselfish pops and, in Hawaiʻi from December to April, humpback whale song. It is linked to the health slider: a degraded reef goes quiet | Young fish and coral larvae settle more readily on reefs that sound healthy | M |
| 4.7 | **Who eats whom.** On a card, lines connect the creature to its food and to any predators present in the tank | Food webs, made visible | S |
| 4.8 | **Spot-it challenges.** For example: "Find the fish that changes sex", "Find a fish that can't swim backwards", "Who cleans the others?" Answering opens the right card | Gives first-time visitors something to do | M |
| 4.9 | **Map picker.** A small world map with the six regions, your location and the reef you're looking at | Helps people grasp where reefs are | M |

## Phase 5: Make it exceptional

| # | Change | Effort |
|---|---|---|
| 5.1 | **Share this reef:** a `?seed=` link plus a share button, so a friend sees the same layout. Photos come out as a postcard with the region name and the species in shot | S |
| 5.2 | **Accessibility:** respect `prefers-reduced-motion` (slower movement, fewer particles), trap focus in panels, announce cards to screen readers, check text contrast | M |
| 5.3 | **Real-device pass:** check an iPhone (Safari recording and touch) and a mid-range Android, with simpler drawing for distant fish to make room for Phase 2.6 | M |
| 5.4 | **Instagram:** a script that renders every region's stills and a carousel automatically. Night dive and bleaching clips as Reels | S |

## New species, by region

| Region | Add | Why |
|---|---|---|
| Indo-Pacific | Cleaner wrasse *Labroides dimidiatus* · Picasso triggerfish *Rhinecanthus aculeatus* · a parrotfish (*Chlorurus*) · mandarinfish (at dusk) | Cleaning station, triggerfish fin-swimming, sand-making, a dusk spectacle |
| Red Sea | Red Sea bannerfish *Heniochus intermedius* (replaces the idol) · Arabian Picasso triggerfish *R. assasi* · sohal surgeonfish *Acanthurus sohal* · cleaner wrasse | More Red Sea endemics; the sohal fiercely guards its patch |
| Hawaiʻi | Reef triggerfish *Rhinecanthus rectangulus* (humuhumunukunukuāpuaʻa, the state fish) · Hawaiian cleaner wrasse *L. phthirophagus* · saddle wrasse *Thalassoma duperrey* · humpback song in winter | Three Hawaiian endemics, and the state fish |
| Caribbean | Stoplight parrotfish *Sparisoma viride* · French grunt school *Haemulon flavolineatum* · blue chromis *Chromis cyanea* · cleaning goby *Elacatinus* · spiny lobster (night) | Grunts schooling by day, Caribbean cleaners, and a card on critically endangered elkhorn coral |
| Eastern Pacific | Cortez rainbow wrasse *Thalassoma lucasanum* · giant hawkfish *Cirrhitus rivulatus* · Pacific creolefish *Paranthias colonus* · visitors: Galápagos sea lion, scalloped hammerhead school | A playful visitor and a schooling-shark spectacle |

## Suggested order

1. **Sprint 1:** Phase 1 (all), then 2.1 coral colours, 2.2 coral structure and 2.3 depth. This makes the biggest visible jump.
2. **Sprint 2:** 4.3 night dive and 4.1 logbook. The best clip material, and a reason to come back.
3. **Sprint 3:** 4.4 depth slider and 4.5 reef health with 4.6 soundscape. The strongest learning features.
4. **Then:** the Phase 3 behaviours and the new species alongside them, then Phase 5.

Re-shoot every region at desktop and phone size after each sprint, using the `web-art-piece` skill.

## Sources checked

- Moorish idol range: [Australian Faunal Directory](https://biodiversity.org.au/afd/taxa/Zanclus_cornutus) (includes the Red Sea), [Kahaku Andaman Sea guide](https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/zanclidae/01.html) (says absent there), [FishBase](https://fishbase.se/summary/5950) (doesn't name it).
- Bleaching thresholds: [NOAA Coral Reef Watch, Degree Heating Weeks](https://coralreefwatch.noaa.gov/product/5km/tutorial/crw10a_dhw_product.php), [NOAA OSPO coral bleaching](https://ospo.noaa.gov/Products/ocean/coral_bleaching.html).
- Reef sound and settlement: [WHOI, healthy reef sounds increase coral settlement](https://www.whoi.edu/press-room/news-release/sonic-youth-healthy-reef-sounds-increase-coral-settlement), [PMC5960293](https://pmc.ncbi.nlm.nih.gov/articles/PMC5960293), [ScienceDaily 2024](https://www.sciencedaily.com/releases/2024/03/240313135357.htm).
