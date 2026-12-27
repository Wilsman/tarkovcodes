import type { ImageMetadata } from 'astro';
import type en from './i18n/en.json';
// Working
import fourgamer from './assets/rewards/4gamer.png';
import gamemeca from './assets/rewards/gamemeca.png';
import insidergaming from './assets/rewards/insidergaming.png';
import read80lv from './assets/rewards/read80lv.png';
import inven from './assets/rewards/inven.png';
import ninegag from './assets/rewards/9gag.png';
import gamespark from './assets/rewards/gamespark.png';
import pcgamesn from './assets/rewards/pcgamesn.png';
import tarkovfpspatch from './assets/rewards/tarkovfpspatch.png';
// Compensation
import compensation202612 from './assets/rewards/compensation-2026-12.png';
// Website gifts
import newYearGift2027 from './assets/rewards/new-year-gift-2027.png';
import streamerItemCase2024 from './assets/rewards/streamer-item-case-2024.png';
import etsTester from './assets/rewards/ets-tester.png';
import newYearGift2025 from './assets/rewards/new-year-gift-2025.png';
import twitchSubsSeason12026 from './assets/rewards/twitch-subs-season1-2026.png';
import twitchSubsLaunch2025 from './assets/rewards/twitch-subs-launch-2025.png';
import twitchArmband2025 from './assets/rewards/twitch-armband-2025.png';
// Expired
import oneYearOfEscaping from './assets/rewards/1yearofescaping.png';
import undeadtarkov from './assets/rewards/undeadtarkov.png';
import tarkovhalloween from './assets/rewards/tarkovhalloween.png';
import embracepain from './assets/rewards/embracepain.png';
import pveprestige from './assets/rewards/pveprestige.png';
import playyourway from './assets/rewards/playyourway.png';
import lvl1scav from './assets/rewards/lvl1scav.png';
import lvl80boss from './assets/rewards/lvl80boss.png';
import threedmgame from './assets/rewards/3dmgame.png';
import keytool from './assets/rewards/keytool.png';
import wipe from './assets/rewards/wipe.png';
import promocode from './assets/rewards/promocode.png';
import yystv from './assets/rewards/yystv.png';
import polygon from './assets/rewards/polygon.png';
import automaton from './assets/rewards/automaton.png';

export type Status = 'working' | 'expired';
/** pvp = regular PvP, pvps = seasonal PvP character, pve = PvE. */
export type Mode = 'pvp' | 'pvps' | 'pve';

export const modes: Mode[] = ['pvp', 'pvps', 'pve'];
// A code works in every mode unless it's PvE exclusive.
const ALL_MODES: Mode[] = ['pvp', 'pvps', 'pve'];
const PVE_ONLY: Mode[] = ['pve'];

export interface PromoCode {
  code: string;
  status: Status;
  /** Modes the code works in. All three show as one "All modes" badge. */
  modes: Mode[];
  /** Date the code was posted, YYYY-MM-DD. Newest show first. */
  added?: string;
  /** Date the code stopped working, YYYY-MM-DD. Only set on expired codes. */
  expired?: string;
  /** Short line about what it gives or where it works: a key from `codeNotes` in src/i18n/en.json and fr.json. */
  noteKey?: keyof typeof en.codeNotes;
  /** Screenshot of the stash showcase you get for this code. */
  reward?: ImageMetadata;
}

