// Editable content for the "20 Million Women Voters Drive" campaign page.
// The page keeps its custom layout; every text, list and image on it comes
// from this structure, which admins edit in the dashboard (News & Blog tab).
//
// Images are either "asset:<key>" (photos bundled with the site) or an
// https:// URL (uploaded through the media library).

import { AS_SEEN_ON, WOMEN_VOTERS_PHOTOS, WOMEN_VOTERS_SPEAKERS } from "./news";

export const CAMPAIGN_SLUG = "20-million-women-voters-drive";
export const CAMPAIGN_CONTENT_KEY = `campaign:${CAMPAIGN_SLUG}`;

const SPEAKER_KEYS = ["spOriaran", "spUdensi", "spSolomons", "spEmedolibe", "spBukar"] as const;

/** Bundled photos that can be referenced as "asset:<key>". */
export const CAMPAIGN_ASSETS: Record<string, string> = {
  ...WOMEN_VOTERS_PHOTOS,
  ...Object.fromEntries(SPEAKER_KEYS.map((k, i) => [k, WOMEN_VOTERS_SPEAKERS[i].img])),
};

export function resolveImage(ref: string | undefined | null): string {
  if (!ref) return "";
  if (ref.startsWith("asset:")) return CAMPAIGN_ASSETS[ref.slice(6)] ?? "";
  return ref;
}

export const ACTIVITY_ICONS = [
  "handshake", "users", "tv", "shirt", "smartphone", "messages", "shopping-bag", "music", "id-card", "megaphone", "radio", "heart", "calendar", "map-pin",
] as const;
export type ActivityIcon = (typeof ACTIVITY_ICONS)[number];

export type CampaignMedia =
  | { kind: "youtube"; outlet: string; title: string; youtubeId: string }
  | { kind: "video"; outlet: string; title: string; src: string; poster: string }
  | { kind: "audio"; outlet: string; title: string; src: string; link: string };

export type SectionHeading = { kicker: string; title: string };

export type CampaignContent = {
  listing: { title: string; category: string; date: string; location: string; excerpt: string; image: string };
  seo: { title: string; description: string };
  hero: { badge: string; title: string; intro: string; location: string; dates: string; image: string; imageAlt: string; taglines: string[] };
  asSeenOn: string[];
  stats: { value: string; label: string }[];
  storyHtml: string;
  sideImage: { src: string; alt: string };
  objectives: string[];
  coverage: { text: string; zones: string[] };
  speakersHeading: SectionHeading;
  speakers: { name: string; role: string; image: string }[];
  mediaHeading: SectionHeading;
  mediaLink: { label: string; url: string };
  media: CampaignMedia[];
  activitiesHeading: SectionHeading;
  activities: { icon: ActivityIcon; title: string; text: string }[];
  galleryHeading: SectionHeading;
  gallery: { src: string; alt: string; tall: boolean }[];
  impact: { kicker: string; title: string; highlight: string; items: string[] };
  cta: { title: string; text: string };
};

const MEDIA_BASE = "/media/20m-women";

