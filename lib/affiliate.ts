/**
 * Amazon Associates links.
 *
 * We link to Amazon search results (with our tag) rather than single products, so a link
 * never breaks when a product sells out, and coaches can compare a few options.
 * Amazon does NOT allow these links in emails, so only use them on web pages.
 */
export const AMAZON_TAG = "floodlight0d-20";

export function amazonSearch(query: string): string {
  const p = new URLSearchParams({ k: query, tag: AMAZON_TAG });
  return `https://www.amazon.com/s?${p.toString()}`;
}

/** Required wording from the Amazon Associates agreement. */
export const AMAZON_DISCLOSURE = "As an Amazon Associate, Floodlight earns from qualifying purchases.";

/** Shared link attributes for paid links: open in a new tab, and tell search engines it's an affiliate link. */
export const AFFILIATE_REL = "sponsored nofollow noopener";

export type GearKey =
  | "balls3"
  | "balls4"
  | "cones"
  | "pinnies"
  | "goals"
  | "pump"
  | "firstAid"
  | "tallCones"
  | "ballBag"
  | "tacticsBoard"
  | "shinGuards"
  | "cleats"
  | "ladder"
  | "ball3"
  | "ball4"
  | "skillsBall"
  | "waterBottle"
  | "socks"
  | "rebounder"
  | "miniGoal"
  | "goalieGloves"
  | "medals"
  | "playerBag";

export const GEAR: Record<GearKey, { label: string; query: string }> = {
  balls3: { label: "Size 3 soccer balls", query: "size 3 soccer balls bulk pack with bag" },
  balls4: { label: "Size 4 soccer balls", query: "size 4 soccer balls bulk pack with bag" },
  cones: { label: "Disc cones", query: "soccer disc cones 50 pack" },
  pinnies: { label: "Pinnies (bibs)", query: "youth soccer pinnies scrimmage vests 12 pack" },
  goals: { label: "Pop-up goals", query: "pop up soccer goals kids pair" },
  pump: { label: "Ball pump", query: "ball pump with needles soccer" },
  firstAid: { label: "Sports first-aid kit", query: "sports first aid kit coach instant ice packs" },
  tallCones: { label: "Tall cones", query: "tall sports training cones 12 inch" },
  ballBag: { label: "Ball bag", query: "mesh soccer ball bag" },
  tacticsBoard: { label: "Tactics board", query: "soccer coaching tactics board clipboard" },
  shinGuards: { label: "Youth shin guards", query: "youth soccer shin guards" },
  cleats: { label: "Youth soccer cleats", query: "youth soccer cleats" },
  ladder: { label: "Agility ladder", query: "agility ladder soccer training kids" },
  ball3: { label: "Size 3 ball", query: "size 3 soccer ball kids" },
  ball4: { label: "Size 4 ball", query: "size 4 soccer ball youth" },
  skillsBall: { label: "Mini skills ball (size 1)", query: "size 1 mini soccer skills ball" },
  waterBottle: { label: "Kids' water bottle", query: "kids sports water bottle 20 oz" },
  socks: { label: "Soccer socks", query: "youth soccer socks" },
  rebounder: { label: "Rebounder net", query: "soccer rebounder net kids backyard" },
  miniGoal: { label: "Backyard goal", query: "backyard soccer goal kids portable" },
  goalieGloves: { label: "Youth goalkeeper gloves", query: "youth goalkeeper gloves" },
  medals: { label: "End-of-season medals", query: "soccer participation medals kids bulk" },
  playerBag: { label: "Player backpack with ball pocket", query: "youth soccer backpack with ball compartment" },
};

export function gearLink(key: GearKey): string {
  return amazonSearch(GEAR[key].query);
}

/** Pick the shop links that match a plan's packing list. */
export function gearForPackingList(items: string[], ballSize: number): GearKey[] {
  const text = items.join(" ").toLowerCase();
  const keys: GearKey[] = [ballSize >= 4 ? "balls4" : "balls3", "cones"];
  if (text.includes("pinnie")) keys.push("pinnies");
  if (text.includes("goal")) keys.push("goals");
  if (text.includes("tall")) keys.push("tallCones");
  keys.push("pump");
  return keys;
}