// To add a reward: put the screenshot in src/assets/rewards/, import it above,
// and set `reward` on the code. To retire a code: set status to 'expired' and
// it moves to the expired section at the bottom.
// Order here doesn't matter: the page sorts by `added`, newest first.
export const codes: PromoCode[] = [
  // ---- Working ----
  { code: 'GAMEMECA', status: 'working', modes: ALL_MODES, added: '2026-12-27', reward: gamemeca },
  { code: '4GAMER', status: 'working', modes: ALL_MODES, added: '2026-12-26', reward: fourgamer },
  { code: 'INSIDERGAMING', status: 'working', modes: ALL_MODES, added: '2026-12-26', reward: insidergaming },
  { code: 'READ80LV', status: 'working', modes: ALL_MODES, added: '2026-11-17', reward: read80lv },
  { code: 'PCGAMESN', status: 'working', modes: ALL_MODES, added: '2026-08-03', noteKey: 'kordBreach', reward: pcgamesn },
  { code: 'GAMESPARK', status: 'working', modes: ALL_MODES, added: '2026-08-03', noteKey: 'kordBreach', reward: gamespark },
  { code: 'INVEN', status: 'working', modes: PVE_ONLY, added: '2026-10-07', reward: inven },
  { code: '9GAG', status: 'working', modes: PVE_ONLY, added: '2026-11-14', reward: ninegag },

  // ---- Expired ----
  {
    code: 'EXPANSIONHUB',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-12-01',
    expired: '2026-12-02',
    noteKey: 'tarcoins100',
    reward: tarkovfpspatch,
  },
  {
    code: 'TARKOVFPSPATCH',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-11-25',
    expired: '2026-11-25',
    noteKey: 'tarcoins40k',
    reward: tarkovfpspatch,
  },
  {
    code: '1YEAROFESCAPING',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-11-15',
    expired: '2026-11-21',
    reward: oneYearOfEscaping,
  },
  {
    code: 'EMBRACEPAIN',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-11-06',
    expired: '2026-11-21',
    noteKey: 'injectors',
    reward: embracepain,
  },
  {
    code: 'PLAYYOURWAY',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-11-06',
    expired: '2026-11-21',
    noteKey: 'prestigeFigurines',
    reward: playyourway,
  },
  {
    code: 'TARKOVHALLOWEEN',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-11-05',
    expired: '2026-11-21',
    noteKey: 'halloweenQuote',
    reward: tarkovhalloween,
  },
  {
    code: 'UNDEADTARKOV',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-10-30',
    expired: '2026-11-21',
    noteKey: 'halloweenMeds',
    reward: undeadtarkov,
  },
  {
    code: 'PVEPRESTIGE',
    status: 'expired',
    modes: PVE_ONLY,
    added: '2026-10-08',
    expired: '2026-11-21',
    reward: pveprestige,
  },
  { code: 'LVL1SCAV', status: 'expired', modes: ALL_MODES, added: '2026-07-19', reward: lvl1scav },
  {
    code: 'FREETARCOINS',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-07-23',
    noteKey: 'tarcoins20k',
  },
  {
    code: 'LVL80BOSS',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-07-27',
    noteKey: 'lvl80Boss',
    reward: lvl80boss,
  },
  {
    code: '3DMGAME',
    status: 'expired',
    modes: ['pvps'],
    added: '2026-08-02',
    noteKey: 'seasonStart',
    reward: threedmgame,
  },
  {
    code: 'W2TX-6NU9-UFK1-89RW-M96B',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-08-03',
    noteKey: 'keyToolKit',
    reward: keytool,
  },
  { code: '6NU9-UFK1-W2TX-89RW-M96B', status: 'expired', modes: ALL_MODES, added: '2026-08-03', noteKey: 'dogtag' },
  { code: '6NU9-W2TX-UFK1-89RW-M96B', status: 'expired', modes: ALL_MODES, added: '2026-08-03', noteKey: 'dogtag' },
  { code: 'UFK1-6NU9-W2TX-89RW-M96B', status: 'expired', modes: ALL_MODES, added: '2026-08-03', noteKey: 'dogtag' },
  { code: 'UFK1-W2TX-6NU9-89RW-M96B', status: 'expired', modes: ALL_MODES, added: '2026-08-03', noteKey: 'dogtag' },
  { code: 'W2TX-UFK1-6NU9-89RW-M96B', status: 'expired', modes: ALL_MODES, added: '2026-08-03', noteKey: 'dogtag' },
  { code: 'WIPE', status: 'expired', modes: ALL_MODES, added: '2026-08-05', reward: wipe },
  { code: 'PROMOCODE', status: 'expired', modes: ['pvp'], added: '2026-08-10', noteKey: 'roubles', reward: promocode },
  {
    code: 'OMG150TARCOINS',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-08-26',
    noteKey: 'tarcoins30k',
  },
  {
    code: 'SUDAKTUDAK',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-09-09',
    noteKey: 'sudakTudak',
  },
  { code: 'YYSTV', status: 'expired', modes: PVE_ONLY, added: '2026-10-06', reward: yystv },
  { code: 'POLYGON', status: 'expired', modes: PVE_ONLY, added: '2026-10-06', reward: polygon },
  { code: 'AUTOMATON', status: 'expired', modes: PVE_ONLY, added: '2026-10-06', reward: automaton },
  {
    code: 'JUST150TARCOINS',
    status: 'expired',
    modes: ALL_MODES,
    added: '2026-10-08',
    noteKey: 'tarcoins40k',
  },
];

