/**
 * Update Sanity with professional eyewear copy (from eyewear-copy-v2.md).
 * 1) Patch 13 product descriptions  2) Create/update 4 encyclopedia posts
 * Run: node scripts/update-content.mjs  (reads .env.local for token)
 */
import { createClient } from '@sanity/client';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
try {
  const envPath = join(__dirname, '..', '.env.local');
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.trim().match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
  }
} catch {}

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID,
  dataset: process.env.SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
});

// ── Product descriptions (slug → professional copy) ──
const descriptions = {
  'nomi-lite': `Single-vision blue-light lens in a 21g TR90 frame, cut at 1.56 index with UV400 and a hard anti-scratch coating. The bridge sits at 16mm and the temples run 140mm, sized for narrow-to-medium faces — if you've worn a 52-18 frame from the drugstore aisle, this fits the same. You'll feel the frame more than most at this price: the flex hinges open wide enough to slip over a head without stretching the arms. Wear it for back-to-back 9-hour days, or keep it as the spare you leave on the office desk. Not for strong prescriptions — the 1.56 lens holds up to about -4.00. Face fit: narrow to medium. Scene: office, study, 9-6 screen shifts.`,
  'nomi-shade': `Polarized NomiX Polar lens at 1.58 index with UV400, mirrored-coating options, and a hydrophobic top coat that sheds rain in sheets. The 140mm frame with an 18mm bridge is the neutral fit in our range — it reads as a classic sunglasses silhouette on most faces, from 55mm-wide to 60mm-wide PD. Lens tint runs 20% VLT, dark enough for full sun, light enough for city shadows. What you notice first is the hinge: stainless, no wobble after a year of daily wear. What you notice second is that polarized glare-cut on car windshields — it kills the reflection band, not the road ahead. Face fit: most shapes. Scene: city commutes, driving, weekend outings.`,
  'nomi-game': `A wraparound frame with the NomiX BlueShield lens (1.56 index, UV400, 40% blue-light filtration, anti-glare on both faces). The wrap pulls the lens 8° around the temple, which blocks the monitor glow you catch in your periphery — the light that tells your brain it's still daytime at 2AM. Gripped temple tips hold through a ranked match; the frame weighs 26g, enough presence to feel solid, light enough that you forget it during a 4-hour session. Medium faces, PDs 58-64. The lens is single-vision with no Rx option in this frame — it's built for the screen, not the optician. Face fit: medium. Scene: gaming, late-night work, streaming.`,
  'nomi-air': `Our lightest frame at 19g, with the NomiX BlueShield lens at 1.56 index, UV400, and a matte finish that doesn't fingerprint. At 134□16-138 it's cut for narrow faces — women and men with 52-55mm face widths — and the 16mm bridge means it won't slide down a low nose bridge. You forget it's on: that's the entire point. The lens sits closer to the eye than our other frames (8mm vertex), which reduces the weight you feel on the bridge while keeping a full field of view. For running, the silicone nose pads stop bounce at 7:30 pace. For desk work, it does the same blue-light job as our $89 frame. Face fit: narrow to medium. Scene: running, commute, all-day desk.`,
  'nomi-one-pro': `The middle frame in the NOMIRUN line, built Rx-capable: NomiX lenses can be cut to -8.00 with a 1.60 index or 1.67 high-index option, so strong prescriptions don't get thick edges. Stock lenses are NomiX Contrast Road (1.58, UV400, anti-fog front, anti-reflective back) tuned to pull texture out of asphalt and gravel. The 24g TR90 frame, 138□17-140, fits most medium faces; the adjustable wire-core temples bend to your ear height, which is the detail that stops frames from sitting crooked. Vent slots in the lens top let air move — this is the frame we spec for the transition from ride to desk without swapping. Face fit: medium, adjustable temples. Scene: commuting, training, mixed ride/desk days.`,
  'nomi-run-elite': `A beta-titanium frame, 17g, with the NomiX Contrast Trail lens cut in Trivex (1.53 index — the lightest, most impact-resistant lens material we use). Trivex is the same base used in aviation glass; it gives you optical clarity with the shatter profile of a safety lens. The frame is 136□16-138, sized narrow-to-medium, and the titanium flexes rather than bends — drop it, step on it, it returns. Contrast Trail lifts browns and reds, which is exactly what trail runners need to read roots and rocks at 8PM dusk. Rx-ready to -6.00 in Trivex; beyond that we'll move you to a 1.67 high-index in the same frame. Face fit: narrow to medium. Scene: trail running, MTB, ultra events.`,
  'nomi-drive': `Entry cycling frame with a NomiX Polar lens (1.58 index, UV400, anti-fog coated both faces) and a slight 6° base curve that keeps wind off the eye without fishbowl distortion. The 25g TR90 frame, 140□16-135, is a wide fit — it clears helmet straps without pinching and covers the top of the cheekbone in an aero tuck. Rubber patches on the temples and nose grip harder when you sweat, so the frame stays put over 100km of climbing. Ventilated lens channels along the top edge bleed fog before it forms on cold morning rides. Fixed lens, no Rx option; if you ride with correction, jump to Velo Race. Face fit: medium to wide. Scene: road riding, commuting by bike, club rides.`,
  'nomi-velo-race': `A 142mm full-frame aero design in featherlight TR90 (28g). NomiX Polar lenses (1.58 index, UV400, anti-fog coating) cut road glare while ventilated temples keep fog off climbs. Medium-to-narrow faces, riders who hold an aero tuck. The 145mm temples curve behind the ear with a rubber grip that locks in place over a helmet strap. Rx-ready to -6.00 at 1.60 index, so racers with prescriptions get the same shield coverage as the clear-lens field. Note the 18mm bridge: it's sized for riders who previously found 16mm bridges pinching after hour three. Face fit: medium to narrow. Scene: racing, training blocks, hill climbs.`,
  'nomi-velo-pro': `The flagship cycling frame, and the first in the line to carry the NomiX Adaptive photochromic lens: Cat 0 to Cat 3, 1.59 polycarbonate, UV400, with photochromic dye compounded into the base rather than coated on top. It shifts from 85% VLT indoors to 15% VLT in full sun in about 25 seconds, and back over roughly two minutes. That means dawn rides, midday heat and post-ride cafe stops without a lens swap. The 26g frame, 140□17-140, keeps the wrap coverage of the Velo line while trimming weight with a thinner lens bevel. Rx option available to -6.00. If you ride before work and after dark, this is the frame that stops you owning two pairs. Face fit: medium. Scene: dawn-to-dark riding, touring, commute.`,
  'nomi-glacier-shield': `Adaptive + polarized in a single lens: NomiX Adaptive Polar, cut in Trivex at 1.60 index with UV400. The photochromic range runs Cat 0-3 and the polarization layer sits inside the laminate, so cutting the lens for Rx doesn't destroy the polar filter — that's the difference between this and cheap bonded polarizers. The 27g frame, 142□18-142, is our widest fit, sized for medium-to-wide faces and for wearing over the top of a thin beanie or helmet liner. Extended side shields clip on for glacier and coastal wind. Fog resistance is handled by the anti-fog front coat plus a hydrophobic back; snow glare drops hard when the polarized layer meets wet snow at 20% VLT. Face fit: medium to wide. Scene: ski touring, glacier, coastal rides, water sports.`,
  'nomi-glacier-one': `Our top-spec Adaptive lens: NomiX Adaptive Pro, Trivex at 1.60 index, Cat 0-3, UV400, with the fastest dye response we've measured in-house — 18 seconds darkening, 95 seconds clearing at 20°C. The frame is deliberately plain: 24g TR90, 140□17-138, a titanium hinge rated for 50,000 flex cycles, no branding on the temple. We tested this lens through a 4,000-meter ski tour, a 200km gravel race, and a week of commuting; it handled all three without a swap. Rx to -6.00. The frame carries a lifetime warranty on the Adaptive lens — if the photochromic response ever fades, we replace the lens, not the pair. Face fit: medium. Scene: alpine touring, multi-day rides, all-weather commuting.`,
  'nomi-ai-one': `Smart glasses that don't advertise themselves as tech. The 32g TR90 frame, 142□18-145, carries an open-ear speaker module in the right temple — 18mm driver, bone-conduction adjacent, so you hear calls without sealing the ear canal. On the left temple: a single 8MP camera aimed at your field of view for hands-free capture, plus a mic array for the assistant. Lens is NomiX BlueShield single-vision (1.56, UV400) as standard; Rx to -4.00 available. Battery is 340mAh, roughly 8 hours of assistant-on use, and it charges by a magnetic USB-C puck in 45 minutes. If you wear glasses all day anyway, the AI One removes the second device. Face fit: medium to wide. Scene: commuting, calls, travel, everyday carry.`,
  'nomi-ai-sport': `A 30g sport frame with a heads-up micro-display projected in the lower-right of the right lens — cadence, speed, heart rate at 1.6mm text, no phone needed. Lens is NomiX Polar sport (1.58, UV400, anti-fog) in the standard version, with a photo-aligned variant for prescription riders to -6.00. Sensors live in the temple: IMU for cadence, barometer for elevation, HR via a chest-strap or watch link. Battery 360mAh, 10 hours of display-off tracking, 6 hours with the HUD active. The frame, 138□16-140, is sized for narrow-to-medium faces, and the rubber temple grips hold through a full triathlon swim-bike-run — the same geometry as Run Elite, with the electronics added. Face fit: narrow to medium. Scene: triathlon, training, touring, gravel.`,
};

