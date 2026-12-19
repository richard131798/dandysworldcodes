export interface DwCode {
  code: string;
  status: 'active' | 'expired';
  reward: string;
  ichorValue: number;
  verifiedDate: string;
  category: 'Starter' | 'Holiday' | 'Milestone' | 'Event';
  notes: string;
}

export interface ToonTrinketPair {
  primary: string;
  secondary: string;
  bonus: string;
  useCase: string;
}

export interface DwToon {
  slug: string;
  name: string;
  tier: 'S+' | 'S' | 'A' | 'B';
  role: 'Distractor' | 'Extractor' | 'Support' | 'Research' | 'Survivalist' | 'Boss NPC';
  rarity: 'Main' | 'Normal' | 'Starter' | 'Lethal';
  hearts: number;
  stats: {
    skillCheck: number;
    moveSpeed: number;
    stamina: number;
    stealth: number;
    extraction: number;
    totalPts: number;
  };
  ichorCost: number;
  researchReq: string;
  researchPct: number;
  masteryReq: string;
  abilityName: string;
  abilityDesc: string;
  color: string;
  bestTrinkets: ToonTrinketPair[];
  synergyPartners: string[];
  summary: string;
  whenToSkip: string;
  counterplay: string;
  faqs: { q: string; a: string }[];
}

export interface DwGuide {
  slug: string;
  title: string;
  shortTitle: string;
  metaDesc: string;
  category: 'Codes' | 'Ichor' | 'Research' | 'Builds' | 'Survival';
  readMins: number;
  updated: string;
  accent: string;
  quickAnswer: string;
  tableHeaders: string[];
  tableRows: string[][];
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
  copySnippetLabel: string;
  copySnippet: string;
  whenToSkip: string;
  faqs: { q: string; a: string }[];
}

export const ROBLOX_GAME_URL = 'https://www.roblox.com/games/16116270224/Dandys-World-ALPHA';

export const DW_CODES: DwCode[] = [
  {
    code: 'ICHOR',
    status: 'active',
    reward: '50 Free Ichor',
    ichorValue: 50,
    verifiedDate: '2026-04-18',
    category: 'Starter',
    notes: 'Permanent BlushCrunch Studio starter code. Works once per Roblox account immediately after joining the lobby.',
  },
  {
    code: 'FESTIVEGIFT',
    status: 'active',
    reward: '150 Ornaments / 150 Ichor Value',
    ichorValue: 150,
    verifiedDate: '2026-04-15',
    category: 'Holiday',
    notes: 'Seasonal winter holiday rotation code. Grants 150 Ornaments during winter patch windows or 150 Ichor when converted.',
  },
  {
    code: 'SPOOKYTIME',
    status: 'active',
    reward: '100 Ichor Event Bonus',
    ichorValue: 100,
    verifiedDate: '2026-04-15',
    category: 'Event',
    notes: 'Seasonal autumn rotation code. Case-sensitive uppercase input required in the left-side USE CODE modal.',
  },
  {
    code: 'HUNDREDMILLION',
    status: 'expired',
    reward: '150 Ichor (Expired)',
    ichorValue: 150,
    verifiedDate: '2025-11-02',
    category: 'Milestone',
    notes: 'Issued for 100,000,000 Roblox visits. Deactivated after the milestone window closed.',
  },
  {
    code: 'FIFTYMILLION',
    status: 'expired',
    reward: '150 Ichor (Expired)',
    ichorValue: 150,
    verifiedDate: '2025-09-14',
    category: 'Milestone',
    notes: '50,000,000 visits celebration code. No longer accepted on live servers.',
  },
  {
    code: 'TENMILLION',
    status: 'expired',
    reward: '150 Ichor (Expired)',
    ichorValue: 150,
    verifiedDate: '2025-07-20',
    category: 'Milestone',
    notes: '10,000,000 visits code. Replaced by newer milestone and seasonal drops.',
  },
  {
    code: 'ONETHOUSAND',
    status: 'expired',
    reward: '50 Ichor (Expired)',
    ichorValue: 50,
    verifiedDate: '2025-06-10',
    category: 'Milestone',
    notes: 'Early Alpha 1,000 likes reward from initial Roblox release.',
  },
  {
    code: 'APRIL1',
    status: 'expired',
    reward: '100 Ichor (Expired)',
    ichorValue: 100,
    verifiedDate: '2026-04-03',
    category: 'Event',
    notes: 'Limited 48-hour April Fools drop. Keep an eye on the Codes Vault for the next 7-day patch window.',
  },
  {
    code: 'THREEHUNDRED',
    status: 'expired',
    reward: '150 Ichor (Expired)',
    ichorValue: 150,
    verifiedDate: '2025-12-01',
    category: 'Milestone',
    notes: '300K Roblox likes reward. Expired during the winter update.',
  },
  {
    code: 'TWOFIFTY',
    status: 'expired',
    reward: '100 Ichor (Expired)',
    ichorValue: 100,
    verifiedDate: '2025-10-18',
    category: 'Milestone',
    notes: '250K favorites reward. Archived so players stop wasting lobby time testing dead codes.',
  },
];

