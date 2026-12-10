/**
 * Assembles the typed static site content from "@/data/seed" (the single place
 * to edit copy, ventures, internships, team and pop-up settings).
 * Plain synchronous module: no database or server calls.
 */
import {
  seedFounder,
  seedInternships,
  seedItems,
  seedPopUp,
  seedSections,
  seedSettings,
  seedVentures,
  seedTeam,
} from "@/data/seed";
import type { InternshipDTO, ItemDTO, ItemGroup, SiteData } from "@/lib/types";

const groups: ItemGroup[] = ["milestone", "value", "why", "objective", "ethic"];

const items = Object.fromEntries(
  groups.map((group) => [
    group,
    seedItems
      .filter((i) => i.group === group)
      .map<ItemDTO>((i, order) => ({ ...i, id: `${group}-${order}`, image: "", order, visible: true })),
  ]),
) as Record<ItemGroup, ItemDTO[]>;

export const siteData: SiteData = {
  sections: seedSections.map((s, order) => ({ ...s, id: s.key, order, visible: true })),
  items,
  ventures: seedVentures.map((v, order) => ({ ...v, id: v.slug, order, active: true })),
  internships: seedInternships
    .map<InternshipDTO>((i, order) => ({ ...i, id: `internship-${order}`, deadline: i.deadline ?? "", order }))
    .filter((i) => i.status === "OPEN"),
  team: seedTeam.map((t, order) => ({ ...t, id: `team-${order}`, order, visible: true })),
  founder: seedFounder,
  popup: seedPopUp,
  settings: seedSettings,
};

export function getSection(key: string) {
  return siteData.sections.find((s) => s.key === key);
}

export function getVenture(slug: string) {
  return siteData.ventures.find((v) => v.slug === slug);
}

export { lines } from "@/lib/text";