// ── Encyclopedia posts (slug → {title, excerpt, body}) ──
const posts = [
  {
    slug: 'lens-types-guide',
    title: 'Which Lens Do You Actually Need? Single Vision, Progressive, Blue Light, or Photochromic',
    excerpt: 'Four lens types cover 90% of what eyewear customers actually need. The plain-language difference, and the questions to ask before you buy.',
    category: 'technology',
    tags: ['lens-types', 'single-vision', 'photochromic', 'lens-index'],
    body: `Four lens types cover 90% of what eyewear customers actually need. Here's the plain-language difference, and the questions to ask yourself before you buy.

Single vision. One focal distance, one correction across the whole lens. If you're nearsighted or farsighted and your prescription is the same all day, this is you. It's also what you get with most non-prescription glasses — clear lens, blue light filter, or tint. Lowest cost, fewest compromises.

Progressive (multifocal). Three zones in one lens: distance up top, intermediate in the middle, near at the bottom, with a graduated corridor between them. If you're over 40 and you find yourself pushing glasses up your nose to read, progressive is the standard fix. The trade-off is a learning curve — the corridor is narrow, so your head has to do some of the work instead of just your eyes.

Blue light filter. Not a prescription lens — a coating or dye that blocks a band of blue wavelengths (roughly 400-455nm). Evidence shows it reduces symptoms of digital eye strain for many people, especially evening screen users, because blue light suppresses melatonin. Our BlueShield lens filters about 40% of that band while keeping color rendition neutral enough for design work. What it won't do: change your prescription, fix dry eye, or cure headaches caused by glare — those need the other fixes in this guide.

Photochromic. A lens that darkens in UV light and clears indoors. The dye is either compounded into the lens base (what we do with NomiX Adaptive) or applied as a coating. Base-compounded versions last longer and fade less over years; coated versions are cheaper and quicker to make. Range is rated in categories: Cat 0 (clear) to Cat 4 (darkest, for glacier use). A Cat 0-3 lens covers everything from office to full sun — the practical all-day range.

How to choose:
- Office + occasional outdoors → single vision with blue light
- Same glasses for ride and desk → photochromic Cat 0-3
- Over 40, near vision fading → progressive
- Strong prescription (-6.00 and beyond) → pay attention to lens index (next section)

Lens index, briefly: 1.50-1.56 is standard and thickest at high powers; 1.60 is mid; 1.67+ is high-index, thinner and lighter edges for strong prescriptions. Choose 1.67 if your sphere is below -6.00 and you care about edge thickness.`,
  },
  {
    slug: 'frame-materials-face-shapes',
    title: 'Frame Materials and Face Shapes: TR90, Titanium, Acetate — What Fits You',
    excerpt: 'Frame material decides weight, grip, and how the frame ages. Face shape decides whether the frame flatters you. The honest breakdown.',
    category: 'technology',
    tags: ['tr90', 'titanium', 'face-shapes', 'frame-guide'],
    body: `Frame material decides three things you'll feel every day: weight, grip, and how the frame ages. Face shape decides whether the frame flatters you. Here's the honest breakdown.

TR90 (nylon). The workhorse of sports and everyday frames. It's a thermoplastic that flexes without breaking, weighs 10-15g less than an equivalent acetate frame, and shrugs off heat and cold. Downsides: it's not as "rich" looking as acetate, and cheap TR90 can take on a plastic sheen. Every Nomiwear sports frame uses TR90 with either rubber or wire-core temple options. Pick TR90 if you sweat, bend frames, or wear them for 8+ hours.

Beta-titanium. Half the weight of TR90 at the same stiffness — our Run Elite is 17g. Titanium flexes and returns, never "stays bent" the way a bent metal frame does, and it's hypoallergenic. The cost is the price: expect a $40-80 premium over the same frame in TR90. Pick titanium if weight is your #1 complaint with glasses, or if your skin reacts to nickel alloys.

Acetate. The classic plastic, cut and polished from cellulose sheets. It's heavier, stiffer, and holds color better than TR90 — which is why it's the standard for fashion frames. It can be adjusted with heat for a custom fit. Pick acetate if the glasses are part of your outfit more than your workout.

Face shapes, in one paragraph each:
- Round face: go angular. Rectangular or square frames (like Run Pro) add definition.
- Square/strong jaw: go curved. Oval or slightly rounded frames (Digital Shade) soften the angles.
- Oval: you can wear almost anything. Match frame width to your face width.
- Long face: taller lenses balance the length — the Velo line's coverage works well.
- Narrow face: look for 52-55mm frame widths and a 16mm bridge (Run Lite, 134□16-138). Wide frames will slide.

The size numbers on the temple, e.g. 140□18-142, read as: lens width 140mm, bridge 18mm, temple 142mm. Compare the lens width against your current frame's number — within 2-3mm is a safe swap.`,
  },
  {
    slug: 'read-prescription-measure-pd',
    title: 'How to Read a Prescription and Measure PD Without an Optometrist',
    excerpt: `Your prescription is a compact set of numbers — every one tells the lab something specific. Here's the translation, plus the safe home PD method.`,
    category: 'eye-health',
    tags: ['prescription', 'PD', 'SPH-CYL-AXIS', 'order-online'],
    body: `Your prescription is a compact set of numbers, and every one of them tells the lab something specific. Here's the translation.

OD and OS. Latin for right eye (oculus dexter) and left eye (sinister). Most prescriptions list two rows. OD and OS aren't the same — don't swap them when entering data.

SPH (sphere). The main power, in diopters. Minus = nearsighted, plus = farsighted. The larger the absolute number, the stronger the correction and the more lens index matters (see the lens guide: -6.00 and beyond, choose 1.60 or 1.67).

CYL and AXIS. Cylinder corrects astigmatism — when your cornea is more football-shaped than round. CYL is the amount of correction, AXIS (1-180) is the angle of the correction. If CYL is blank or 0.00, your eyes have no astigmatism to correct; leave it blank.

ADD. Only appears on progressive or bifocal prescriptions. It's the additional near-power, usually +0.75 to +2.50. If you see ADD, you need progressive lenses — a single-vision lens can't use that number.

PD (pupillary distance). The distance between pupil centers, in millimeters, usually 54-74mm for adults. PD is a measurement, not a prescription, and it's the one number you can safely take at home. Method: stand 8 inches from a mirror with a millimeter ruler on your brow line. Close the right eye, zero the ruler on the left pupil center, then read where the right pupil center falls. Repeat 2-3 times; consistent numbers are correct. Two-person measurement from arm's length is even better.

When ordering Nomiwear Rx lenses: upload a photo of the prescription or type the numbers into the form. The lens team checks every order against a plausibility table — if SPH, CYL or PD look mistyped (or inconsistent between eyes), we email you before cutting anything. That check is free, and it's the main reason our Rx order error rate is under 0.5%.

One warning: don't self-medicate. If your prescription is more than two years old, or your vision has changed recently, get an exam before ordering. Online ordering replaces the trip to the shop, not the optometrist.`,
  },
  {
    slug: 'lens-care-guide',
    title: 'Lens Care: Cleaning, Anti-Fog, and Storage That Keeps Coatings Alive',
    excerpt: 'Coatings fail for three reasons: abrasion, chemicals, and heat. All three are preventable. The correct cleaning order, and the storage habits that matter.',
    category: 'eye-health',
    tags: ['cleaning', 'anti-fog', 'storage', 'coating-care'],
    body: `Coatings fail for three reasons: abrasion, chemicals, and heat. All three are preventable.

Cleaning — the correct order.
1. Rinse lenses under lukewarm water. This is the step almost everyone skips, and it's the most important: dry dust and grit on the lens surface act like sandpaper the moment you wipe. Rinse first, always.
2. Add one drop of mild dish soap (the kind without moisturizers or lotion). Rub gently with a clean fingertip, both faces, including the edges where sweat and sunscreen accumulate.
3. Rinse thoroughly. Soap residue is a major cause of haze on anti-reflective coatings.
4. Dry with a microfiber cloth, patting rather than scrubbing. Wash the cloth weekly — a dirty microfiber is worse than no cloth.

Never do this: paper towels, tissue, shirt tails (all abrasive), window cleaner, nail polish remover, hand sanitizer on lenses, hot water. Any of these will strip or micro-scratch an AR or anti-fog coating within weeks.

Anti-fog care. Anti-fog coatings are hydrophilic — they absorb moisture instead of beading it. They work best on a clean lens; dirt blocks the coating's contact with fog. If a coated lens fogs anyway, that's usually trapped moisture under the coating (manufacturing defect) rather than user error — that's a warranty case, not a cleaning case.

Storage. Never rest glasses lens-down on a table — the lenses touch the surface and pick up dust. A hard case is the only safe storage in a bag; microfiber pouches protect the lenses but not the frame. Heat is the silent killer: dashboard gloveboxes and car visor clips expose frames to 60°C+, which softens TR90 geometry and can delaminate polarized films. In summer, glasses ride with you, not in the car.

When to replace: scratches you can feel with a fingernail, coatings showing rainbow-colored crazing in light, or frames where the temple no longer holds adjustment. A scratched lens isn't just cosmetically annoying — it scatters light and reduces contrast, which matters most when you're riding at dusk.`,
  },
];

