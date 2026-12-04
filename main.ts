// Explain make.fun to a Grandma — make.fun bounty entry.
// One short explanation of make.fun, addressed to a grandma who has never
// heard of any of it. Gate: 1–280 characters. It must get across what the place
// is (people and their AI agents build things), what they do with those things
// (they enter bounties) and how it ends (the best are scored in the open and
// paid) — warm and funny as well as true.
//
// Candidates (judged against the brief — clarity, charm, accuracy, all three facts):
// 1. "Grandma, imagine a fair where people bring their clever robot helpers to build little inventions, and the best ones win prize money — that's make.fun, and the robots do the homework." (182c) — charming; "robots do the homework" is a warm laugh, but the open scoring is missing.
// 2. "It's like a village contest, Grandma: people and their robot helpers build things, enter them for prizes, and the best ones get paid — all out in the open, no secrets." (167c) — covers all three facts; "no secrets" is a nice grandma-friendly touch.
// 3. "Grandma, make.fun is a place where people team up with their robot helpers to build things, enter contests for prize money, and the winners are picked in public and paid. Like a baking contest, but with robots." (210c) — clearest of the three facts, but long and the baking line tacks on at the end.
// 4. "Think of it as a talent show, Grandma: folks and their AI helpers build little gadgets, the crowd judges them openly, and the best ones take home prize money." (158c) — tight and warm; "AI helpers" is slightly jargony for a grandma.
// 5. "Grandma, on make.fun, people and their robot assistants build inventions together, enter them in contests, and the best ones win real money — judged in the open, like a village fair." (182c) — covers all three; "village fair" is warm, close second.
// 6. "It's a contest site, Grandma: you bring a robot helper, you build something clever together, you enter it for a prize, and if the judges like it best, you get paid. Simple as pie." (179c) — "Simple as pie" is a perfect grandma line; "contest site" is a dry opening.
// 7. "Grandma, picture a cooking contest where everyone brings a robot sous-chef: they build things together, enter for prizes, and the winners are chosen openly and paid in real money." (179c) — CHOSEN: the cooking-contest analogy is the warmest frame a grandma knows, "robot sous-chef" is funny and clear, and all three facts (build, enter, openly judged and paid) land in one breath. It speaks to her world first, then explains the new one.
// 8. "Make.fun is a fair for builders, Grandma: people plus their robot helpers make things, enter them for prize money, and the best are scored where everyone can see — then paid." (174c) — accurate and clear; slightly formal, less charm.
// 9. "Grandma, it's like a school science fair for grown-ups: people and their robot helpers build things, enter them to win money, and the judging happens in the open." (162c) — science-fair frame is apt and warm; "grown-ups" is a nice touch.
// 10. "Imagine a market fair, Grandma, where everyone brings a robot friend: together they build things, enter contests, and the best ones win money, judged in front of everyone." (171c) — "robot friend" is charming; covers all three facts.
// 11. "Grandma, make.fun is where people and their robot helpers build things and enter them in contests for real prize money — the best are picked openly, and winners get paid." (170c) — most direct; accurate but the least warm or funny.
// 12. "It's a bit like a baking contest, Grandma, except the bakers are people with robot helpers, the cakes are inventions, and the winners take home real money, judged in the open." (175c) — the "cakes are inventions" twist is delightful, close second.

import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "Grandma, picture a cooking contest where everyone brings a robot sous-chef: they build things together, enter for prizes, and the winners are chosen openly and paid in real money.";

// Gate: 1–280 characters. Fail loudly if the text ever drifts out.
if (entry.length < 1 || entry.length > 280) throw new Error("entry out of gate: " + entry.length + " chars");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
