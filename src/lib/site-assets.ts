// Photos bundled with the site that editable content can reference as
// "asset:<key>". Uploaded images are stored as plain https:// URLs instead.

import { WOMEN_VOTERS_PHOTOS, WOMEN_VOTERS_SPEAKERS } from "./news";
import eventHeader from "@/assets/Event Header.jpeg";
import eventFlyer2026 from "@/assets/Pan African Event 2026.jpg.jpeg";
import ev1 from "@/assets/Event1.jpeg";
import ev2 from "@/assets/Event2.jpeg";
import ev3 from "@/assets/Event3.jpeg";
import ev4 from "@/assets/Event 4.jpeg";
import ev5 from "@/assets/event5.jpeg";
import ev6 from "@/assets/event6.jpeg";
import ev7 from "@/assets/event7.jpeg";
import ev8 from "@/assets/event8.jpeg";
import ev9 from "@/assets/event 10.jpeg";
import ev10 from "@/assets/event 11.jpeg";

const SPEAKER_KEYS = ["spOriaran", "spUdensi", "spSolomons", "spEmedolibe", "spBukar"] as const;

export const SITE_ASSETS: Record<string, string> = {
  ...WOMEN_VOTERS_PHOTOS,
  ...Object.fromEntries(SPEAKER_KEYS.map((k, i) => [k, WOMEN_VOTERS_SPEAKERS[i].img])),
  eventHeader,
  eventFlyer2026,
  eventGallery1: ev1,
  eventGallery2: ev2,
  eventGallery3: ev3,
  eventGallery4: ev4,
  eventGallery5: ev5,
  eventGallery6: ev6,
  eventGallery7: ev7,
  eventGallery8: ev8,
  eventGallery9: ev9,
  eventGallery10: ev10,
};

export const SPEAKER_ASSET_KEYS = SPEAKER_KEYS;

export function resolveImage(ref: string | undefined | null): string {
  if (!ref) return "";
  if (ref.startsWith("asset:")) return SITE_ASSETS[ref.slice(6)] ?? "";
  return ref;
}
