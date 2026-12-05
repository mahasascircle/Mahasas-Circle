import React, { useEffect, useMemo, useState } from 'react';
import { formatMoonDate, getLunarPhase, PHASES } from '../lib/celestial';

const copy = {
  threads: ['Silver Threads', 'Private conversations woven with care and intention.'],
  hearths: ['Hearths', 'Small communities gathered around shared paths and passions.'],
  local: ['Local Circle', 'Discover nearby people, practitioners, shops, and gatherings.'],
  gatherings: ['Gatherings', 'Events, rituals, workshops, classes, and celebrations.'],
  marketplace: ['Marketplace', 'Artisans, handmade tools, offerings, and treasures.'],
  library: ['Library', 'Knowledge, stories, practices, and resources preserved by the Circle.'],
  bookmarks: ['Bookmarks', 'Everything within the Circle you chose to keep close.'],
  messages: ['Messages', 'Your conversations and active Silver Threads.'],
  settings: ['Settings', 'Your privacy, accessibility, sound, and Circle preferences.'],
  upcoming: ['Upcoming Gatherings', 'See what is approaching within the Circle.'],
  map: ['Local Circle', 'Explore nearby activity while protecting precise locations.'],
  activity: ['Recent Activity', 'Meaningful changes and moments from your Circle.']
};

const featurePages = {
  moonwork: {
    eyebrow: 'Lunar Practice',
    title: 'Moon Work',
    symbol: '☾',
    glow: 'rgba(190,170,235,.34)',
    accent: '#d8c8ef',
    description: 'A quiet place to reflect with the moon, record intentions, release what is finished, and return to the practices that keep you centered.',
    note: 'Living lunar phase, personal moon journal, and saved rituals can be connected as the Sanctuary grows.',
    cards: [
      ['Tonight’s Moon', 'A place for the current phase, its atmosphere, and a short reflection prompt.'],
      ['Intentions & Release', 'Write what you are calling in, what you are tending, and what you are ready to let go.'],
      ['Ritual Journal', 'Keep private notes, moon water records, candle work, dreams, and personal observations.'],
      ['Cycle Archive', 'Return to previous moon entries and notice the patterns that repeat across your path.']
    ]
  },
  hecate: {
    pageKey: 'hecate',
    eyebrow: 'Crossroads • Keys • Flame',
    title: "Hecate’s Hearth",
    symbol: '✦',
    glow: 'rgba(151,76,201,.38)',
    accent: '#c98beb',
    description: 'A reverent hearth for learning, reflection, devotional practice, crossroads work, and conversation centered on Hecate.',
    note: 'This space can grow into devotional resources, private reflections, community discussion, and carefully curated educational material.',
    cards: [
      ['At the Crossroads', 'Prompts for transition, choice, boundaries, shadow work, and moments of becoming.'],
      ['Keys & Torches', 'Explore symbols, historical context, devotional practices, and personal meaning.'],
      ['Offerings & Devotion', 'Keep notes on prayers, offerings, altar care, and the practices that matter to you.'],
      ['The Hearth', 'A dedicated gathering place for respectful discussion, shared learning, and community support.']
    ]
  },
  artisans: {
    pageKey: 'artisans',
    eyebrow: 'Made by Hand • Made with Intention',
    title: 'Artisans Circle',
    symbol: '☾',
    glow: 'rgba(225,181,110,.34)',
    accent: '#e1b56e',
    description: 'A curated home for makers, craftspeople, readers, artists, and small spiritual businesses whose work belongs inside the Circle.',
    note: 'Like the Moon Craft is presented here as a founding artisan while leaving room for the Circle to welcome other carefully chosen makers.',
    featured: {
      name: 'Like the Moon Craft',
      kicker: 'Founding Artisan',
      body: 'Handmade ritual tools, candles, oils, wands, staffs, besoms, altar pieces, and one-of-a-kind work created with intention.'
    },
    products: [
      {
        key: 'moonwake',
        symbol: '☾',
        type: 'One-of-a-kind wand',
        name: 'Moonwake Labradorite Moonstone Wand',
        description: 'A luminous hand-finished wand for moon work, intuition, and quiet transformation.',
        price: '$295.00',
        href: 'https://www.likethemooncraft.com/moonwake-labradorite-moonstone-wand'
      },
      {
        key: 'crown',
        symbol: '✦',
        type: 'Belial-inspired wand',
        name: 'Crown of the Unbound',
        description: 'A branching crystal wand made for breaking self-imposed limits and reclaiming your path.',
        price: '$177.77',
        href: 'https://www.likethemooncraft.com'
      },
      {
        key: 'blood-moon',
        symbol: '♢',
        type: 'Aphrodite candle',
        name: 'Blood Moon Obsession',
        description: 'A rose-and-vanilla devotional candle for love, beauty, desire, and wholehearted devotion.',
        price: '$50.55',
        href: 'https://www.likethemooncraft.com'
      }
    ],
    cards: [
      ['Ritual Tools', 'Wands, staffs, besoms, altar tools, handcrafted ritual pieces, and devotional work.'],
      ['Candles & Oils', 'Small-batch candles, ritual oils, anointing blends, and intention-focused creations.'],
      ['Adornment & Art', 'Jewelry, artwork, home pieces, talismans, and objects made to carry meaning.'],
      ['Readers & Makers', 'A future place for approved readers, artisans, and creators to share their work with the Circle.']
    ]
  }
};

// Keep the former route working for anyone who already followed it.
featurePages.shop = featurePages.artisans;

function ReturnButton({ navigate }) {
  return (
    <button className="circle-return" onClick={() => navigate('/sanctuary')}>
      ← Return to the Sanctuary
    </button>
  );
}