export const DW_TOONS: DwToon[] = [
  {
    slug: 'pebble',
    name: 'Pebble',
    tier: 'S+',
    role: 'Distractor',
    rarity: 'Main',
    hearts: 2,
    stats: { skillCheck: 3, moveSpeed: 5, stamina: 4, stealth: 3, extraction: 1, totalPts: 16 },
    ichorCost: 3750,
    researchReq: '100% Twisted Pebble Research',
    researchPct: 100,
    masteryReq: '100% Toodles Mastery',
    abilityName: 'Speak! + Fetch',
    abilityDesc: 'Active bark drops Stealth drastically to pull aggro from Twisteds across the room; Passive highlights floor items within range.',
    color: '#FF7262',
    bestTrinkets: [
      { primary: 'Dog Plush', secondary: 'Speedy Shoes', bonus: '+15% Walk Speed & +5% Run Speed', useCase: 'Standard Floor 1-30 looping without burning Stamina' },
      { primary: 'Dog Plush', secondary: 'Clown Horn / Ribbon Spool', bonus: '+20% Walk Speed on odd/even floors', useCase: 'Out-walking Twisted Pebble on Floor 20+ blackouts' },
    ],
    synergyPartners: ['Vee', 'Shelly', 'Astro'],
    summary: 'Pebble is the #1 S+ Distractor in Dandy\'s World with 5-star Movement Speed (20 walk / 30 run) and 4-star Stamina. Running Dog Plush + Speedy Shoes lets Pebble kite every normal Twisted at walking speed while 3 Extractors clear machines in under 45 seconds per floor.',
    whenToSkip: 'Skip Pebble in solo queues or 2-player lobbies where 1-star Extraction Speed adds 35% to 50% extra time per machine. With only 2 Hearts, a single lag spike on a blackout floor can end a 45-minute run.',
    counterplay: 'Never overlap kiting paths near Vee (1-star Stealth) or Shelly (2-star Stealth). Use Speak! only when your stamina sits above 60% and break line-of-sight around wide island props rather than dead-end hallways.',
    faqs: [
      { q: 'How much Ichor does Pebble cost in 2026?', a: 'Pebble costs 3,750 Ichor plus 100% Twisted Pebble Research and 100% Toodles Mastery. Plan 15 to 20 hours of Floor 15+ runs using Rodger to finish the 100% research requirement first.' },
      { q: 'Can Pebble out-walk Twisted Pebble?', a: 'With Dog Plush (+10% walk speed) plus Clown Horn or Ribbon Spool (+10% speed on alternating floors), Pebble can conserve stamina during chases, though sprinting in short 2-second bursts is still mandatory on panic mode.' },
      { q: 'What is the best Pebble trinket combo for Floor 20+?', a: 'Dog Plush paired with Speedy Shoes is the most consistent 100% uptime build across all floors. Swap Speedy Shoes for Water Cooler only if you struggle with stamina management.' },
    ],
  },
  {
    slug: 'vee',
    name: 'Vee',
    tier: 'S+',
    role: 'Extractor',
    rarity: 'Main',
    hearts: 2,
    stats: { skillCheck: 4, moveSpeed: 3, stamina: 3, stealth: 1, extraction: 5, totalPts: 16 },
    ichorCost: 4500,
    researchReq: '100% Twisted Vee Research',
    researchPct: 100,
    masteryReq: '100% Brightney Mastery',
    abilityName: 'Mic Check + Camera',
    abilityDesc: 'Active highlights every Twisted on the floor for 5 seconds on a 60s cooldown; Passive highlights the nearest incomplete machine.',
    color: '#14AE5C',
    bestTrinkets: [
      { primary: 'Magnifying Glass', secondary: 'Participation Award', bonus: '+33% Skill Check Value & +25% Chance', useCase: 'Sub-18 second machine clears in coordinated 4-Toon teams' },
      { primary: 'Pink Bow', secondary: 'Magnifying Glass', bonus: '+7.5% Run Speed & faster Skill Checks', useCase: 'Public lobbies without a reliable Pebble or Goob distractor' },
    ],
    synergyPartners: ['Pebble', 'Astro', 'Shelly'],
    summary: 'Vee is the fastest raw Extractor in Dandy\'s World, pairing 5-star Extraction Speed with 4-star Skill Check and wall-hack Twisted detection via Mic Check. In an organized squad with a Distractor, Vee cuts average floor clear times by 30% to 40%.',
    whenToSkip: 'Skip Vee if your lobby has no dedicated Distractor. Her 1-star Stealth acts like a magnet—Twisteds immediately drop chase on other Toons to target Vee within 15 studs, and 2 Hearts leave zero room for error.',
    counterplay: 'Pop Mic Check within the first 5 seconds of every new floor, especially during Blackouts. Position near exit loops before starting a machine and never contest a corner machine when Twisted Pebble or Twisted Vee is patrolling nearby.',
    faqs: [
      { q: 'How do you unlock Vee fast?', a: 'Unlock Brightney first and finish 100% Brightney Mastery while farming 4,500 Ichor. Run Rodger on Floor 10-20 runs to double Twisted Vee Research capsules from 7% per floor encounter to 14%.' },
      { q: 'Why does Vee keep getting targeted by Twisteds?', a: 'Vee has 1-star Stealth (the lowest tier in the game). Any Twisted passing near your machine will switch aggro to Vee over 3-star or 5-star Stealth teammates like Astro.' },
      { q: 'Is Vee or Shelly better for Floor 25+ runs?', a: 'Vee wins on raw solo machine speed and blackout vision (Mic Check), while Shelly scales better in 4-Extractor lobbies because Inspiration boosts teammates by +75% extraction speed.' },
    ],
  },
  {
    slug: 'shelly',
    name: 'Shelly',
    tier: 'S+',
    role: 'Extractor',
    rarity: 'Main',
    hearts: 2,
    stats: { skillCheck: 5, moveSpeed: 3, stamina: 3, stealth: 2, extraction: 3, totalPts: 16 },
    ichorCost: 4250,
    researchReq: '100% Twisted Shelly Research',
    researchPct: 100,
    masteryReq: '100% Tisha Mastery',
    abilityName: 'Inspiration + Problem Solver',
    abilityDesc: 'Active grants a teammate +75% Extraction Speed for 15 seconds; Passive grants Shelly +25% Movement Speed for 10 seconds every time a machine finishes.',
    color: '#A259FF',
    bestTrinkets: [
      { primary: 'Participation Award', secondary: 'Magnifying Glass', bonus: 'Massive 5-star Skill Check burst (2x speed)', useCase: 'Highest sustained team DPS in Dandy\'s World' },
      { primary: 'Vee\'s Remote', secondary: 'Magnifying Glass', bonus: 'Instant 100% machine clear once per floor', useCase: 'Speedrunning Floor 1-20 Ichor farms in 25 mins' },
    ],
    synergyPartners: ['Vee', 'Pebble', 'Astro'],
    summary: 'Shelly combines 5-star Skill Check with the strongest team extraction buff in Dandy\'s World (+75% Extraction Speed via Inspiration) and a 10-second +25% speed surge every time any machine pops. That makes Shelly mandatory for Floor 20+ speedruns.',
    whenToSkip: 'Skip Shelly if you regularly miss narrow Skill Check zones on high-ping mobile connections. Without hitting gold Skill Checks on Magnifying Glass, her base 3-star Extraction falls behind Glisten and Vee.',
    counterplay: 'Save Inspiration for high-extraction partners (Vee or Glisten) on risky center-room machines. Use your 10-second Problem Solver speed burst immediately after a machine finishes to cross open rooms safely.',
    faqs: [
      { q: 'What is required to unlock Shelly?', a: 'You need 4,250 Ichor, 100% Twisted Shelly Research, and 100% Tisha Mastery. Tisha costs only 500 Ichor, making Shelly one of the smoothest Main Toon progression paths.' },
      { q: 'Does Shelly work well with Participation Award?', a: 'Yes. Because Shelly has 5-star Skill Check, pairing Participation Award (+25% Skill Check chance) with Magnifying Glass turns every machine into a 15-to-20 second clear.' },
      { q: 'Who should Shelly buff with Inspiration?', a: 'Prioritize Vee, Glisten, or another Shelly on exposed middle-map machines, or buff a Distractor during the final machine of a floor to trigger Panic Mode faster.' },
    ],
  },
  {
    slug: 'astro',
    name: 'Astro',
    tier: 'S+',
    role: 'Support',
    rarity: 'Main',
    hearts: 2,
    stats: { skillCheck: 2, moveSpeed: 3, stamina: 3, stealth: 5, extraction: 3, totalPts: 16 },
    ichorCost: 5000,
    researchReq: '100% Twisted Astro Research',
    researchPct: 100,
    masteryReq: 'Encounter Twisted Dandy',
    abilityName: 'Nap Time + Well Rested',
    abilityDesc: 'Active restores 100% Stamina to nearby teammates within range; Passive regenerates Astro\'s own stamina 50% faster and reveals tired teammates.',
    color: '#0D99FF',
    bestTrinkets: [
      { primary: 'Vee\'s Remote', secondary: 'Pink Bow', bonus: '1 instant machine per floor + 7.5% Run Speed', useCase: 'Safe Floor 20+ support + fast elevator escapes' },
      { primary: 'Sweet Charm', secondary: 'Speedy Shoes', bonus: '-8% Active Cooldown + +5% Movement Speed', useCase: 'Maximum Nap Time uptime for Pebble/Goob distractors' },
    ],
    synergyPartners: ['Pebble', 'Goob', 'Vee'],
    summary: 'Astro is the ultimate 5-star Stealth Support Main. His Nap Time ability refills 100% Stamina for your Distractor mid-chase, while 5-star Stealth lets Astro walk past Twisteds without stealing aggro from Pebble or Goob.',
    whenToSkip: 'Skip Astro in disorganized public lobbies where teammates scatter across opposite corners of the map. At 5,000 Ichor, Astro is the most expensive Main Toon and adds less solo carry value than Vee or Shelly.',
    counterplay: 'Stay within 1 room of your Distractor during Panic Mode so you can drop Nap Time right before the elevator sprint. Never sit idle—your 3-star Extraction plus Vee\'s Remote still clears 2 machines per floor.',
    faqs: [
      { q: 'How do you trigger the Twisted Dandy requirement for Astro?', a: 'Skip buying items from Dandy\'s Shop for 3 consecutive even floors until his music distorts and Twisted Dandy spawns. Surviving or simply encountering him unlocks the requirement.' },
      { q: 'Why is 5-star Stealth so strong on Astro?', a: 'Because Stealth determines Twisted target priority, Astro can walk straight into Pebble\'s kiting loop to cast Nap Time without pulling Twisted aggro onto himself.' },
      { q: 'Is Astro worth 5,000 Ichor first?', a: 'No. Unlock Vee (4,500 Ichor) or Shelly (4,250 Ichor) first to farm Ichor 30% faster, then buy Astro as your 3rd or 4th Main Toon.' },
    ],
  },
  {
    slug: 'sprout',
    name: 'Sprout',
    tier: 'S',
    role: 'Support',
    rarity: 'Main',
    hearts: 2,
    stats: { skillCheck: 2, moveSpeed: 4, stamina: 5, stealth: 3, extraction: 2, totalPts: 16 },
    ichorCost: 4500,
    researchReq: '100% Twisted Sprout Research',
    researchPct: 100,
    masteryReq: '100% Cosmo Mastery',
    abilityName: 'Baked with Love + Overprotective',
    abilityDesc: 'Active spends 100 Tapes to heal a teammate by 1 Heart on a 100s cooldown; Passive displays every teammate\'s Heart count across the map.',
    color: '#FF7262',
    bestTrinkets: [
      { primary: 'Fancy Purse / Dandy Plush', secondary: 'Speedy Shoes', bonus: 'Immediate 100 Tapes or 50% shop discount + speed', useCase: 'Emergency Floor 2+ healing and backup distraction' },
      { primary: 'Vee\'s Remote', secondary: 'Dog Plush', bonus: 'Instant machine clear + +10% Walk Speed', useCase: 'Hybrid healer and secondary kiter on Floor 15+' },
    ],
    synergyPartners: ['Pebble', 'Vee', 'Shelly'],
    summary: 'Sprout is the premier S-Tier Healer and emergency backup Distractor. With 4-star Speed, 5-star Stamina, and the ability to convert 100 Tapes into 1 Heart without losing his own health (unlike Cosmo), Sprout keeps 2-Heart Main Toon squads alive past Floor 25.',
    whenToSkip: 'Skip Sprout if your lobby hoards Tapes instead of leaving floor Tapes for you. Without 100 Tapes per heal, Sprout\'s 2-star Extraction and 2-star Skill Check make him slower than Tisha on machines.',
    counterplay: 'Call out "Leave Tapes for Sprout" in lobby chat before Floor 1 starts. With 4-star Speed and 5-star Stamina, step in as a temporary kiter for 20 seconds if Pebble needs to grab a Bandage.',
    faqs: [
      { q: 'How many Tapes does Sprout need to heal?', a: 'Baked with Love costs exactly 100 Tapes per 1 Heart healed. Unlike Cosmo, Sprout does not sacrifice his own Heart when healing teammates.' },
      { q: 'Can Sprout distract Twisteds?', a: 'Yes. With 4-star Movement Speed and 5-star Stamina (50% larger sprint pool than average), Sprout is the #1 backup Distractor whenever Pebble or Goob takes damage.' },
      { q: 'Should I use Fancy Purse on Sprout?', a: 'Only in short Floor 1-10 public runs. For Floor 20+ endurance runs, swap Fancy Purse for Vee\'s Remote + Dog Plush or Pink Bow since Tapes become plentiful past Floor 6.' },
    ],
  },
  {
    slug: 'goob',
    name: 'Goob',
    tier: 'S',
    role: 'Distractor',
    rarity: 'Normal',
    hearts: 3,
    stats: { skillCheck: 3, moveSpeed: 4, stamina: 4, stealth: 2, extraction: 2, totalPts: 15 },
    ichorCost: 1750,
    researchReq: '50% Twisted Goob Research',
    researchPct: 50,
    masteryReq: '100% Scraps Mastery',
    abilityName: 'Hug!',
    abilityDesc: 'Active pulls a targeted teammate directly to Goob\'s position on a 30s cooldown, saving slow Extractors from elevator misses or corner traps.',
    color: '#0D99FF',
    bestTrinkets: [
      { primary: 'Dog Plush', secondary: 'Speedy Shoes', bonus: '+15% Walk Speed & +5% Run Speed', useCase: 'Safer 3-Heart distraction across Floors 1-20' },
      { primary: 'Speedy Shoes', secondary: 'Sweet Charm', bonus: '+5% Speed & faster 27.6s Hug cooldown', useCase: 'Frequent elevator pulls for slow teammates like Rodger' },
    ],
    synergyPartners: ['Vee', 'Shelly', 'Rodger'],
    summary: 'Goob is the best non-Main Distractor in Dandy\'s World. For just 1,750 Ichor (less than half Pebble\'s cost), Goob delivers 3 full Hearts, 4-star Speed, 4-star Stamina, and 2-star Stealth that naturally holds Twisted aggro without an active bark.',
    whenToSkip: 'Skip Goob if you already own Pebble and run coordinated Floor 30+ speedruns where 5-star Movement Speed is mandatory to kite Twisted Pebble without burning stamina.',
    counterplay: 'Never pull a teammate into an active Twisted path—check line-of-sight first. Use Hug! from inside the open elevator during the final 8 seconds of Panic Mode to rescue Rodger or Vee.',
    faqs: [
      { q: 'Is Goob easier to play than Pebble?', a: 'Yes. Goob has 3 Hearts instead of 2 and 2-star Stealth, meaning Twisteds naturally lock onto Goob over 3-star Stealth Extractors even while you manage stamina.' },
      { q: 'How much Ichor do you need for Goob?', a: 'Goob costs 1,750 Ichor, 50% Twisted Goob Research, and 100% Scraps Mastery (Scraps costs 1,500 Ichor, so budget 3,250 Ichor total if starting from zero).' },
      { q: 'Can Goob pull teammates through walls?', a: 'No. Hug! requires clear line-of-sight, so position in doorways or straight elevator corridors before activating the pull.' },
    ],
  },
  {
    slug: 'glisten',
    name: 'Glisten',
    tier: 'A',
    role: 'Extractor',
    rarity: 'Normal',
    hearts: 3,
    stats: { skillCheck: 2, moveSpeed: 3, stamina: 3, stealth: 2, extraction: 5, totalPts: 15 },
    ichorCost: 2500,
    researchReq: '50% Twisted Glisten Research',
    researchPct: 50,
    masteryReq: 'None',
    abilityName: 'Reflection',
    abilityDesc: 'Active teleports Glisten instantly to a targeted teammate\'s location through walls on a 100s cooldown.',
    color: '#A259FF',
    bestTrinkets: [
      { primary: 'Participation Award', secondary: 'Blue Bandana', bonus: 'Pure 5-star Extraction scaling without tiny Skill Checks', useCase: 'Consistent machine speed when 2-star Skill Check feels tight' },
      { primary: 'Magnifying Glass', secondary: 'Pink Bow', bonus: 'Fastest Glisten machine clear + escape speed', useCase: 'Experienced players who land small gold Skill Checks' },
    ],
    synergyPartners: ['Pebble', 'Goob', 'Astro'],
    summary: 'Glisten brings Main-level 5-star Extraction Speed on a 3-Heart Normal Toon body for 2,500 Ichor. His Reflection teleport acts as an instant get-out-of-jail card when cornered or rushing to the elevator with 5 seconds left.',
    whenToSkip: 'Skip Glisten in solo runs—Reflection requires another live teammate to target, turning his active ability completely offline once you are the last player standing.',
    counterplay: 'Always check which teammate is currently distracting before pressing Reflection so you do not teleport directly into 4 Twisteds. Target Astro or a safe Extractor near the elevator instead.',
    faqs: [
      { q: 'Does Glisten extract as fast as Vee?', a: 'Glisten matches Vee\'s 5-star base Extraction Speed, though Vee finishes machines roughly 15% faster overall because Vee has 4-star Skill Check versus Glisten\'s 2-star Skill Check.' },
      { q: 'Can Glisten teleport to the elevator?', a: 'Yes, as long as at least one teammate is standing inside the elevator and within Reflection range during Panic Mode.' },
      { q: 'What trinkets fix Glisten\'s 2-star Skill Check?', a: 'Blue Bandana (+7.5% Extraction Speed) or Wrench / Vee\'s Remote give reliable speed without shrinking Glisten\'s already narrow Skill Check zone.' },
    ],
  },
  {
    slug: 'rodger',
    name: 'Rodger',
    tier: 'A',
    role: 'Research',
    rarity: 'Normal',
    hearts: 3,
    stats: { skillCheck: 3, moveSpeed: 2, stamina: 3, stealth: 3, extraction: 4, totalPts: 15 },
    ichorCost: 1000,
    researchReq: '50% Twisted Rodger Research',
    researchPct: 50,
    masteryReq: 'None',
    abilityName: 'Detective',
    abilityDesc: 'Passive doubles all Twisted Research gained from capsules (+2% instead of +1%) and encounters (+10% instead of +5%), cutting Main Toon unlock grind in half.',
    color: '#0D99FF',
    bestTrinkets: [
      { primary: 'Pink Bow', secondary: 'Speedy Shoes', bonus: '+12.5% Run Speed & +5% Walk Speed', useCase: 'Fixes Rodger\'s 2-star Movement Speed for Floor 15+ survival' },
      { primary: 'Pink Bow', secondary: 'Magnifying Glass', bonus: 'Safe speed + 4-star Extraction farming', useCase: 'Fast Ichor + 2x Research grinding in 4-player lobbies' },
    ],
    synergyPartners: ['Goob', 'Pebble', 'Sprout'],
    summary: 'Rodger is the #1 most important progression Toon in Dandy\'s World. His Detective passive doubles every single Twisted Research capsule and encounter—cutting the 100% research grind for Pebble, Vee, Shelly, Astro, and Sprout by 50% (saving 10 to 15 hours per Main).',
    whenToSkip: 'Skip Rodger once you already own all 5 Main Toons and push Floor 25+ leaderboard runs. His 2-star Movement Speed makes escaping Twisted Pebble or Twisted Vee on open floors punishing.',
    counterplay: 'Never run Rodger without Pink Bow. Always pick up both Research Capsules on every floor (+4% per Twisted instead of +2%) and trigger 1 quick line-of-sight encounter on rare Main Twisteds for an instant +10% Research.',
    faqs: [
      { q: 'Does Rodger really double Twisted Research?', a: 'Yes. Every Research Capsule gives 2% instead of 1%, and each new Twisted encounter gives 10% instead of 5%—up to 14% per floor for a single Main Twisted.' },
      { q: 'How do you get 50% Twisted Rodger Research fast?', a: 'Look for fake Research Capsules with a subtle white line/eyelid cue in normal runs—opening them triggers Twisted Rodger for +5% encounter research immediately.' },
      { q: 'Is Rodger worth buying before Tisha or Goob?', a: 'Buy Tisha (500 Ichor) first if you want a faster starter, then buy Rodger (1,000 Ichor) immediately as your #1 priority before saving for any Main Toon.' },
    ],
  },
  {
    slug: 'tisha',
    name: 'Tisha',
    tier: 'A',
    role: 'Support',
    rarity: 'Normal',
    hearts: 3,
    stats: { skillCheck: 4, moveSpeed: 4, stamina: 2, stealth: 3, extraction: 2, totalPts: 15 },
    ichorCost: 500,
    researchReq: 'None (0% Research)',
    researchPct: 0,
    masteryReq: 'None',
    abilityName: 'Tidy Up!',
    abilityDesc: 'Active grants all nearby teammates +25% Movement Speed for 5 seconds on a 50s cooldown.',
    color: '#14AE5C',
    bestTrinkets: [
      { primary: 'Magnifying Glass', secondary: 'Water Cooler', bonus: 'Exploits 4-star Skill Check + fixes 2-star Stamina', useCase: 'Best 500-Ichor all-rounder build for Floors 1-15' },
      { primary: 'Dog Plush', secondary: 'Speedy Shoes', bonus: '+15% Walk Speed for budget distraction', useCase: 'Early-game Distractor before unlocking Goob or Pebble' },
    ],
    synergyPartners: ['Shelly', 'Vee', 'Rodger'],
    summary: 'At just 500 Ichor with 0% Research required, Tisha is the highest-value early-game unlock in Dandy\'s World. She packs 4-star Movement Speed, 4-star Skill Check, a team-wide +25% speed boost, and her 100% Mastery is required to unlock S+ Main Shelly.',
    whenToSkip: 'Skip Tisha as a primary Distractor past Floor 15—her 2-star Stamina runs dry fast during back-to-back Twisted chases unless you slot Water Cooler.',
    counterplay: 'Fire Tidy Up! right when the final machine hits 95% so slow Extractors like Rodger and Vee reach the elevator 25% faster during Panic Mode.',
    faqs: [
      { q: 'Why should new players buy Tisha first?', a: 'Tisha costs only 500 Ichor, requires 0% Research, upgrades your speed from 3 stars to 4 stars, and finishing Tisha Mastery directly unlocks Shelly\'s mastery requirement.' },
      { q: 'Can Tisha extract machines quickly?', a: 'Yes—despite 2-star base Extraction, Tisha\'s 4-star Skill Check lets her clear machines quickly once you equip Magnifying Glass or Participation Award.' },
      { q: 'Does Tidy Up! speed up Tisha herself?', a: 'Tidy Up! buffs nearby teammates by +25% Movement Speed for 5 seconds, making it clutch for elevator dashes and helping injured teammates break line-of-sight.' },
    ],
  },
  {
    slug: 'boxten',
    name: 'Boxten',
    tier: 'B',
    role: 'Extractor',
    rarity: 'Starter',
    hearts: 3,
    stats: { skillCheck: 3, moveSpeed: 3, stamina: 3, stealth: 3, extraction: 3, totalPts: 15 },
    ichorCost: 250,
    researchReq: 'None (Starter Option)',
    researchPct: 0,
    masteryReq: 'None',
    abilityName: 'Wind-Up',
    abilityDesc: 'Passive adds +6% Extraction Speed for every alive teammate in the lobby, scaling up to +48% Extraction Speed in a full 8-player run.',
    color: '#A259FF',
    bestTrinkets: [
      { primary: 'Wrench', secondary: 'Blue Bandana', bonus: 'Instant +33% machine burst + +7.5% Extraction', useCase: 'Best Day-1 starter Ichor farming build' },
      { primary: 'Magnifying Glass', secondary: 'Pink Bow', bonus: 'Faster Skill Checks + +7.5% Run Speed', useCase: 'Scaling Boxten cleanly into Floor 12+ lobbies' },
    ],
    synergyPartners: ['Tisha', 'Goob', 'Sprout'],
    summary: 'Boxten is the stronger of the two free Starter Toons for fast Ichor farming. In an 8-player public lobby, Wind-Up grants up to +48% Extraction Speed—letting a 0-Ichor starter match 4-star and 5-star Extractors on Floor 1-10 runs.',
    whenToSkip: 'Skip Boxten in solo runs where Wind-Up drops to +6% (only counting yourself) and offers zero escape utility compared to Poppy or Tisha.',
    counterplay: 'Queue into full 8-player public elevators in the lobby so Wind-Up starts at maximum +48% speed, and stick to side-room machines while faster teammates pull aggro.',
    faqs: [
      { q: 'Should new players pick Boxten or Poppy first?', a: 'Pick Boxten for 8-player public lobbies because +48% Extraction Speed farms 2x more Ichor per hour on machines. Pick Poppy only if you prefer solo runs.' },
      { q: 'How much does Boxten cost if I picked Poppy?', a: 'You can buy the other starter Toon for just 250 Ichor in Dandy\'s Shop—redeeming the active ICHOR code (50 Ichor) covers 20% of that immediately.' },
      { q: 'Does Boxten stay viable past Floor 10?', a: 'Yes, as long as 5+ teammates stay alive. Once a lobby drops below 3 players, Boxten loses most of his passive value.' },
    ],
  },
  {
    slug: 'poppy',
    name: 'Poppy',
    tier: 'B',
    role: 'Survivalist',
    rarity: 'Starter',
    hearts: 3,
    stats: { skillCheck: 3, moveSpeed: 3, stamina: 3, stealth: 3, extraction: 3, totalPts: 15 },
    ichorCost: 250,
    researchReq: 'None (Starter Option)',
    researchPct: 0,
    masteryReq: 'None',
    abilityName: 'Panic Pop',
    abilityDesc: 'Passive grants a massive +50% Movement Speed burst for 3 seconds immediately after taking damage.',
    color: '#FF7262',
    bestTrinkets: [
      { primary: 'Pink Bow', secondary: 'Wrench', bonus: '+7.5% Run Speed + instant machine progress', useCase: 'Safe solo Floor 1-8 learning runs' },
      { primary: 'Speedy Shoes', secondary: 'Thinking Cap', bonus: '+5% Speed + wider Skill Check bar', useCase: 'New players learning Skill Check timing on mobile' },
    ],
    synergyPartners: ['Boxten', 'Tisha', 'Sprout'],
    summary: 'Poppy is the forgiving Starter Survivalist built for brand-new players learning Twisted aggro ranges. Her Panic Pop passive triggers a +50% speed boost for 3 seconds whenever you get hit, preventing double-hit eliminations while you learn map layouts.',
    whenToSkip: 'Skip Poppy once you stop taking early-floor hits—unlike Boxten, Poppy provides zero Extraction Speed or team utility, slowing your Ichor per hour by 20% to 30%.',
    counterplay: 'Never waste Panic Pop running in a straight line down an open hallway. Use the 3-second +50% speed burst to wrap around 2 solid corners and break Twisted line-of-sight immediately.',
    faqs: [
      { q: 'Is Poppy required for any Main Toon unlock?', a: 'Poppy Mastery unlocks Looey progression paths and helps new players earn early milestone Ichor, though Tisha and Rodger remain faster first upgrades.' },
      { q: 'How fast is Poppy\'s Panic Pop boost?', a: 'Panic Pop adds +50% Movement Speed for 3 full seconds after losing a Heart, letting you outrun every standard Twisted to reset chase.' },
      { q: 'When should I switch off Poppy?', a: 'Switch to Tisha (500 Ichor) or Rodger (1,000 Ichor) as soon as you farm your first 500 to 1,000 Ichor—usually within 45 to 60 mins of play.' },
    ],
  },
  {
    slug: 'dandy',
    name: 'Dandy',
    tier: 'S+',
    role: 'Boss NPC',
    rarity: 'Lethal',
    hearts: 3,
    stats: { skillCheck: 5, moveSpeed: 5, stamina: 5, stealth: 5, extraction: 5, totalPts: 25 },
    ichorCost: 0,
    researchReq: '100% Twisted Dandy Research (Spawns after 3 skipped shops)',
    researchPct: 100,
    masteryReq: 'Developer / Admin Exclusive Playable (Shopkeeper NPC)',
    abilityName: 'Shopkeeper & Lethal Twisted Form',
    abilityDesc: 'Appears every even floor selling Bands, Medkits, and Soda for Tapes; skipping 3 consecutive shops transforms him into Lethal Twisted Dandy (1-shot kill).',
    color: '#14AE5C',
    bestTrinkets: [
      { primary: 'Dandy Plush (Reward)', secondary: 'Dog Plush', bonus: '50% discount on every Dandy Shop item', useCase: 'Unlocked at 100% Twisted Dandy Research — S-tier for Sprout' },
      { primary: 'Pink Bow', secondary: 'Speedy Shoes', bonus: 'Mandatory escape speed during Dandy Runs', useCase: 'Surviving Twisted Dandy\'s 1-shot Lethal swings on Floor 6+' },
    ],
    synergyPartners: ['Pebble', 'Astro', 'Rodger'],
    summary: 'Dandy is the iconic mascot, Shopkeeper NPC, and Lethal Boss of Dandy\'s World. While playable Dandy (25 total star pts) is strictly Developer/Admin exclusive, triggering a "Dandy Run" by skipping 3 consecutive shops is mandatory to unlock Astro and earn the 50%-off Dandy Plush Trinket.',
    whenToSkip: 'Skip triggering Twisted Dandy in random public lobbies without a warning—Twisted Dandy deals lethal 1-shot damage through all 3 Hearts and hears every completed machine across the map.',
    counterplay: 'During a Dandy Run, never buy a single Tape item from Floor 2, 4, or 6. Once Twisted Dandy spawns, stay off machines near his patrol route; whenever a machine finishes, immediately rotate away because Twisted Dandy sprints straight to completed machines.',
    faqs: [
      { q: 'Can normal players unlock playable Dandy?', a: 'No. Playable Dandy (all 5-star stats, 25 total pts) is developer-only. Normal players interact with Dandy as the Shopkeeper and farm Twisted Dandy for 100% Research and the Dandy Plush Trinket.' },
      { q: 'How many shops must you skip to spawn Twisted Dandy?', a: 'Skip buying any item from Dandy\'s Shop for 3 consecutive even floors (e.g., Floors 2, 4, and 6). Listen for the distorted music box cue indicating he is enraged.' },
      { q: 'What does Dandy Plush do at 100% Research?', a: 'Dandy Plush cuts all Dandy Shop Tape prices by 50%, letting Sprout and endurance squads buy Bandages and Medkits at half cost every even floor.' },
    ],
  },
];