/**
 * In-game compensation: not a code. BSG sends it to every account as a package
 * in the in-game messages, in PvP and PvE alike.
 */
export interface Compensation {
  /** Anchor id for #links. */
  id: string;
  /** Date the package was sent, YYYY-MM-DD. */
  sent: string;
  /** Last day to claim it, YYYY-MM-DD. The card hides itself after this day. */
  until: string;
  /** Screenshot of the showcase you get. */
  reward: ImageMetadata;
}

export const compensations: Compensation[] = [
  // Downtime during technical maintenance. The package had 29d 23h left when it arrived.
  { id: 'compensation-2026-12', sent: '2026-12-16', until: '2027-01-15', reward: compensation202612 },
];

/**
 * Website gifts: rewards that show up on profile.tarkov.com/profile/gifts (Twitch
 * Drops and similar). Claimed on the site, then collected in game.
 */
export interface WebsiteGift {
  /** Anchor id for #links. */
  id: string;
  /** Text keys under `websiteGifts.items` in src/i18n/en.json and fr.json. */
  textKey: keyof typeof en.websiteGifts.items;
  /** Date the campaign started, YYYY-MM-DD. Leave out when unknown. */
  added?: string;
  /** Last day of the campaign, YYYY-MM-DD. The gift stays on the site after it. */
  ends?: string;
  /** Modes the reward goes to. Leave out for all modes; [] when nobody knows yet (no badge). */
  modes?: Mode[];
  /** Picture of the gift as the site shows it. Leave out until someone sends one. */
  reward?: ImageMetadata;
}

export const websiteGifts: WebsiteGift[] = [
  // New Year gift 2027 (the site's card art is gift_2027_gift.jpg).
  { id: 'new-year-gift-2027', textKey: 'newYearGift2027', added: '2026-12-26', modes: [], reward: newYearGift2027 },
  // Reward for Early Test Server (ETS) testers. Never announced, so no date.
  { id: 'ets-tester', textKey: 'etsTester', modes: [], reward: etsTester },
  // Lunar New Year gift for every account, PvP and PvE.
  { id: 'lunar-new-year-2026', textKey: 'lunarNewYear2026', added: '2026-02-17' },
  // New Year gift for every account, given with update 1.0.1.0 on 24 Dec 2025.
  { id: 'new-year-gift-2025', textKey: 'newYearGift2025', added: '2025-12-24', modes: [], reward: newYearGift2025 },
  // Paid Twitch sub rewards. The campaigns are over, but claimed-on-Twitch rewards still sit on the Gifts page.
  { id: 'season-one-subs-2026', textKey: 'seasonOneSubs2026', added: '2026-08-05', ends: '2026-08-08', reward: twitchSubsSeason12026 },
  { id: 'launch-subs-2025', textKey: 'launchSubs2025', added: '2025-11-15', ends: '2025-12-06', reward: twitchSubsLaunch2025 },
  { id: 'streamer-armband-2025', textKey: 'streamerArmband2025', added: '2025-11-11', reward: twitchArmband2025 },
  {
    id: 'streamer-item-case-2024',
    textKey: 'streamerItemCase2024',
    added: '2024-09-02',
    ends: '2024-09-08',
    modes: ['pvp'],
    reward: streamerItemCase2024,
  },
];

// Shown at the top of the page and used for sitemap.xml's lastmod. Derived from
// the newest added/expired date, so it moves with the list on its own.
export const updated =
  codes
    .flatMap((c) => [c.added, c.expired])
    .concat(compensations.map((c) => c.sent), websiteGifts.map((g) => g.added))
    .filter((d): d is string => Boolean(d))
    .sort()
    .at(-1) ?? '';