function FeaturePage({ data, navigate }) {
  return (
    <main
      className={`circle-feature-page ${data.pageKey ? `circle-feature-page--${data.pageKey}` : ''}`}
      style={{
        '--feature-accent': data.accent,
        '--feature-glow': data.glow
      }}
    >
      <style>{`
        .circle-feature-page {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          color: #f7f1f8;
          padding: 24px;
          background:
            radial-gradient(circle at 50% 0, var(--feature-glow), transparent 27%),
            radial-gradient(circle at 12% 72%, rgba(104,47,132,.18), transparent 28%),
            linear-gradient(180deg,#09040d 0%,#030105 72%);
        }

        .circle-feature-page::before {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          opacity: .34;
          background-image:
            radial-gradient(circle at 13% 18%, rgba(255,255,255,.8) 0 1px, transparent 1.6px),
            radial-gradient(circle at 76% 12%, rgba(227,199,240,.7) 0 1px, transparent 1.6px),
            radial-gradient(circle at 88% 52%, rgba(255,255,255,.55) 0 1px, transparent 1.6px);
          background-size: 180px 180px, 240px 240px, 285px 285px;
        }

        .circle-feature-shell {
          position: relative;
          z-index: 1;
          width: min(1080px, 100%);
          margin: 0 auto;
        }

        .circle-return {
          border: 1px solid rgba(238,225,244,.23);
          border-radius: 999px;
          padding: 10px 18px;
          color: #f7f1f8;
          background: rgba(8,4,12,.64);
          cursor: pointer;
          backdrop-filter: blur(12px);
        }

        .circle-feature-hero {
          margin: 54px auto 24px;
          text-align: center;
          padding: 54px 24px 42px;
          border: 1px solid color-mix(in srgb, var(--feature-accent) 34%, transparent);
          border-radius: 28px;
          background:
            radial-gradient(circle at 50% 18%, var(--feature-glow), transparent 30%),
            linear-gradient(145deg,rgba(18,9,25,.93),rgba(5,2,8,.82));
          box-shadow: 0 35px 90px rgba(0,0,0,.44);
        }

        .circle-feature-eyebrow {
          margin: 0 0 16px;
          color: var(--feature-accent);
          text-transform: uppercase;
          letter-spacing: .19em;
          font-size: 11px;
        }

        .circle-feature-symbol {
          width: 118px;
          height: 118px;
          margin: 0 auto 20px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          border: 1px solid color-mix(in srgb, var(--feature-accent) 62%, transparent);
          color: var(--feature-accent);
          font: 52px Georgia, serif;
          background: radial-gradient(circle, var(--feature-glow), rgba(5,2,8,.92) 68%);
          box-shadow: 0 0 46px var(--feature-glow);
        }

        .circle-feature-hero h1 {
          margin: 0;
          font: 400 clamp(46px,8vw,78px)/1 Georgia, serif;
          letter-spacing: -.02em;
        }

        .circle-feature-description {
          max-width: 760px;
          margin: 22px auto 0;
          color: #d9cddd;
          font-size: 17px;
          line-height: 1.75;
        }

        .circle-feature-page--hecate {
          background:
            radial-gradient(circle at 50% 0, rgba(172,88,232,.28), transparent 30%),
            radial-gradient(circle at 12% 72%, rgba(104,47,132,.22), transparent 28%),
            linear-gradient(180deg,#0b0412 0%,#030105 78%);
        }

        .circle-feature-page--hecate::after {
          content:"";
          position:fixed;
          inset:-4%;
          z-index:0;
          pointer-events:none;
          opacity:.2;
          background:
            linear-gradient(180deg,rgba(5,1,10,.08),rgba(5,1,10,.9) 82%),
            url('/assets/sanctuary-cinematic.png') center 36%/cover no-repeat;
          filter:saturate(1.3) contrast(1.08);
          transform:scale(1.04);
        }

        .circle-feature-page--hecate .circle-feature-shell { z-index:1; }

        .circle-feature-hero--hecate {
          min-height:430px;
          display:flex;
          flex-direction:column;
          align-items:flex-start;
          justify-content:flex-end;
          text-align:left;
          padding:44px;
          border:0;
          border-radius:24px;
          background:
            linear-gradient(90deg,rgba(7,2,12,.96) 0%,rgba(8,3,15,.78) 42%,rgba(8,3,15,.25) 100%),
            url('/assets/sanctuary-cinematic.png') center 51%/cover no-repeat;
          box-shadow:0 35px 90px rgba(0,0,0,.52);
          text-shadow:0 2px 20px rgba(0,0,0,.8);
        }

        .circle-feature-hero--hecate::before {
          display:none;
        }

        .circle-feature-hero--hecate .circle-feature-symbol {
          margin:0 0 20px;
          color:#f0c7ff;
          background:radial-gradient(circle,rgba(177,87,231,.42),rgba(10,2,17,.9) 70%);
          box-shadow:0 0 24px rgba(189,120,239,.38),0 0 65px rgba(132,53,176,.28);
        }

        .circle-feature-hero--hecate .circle-feature-description { max-width:660px; margin-left:0; }

        .circle-feature-page--artisans {
          background:
            radial-gradient(circle at 50% 0, rgba(225,181,110,.2), transparent 30%),
            radial-gradient(circle at 12% 72%, rgba(104,47,132,.22), transparent 28%),
            linear-gradient(180deg,#0b0412 0%,#030105 78%);
        }

        .circle-feature-page--artisans::after {
          content:"";
          position:fixed;
          inset:-4%;
          z-index:0;
          pointer-events:none;
          opacity:.2;
          background:
            linear-gradient(180deg,rgba(5,1,10,.08),rgba(5,1,10,.9) 82%),
            url('/assets/sanctuary-cinematic.png') center 36%/cover no-repeat;
          filter:saturate(1.25) contrast(1.08);
          transform:scale(1.04);
        }

        .circle-feature-page--artisans .circle-feature-shell { z-index:1; }

        .circle-feature-hero--artisans {
          min-height:430px;
          display:flex;
          flex-direction:column;
          align-items:flex-start;
          justify-content:flex-end;
          text-align:left;
          padding:44px;
          border:0;
          border-radius:24px;
          background:
            linear-gradient(90deg,rgba(7,2,12,.96) 0%,rgba(8,3,15,.78) 42%,rgba(8,3,15,.25) 100%),
            url('/assets/sanctuary-cinematic.png') center 51%/cover no-repeat;
          box-shadow:0 35px 90px rgba(0,0,0,.52);
          text-shadow:0 2px 20px rgba(0,0,0,.8);
        }

        .circle-feature-hero--artisans::before {
          display:none;
        }

        .circle-feature-hero--artisans .circle-feature-symbol {
          margin:0 0 20px;
          color:#f4cf8c;
          background:radial-gradient(circle,rgba(225,181,110,.34),rgba(10,2,17,.9) 70%);
          box-shadow:0 0 24px rgba(225,181,110,.3),0 0 65px rgba(132,53,176,.28);
        }

        .circle-feature-hero--artisans .circle-feature-description { max-width:660px; margin-left:0; }

        .circle-feature-page--artisans .artisan-founder {
          margin:18px 0;
          padding:24px 0 20px;
          border:0;
          border-radius:0;
          background:radial-gradient(circle at 85% 0,rgba(225,181,110,.18),transparent 34%);
          box-shadow:none;
        }

        .artisan-founder-row {
          display:flex;
          align-items:flex-end;
          justify-content:space-between;
          gap:24px;
        }

        .artisan-founder-copy { max-width:760px; }

        .artisan-link,
        .artisan-product-link {
          display:inline-flex;
          align-items:center;
          justify-content:center;
          flex:0 0 auto;
          border:1px solid rgba(239,200,121,.58);
          border-radius:999px;
          padding:10px 16px;
          color:#fff1cf;
          background:rgba(103,49,135,.28);
          text-decoration:none;
          font-size:12px;
          letter-spacing:.03em;
          transition:transform .2s ease,background .2s ease,border-color .2s ease;
        }

        .artisan-link:hover,
        .artisan-product-link:hover {
          transform:translateY(-2px);
          border-color:#f4cf8c;
          background:rgba(137,68,173,.42);
        }

        .artisan-showcase {
          margin:24px 0 18px;
          padding:28px 0 10px;
          background:radial-gradient(circle at 50% 22%,rgba(157,72,211,.18),transparent 62%);
        }

        .artisan-showcase-heading { max-width:680px; }
        .artisan-showcase-heading h2 {
          margin:0;
          color:#fff3df;
          font:400 clamp(30px,4vw,46px)/1.08 Georgia,serif;
        }
        .artisan-showcase-heading p:last-child {
          margin:12px 0 0;
          color:#d8c9df;
          line-height:1.65;
        }

        .artisan-product-grid {
          display:grid;
          grid-template-columns:repeat(3,minmax(0,1fr));
          gap:14px;
          margin-top:22px;
        }

        .artisan-product-card {
          overflow:hidden;
          border:1px solid rgba(223,172,255,.24);
          border-radius:20px;
          background:linear-gradient(145deg,rgba(20,9,31,.94),rgba(6,3,12,.9));
          box-shadow:0 20px 50px rgba(0,0,0,.24);
          transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease;
        }

        .artisan-product-card:hover {
          transform:translateY(-4px);
          border-color:rgba(244,208,143,.72);
          box-shadow:0 24px 60px rgba(81,31,111,.32);
        }

        .artisan-product-media {
          position:relative;
          display:flex;
          min-height:164px;
          align-items:flex-end;
          justify-content:space-between;
          padding:16px;
          isolation:isolate;
          background:
            linear-gradient(180deg,rgba(12,4,20,.06),rgba(7,2,13,.92)),
            url('/assets/sanctuary-cinematic.png') center 48%/cover no-repeat;
        }

        .artisan-product-media::after {
          content:"";
          position:absolute;
          inset:0;
          z-index:-1;
          background:radial-gradient(circle at 50% 25%,rgba(194,127,240,.34),transparent 42%);
        }

        .artisan-product-media--crown { background-position:58% 55%; }
        .artisan-product-media--blood-moon { background-position:75% 48%; }

        .artisan-product-symbol {
          display:grid;
          place-items:center;
          width:48px;
          height:48px;
          border:1px solid rgba(244,208,143,.66);
          border-radius:50%;
          color:#f5d795;
          background:rgba(26,8,40,.62);
          font:26px/1 Georgia,serif;
          box-shadow:0 0 22px rgba(225,181,110,.28);
        }

        .artisan-product-type {
          color:#f1d494;
          font-size:10px;
          letter-spacing:.14em;
          text-transform:uppercase;
          text-align:right;
        }

        .artisan-product-body { padding:18px; }
        .artisan-product-body h3 {
          margin:0;
          color:#fff4df;
          font:400 22px/1.15 Georgia,serif;
        }
        .artisan-product-body p {
          min-height:64px;
          margin:10px 0 18px;
          color:#cdbdd5;
          font-size:14px;
          line-height:1.55;
        }

        .artisan-product-footer {
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:12px;
        }

        .artisan-product-price {
          color:#f4cf8c;
          font:400 18px Georgia,serif;
        }

        .artisan-network-callout {
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:22px;
          margin:22px 0 12px;
          padding:24px 26px;
          border:1px solid rgba(196,128,235,.25);
          border-radius:20px;
          background:linear-gradient(120deg,rgba(46,17,64,.74),rgba(12,4,21,.82));
        }

        .artisan-network-callout h2 {
          margin:0;
          color:#fff4df;
          font:400 clamp(23px,3vw,32px)/1.1 Georgia,serif;
        }

        .artisan-network-callout p {
          margin:8px 0 0;
          color:#cdbdd5;
          line-height:1.55;
        }

        .hecate-portal-band {
          position:relative;
          overflow:hidden;
          margin:18px 0;
          padding:24px 0 10px;
          background:radial-gradient(circle at 50% 35%,rgba(164,78,221,.16),transparent 62%);
        }

        .hecate-portal-band::before {
          display:none;
        }

        .hecate-band-heading,
        .hecate-portal-grid { position:relative; z-index:1; }
        .hecate-band-heading { max-width:640px; }
        .hecate-band-kicker { margin:0 0 9px; color:#efc879; font-size:10px; letter-spacing:.18em; text-transform:uppercase; }
        .hecate-band-heading h2 { margin:0; color:#fff3df; font:400 clamp(30px,4vw,46px)/1.08 Georgia,serif; }
        .hecate-band-heading > p:last-child { margin:12px 0 0; color:#e0d1df; line-height:1.65; }

        .hecate-portal-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-top:24px; }
        .hecate-portal {
          min-height:142px;
          display:flex;
          flex-direction:column;
          justify-content:flex-end;
          padding:18px;
          border:1px solid rgba(238,216,177,.44);
          border-radius:20px 20px 14px 14px;
          background:linear-gradient(180deg,rgba(7,2,14,.18),rgba(8,2,15,.86));
          box-shadow:inset 0 0 28px rgba(188,103,236,.08),0 16px 32px rgba(0,0,0,.2);
          transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease;
        }
        .hecate-portal:hover { transform:translateY(-4px); border-color:rgba(244,208,143,.9); box-shadow:0 0 30px rgba(190,110,235,.28); }
        .hecate-portal-symbol { display:grid; place-items:center; width:38px; height:38px; margin-bottom:auto; border:1px solid rgba(223,172,255,.58); border-radius:50%; color:#f0c7ff; background:rgba(113,42,157,.28); font:22px/1 Georgia,serif; box-shadow:0 0 16px rgba(189,120,239,.25); }
        .hecate-portal strong { margin-top:18px; color:#fff2df; font:400 21px Georgia,serif; }
        .hecate-portal small { margin-top:5px; color:#cdbdd2; font-size:11px; letter-spacing:.06em; }

        .hecate-practice-band {
          display:grid;
          grid-template-columns:.82fr 1.18fr;
          gap:20px;
          margin:22px 0 18px;
          padding:26px 0 10px;
          background:radial-gradient(circle at 16% 40%,rgba(182,93,231,.14),transparent 52%);
        }
        .hecate-practice-heading { max-width:360px; }
        .hecate-practice-heading h2 {
          margin:0;
          color:#fff3df;
          font:400 clamp(28px,4vw,42px)/1.08 Georgia,serif;
        }
        .hecate-practice-heading p:last-child {
          margin:11px 0 0;
          color:#d7c7de;
          line-height:1.65;
        }
        .hecate-practice-grid {
          display:grid;
          grid-template-columns:repeat(3,1fr);
          gap:11px;
        }
        .hecate-practice-card {
          min-height:156px;
          padding:17px;
          border:1px solid rgba(223,172,255,.22);
          border-radius:17px;
          background:linear-gradient(145deg,rgba(28,11,39,.88),rgba(8,3,15,.88));
          box-shadow:0 18px 42px rgba(0,0,0,.2);
        }
        .hecate-practice-card span {
          display:grid;
          place-items:center;
          width:28px;
          height:28px;
          margin-bottom:15px;
          border:1px solid rgba(239,200,121,.58);
          border-radius:50%;
          color:#f0c77f;
          font:11px Georgia,serif;
        }
        .hecate-practice-card h3 {
          margin:0 0 7px;
          color:#fff2df;
          font:400 18px/1.15 Georgia,serif;
        }
        .hecate-practice-card p {
          margin:0;
          color:#cdbdd5;
          font-size:13px;
          line-height:1.55;
        }

        .hecate-ritual-callout {
          display:flex;
          align-items:center;
          gap:22px;
          margin:18px 0;
          padding:26px 30px;
          border:1px solid rgba(196,128,235,.35);
          border-radius:22px;
          background:linear-gradient(135deg,rgba(36,14,51,.9),rgba(8,3,14,.88));
          box-shadow:0 20px 48px rgba(0,0,0,.26),inset 0 1px 0 rgba(255,238,204,.07);
        }
        .hecate-callout-mark { flex:0 0 auto; color:#eecbff; font-size:24px; letter-spacing:.14em; text-shadow:0 0 20px rgba(190,110,235,.7); }
        .hecate-ritual-callout h2 { margin:0; color:#fff4df; font:400 clamp(25px,4vw,36px)/1.1 Georgia,serif; }
        .hecate-ritual-callout p:last-child { margin:9px 0 0; color:#d9cddd; line-height:1.65; }

        .circle-feature-grid {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 14px;
          margin: 18px 0;
        }

        .circle-feature-card,
        .artisan-founder {
          border: 1px solid rgba(235,225,241,.15);
          border-radius: 20px;
          padding: 24px;
          background: linear-gradient(145deg,rgba(18,9,25,.91),rgba(6,3,10,.86));
          box-shadow: 0 20px 50px rgba(0,0,0,.22);
        }

        .circle-feature-card h2,
        .artisan-founder h2 {
          margin: 0 0 10px;
          color: #fff8ff;
          font: 400 25px Georgia, serif;
        }

        .circle-feature-card p,
        .artisan-founder p {
          margin: 0;
          color: #cbbdce;
          line-height: 1.65;
        }

        .circle-feature-card::before {
          content: "✦";
          display: block;
          margin-bottom: 14px;
          color: var(--feature-accent);
          font-size: 18px;
        }

        .artisan-founder {
          margin: 18px 0;
          border-color: color-mix(in srgb, var(--feature-accent) 48%, transparent);
          background:
            radial-gradient(circle at 85% 0, var(--feature-glow), transparent 34%),
            linear-gradient(135deg,rgba(24,12,30,.96),rgba(7,3,10,.9));
        }

        .artisan-kicker {
          display: inline-block;
          margin-bottom: 12px;
          color: var(--feature-accent);
          text-transform: uppercase;
          letter-spacing: .15em;
          font-size: 10px;
        }

        .circle-feature-note {
          margin: 18px auto 46px;
          padding: 18px 20px;
          text-align: center;
          border-top: 1px solid rgba(235,225,241,.13);
          color: #ad9ab5;
          font: italic 14px/1.6 Georgia, serif;
        }

        @media (max-width: 720px) {
          .circle-feature-page { padding: 16px; }
          .circle-feature-hero { margin-top: 34px; padding: 38px 18px 32px; }
          .circle-feature-grid { grid-template-columns: 1fr; }
          .circle-feature-hero--hecate { min-height:390px; padding:32px 24px; }
          .circle-feature-hero--artisans { min-height:390px; padding:32px 24px; }
          .circle-feature-page--artisans .artisan-founder { padding:24px 0 18px; }
          .artisan-founder-row,
          .artisan-network-callout { align-items:flex-start; flex-direction:column; }
          .artisan-product-grid { grid-template-columns:1fr; }
          .artisan-product-body p { min-height:0; }
          .hecate-portal-band { padding:24px 18px; }
          .hecate-portal-grid { grid-template-columns:1fr; }
          .hecate-portal { min-height:112px; }
          .hecate-ritual-callout { align-items:flex-start; flex-direction:column; gap:12px; padding:24px; }
          .circle-feature-description { font-size: 15px; }
        }
      `}</style>

      <div className="circle-feature-shell">
        <ReturnButton navigate={navigate} />

        <section className={`circle-feature-hero ${data.pageKey ? `circle-feature-hero--${data.pageKey}` : ''}`}>
          <p className="circle-feature-eyebrow">{data.eyebrow}</p>
          <div className="circle-feature-symbol" aria-hidden="true">{data.symbol}</div>
          <h1>{data.title}</h1>
          <p className="circle-feature-description">{data.description}</p>
        </section>

        {data.pageKey === 'hecate' ? (
          <section className="hecate-portal-band" aria-labelledby="hecate-portal-title">
            <div className="hecate-band-heading">
              <p className="hecate-band-kicker">A living hearth inside the Sanctuary</p>
              <h2 id="hecate-portal-title">Three flames at the threshold.</h2>
              <p>Choose the doorway that meets you tonight: the choice before you, the key you are seeking, or the warmth that helps you stay.</p>
            </div>
            <div className="hecate-portal-grid">
              <article className="hecate-portal hecate-portal--crossroads">
                <span className="hecate-portal-symbol" aria-hidden="true">☽</span>
                <strong>Crossroads</strong>
                <small>Choice · boundaries · becoming</small>
              </article>
              <article className="hecate-portal hecate-portal--keys">
                <span className="hecate-portal-symbol" aria-hidden="true">⚿</span>
                <strong>Keys &amp; Torches</strong>
                <small>Symbols · history · devotion</small>
              </article>
              <article className="hecate-portal hecate-portal--hearth">
                <span className="hecate-portal-symbol" aria-hidden="true">✦</span>
                <strong>The Hearth</strong>
                <small>Care · learning · community</small>
              </article>
            </div>
          </section>
        ) : null}

        {data.pageKey === 'hecate' ? (
          <section className="hecate-practice-band" aria-labelledby="hecate-practice-title">
            <div className="hecate-practice-heading">
              <p className="hecate-band-kicker">A simple way to begin</p>
              <h2 id="hecate-practice-title">Let the threshold teach you.</h2>
              <p>Hecate’s work can be quiet and practical: notice the choice, tend the light, and let the next honest step become visible.</p>
            </div>
            <div className="hecate-practice-grid">
              <article className="hecate-practice-card">
                <span aria-hidden="true">01</span>
                <h3>Name the crossroads</h3>
                <p>Write down the choice in front of you without asking it to become certain too quickly.</p>
              </article>
              <article className="hecate-practice-card">
                <span aria-hidden="true">02</span>
                <h3>Carry one key</h3>
                <p>Choose one symbol, boundary, or question to carry with you through the day.</p>
              </article>
              <article className="hecate-practice-card">
                <span aria-hidden="true">03</span>
                <h3>Leave a light</h3>
                <p>Close with gratitude, a small offering, or one act of care that keeps the hearth warm.</p>
              </article>
            </div>
          </section>
        ) : null}

        {data.featured ? (
          <section className="artisan-founder">
            <div className="artisan-founder-row">
              <div className="artisan-founder-copy">
                <span className="artisan-kicker">{data.featured.kicker}</span>
                <h2>{data.featured.name}</h2>
                <p>{data.featured.body}</p>
              </div>
              {data.pageKey === 'artisans' ? (
                <a className="artisan-link" href="https://www.likethemooncraft.com" target="_blank" rel="noreferrer">
                  Meet the maker
                </a>
              ) : null}
            </div>
          </section>
        ) : null}

        {data.products ? (
          <>
            <section className="artisan-showcase" aria-labelledby="artisan-showcase-title">
              <div className="artisan-showcase-heading">
                <p className="artisan-kicker">Selected work from the founding artisan</p>
                <h2 id="artisan-showcase-title">Made under the same moon.</h2>
                <p>Begin with a few pieces created by hand, then follow the light back to the full Like the Moon Craft shop.</p>
              </div>
              <div className="artisan-product-grid">
                {data.products.map((product) => (
                  <article className="artisan-product-card" key={product.key}>
                    <div className={`artisan-product-media artisan-product-media--${product.key}`}>
                      <span className="artisan-product-symbol" aria-hidden="true">{product.symbol}</span>
                      <span className="artisan-product-type">{product.type}</span>
                    </div>
                    <div className="artisan-product-body">
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                      <div className="artisan-product-footer">
                        <span className="artisan-product-price">{product.price}</span>
                        <a className="artisan-product-link" href={product.href} target="_blank" rel="noreferrer">
                          View in shop
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
            <section className="artisan-network-callout" aria-label="Future artisan invitation">
              <div>
                <h2>A place for more hands.</h2>
                <p>As the Circle grows, this doorway can welcome thoughtful makers, readers, and small spiritual businesses.</p>
              </div>
              <span className="artisan-kicker">Artisan invitations coming soon</span>
            </section>
          </>
        ) : null}

        <section className="circle-feature-grid">
          {data.cards.map(([title,body]) => (
            <article className="circle-feature-card" key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
        </section>

        {data.pageKey === 'hecate' ? (
          <section className="hecate-ritual-callout" aria-label="Hecate devotional invitation">
            <span className="hecate-callout-mark" aria-hidden="true">☽ ✦ ☾</span>
            <div>
              <p className="hecate-band-kicker">Carry the flame with care</p>
              <h2>Let the next honest step be enough.</h2>
              <p>Use this hearth for reflection and learning, not certainty. Make room for questions, lived experience, and the quiet wisdom that arrives at the edge of a choice.</p>
            </div>
          </section>
        ) : null}

        <p className="circle-feature-note">{data.note}</p>
      </div>
    </main>
  );
}

const lunarPhaseOrder = ['new', 'waxing-crescent', 'first-quarter', 'waxing-gibbous', 'full', 'waning-gibbous', 'last-quarter', 'waning-crescent'];

function MoonWorkPage({ navigate }) {
  const [now, setNow] = useState(() => new Date());
  const [entry, setEntry] = useState('');
  const [entries, setEntries] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('mahasa.moonwork.entries.v1') || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const phase = useMemo(() => getLunarPhase(now), [now]);
  const [selectedPhaseKey, setSelectedPhaseKey] = useState(phase.key);
  const selectedPhase = PHASES.find((item) => item.key === selectedPhaseKey) || phase;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setSelectedPhaseKey(phase.key);
  }, [phase.key]);

  function saveEntry(event) {
    event.preventDefault();
    const text = entry.trim();
    if (!text) return;
    const next = [{
      id: `moon-${Date.now()}`,
      text,
      phase: phase.name,
      illumination: phase.illumination,
      createdAt: new Date().toISOString()
    }, ...entries].slice(0, 50);
    try {
      localStorage.setItem('mahasa.moonwork.entries.v1', JSON.stringify(next));
      setEntries(next);
      setEntry('');
    } catch {
      // The reflection remains in the textarea when browser storage is unavailable.
    }
  }

  return (
    <main className="circle-feature-page moon-work-page">
      <style>{`
        .moon-work-page { --feature-accent:#edc783; --feature-glow:rgba(181,112,227,.36); position:relative; isolation:isolate; background:#030710; }
        .moon-work-page::after { content:""; position:fixed; inset:-3%; z-index:0; pointer-events:none; opacity:.22; background:linear-gradient(180deg,rgba(3,7,16,.35),rgba(3,7,16,.88) 72%),url('/assets/sanctuary-cinematic.png') center 30%/cover no-repeat; filter:saturate(1.22) contrast(1.1); transform:scale(1.04); }
        .moon-work-page .circle-feature-shell { position:relative; z-index:1; }
        .moon-work-page .circle-return { border-color:rgba(236,195,123,.4); color:#f2d3a3; background:rgba(8,6,15,.72); box-shadow:0 0 22px rgba(201,128,238,.12); }
        .moonwork-hero { position:relative; isolation:isolate; overflow:hidden; margin:54px auto 20px; padding:46px 24px 38px; text-align:center; border:0; border-radius:24px; background:radial-gradient(circle at 50% 8%,rgba(218,164,255,.2),transparent 25%),radial-gradient(circle at 50% 100%,rgba(100,55,147,.24),transparent 52%),linear-gradient(145deg,rgba(8,16,29,.95),rgba(18,7,29,.94)); box-shadow:0 35px 90px rgba(0,0,0,.5); }
        .moonwork-hero::before { content:""; position:absolute; inset:0; z-index:-2; opacity:.75; background-image:radial-gradient(circle at 8% 24%,rgba(255,227,174,.82) 0 1px,transparent 1.8px),radial-gradient(circle at 85% 18%,rgba(226,211,255,.7) 0 1px,transparent 1.7px),radial-gradient(circle at 76% 72%,rgba(255,255,255,.52) 0 1px,transparent 1.8px),radial-gradient(circle at 23% 78%,rgba(207,183,255,.5) 0 1px,transparent 1.8px); background-size:190px 190px,260px 260px,320px 320px,230px 230px; animation:moonworkStarDrift 28s linear infinite; }
        .moonwork-hero::after { content:""; position:absolute; z-index:-1; left:50%; top:30px; width:360px; height:190px; transform:translateX(-50%); border-radius:50%; background:radial-gradient(ellipse,rgba(214,195,255,.16),rgba(158,116,221,.07) 42%,transparent 72%); filter:blur(18px); pointer-events:none; }
        .moonwork-sky { position:relative; width:190px; height:164px; margin:0 auto 4px; display:grid; place-items:center; }
        .moonwork-sky::before { content:""; position:absolute; inset:14px 0; border:1px solid rgba(216,200,239,.23); border-radius:50%; transform:rotate(-16deg) scaleY(.43); box-shadow:0 0 30px rgba(190,170,235,.18); }
        .moonwork-sky::after { content:""; position:absolute; width:140px; height:140px; border-radius:50%; background:rgba(190,170,235,.17); filter:blur(30px); }
        .moonwork-symbol { position:relative; z-index:2; width:118px; height:118px; margin:0 auto 18px; overflow:hidden; display:grid; place-items:center; border:1px solid rgba(255,226,176,.9); border-radius:50%; background:radial-gradient(circle at 34% 27%,#fff9eb 0%,#f1dbe0 23%,#cfb1cc 52%,#917496 76%,#51405e 100%); box-shadow:0 0 20px rgba(255,221,168,.46),0 0 58px rgba(190,130,235,.38),inset -10px -13px 20px rgba(40,29,52,.2); }
        .moonwork-symbol::before { content:""; position:absolute; inset:0; border-radius:50%; opacity:.66; mix-blend-mode:multiply; background:radial-gradient(circle at 25% 32%,rgba(80,68,93,.5) 0 4%,transparent 4.8%),radial-gradient(circle at 31% 61%,rgba(92,79,104,.45) 0 7%,rgba(82,69,95,.14) 7.8% 11%,transparent 11.8%),radial-gradient(circle at 60% 24%,rgba(91,78,103,.42) 0 5%,rgba(76,62,89,.12) 5.8% 9%,transparent 9.8%),radial-gradient(circle at 70% 67%,rgba(77,63,90,.46) 0 8%,rgba(76,61,88,.12) 8.8% 12%,transparent 12.8%),radial-gradient(circle at 77% 40%,rgba(99,87,111,.38) 0 4%,transparent 4.8%),radial-gradient(circle at 48% 53%,rgba(79,66,92,.34) 0 5%,transparent 5.8%),radial-gradient(circle at 50% 84%,rgba(76,62,87,.3) 0 3%,transparent 3.8%); }
        .moonwork-symbol::after { content:""; position:absolute; inset:-1px; border-radius:50%; background:#0a0610; opacity:.86; box-shadow:inset 11px 0 20px rgba(0,0,0,.25); transition:transform .6s ease,opacity .6s ease; }
        .moon-phase-new::after { transform:translateX(0); }
        .moon-phase-waxing-crescent::after { transform:translateX(-14%); }
        .moon-phase-first-quarter::after { transform:translateX(-50%); }
        .moon-phase-waxing-gibbous::after { transform:translateX(-84%); }
        .moon-phase-full::after { opacity:0; transform:translateX(100%); }
        .moon-phase-waning-gibbous::after { transform:translateX(84%); }
        .moon-phase-last-quarter::after { transform:translateX(50%); }
        .moon-phase-waning-crescent::after { transform:translateX(14%); }
        @keyframes moonworkStarDrift { from { transform:translate3d(0,0,0); } to { transform:translate3d(-16px,10px,0); } }
        .moonwork-hero h1 { margin:0; font:400 clamp(46px,8vw,78px)/1 Georgia,serif; letter-spacing:-.02em; }
        .moonwork-hero p { max-width:700px; margin:18px auto 0; color:#d9cddd; font-size:17px; line-height:1.7; }
        .moonwork-meta { display:flex; justify-content:center; flex-wrap:wrap; gap:10px; margin:26px auto 0; }
        .moonwork-meta span { min-width:145px; padding:12px 15px; border:1px solid rgba(235,225,241,.14); border-radius:14px; background:rgba(255,255,255,.025); color:#ad9ab5; font-size:11px; text-transform:uppercase; letter-spacing:.09em; }
        .moonwork-meta strong { display:block; margin-bottom:5px; color:#f7f1f8; font:400 20px Georgia,serif; letter-spacing:0; text-transform:none; }
        .moonwork-cycle { width:min(560px,100%); margin:25px auto 0; }
        .moonwork-cycle-track { position:relative; padding:0 5px; }
        .moonwork-cycle-line { position:absolute; top:5px; left:5px; right:5px; height:2px; overflow:hidden; border-radius:999px; background:rgba(235,225,241,.18); }
        .moonwork-cycle-line span { display:block; height:100%; border-radius:999px; background:linear-gradient(90deg,#8e63ba,#f0c87c); box-shadow:0 0 12px rgba(216,200,239,.62); }
        .moonwork-cycle-dots { position:relative; z-index:1; display:grid; grid-template-columns:repeat(8,1fr); align-items:center; }
        .moonwork-cycle-dot { width:10px; height:10px; justify-self:center; border:1px solid rgba(235,225,241,.48); border-radius:50%; background:#191024; box-shadow:0 0 0 3px rgba(8,3,14,.85); }
        .moonwork-cycle-dot.active { width:14px; height:14px; border-color:#ffe9bd; background:#f4d08a; box-shadow:0 0 0 4px rgba(190,170,235,.2),0 0 16px rgba(240,200,124,.8); }
        .moonwork-cycle-caption { display:flex; justify-content:space-between; gap:12px; margin-top:10px; color:#a995b0; font-size:11px; letter-spacing:.05em; text-transform:uppercase; }
        .moonwork-cycle-caption strong { color:#d9c3eb; font-weight:500; text-transform:none; letter-spacing:0; }
        .moonwork-invitation { color:#e6d4f1!important; font:italic 17px/1.6 Georgia,serif!important; }
        .moonwork-phase-guide { position:relative; overflow:hidden; margin:14px 0; padding:25px; border:1px solid rgba(201,157,249,.3); border-radius:22px; background:linear-gradient(135deg,rgba(38,18,54,.88),rgba(8,12,27,.86)); box-shadow:0 20px 55px rgba(0,0,0,.26),inset 0 1px 0 rgba(255,238,202,.08); }
        .moonwork-phase-guide::before { content:""; position:absolute; top:-90px; right:-70px; width:230px; height:230px; border-radius:50%; background:radial-gradient(circle,rgba(183,108,231,.2),transparent 68%); filter:blur(8px); pointer-events:none; }
        .moonwork-guide-heading { position:relative; z-index:1; max-width:700px; }
        .moonwork-guide-kicker { margin:0 0 9px!important; color:#efc879!important; font-size:10px!important; letter-spacing:.18em; text-transform:uppercase; }
        .moonwork-guide-heading h2 { margin:0; color:#fff4df; font:400 clamp(26px,4vw,38px)/1.1 Georgia,serif; }
        .moonwork-guide-heading p:last-child { margin:10px 0 0; color:#d9cddd; line-height:1.65; }
        .moonwork-guide-grid { position:relative; z-index:1; display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-top:20px; }
        .moonwork-guide-item { min-height:92px; padding:15px 14px; border:1px solid rgba(235,225,241,.15); border-radius:15px; background:rgba(4,3,12,.34); }
        .moonwork-guide-item span { display:grid; place-items:center; width:25px; height:25px; margin-bottom:12px; border:1px solid rgba(240,200,124,.58); border-radius:50%; color:#f5d58e; font:12px Georgia,serif; }
        .moonwork-guide-item strong { color:#fff2df; font:400 17px/1.2 Georgia,serif; }
        .moonwork-guide-practice { position:relative; z-index:1; display:flex; align-items:flex-start; gap:13px; margin:18px 0 0; padding:15px 17px; border-left:2px solid #c98beb; border-radius:0 13px 13px 0; background:rgba(180,105,228,.1); }
        .moonwork-guide-practice strong { flex:0 0 auto; color:#efc879; font-size:11px; letter-spacing:.14em; text-transform:uppercase; }
        .moonwork-guide-practice p { margin:0; color:#eadced; line-height:1.6; }
        .moonwork-ritual-rail { position:relative; overflow:hidden; margin:14px 0 18px; padding:24px 0 12px; border:0; border-radius:24px; background:linear-gradient(90deg,rgba(5,8,18,.7),rgba(19,7,31,.42),rgba(5,3,13,.7)),url('/assets/sanctuary-cinematic.png') center 54%/cover no-repeat; box-shadow:0 24px 62px rgba(0,0,0,.32); }
        .moonwork-ritual-rail::before { display:none; }
        .moonwork-ritual-heading { position:relative; z-index:1; display:flex; align-items:flex-end; justify-content:space-between; gap:18px; }
        .moonwork-ritual-heading p { margin:0 0 7px!important; color:#efc879!important; font-size:10px!important; letter-spacing:.18em; text-transform:uppercase; }
        .moonwork-ritual-heading h2 { margin:0; color:#fff3df; font:400 clamp(27px,4vw,38px)/1.08 Georgia,serif; }
        .moonwork-ritual-heading span { color:#d7c3df; font-size:12px; text-align:right; }
        .moonwork-ritual-grid { position:relative; z-index:1; display:grid; grid-template-columns:repeat(8,1fr); gap:8px; margin-top:22px; }
        .moonwork-ritual-door { width:100%; min-height:112px; display:flex; flex-direction:column; justify-content:space-between; padding:12px 10px; border:1px solid rgba(235,225,241,.17); border-radius:16px 16px 11px 11px; background:linear-gradient(180deg,rgba(8,3,16,.3),rgba(8,3,16,.86)); color:inherit; font:inherit; text-align:left; cursor:pointer; transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease; }
        .moonwork-ritual-door:hover { transform:translateY(-3px); border-color:rgba(242,206,142,.76); box-shadow:0 0 22px rgba(189,120,239,.24); }
        .moonwork-ritual-door.is-current { border-color:#efc879; background:linear-gradient(180deg,rgba(113,48,157,.42),rgba(8,3,16,.9)); box-shadow:0 0 0 2px rgba(189,120,239,.16),0 0 28px rgba(189,120,239,.3); }
        .moonwork-ritual-door.is-selected { border-color:#c98beb; box-shadow:0 0 0 2px rgba(201,139,235,.16),0 0 28px rgba(189,120,239,.26); }
        .moonwork-ritual-door-symbol { color:#f0c7ff; font-size:23px; text-shadow:0 0 16px rgba(189,120,239,.65); }
        .moonwork-ritual-door strong { color:#fff1df; font:400 14px/1.15 Georgia,serif; }
        .moonwork-ritual-door small { color:#cdbbd3; font-size:10px; line-height:1.3; }
        .moonwork-art-band { position:relative; min-height:280px; display:flex; align-items:flex-end; overflow:hidden; margin:18px 0 14px; border:0; border-radius:24px; background:linear-gradient(90deg,rgba(3,7,16,.96) 0%,rgba(5,9,22,.62) 42%,rgba(8,5,18,.28) 72%,rgba(8,4,14,.78) 100%),url('/assets/sanctuary-cinematic.png') center 21%/cover no-repeat; box-shadow:0 24px 70px rgba(0,0,0,.38); }
        .moonwork-art-band::before { display:none; }
        .moonwork-art-band::after { content:"✦"; position:absolute; top:20px; right:28px; color:#f2c77b; font-size:18px; text-shadow:0 0 16px rgba(241,190,109,.8); }
        .moonwork-art-copy { position:relative; z-index:1; max-width:450px; padding:34px 34px 30px; text-shadow:0 2px 18px rgba(0,0,0,.9); }
        .moonwork-art-copy .moonwork-art-kicker { margin:0 0 10px; color:#f0c77f; font-size:11px; letter-spacing:.18em; text-transform:uppercase; }
        .moonwork-art-copy h2 { margin:0; color:#fff2d8; font:400 clamp(29px,4vw,44px)/1.05 Georgia,serif; }
        .moonwork-art-copy p:last-child { margin:14px 0 0; color:#e5d6dc; font-size:15px; line-height:1.65; }
        .moonwork-art-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin:14px 0; }
        .moonwork-art-tile { position:relative; min-height:154px; overflow:hidden; display:flex; align-items:flex-end; border:1px solid rgba(235,225,241,.2); border-radius:20px; background-color:#0a0b1b; background-repeat:no-repeat; background-size:cover; box-shadow:0 18px 45px rgba(0,0,0,.26); }
        .moonwork-art-tile::before { content:""; position:absolute; inset:0; background:linear-gradient(180deg,rgba(6,5,18,.08),rgba(5,4,13,.88) 86%); }
        .moonwork-art-tile::after { content:""; position:absolute; inset:10px; border:1px solid rgba(242,197,122,.22); border-radius:14px; pointer-events:none; }
        .moonwork-art-tile--moon { background-image:url('/assets/landing-sanctuary.png'); background-position:center 28%; }
        .moonwork-art-tile--hearth { background-image:url('/assets/sanctuary-cinematic.png'); background-position:center 57%; }
        .moonwork-art-tile--gathering { background-image:url('/assets/sanctuary-cinematic.png'); background-position:center 76%; }
        .moonwork-art-label { position:relative; z-index:1; display:grid; gap:5px; padding:19px 20px; }
        .moonwork-art-label span { color:#efc879; font-size:10px; letter-spacing:.14em; text-transform:uppercase; }
        .moonwork-art-label strong { color:#fff4df; font:400 22px Georgia,serif; }
        .moonwork-art-label small { color:#d9cbd5; font-size:12px; }
        .moonwork-layout { display:grid; grid-template-columns:1fr 1.25fr; gap:14px; margin:14px 0; }
        .moonwork-card { position:relative; overflow:hidden; border:1px solid rgba(235,225,241,.18); border-radius:20px; padding:24px; background:linear-gradient(145deg,rgba(8,17,29,.92),rgba(24,8,38,.9)); box-shadow:0 20px 50px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,231,189,.05); }
        .moonwork-card::before { content:""; position:absolute; top:0; left:18%; right:18%; height:1px; background:linear-gradient(90deg,transparent,rgba(239,193,112,.72),rgba(191,119,231,.58),transparent); }
        .moonwork-card::after { content:""; position:absolute; top:-80px; right:-70px; width:180px; height:180px; border-radius:50%; background:rgba(160,112,208,.11); filter:blur(28px); pointer-events:none; }
        .moonwork-card-kicker { position:relative; z-index:1; display:flex; align-items:center; gap:8px; margin:0 0 12px!important; color:#dbb776!important; font-size:11px!important; letter-spacing:.14em; text-transform:uppercase; }
        .moonwork-card-kicker span { color:#efc776; font-size:16px; }
        .moonwork-card h2 { margin:0 0 9px; color:#fff8ff; font:400 25px Georgia,serif; }
        .moonwork-card p { margin:0; color:#cbbdce; line-height:1.65; }
        .moonwork-form { display:grid; gap:9px; }
        .moonwork-form label { color:#e8dced; font-size:13px; }
        .moonwork-form textarea { min-height:146px; resize:vertical; padding:13px; border:1px solid rgba(235,225,241,.2); border-radius:14px; outline:0; color:#fff; background:rgba(0,0,0,.3); line-height:1.55; }
        .moonwork-form textarea:focus { border-color:#c98beb; box-shadow:0 0 0 3px rgba(189,120,239,.1); }
        .moonwork-form-footer { display:flex; justify-content:space-between; align-items:center; gap:12px; }
        .moonwork-form-footer span { color:#a995b0; font-size:12px; }
        .moonwork-form button { padding:11px 16px; border:1px solid rgba(216,200,239,.48); border-radius:999px; color:#fff; background:rgba(189,120,239,.15); cursor:pointer; }
        .moonwork-form button:hover,.moonwork-form button:focus-visible { background:rgba(189,120,239,.3); }
        .moonwork-entries { display:grid; gap:9px; margin-top:15px; }
        .moonwork-entry { padding:14px; border:1px solid rgba(235,225,241,.12); border-radius:14px; background:rgba(255,255,255,.025); }
        .moonwork-entry-meta { display:flex; justify-content:space-between; gap:10px; color:#a995b0; font-size:11px; }
        .moonwork-entry-meta strong { color:#d9c3eb; font-weight:500; }
        .moonwork-entry p { margin-top:8px; white-space:pre-wrap; }
        .moonwork-empty { margin-top:15px; padding:18px; border:1px dashed rgba(235,225,241,.2); border-radius:14px; color:#a995b0; text-align:center; }
        .moonwork-note { margin:20px auto 46px; padding:18px 20px; border-top:1px solid rgba(235,225,241,.13); color:#ad9ab5; font:italic 14px/1.6 Georgia,serif; text-align:center; }
        @media (max-width:900px) { .moonwork-ritual-grid { grid-template-columns:repeat(4,1fr); } }
        @media (max-width:720px) { .moonwork-hero { margin-top:34px; padding:38px 18px 32px; } .moonwork-art-band { min-height:260px; } .moonwork-art-copy { padding:29px 24px 24px; } .moonwork-art-grid,.moonwork-layout { grid-template-columns:1fr; } .moonwork-guide-grid { grid-template-columns:repeat(2,1fr); } .moonwork-guide-practice { display:block; } .moonwork-guide-practice strong { display:block; margin-bottom:7px; } .moonwork-ritual-rail { padding:22px 0 12px; } .moonwork-ritual-heading { display:block; } .moonwork-ritual-heading span { display:block; margin-top:8px; text-align:left; } .moonwork-ritual-grid { grid-template-columns:repeat(2,1fr); } .moonwork-hero p { font-size:15px; } .hecate-practice-band { grid-template-columns:1fr; gap:14px; } .hecate-practice-grid { grid-template-columns:1fr; } }
      `}</style>

      <div className="circle-feature-shell">
        <button className="circle-return" onClick={() => navigate('/sanctuary')}>← Return to the Sanctuary</button>

        <section className="moonwork-hero">
          <p className="circle-feature-eyebrow">Live Lunar Practice</p>
          <div className="moonwork-sky">
            <div className={`moonwork-symbol moon-phase-${phase.key}`} role="img" aria-label={`${phase.name} moon`} />
          </div>
          <h1>Moon Work</h1>
          <p>Follow the living rhythm of the moon, keep a private record of what you are tending, and return to your own cycles with compassion.</p>
          <div className="moonwork-meta" aria-label="Current lunar information">
            <span><strong>{phase.name}</strong>current phase</span>
            <span><strong>{phase.illumination}%</strong>illumination</span>
            <span><strong>Day {phase.cycleDay}</strong>of the lunar cycle</span>
          </div>
          <div className="moonwork-cycle" aria-label={`Lunar cycle progress, day ${phase.cycleDay} of 29`}>
            <div className="moonwork-cycle-track">
              <div className="moonwork-cycle-line"><span style={{width:`${Math.min(100, Math.max(0, (phase.age / 29.530588853) * 100))}%`}} /></div>
              <div className="moonwork-cycle-dots">
                {lunarPhaseOrder.map((key) => <span key={key} className={`moonwork-cycle-dot ${phase.key === key ? 'active' : ''}`} aria-hidden="true" />)}
              </div>
            </div>
            <div className="moonwork-cycle-caption"><span>New moon</span><strong>{Math.round(phase.age)} days into this cycle</strong><span>Full moon</span></div>
          </div>
          <p className="moonwork-invitation">{phase.invitation}</p>
        </section>

        <section className="moonwork-phase-guide" aria-labelledby="moonwork-phase-guide-title">
          <div className="moonwork-guide-heading">
            <p className="moonwork-guide-kicker">Phase wisdom · {selectedPhase.name}</p>
            <h2 id="moonwork-phase-guide-title">What this moon phase supports</h2>
            <p>{selectedPhase.guidance}</p>
          </div>
          <div className="moonwork-guide-grid">
            {selectedPhase.goodFor.map((item, index) => (
              <article className="moonwork-guide-item" key={item}>
                <span aria-hidden="true">{index + 1}</span>
                <strong>{item}</strong>
              </article>
            ))}
          </div>
          <div className="moonwork-guide-practice">
            <strong>A gentle practice</strong>
            <p>{selectedPhase.practice}</p>
          </div>
        </section>

        <section className="moonwork-ritual-rail" aria-labelledby="moonwork-ritual-rail-title">
          <div className="moonwork-ritual-heading">
            <div>
              <p>The lunar path</p>
              <h2 id="moonwork-ritual-rail-title">Eight doors, one returning rhythm.</h2>
            </div>
            <span>{selectedPhase.key === phase.key ? 'Your current phase is open.' : `Viewing ${selectedPhase.name}.`}</span>
          </div>
          <div className="moonwork-ritual-grid">
            {PHASES.map((item) => (
              <button
                type="button"
                className={`moonwork-ritual-door ${phase.key === item.key ? 'is-current' : ''} ${selectedPhase.key === item.key ? 'is-selected' : ''}`}
                key={item.key}
                aria-label={`View ${item.name} guidance`}
                aria-pressed={selectedPhase.key === item.key}
                onClick={() => setSelectedPhaseKey(item.key)}
              >
                <span className="moonwork-ritual-door-symbol" aria-hidden="true">{item.symbol}</span>
                <strong>{item.name}</strong>
                <small>{item.goodFor[0]}</small>
              </button>
            ))}
          </div>
        </section>

        <section className="moonwork-art-band" aria-label="Sanctuary artwork">
          <div className="moonwork-art-copy">
            <p className="moonwork-art-kicker">Within the Sanctuary</p>
            <h2>There is always a moonlit door.</h2>
            <p>Moon Work is one chamber inside Mahasa’s Circle—a quiet place to listen, reflect, and return to the path that is yours.</p>
          </div>
        </section>

        <section className="moonwork-art-grid" aria-label="Moon Work pathways">
          <article className="moonwork-art-tile moonwork-art-tile--moon">
            <div className="moonwork-art-label"><span>Moon Work</span><strong>Reflect &amp; Release</strong><small>Follow the light inward.</small></div>
          </article>
          <article className="moonwork-art-tile moonwork-art-tile--hearth">
            <div className="moonwork-art-label"><span>Hearth Light</span><strong>Tend the Flame</strong><small>Make room for what warms you.</small></div>
          </article>
          <article className="moonwork-art-tile moonwork-art-tile--gathering">
            <div className="moonwork-art-label"><span>The Circle</span><strong>Carry It Together</strong><small>Every path has a place here.</small></div>
          </article>
        </section>

        <section className="moonwork-layout">
          <article className="moonwork-card">
            <p className="moonwork-card-kicker"><span aria-hidden="true">☾</span> A quiet threshold</p>
            <h2>Tonight’s Moon</h2>
            <p>The phase is calculated from today’s date in your browser. It updates as the cycle moves, without sending your activity anywhere.</p>
            <p style={{marginTop:'14px',color:'#e6d4f1'}}>The next new moon arrives in about {Math.max(1, Math.round(phase.daysUntilNew))} days.</p>
          </article>

          <form className="moonwork-card moonwork-form" onSubmit={saveEntry}>
            <p className="moonwork-card-kicker"><span aria-hidden="true">✦</span> Your private practice</p>
            <h2>Leave a moon note.</h2>
            <label htmlFor="moonwork-entry">What are you noticing, calling in, or releasing?</label>
            <textarea id="moonwork-entry" maxLength={500} value={entry} onChange={(event) => setEntry(event.target.value)} placeholder="A few honest words are enough..." />
            <div className="moonwork-form-footer">
              <span>{entry.length}/500 · saved on this device</span>
              <button type="submit" disabled={!entry.trim()}>Save moon note</button>
            </div>
          </form>
        </section>

        <section className="moonwork-card">
          <p className="moonwork-card-kicker"><span aria-hidden="true">◌</span> Return and notice</p>
          <h2>Your cycle archive</h2>
          <p>Private notes recorded across the lunar cycle.</p>
          {entries.length ? (
            <div className="moonwork-entries">
              {entries.map((item) => (
                <article className="moonwork-entry" key={item.id}>
                  <div className="moonwork-entry-meta"><strong>{item.phase} · {item.illumination}% illuminated</strong><span>{formatMoonDate(item.createdAt)}</span></div>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          ) : <div className="moonwork-empty">Your first moon note will be kept here.</div>}
        </section>

        <p className="moonwork-note">Moon Work is a private practice. Nothing here is shared with the Circle or stored on a server.</p>
      </div>
    </main>
  );
}

export default function CircleSection({ section, navigate }) {
  if (section === 'moonwork') {
    return <MoonWorkPage navigate={navigate} />;
  }

  if (featurePages[section]) {
    return <FeaturePage data={featurePages[section]} navigate={navigate} />;
  }

  const [title, description] = copy[section] || [
    'Inside the Circle',
    'This path is still being prepared.'
  ];

  return (
    <main style={{
      minHeight:'100vh',
      background:'radial-gradient(circle at top,#25102f,#050207 55%)',
      color:'white',
      padding:'24px',
      textAlign:'center'
    }}>
      <ReturnButton navigate={navigate} />

      <section style={{
        maxWidth:'680px',
        margin:'70px auto',
        padding:'40px 24px',
        border:'1px solid rgba(201,147,236,.3)',
        borderRadius:'24px',
        background:'rgba(12,5,18,.82)'
      }}>
        <p style={{
          color:'#c993ec',
          textTransform:'uppercase',
          letterSpacing:'.18em'
        }}>
          Mahasa’s Circle
        </p>

        <h1 style={{
          fontFamily:'Georgia, serif',
          fontSize:'clamp(42px,8vw,70px)',
          fontWeight:'400'
        }}>
          {title}
        </h1>

        <p style={{
          fontSize:'18px',
          lineHeight:'1.7',
          color:'#d4c8d9'
        }}>
          {description}
        </p>

        <div style={{
          margin:'42px auto',
          width:'130px',
          height:'130px',
          borderRadius:'50%',
          display:'grid',
          placeItems:'center',
          fontSize:'54px',
          border:'1px solid rgba(210,154,241,.45)',
          boxShadow:'0 0 45px rgba(170,80,220,.25)'
        }}>
          ✦
        </div>

        <p style={{color:'#bca9c6'}}>
          This path is connected. Its full experience will continue to grow with the Circle.
        </p>
      </section>
    </main>
  );
}