export const DW_GUIDES: DwGuide[] = [
  {
    slug: 'how-to-redeem-codes',
    title: "How to Redeem Dandy's World Codes (2026)",
    shortTitle: "How to Redeem Dandy's World Codes",
    metaDesc: "Step-by-step 2026 guide to redeeming active Dandy's World Roblox codes for free Ichor, fixing invalid code errors, and tracking seasonal drops.",
    category: 'Codes',
    readMins: 3,
    updated: '2026-04-18',
    accent: '#0D99FF',
    quickAnswer:
      "Launch Dandy's World on roblox.com, click the blue USE CODE button on the left side of the lobby screen, type ICHOR in all caps, and press USE to claim 50 free Ichor instantly.",
    tableHeaders: ['Code', 'Status (2026)', 'Reward', 'Notes'],
    tableRows: [
      ['ICHOR', 'Active (100% working)', '50 Ichor', 'Permanent starter code, 1x per account'],
      ['FESTIVEGIFT', 'Seasonal Active', '150 Ornaments / Ichor', 'Active during winter event rotations'],
      ['SPOOKYTIME', 'Seasonal Active', '100 Ichor', 'Active during autumn event rotations'],
      ['HUNDREDMILLION', 'Expired', '150 Ichor', '100M visits milestone ended'],
      ['FIFTYMILLION', 'Expired', '150 Ichor', '50M visits milestone ended'],
    ],
    keyTakeaways: [
      'Always enter codes in exact UPPERCASE with zero trailing spaces — Roblox text boxes reject trailing spaces as invalid.',
      'You can only redeem codes inside the main Lobby (never inside the elevator or mid-floor run).',
      'New BlushCrunch Studio codes drop within 24 hours of major milestone patches or 7-day seasonal events.',
      'Combine the 50 free Ichor from ICHOR with 25 mins of 8-player Boxten runs to unlock Tisha (500 Ichor) on Day 1.',
    ],
    sections: [
      {
        heading: '4-Step Lobby Redemption Walkthrough',
        body: "Open Dandy's World on roblox.com and wait until your Toon loads into the main Gardenview lobby. Look at the left-hand icon stack and click the ticket button labeled USE CODE. Paste or type ICHOR in capital letters (never add spaces after the final letter) and click USE. Your Ichor counter at the bottom-left updates immediately with +50 Ichor.",
      },
      {
        heading: 'Why a Dandy\'s World Code Says Invalid or Expired',
        body: 'In 90% of cases, an Invalid Code error happens for one of three reasons: (1) a milestone code like HUNDREDMILLION or FIFTYMILLION was retired after its 14-day window, (2) mobile keyboards auto-inserted a trailing space after pasting, or (3) you are on an outdated private server instance created before a patch rolled out. Rejoin a fresh public server and re-test.',
      },
      {
        heading: 'How to Track Future 2026 Code Drops Without Getting Scammed',
        body: 'BlushCrunch Studio never asks for your Roblox password or external Robux generator links to claim Ichor codes. Every legitimate code is free, works inside the official roblox.com experience, and grants 50 to 150 Ichor or seasonal currency. Bookmark our live Codes Vault to verify Active vs Expired status in 5 seconds.',
      },
    ],
    copySnippetLabel: 'Copy Active Codes Bundle',
    copySnippet: 'ICHOR\nFESTIVEGIFT\nSPOOKYTIME',
    whenToSkip:
      'Skip third-party "unlimited Ichor generator" videos or browser extensions—none of them work and they risk your Roblox account. After redeeming active codes (50 to 300 Ichor total), 30 mins of Floor 10+ machine extraction earns 3x more Ichor than waiting for milestone drops.',
    faqs: [
      { q: 'Where is the USE CODE button in Dandy\'s World?', a: 'It sits on the left side of the main Gardenview lobby HUD, directly below the Shop and Inventory buttons. It disappears once you step into an elevator.' },
      { q: 'Are Dandy\'s World codes case-sensitive?', a: 'Yes, always input codes in ALL CAPS (like ICHOR) and remove any accidental spaces before or after the word.' },
      { q: 'How often do new Dandy\'s World codes release in 2026?', a: 'BlushCrunch Studio typically releases 1 to 2 codes per major holiday update or 50M-visit milestone, usually valid for 7 to 30 days.' },
    ],
  },
  {
    slug: 'fastest-ichor-farming',
    title: 'Fastest Ichor Farming Route (2026)',
    shortTitle: 'Fastest Ichor Farming Route',
    metaDesc: "Farm 800-1,200 Ichor per hour in Dandy's World (2026). Compare solo vs 8-player runs, best Extractor Trinkets, and exact Ichor-per-floor math.",
    category: 'Ichor',
    readMins: 4,
    updated: '2026-04-18',
    accent: '#14AE5C',
    quickAnswer:
      'Queue an 8-player lobby with Vee, Shelly, or Boxten running Magnifying Glass + Participation Award, extract 3+ machines per floor, grab every Research Capsule, and push to Floor 15+ to average 900 to 1,200 Ichor per hour.',
    tableHeaders: ['Farming Method', 'Avg Ichor / Hour', 'Best Toon', 'Floor Target'],
    tableRows: [
      ['4-Toon Coordinated Squad', '1,000 - 1,250 Ichor/hr', 'Vee / Shelly', 'Floor 18 - 25 (40 mins)'],
      ['8-Player Public Extractor', '750 - 950 Ichor/hr', 'Boxten / Glisten', 'Floor 12 - 18 (35 mins)'],
      ['Rodger Hybrid Research Farm', '650 - 800 Ichor/hr', 'Rodger', 'Floor 10 - 15 (30 mins)'],
      ['Solo Beginner Loop', '400 - 550 Ichor/hr', 'Tisha / Poppy', 'Floor 6 - 10 (25 mins)'],
    ],
    keyTakeaways: [
      'Every completed machine pays 10 Ichor (plus +5 Ichor per floor cleared and +2 Ichor per Research Capsule picked up).',
      'Using active abilities pays +5 Ichor per floor (capped once per floor), so pop Tisha, Shelly, or Vee skills every single floor.',
      'Reaching Floor 15+ scales machine count from 4 to 8+ per floor, boosting Ichor per minute by 45% compared to resetting at Floor 5.',
      'Never spend Ichor on cosmetic skins before unlocking Tisha (500 Ichor), Rodger (1,000 Ichor), and your first S+ Main Toon.',
    ],
    sections: [
      {
        heading: 'Exact Ichor Payout Math Per Floor',
        body: 'Understanding the exact payout formula lets you double your hourly Ichor rate without playing extra hours. You earn +10 Ichor per machine you finish, +5 Ichor for surviving to the next floor, +5 Ichor for using an active ability on that floor, and +2 Ichor for each Research Capsule collected. In a 35-minute Floor 15 run where you finish 28 machines, clear 15 floors, trigger 15 abilities, and grab 20 capsules, you bank roughly 470 Ichor per run.',
      },
      {
        heading: 'Best Early, Mid, and Endgame Farming Builds',
        body: 'On Day 1 (0 Ichor), pick Boxten in full 8-player lobbies for up to +48% passive Extraction Speed and equip Wrench + Blue Bandana. At 500 Ichor, unlock Tisha for 4-star Speed + Skill Check. At 1,000 Ichor, switch to Rodger (Pink Bow + Magnifying Glass) so every hour simultaneously farms 700 Ichor AND 2x Main Twisted Research. Once you unlock Vee or Shelly, equip Magnifying Glass + Participation Award for sub-20 second machines.',
      },
      {
        heading: 'Why Resetting at Floor 5 Kills Your Ichor Per Hour',
        body: 'Lobby matchmaking, elevator countdowns, and Floors 1 to 3 (only 4 machines total) eat 25% to 35% of your total session time. Pushing a single healthy run from Floor 1 to Floor 18 keeps you inside high-machine floors (6 to 9 machines per floor) with zero lobby downtime.',
      },
    ],
    copySnippetLabel: 'Copy Ichor Farm Loadout',
    copySnippet: 'Toon: Vee / Shelly / Boxten | Trinkets: Magnifying Glass + Participation Award | Target: Floor 15+ (900+ Ichor/hr)',
    whenToSkip:
      'Skip pure Ichor speed-farming if your Main Twisted Research sits below 60%. Switching to Rodger lowers raw Ichor/hr by ~15% but saves 10+ hours of total Main Toon unlock time by doubling every research drop.',
    faqs: [
      { q: 'How long does it take to farm 4,500 Ichor for Vee?', a: 'At 900 Ichor per hour in coordinated Floor 15+ runs, 4,500 Ichor takes roughly 5 hours (about 8 to 10 runs of 35 mins each).' },
      { q: 'Do Distractors earn less Ichor than Extractors?', a: 'Yes, typically 30% to 40% less because Distractors rarely finish machines. Swap roles every 2 runs or run Vee\'s Remote on Pebble/Goob to grab 1 free machine (+10 Ichor) per floor.' },
      { q: 'Does buying from Dandy\'s Shop cost Ichor?', a: 'No. Dandy\'s in-run elevator shop uses Tapes collected during that run, never your permanent Ichor balance.' },
    ],
  },
  {
    slug: 'twisted-research-guide',
    title: 'Twisted Research Farming Guide (2026)',
    shortTitle: 'Twisted Research Guide',
    metaDesc: "Hit 100% Main Twisted Research 2x faster in Dandy's World (2026). Rodger passive math, capsule spawn rules, and Floor 5+ Main spawn rates.",
    category: 'Research',
    readMins: 4,
    updated: '2026-04-18',
    accent: '#A259FF',
    quickAnswer:
      'Equip Rodger (Detective passive = 2x Research) with Pink Bow + Speedy Shoes and push past Floor 5 (where Main Twisteds unlock at 4% to 20% spawn chance). Grab both capsules (+4%) and trigger 1 line-of-sight encounter (+10%) for 14% Research per floor.',
    tableHeaders: ['Research Source', 'Normal Toon', 'With Rodger (2x)', 'Encounters to 100%'],
    tableRows: [
      ['1x Line-of-Sight Encounter', '+5% Research', '+10% Research', '10 floors (vs 20)'],
      ['2x Floor Capsules + Encounter', '+7% Research', '+14% Research', '8 floors (vs 15)'],
      ['Capsules Only (No Aggro)', '+2% Research', '+4% Research', '25 floors (vs 50)'],
      ['Twisted Rodger Fake Capsule', '+5% Encounter', '+10% Encounter', '5 floors for 50%'],
    ],
    keyTakeaways: [
      'Main Twisteds (Pebble, Vee, Shelly, Astro, Sprout) CANNOT spawn on Floors 1-4; they begin appearing on Floor 5+.',
      'Rodger cuts total Main Toon research time by exactly 50%—requiring only 8 full floor encounters instead of 15.',
      'You must let a Twisted actually spot you (red eye indicator + chase cue) once per floor to claim the +10% encounter bonus.',
      'Reaching 100% Research on any Twisted permanently unlocks its matching Trinket (like Vee\'s Remote or Dog Plush).',
    ],
    sections: [
      {
        heading: 'How Main Twisted Spawn Rates Scale by Floor',
        body: 'Main Twisteds never appear on Floors 1 through 4. Starting on Floor 5, the base Main Twisted spawn chance unlocks at roughly 4% per floor and scales upward every 5 floors, reaching 12% to 20% on Floors 15 to 25+. That is why dying on Floor 4 yields 0% Main Research—always build Rodger for Floor 15+ survival.',
      },
      {
        heading: 'The Safe 14% Rodger Loop',
        body: 'When a Main Twisted spawns on your floor, let your Pebble or Goob Distractor gather aggro first. Sweep the map edges to pick up both Research Capsules (+4% with Rodger). Next, step into the Distractor\'s room near a safe corner just long enough for the Main Twisted\'s red alert icon to pop (+10% encounter bonus), then immediately break line-of-sight with Pink Bow.',
      },
      {
        heading: 'Priority Order for 100% Research Trinkets',
        body: 'Prioritize 100% Twisted Toodles (Dog Plush, +10% Walk Speed) and 100% Twisted Vee (Vee\'s Remote, instant 100% machine clear once per floor) before chasing cosmetic or niche trinkets. Both trinkets remain best-in-slot across 90% of 2026 endgame builds.',
      },
    ],
    copySnippetLabel: 'Copy Rodger 2x Research Checklist',
    copySnippet: 'Toon: Rodger (2x) | Trinkets: Pink Bow + Speedy Shoes | Rule: 2 Capsules (+4%) + 1 Alert (+10%) = 14%/floor | Floor 5+ Main spawns',
    whenToSkip:
      'Skip chasing the +10% encounter alert if you are on 1 Heart during a Blackout floor against Twisted Pebble or Twisted Dandy. Losing a Floor 16 run costs far more Research than taking +4% from capsules and surviving to Floor 17.',
    faqs: [
      { q: 'Can you get Research from the same Twisted twice on one floor?', a: 'No. The encounter bonus (+5% normal, +10% Rodger) triggers strictly once per floor per Twisted type, though every Research Capsule on the floor still counts.' },
      { q: 'Does Rodger double Research for teammates?', a: 'No. Detective only applies to Rodger himself, so every player grinding Main Toons should run Rodger personally.' },
      { q: 'What is the fastest way to get 50% Twisted Rodger Research?', a: 'Spot fake capsules (they have a faint white eye line and slightly different floor placement) and open them when at 3 Hearts to bank +5% per floor.' },
    ],
  },
  {
    slug: 'best-trinket-combos',
    title: "Best Trinket Combos in Dandy's World",
    shortTitle: 'Best Trinket Combos by Role',
    metaDesc: "2026 Dandy's World best Trinket combos for Distractors, Extractors, Supports, and Rodger Research runs—with exact % speed and Skill Check math.",
    category: 'Builds',
    readMins: 4,
    updated: '2026-04-18',
    accent: '#FF7262',
    quickAnswer:
      'Distractors run Dog Plush + Speedy Shoes (+15% Walk Speed); Extractors run Magnifying Glass + Participation Award (2x machine speed); Supports run Vee\'s Remote + Pink Bow for 1 instant machine per floor.',
    tableHeaders: ['Role', 'Trinket Slot 1', 'Trinket Slot 2', 'Exact Stat Gain'],
    tableRows: [
      ['Distractor (Pebble/Goob)', 'Dog Plush', 'Speedy Shoes', '+15% Walk Speed, +5% Run Speed'],
      ['Extractor (Vee/Shelly)', 'Magnifying Glass', 'Participation Award', '+33% Skill Check Value, +25% Chance'],
      ['Support (Astro/Sprout)', "Vee's Remote", 'Pink Bow', '1x Instant 100% Machine + +7.5% Run Speed'],
      ['Research Farm (Rodger)', 'Pink Bow', 'Speedy Shoes', '+12.5% Run Speed, +5% Walk Speed'],
      ['Starter (Boxten/Tisha)', 'Wrench', 'Blue Bandana', '+33% First Machine + +7.5% Extraction'],
    ],
    keyTakeaways: [
      'Dog Plush (+10% Walk Speed) is mandatory for every Distractor because walking while kiting saves 100% of your Stamina for emergencies.',
      'Magnifying Glass + Participation Award is the #1 DPS combo for 4-star and 5-star Skill Check Toons (Shelly, Vee, Tisha).',
      'Vee\'s Remote removes the single most dangerous center-map machine on every floor in 1 second flat.',
      'Avoid Coin Purse and Fancy Purse on Floor 20+ endurance runs—their one-time Floor 1 Tape bonus becomes a dead slot after 5 mins.',
    ],
    sections: [
      {
        heading: 'Distractor Speed Math: Why Walk Speed Beats Run Speed',
        body: 'In Dandy\'s World, holding Shift drains Stamina continuously, leaving you stranded if Twisted Pebble or Twisted Vee enters your loop. Stacking Dog Plush (+10% Walk Speed) with Speedy Shoes (+5% Walk & Run Speed) pushes Pebble\'s walk speed high enough to kite every normal Twisted with zero Stamina drain.',
      },
      {
        heading: 'Extractor Skill Check Stacking (Magnifying Glass + Participation Award)',
        body: 'Magnifying Glass increases Skill Check completion value while shrinking the gold bar by 33%. Pairing it with Participation Award (+25% Skill Check frequency) lets Shelly (5-star Skill Check) and Vee (4-star Skill Check) chain 4 to 5 gold hits per machine, cutting clear time from 35 seconds down to 16 seconds.',
      },
      {
        heading: 'Trinkets to Stop Using Past Floor 10',
        body: 'Fancy Purse, Fishing Rod, and Coin Purse feel helpful on Floor 1, yet they provide 0% combat, speed, or extraction value across Floors 2 through 30. Replace one-time trinkets with permanent scaling slots like Pink Bow, Speedy Shoes, or Vee\'s Remote as soon as you unlock them.',
      },
    ],
    copySnippetLabel: 'Copy Top 3 Role Builds',
    copySnippet: 'Distractor: Dog Plush + Speedy Shoes | Extractor: Magnifying Glass + Participation Award | Support: Vee Remote + Pink Bow',
    whenToSkip:
      'Skip Magnifying Glass on 1-star or 2-star Skill Check Toons (like Astro, Sprout, or Glisten) if your ping exceeds 120ms—missing a shrunk Skill Check loses 10% machine progress and alerts every Twisted within 40 studs.',
    faqs: [
      { q: 'How do you unlock Vee\'s Remote?', a: 'Reach 100% Twisted Vee Research. Running Rodger on Floor 10+ lobbies lets you finish 100% Twisted Vee Research in 8 full encounters.' },
      { q: 'Does Pink Bow stack with Speedy Shoes?', a: 'Yes. Pink Bow adds +7.5% Run Speed and Speedy Shoes adds +5% to both Walk and Run Speed, giving slow Toons like Rodger a +12.5% sprint boost.' },
      { q: 'What is the best starter trinket combo under 500 Ichor?', a: 'Wrench (instant +33% progress on your first machine each floor) paired with Pink Bow or Speedy Shoes gives the cleanest early-game progression.' },
    ],
  },
  {
    slug: 'floor-20-survival-guide',
    title: 'Floor 20+ Survival & Distractor Guide',
    shortTitle: 'Floor 20+ Survival Guide',
    metaDesc: "Survive Floor 20+ in Dandy's World (2026) with the 1-Distractor 2-Extractor 1-Support comp, blackout rules, and Panic Mode elevator timing.",
    category: 'Survival',
    readMins: 4,
    updated: '2026-04-18',
    accent: '#0D99FF',
    quickAnswer:
      'Run the meta 4-Toon core (Pebble + Vee + Shelly + Astro/Sprout), clear risky center machines first using Vee\'s Remote, keep Stamina above 50% before Panic Mode, and rotate to the elevator with 15 seconds remaining.',
    tableHeaders: ['Floor Band', 'Twisteds Active', 'Machines', 'Key Survival Rule'],
    tableRows: [
      ['Floors 1 - 5', '2 Twisteds', '4 - 5', 'Save Tapes for Sprout & Dandy Medkits'],
      ['Floors 6 - 14', '3 - 4 Twisteds', '5 - 7', 'Assign 1 dedicated Distractor near open island'],
      ['Floors 15 - 19', '4 - 5 Twisteds', '7 - 9', 'Use Mic Check immediately on Blackouts'],
      ['Floors 20 - 30+', '5 - 6 Twisteds (Mains)', '9 - 12', 'Astro Nap Time + Vee Remote on center machines'],
    ],
    keyTakeaways: [
      'A balanced 4-player lobby (1 Distractor, 2 Extractors, 1 Support) clears Floor 20 in ~45 mins with 85%+ survival consistency.',
      'Always clear the most exposed center-room machines first while Twisteds are neatly grouped on your Distractor.',
      'During Blackout floors, stick to wall perimeters and wait for Vee\'s Mic Check highlight before crossing open hallways.',
      'Distractors should lead Twisteds to the opposite side of the elevator at 95% final machine progress, then sprint in at 10 seconds left.',
    ],
    sections: [
      {
        heading: 'The Optimal 4-Player Lobby Composition',
        body: 'Random 8-player lobbies frequently wipe on Floor 12 because low-Stealth Extractors accidentally steal aggro from the Distractor. A tight 4-Toon core—Pebble (Distractor), Vee (Extractor + Vision), Shelly (Extractor + +75% Inspiration buff), and Astro or Sprout (Stamina/Heart Support)—eliminates aggro collisions and scales cleanly past Floor 25.',
      },
      {
        heading: 'Blackout Floor Protocol',
        body: 'Blackouts slash visibility by 75% and cause 60% of Floor 15+ wipes. The instant a Blackout loads, Vee triggers Mic Check to mark every Twisted for 5 seconds. Extractors hug outer walls to check machine spawns while Pebble establishes a wide, obstacle-free loop away from the elevator.',
      },
      {
        heading: 'Panic Mode Elevator Timing (Last 25 Seconds)',
        body: 'Never finish the final machine while a slow teammate is stranded across the map. Call "95% — Get to Ele" in chat, let Astro or Sprout position near the doors, pop the final 5%, and hold a 50%+ Stamina reserve for the final sprint.',
      },
    ],
    copySnippetLabel: 'Copy Floor 20+ Meta Squad',
    copySnippet: 'Floor 20+ Meta: Pebble (Dog Plush + Speedy Shoes) + Vee (Mag Glass + Part Award) + Shelly (Mag Glass + Vee Remote) + Astro (Vee Remote + Pink Bow)',
    whenToSkip:
      'Skip pushing past Floor 20 if your only goal is fast Ichor per hour in a public lobby—if 4+ teammates die before Floor 12, resetting after Floor 15 often yields 20% higher Ichor/hr than slowly soloing 10-machine floors.',
    faqs: [
      { q: 'What is the best 4-Toon team for Floor 20+ in 2026?', a: 'Pebble (Distractor), Vee (Extractor), Shelly (Extractor/Buffer), and Astro (Stamina Support) or Sprout (Healer) is the highest win-rate 4-player comp.' },
      { q: 'How long does it take to reach Floor 20?', a: 'A coordinated 4-player squad reaches Floor 20 in 40 to 50 mins; public lobbies average 55 to 70 mins.' },
      { q: 'How do you handle Twisted Pebble on Floor 20?', a: 'Keep Twisted Pebble exclusively on a Dog Plush + Clown Horn/Speedy Shoes Pebble distractor, use Astro\'s Nap Time on cooldown, and avoid open hallways until Panic Mode.' },
    ],
  },
];

