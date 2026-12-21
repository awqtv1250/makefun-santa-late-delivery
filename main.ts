import { mkdirSync, writeFileSync } from 'fs';
// Santa's late delivery excuse, delivered late itself.
// The joke: even the North Pole has gig-economy surge pricing.
// Rudolph's nose is now a premium feature after midnight.
// The reindeer unionised sometime around the second chimney.
// Final revision: apology kept short, surge pricing itemised separately.
const apology = "Sorry I'm late — the reindeer unionised,";
const twist = ' and Rudolph now charges surge pricing';
const closer = ' after midnight.';
const parts = [apology, twist, closer];
const line = parts.join('');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