export const DEFAULT_CAMPAIGN: CampaignContent = {
  listing: {
    title: "Pan African Women Projects unveils the ‘20 Million Women Voters Drive’ ahead of Nigeria’s 2027 General Elections",
    category: "Nigeria 2027 · Democracy",
    date: "November 2026",
    location: "Abuja, Nigeria",
    excerpt:
      "A nationwide campaign to mobilise, educate and empower 20 million Nigerian women to collect their PVCs and vote — across all 36 states, the FCT, 774 LGAs and over 8,800 wards.",
    image: "asset:groupOnStage",
  },
  seo: {
    title: "20 Million Women Voters Drive — Nigeria 2027 | Pan African Women Projects",
    description:
      "Pan African Women Projects unveils the ‘20 Million Women Voters Drive’ to mobilise, educate and empower 20 million Nigerian women to collect their PVCs and vote in the 2027 General Elections.",
  },
  hero: {
    badge: "Nigeria 2027 General Elections",
    title: "20 Million Women Voters Drive",
    intro:
      "Pan African Women Projects has launched a nationwide campaign to mobilise, educate and empower 20 million Nigerian women to collect their PVCs and vote in the 2027 General Elections.",
    location: "Abuja, Nigeria",
    dates: "Campaign: November 2026 – February 2027",
    image: "asset:groupOnStage",
    imageAlt: "Pan African Women Projects leaders on stage at the unveiling of the 20 Million Women Voters Drive in Abuja",
    taglines: ["Our Voice", "Our Vote", "Our Future"],
  },
  asSeenOn: [...AS_SEEN_ON],
  stats: [
    { value: "20M", label: "Women voters targeted" },
    { value: "36 + FCT", label: "States covered" },
    { value: "774", label: "Local Government Areas" },
    { value: "8,800+", label: "Wards reached" },
  ],
  storyHtml: [
    `<p>In Abuja, Pan African Women Projects (PAWP) unveiled its flagship civic campaign for the 2027 General Elections: the <strong>20 Million Women Voters Drive</strong>.</p>`,
    `<p>The campaign runs from November 2026 to February 2027 under the theme <em>“Our Voice, Our Vote, Our Future.”</em> It aims to ensure that Nigerian women not only register, but collect their Permanent Voter Cards (PVCs), turn out on election day and help shape a more inclusive democracy.</p>`,
    `<p>Speaking at the unveiling, PAWP's Head of Mission, <strong>Dr. (Mrs.) Eno Ben Udensi</strong>, noted that women made up 47.5 per cent of registered voters in 2023 but turned out in comparatively low numbers. That gap is what the campaign sets out to close. PAWP will mobilise at the grassroots in all 36 states and the FCT, with women champions in every ward. The organisation stressed that the drive is strictly non-partisan.</p>`,
    `<p>The keynote address was delivered by <strong>Chief Dr. (Mrs.) Rose Oriaran</strong>, Secretary of the Independent National Electoral Commission (INEC). She encouraged women to make informed choices at the polls and commended the initiative for putting women at the centre of voter mobilisation.</p>`,
    `<blockquote><p>To mobilise, educate and empower 20 million Nigerian women to collect their PVCs, participate and vote — ensuring greater female representation and inclusive democracy.</p><p>The campaign goal</p></blockquote>`,
    `<p>The launch drew women leaders, civil society organisations, the National Council of Women Societies (NCWS), market women and community mobilisers from across the country. A cultural troupe set the tone, and participants wore the campaign's green “Your Vote Will Count” caps and T-shirts. National broadcasters covered the event, including NTA, Arise News, TVC News, AIT and Radio Nigeria.</p>`,
  ].join(""),
  sideImage: { src: "asset:podium", alt: "Guests at the unveiling ceremony" },
  objectives: [
    "Mobilise 20 million women to collect their Permanent Voter Cards (PVCs) nationwide.",
    "Increase awareness of civic rights, the voting process and the participation of women.",
    "Promote gender-inclusive political engagement and leadership.",
    "Foster collaboration between government, civil society and communities.",
  ],
  coverage: {
    text: "Nationwide: all 36 states and the FCT, across the six geopolitical zones.",
    zones: ["North West", "North East", "North Central", "South West", "South East", "South South"],
  },
  speakersHeading: { kicker: "At the unveiling", title: "Voices on the podium" },
  speakers: WOMEN_VOTERS_SPEAKERS.map((s, i) => ({ name: s.name, role: s.role, image: `asset:${SPEAKER_KEYS[i]}` })),
  mediaHeading: { kicker: "In the news", title: "Watch & listen to the coverage" },
  mediaLink: {
    label: "Read on Radio Nigeria",
    url: "https://radionigeria.gov.ng/2026/11/04/2027-group-mobilises-women-for-increased-electoral-participation/",
  },
  media: [
    { kind: "video", outlet: "NTA News", title: "2027 General Election: Nigerian women mobilise for participation", src: `${MEDIA_BASE}/nta.mp4`, poster: `${MEDIA_BASE}/nta.jpg` },
    { kind: "video", outlet: "Arise News", title: "20 Million Women Voters Drive unveiled in Abuja", src: `${MEDIA_BASE}/arise.mp4`, poster: `${MEDIA_BASE}/arise.jpg` },
    { kind: "youtube", outlet: "TVC News", title: "PAWP launches 20 Million Women to increase female participation in electoral process", youtubeId: "yzeor3zbCiE" },
    { kind: "youtube", outlet: "Channel Network Afrique", title: "2027: INEC urges women to drive 20 million voter mobilisation", youtubeId: "ezPpQUfkl5c" },
    { kind: "video", outlet: "AIT News Hour", title: "2027 election: women group seeks greater women participation", src: `${MEDIA_BASE}/ait.mp4`, poster: `${MEDIA_BASE}/ait.jpg` },
    { kind: "video", outlet: "News Blitz", title: "20 Million Women Voters Drive on News Blitz", src: `${MEDIA_BASE}/news-blitz.mp4`, poster: `${MEDIA_BASE}/news-blitz.jpg` },
    {
      kind: "audio",
      outlet: "Radio Nigeria",
      title: "2027: Group mobilises women for increased electoral participation",
      src: `${MEDIA_BASE}/radio-nigeria.mp3`,
      link: "https://radionigeria.gov.ng/2026/11/04/2027-group-mobilises-women-for-increased-electoral-participation/",
    },
  ],
  activitiesHeading: { kicker: "How we will reach 20 million women", title: "Key activities" },
  activities: [
    { icon: "handshake", title: "Stakeholder engagement", text: "Consultations with traditional rulers, market women leaders and faith leaders." },
    { icon: "users", title: "Campaign & outreach drives", text: "Grassroots drives in all 774 LGAs and over 8,800 wards." },
    { icon: "tv", title: "Publicity & media", text: "Sustained coverage on television, radio and in newspapers." },
    { icon: "shirt", title: "Branding & visibility", text: "Ankara, wrappers, billboards and vehicle branding." },
    { icon: "smartphone", title: "Social media advocacy", text: "Facebook, X, TikTok and Instagram, with influencers in local languages." },
    { icon: "messages", title: "Townhalls & dialogues", text: "Community conversations on women's political participation." },
    { icon: "shopping-bag", title: "Merchandising", text: "Distribution of campaign T-shirts, caps and bags." },
    { icon: "music", title: "Community events", text: "Musicians, comedians and cultural troupes carrying the message." },
    { icon: "id-card", title: "Voter education (PVC drive)", text: "Sensitisation on collecting PVCs and how to vote." },
  ],
  galleryHeading: { kicker: "Photo gallery", title: "Scenes from the unveiling" },
  gallery: [
    { src: "asset:groupOnStage", alt: "Pan African Women Projects leaders on stage at the unveiling of the 20 Million Women Voters Drive", tall: false },
    { src: "asset:crowd", alt: "Women in campaign T-shirts and caps seated at the unveiling", tall: false },
    { src: "asset:stageAddress", alt: "Address from the stage beneath the green and white balloon arch", tall: false },
    { src: "asset:podium", alt: "Guests in conversation at the unveiling ceremony", tall: false },
    { src: "asset:dignitary", alt: "A dignitary seated among campaign supporters", tall: true },
    { src: "asset:capsAudience", alt: "Women wearing 'Your Vote Will Count' caps", tall: false },
    { src: "asset:delegates", alt: "Delegates in the audience", tall: false },
    { src: "asset:culturalTroupe", alt: "Cultural troupe performance at the event", tall: true },
    { src: "asset:rowOfWomen", alt: "Supporters in Ankara and campaign caps listening to speakers", tall: false },
    { src: "asset:pvcBanner", alt: "Campaign team at the 'Collect Your PVC' banner", tall: false },
    { src: "asset:audience", alt: "Speaker at the podium in front of the 'Turn Out and Vote in 2027' banner", tall: false },
  ],
  impact: {
    kicker: "Expected impact",
    title: "A stronger democracy,",
    highlight: "with women at its centre.",
    items: [
      "Increased women voter turnout nationwide.",
      "Stronger policy representation for women in governance.",
      "Greater civic knowledge and an empowered electorate.",
      "Sustained momentum for gender equity in Nigeria's democratic system.",
    ],
  },
  cta: {
    title: "Have you collected your PVC?",
    text: "Join the movement: volunteer as a ward champion, partner with us, or support the drive in your community.",
  },
};

/** Saved content over the defaults, so newly added fields always have a value. */
export function withDefaults(saved: Partial<CampaignContent> | null | undefined): CampaignContent {
  if (!saved || typeof saved !== "object") return DEFAULT_CAMPAIGN;
  const out = { ...DEFAULT_CAMPAIGN } as Record<string, unknown>;
  for (const [k, v] of Object.entries(saved)) {
    if (!(k in DEFAULT_CAMPAIGN) || v === undefined || v === null) continue;
    const d = (DEFAULT_CAMPAIGN as Record<string, unknown>)[k];
    out[k] = d && typeof d === "object" && !Array.isArray(d) && typeof v === "object" && !Array.isArray(v) ? { ...d, ...v } : v;
  }
  return out as CampaignContent;
}

/** Accepts a YouTube link or a bare video id and returns the id. */
export function youtubeIdFrom(input: string): string {
  const s = input.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
  return m ? m[1] : s;
}