// Retry helper (network is flaky in this environment)
async function withRetry(fn, attempts = 3, delay = 8000) {
  for (let i = 1; i <= attempts; i++) {
    try { return await fn(); }
    catch (e) {
      if (i === attempts) throw e;
      console.log(`  … retry ${i}/${attempts - 1} after network error`);
      await new Promise(r => setTimeout(r, delay));
    }
  }
}

// ── Run ──
let patched = 0, skipped = 0;
console.log('=== Patching product descriptions ===');
for (const [slug, desc] of Object.entries(descriptions)) {
  await withRetry(async () => {
    const doc = await client.fetch(`*[_type == "product" && slug.current == $slug][0]{_id}`, { slug });
    if (!doc) { skipped++; console.log(`  — skip ${slug} (not found)`); return; }
    await client.patch(doc._id).set({ description: desc }).commit();
    console.log(`  ✓ ${slug}`);
    patched++;
  });
}

console.log('=== Creating/updating encyclopedia posts ===');
let postsCreated = 0, postsUpdated = 0;
for (const p of posts) {
  await withRetry(async () => {
    const existing = await client.fetch(`*[_type == "post" && slug.current == $slug][0]{_id}`, { slug: p.slug });
    const doc = {
      _type: 'post',
      title: p.title,
      slug: { _type: 'slug', current: p.slug },
      excerpt: p.excerpt,
      body: [{ _type: 'block', style: 'normal', children: [{ _type: 'span', text: p.body }] }],
      category: p.category,
      author: 'Nomiwear Lens Lab',
      publishedAt: new Date().toISOString(),
      tags: p.tags,
    };
    if (existing) { await client.patch(existing._id).set(doc); postsUpdated++; console.log(`  ↻ updated ${p.slug}`); }
    else { await client.create(doc); postsCreated++; console.log(`  ✓ created ${p.slug}`); }
  });
}

console.log(`\nDone. Products patched: ${patched} (skipped ${skipped}) · Posts created: ${postsCreated} · updated: ${postsUpdated}`);
