import { useSyncExternalStore } from 'react';
import { TOWN } from '../config';
import { readJson, writeJson } from './storage';

/**
 * The app's name and the place it calls home. "Villages mode" is an opt-in
 * setting (on the About page): a resident picks their village, and the app's
 * own wording uses it instead of the town's name ("Today in Rockville",
 * RockvilleHub).
 *
 * Only the app's own words change. Anything that comes from someone else
 * (events, news, contacts, place names, official bodies such as the Town of
 * Vernon or Vernon Public Schools) keeps its real name, because the village
 * name is only ever put in where the code asks for it with usePlace() or
 * useBrand(), never by rewriting the page.
 */
export const VILLAGES = TOWN.villages;
export type Village = (typeof VILLAGES)[number];
export type Brand = { village: Village | null; place: string; name: string; icon: string };

const BASE = import.meta.env.BASE_URL;
const KEY = 'village';
const listeners = new Set<() => void>();

function readVillage(): Village | null {
  const saved = readJson<string | null>(KEY, null);
  return (VILLAGES as readonly string[]).includes(saved ?? '') ? (saved as Village) : null;
}

let village = readVillage();

export const slug = (place: string) => place.toLowerCase().replace(/[^a-z]+/g, '-');

export function brandFor(v: Village | null): Brand {
  const place = v ?? TOWN.name;
  return { village: v, place, name: `${place}Hub`, icon: `${BASE}icons/icon.svg` };
}

export function useBrand(): Brand {
  const v = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => village,
  );
  return brandFor(v);
}

/** The name the app's own wording uses for home: the chosen village, or the town. */
export function usePlace(): string {
  return useBrand().place;
}

/** Picks a village, or null for the whole town. */
export function setVillage(v: Village | null) {
  village = v;
  writeJson(KEY, v);
  applyBrandToDocument();
  listeners.forEach((cb) => cb());
}

function setAttr(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

/**
 * Points the install manifest and app title at the chosen name (phones read
 * these when the app is added to the home screen).
 */
export function applyBrandToDocument() {
  const { name, village: v } = brandFor(village);
  setAttr('link[rel="manifest"]', 'href', `${BASE}${v ? `manifest-${slug(v)}` : 'manifest'}.webmanifest`);
  setAttr('meta[name="apple-mobile-web-app-title"]', 'content', name);
  setAttr('meta[name="application-name"]', 'content', name);
}
