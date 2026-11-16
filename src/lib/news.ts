import wv01 from "@/assets/20m-women-01.jpeg";
import wv02 from "@/assets/20m-women-02.jpeg";
import wv03 from "@/assets/20m-women-03.jpeg";
import wv04 from "@/assets/20m-women-04.jpeg";
import wv05 from "@/assets/20m-women-05.jpeg";
import wv06 from "@/assets/20m-women-06.jpeg";
import wv07 from "@/assets/20m-women-07.jpeg";
import wv08 from "@/assets/20m-women-08.jpeg";
import wv09 from "@/assets/20m-women-09.jpeg";
import wv10 from "@/assets/20m-women-10.jpeg";
import wv11 from "@/assets/20m-women-11.jpeg";
import spOriaran from "@/assets/20m-speaker-oriaran.jpeg";
import spUdensi from "@/assets/20m-speaker-udensi.jpeg";
import spSolomons from "@/assets/20m-speaker-solomons.jpeg";
import spEmedolibe from "@/assets/20m-speaker-emedolibe.jpeg";
import spBukar from "@/assets/20m-speaker-bukar.jpeg";

/** Photos from the unveiling of the 20 Million Women Voters Drive (Abuja, November 2026). */
export const WOMEN_VOTERS_PHOTOS = {
  groupOnStage: wv01,
  crowd: wv02,
  podium: wv03,
  stageAddress: wv04,
  audience: wv05,
  capsAudience: wv06,
  delegates: wv07,
  rowOfWomen: wv08,
  pvcBanner: wv09,
  culturalTroupe: wv10,
  dignitary: wv11,
};

export const WOMEN_VOTERS_GALLERY: { src: string; alt: string; tall?: boolean }[] = [
  { src: wv01, alt: "Pan African Women Projects leaders on stage at the unveiling of the 20 Million Women Voters Drive" },
  { src: wv02, alt: "Women in campaign T-shirts and caps seated at the unveiling" },
  { src: wv04, alt: "Address from the stage beneath the green and white balloon arch" },
  { src: wv03, alt: "Guests in conversation at the unveiling ceremony" },
  { src: wv11, alt: "A dignitary seated among campaign supporters", tall: true },
  { src: wv06, alt: "Women wearing 'Your Vote Will Count' caps" },
  { src: wv07, alt: "Delegates in the audience" },
  { src: wv10, alt: "Cultural troupe performance at the event", tall: true },
  { src: wv08, alt: "Supporters in Ankara and campaign caps listening to speakers" },
  { src: wv09, alt: "Campaign team at the 'Collect Your PVC' banner" },
  { src: wv05, alt: "Speaker at the podium in front of the 'Turn Out and Vote in 2027' banner" },
];

export const WOMEN_VOTERS_SPEAKERS = [
  {
    name: "Chief Dr. (Mrs.) Rose Oriaran",
    role: "Secretary of the Commission, Independent National Electoral Commission (INEC) — Keynote Speaker",
    img: spOriaran,
  },
  {
    name: "Dr. (Mrs.) Eno Ben Udensi",
    role: "Head of Mission, Pan African Women Projects",
    img: spUdensi,
  },
  {
    name: "Madam Candice Solomons",
    role: "Director, Public & Government Communications",
    img: spSolomons,
  },
  {
    name: "Madam Emedolibe Elizabeth Nnenna",
    role: "Program Director, National Council of Women Societies (NCWS), National Secretariat, Abuja",
    img: spEmedolibe,
  },
  {
    name: "Ms. Palang Bukar",
    role: "Master of Ceremonies — Broadcaster and Program Director, Silverbird Communications Ltd",
    img: spBukar,
  },
];

export type MediaItem =
  | { kind: "youtube"; outlet: string; title: string; id: string }
  | { kind: "video"; outlet: string; title: string; src: string; poster: string }
  | { kind: "audio"; outlet: string; title: string; src: string; link?: string };

const MEDIA_BASE = "/media/20m-women";

export const WOMEN_VOTERS_MEDIA: MediaItem[] = [
  { kind: "video", outlet: "NTA News", title: "2027 General Election: Nigerian women mobilise for participation", src: `${MEDIA_BASE}/nta.mp4`, poster: `${MEDIA_BASE}/nta.jpg` },
  { kind: "video", outlet: "Arise News", title: "20 Million Women Voters Drive unveiled in Abuja", src: `${MEDIA_BASE}/arise.mp4`, poster: `${MEDIA_BASE}/arise.jpg` },
  { kind: "youtube", outlet: "TVC News", title: "PAWP launches 20 Million Women to increase female participation in electoral process", id: "yzeor3zbCiE" },
  { kind: "youtube", outlet: "Channel Network Afrique", title: "2027: INEC urges women to drive 20 million voter mobilisation", id: "ezPpQUfkl5c" },
  { kind: "video", outlet: "AIT News Hour", title: "2027 election: women group seeks greater women participation", src: `${MEDIA_BASE}/ait.mp4`, poster: `${MEDIA_BASE}/ait.jpg` },
  { kind: "video", outlet: "News Blitz", title: "20 Million Women Voters Drive on News Blitz", src: `${MEDIA_BASE}/news-blitz.mp4`, poster: `${MEDIA_BASE}/news-blitz.jpg` },
  {
    kind: "audio",
    outlet: "Radio Nigeria",
    title: "2027: Group mobilises women for increased electoral participation",
    src: `${MEDIA_BASE}/radio-nigeria.mp3`,
    link: "https://radionigeria.gov.ng/2026/11/04/2027-group-mobilises-women-for-increased-electoral-participation/",
  },
];

export const AS_SEEN_ON = ["NTA", "Arise News", "TVC News", "AIT", "Radio Nigeria", "Channel Network Afrique", "News Blitz"];

export type NewsPost = {
  slug: string;
  category: string;
  date: string;
  location: string;
  title: string;
  excerpt: string;
  image: string;
  featured?: boolean;
};

export const WOMEN_VOTERS_SLUG = "20-million-women-voters-drive";

export const NEWS_POSTS: NewsPost[] = [
  {
    slug: WOMEN_VOTERS_SLUG,
    category: "Nigeria 2027 · Democracy",
    date: "November 2026",
    location: "Abuja, Nigeria",
    title: "Pan African Women Projects unveils the ‘20 Million Women Voters Drive’ ahead of Nigeria’s 2027 General Elections",
    excerpt:
      "A nationwide campaign to mobilise, educate and empower 20 million Nigerian women to collect their PVCs and vote — across all 36 states, the FCT, 774 LGAs and over 8,800 wards.",
    image: wv01,
    featured: true,
  },
];