export function getToonBySlug(slug: string): DwToon | undefined {
  return DW_TOONS.find((t) => t.slug === slug);
}

export function getGuideBySlug(slug: string): DwGuide | undefined {
  return DW_GUIDES.find((g) => g.slug === slug);
}

export function calculateIchorGrind(params: {
  targetIchor: number;
  currentIchor: number;
  ichorPerRun?: number;
  minsPerRun?: number;
  hasRodger?: boolean;
  currentResearchPct?: number;
}) {
  const remainingIchor = Math.max(0, Math.round(params.targetIchor - params.currentIchor));
  const ichorPerRun = Math.max(50, Math.min(1200, Math.round(params.ichorPerRun || 420)));
  const minsPerRun = Math.max(10, Math.min(90, Math.round(params.minsPerRun || 30)));
  const runsNeeded = remainingIchor === 0 ? 0 : Math.ceil(remainingIchor / ichorPerRun);
  const totalMins = runsNeeded * minsPerRun;
  const totalHours = Number((totalMins / 60).toFixed(1));
  const researchRemaining = Math.max(0, 100 - Math.min(100, Math.max(0, params.currentResearchPct || 0)));
  const researchPerEncounter = params.hasRodger ? 14 : 7;
  const encountersNeeded = researchRemaining === 0 ? 0 : Math.ceil(researchRemaining / researchPerEncounter);
  return {
    remainingIchor,
    ichorPerRun,
    minsPerRun,
    runsNeeded,
    totalMins,
    totalHours,
    researchRemaining,
    researchPerEncounter,
    encountersNeeded,
  };
}
