import { p } from "./data/content/pt.ts";

/**
 * Advice that could hurt someone or break the law, and what the site says instead: screens on dryer vents and gas exhaust
 * pipes, a bat in the house, how long a trapped animal may be kept, and droppings, bites, bait and holes in walls.
 *
 * The built-in content (lib/data) has the new words. Sanity holds its own copy of the old ones and wins over lib/data, so
 * strip (lib/placeholders.ts) passes every text a page reads through saferAdvice. It matches only the exact old text, so an
 * editor's new wording in /cms is left as it is. That also means that an old line shows again if an editor changes another
 * word in it, so correct the line in /cms too. Once a line is changed in Sanity, its entry here can go.
 */

/** For attic and crawl space vents a screen is right. For these two it isn't (U.S. Fire Administration, CPSC). */
const NEVER_SCREEN =
  "Never add a screen or seal to a dryer vent or to the exhaust pipe of a gas water heater, furnace or fireplace: trapped lint can catch fire, and a blocked pipe can send carbon monoxide indoors. If you don't know what a pipe or vent is for, ask a professional first.";

/** FWC's limit for an animal taken off the property. Right before and after the rule change of December 31, 2026. */
const LIMIT = "12 hours from the trap check (24 before December 31, 2026)";

const BIRDS = "a wild bird's nest with eggs or chicks can't be destroyed without a federal permit";
const BAT_SEASON = "bats can't be excluded from April 16 to August 14 without a state permit";

/** The trapping guide's lines on one bat indoors. The first of the two entries has the sentence that lib/writer-notes.ts may have added. */
const ONE_BAT =
  ". Before you let a single bat out of the living space, call your county health department: if it may have touched a person or pet, or was in a room with someone asleep, a child alone or anyone who can't say what happened, it may need a rabies test. If they say it can go, FWC allows that at any time of year.";
const ONE_BAT_OLD = " (FWC allows a single bat in the living space to be caught and let outside any time).";
const BONNETED = " Florida bonneted bats can never be excluded.";

/** Part of a text → what stands there instead. Some only add to the old text, so a text that already has the new one is left alone. */
export const SAFER: readonly (readonly [old: string, now: string])[] = [
  // Dryer vents: a hood with a flap, never a screen
  ["Damaged vent screens (dryer, attic, ridge)", "Damaged attic or ridge vent screens, or a broken dryer vent flap"],
  ["Replace with metal screens and secure with metal flashing", "Attic and ridge vents: metal screens, secured with metal flashing. Dryer vent: a hood with a flap that closes, never a screen, because a screen traps lint and can start a fire. Never cover a gas exhaust pipe"],
  [" Vent screens or flexible boots.", " Torn attic vent screens, flexible boots, or a dryer vent flap that is broken or stuck open."],
  ["Disconnected or torn vent screens:", "Torn vent screens and broken dryer vent flaps:"],
  [" dryer and plumbing vents that lack metal screens permit repeat entry.", " attic vents without metal screens permit repeat entry. A dryer vent needs a hood with a flap that closes, never a screen, because a screen traps lint and can start a fire. Don't cover the exhaust pipe of a gas water heater or furnace either: a blocked one can send carbon monoxide indoors."],
  [" Damaged metal screens with openings of 1/2 inch or larger are frequent routes into attics and crawl spaces.", " Attic and crawl space screens with openings of 1/2 inch or larger, and dryer hoods with a stuck or missing flap, are common ways in."],
  ["Use 1/4 inch mesh for vents and soffits to block even smaller rats.", "Use 1/4 inch mesh for attic vents and soffits to block even smaller rats, but never on a dryer vent or a gas exhaust pipe."],
  ["For vents and soffits use stainless steel hardware cloth with 1/4 inch openings.", `For attic vents and soffits use stainless steel hardware cloth with 1/4 inch openings. ${NEVER_SCREEN}`],

  // Screens on "vents": which vents, and which never
  ["over any open vents, and use metal flashing around the base of your home to prevent rats from chewing through.", `over open attic and crawl space vents, and use metal flashing around the base of your home to prevent rats from chewing through. First make sure no animals are inside: shutting bats in is illegal in Florida. ${NEVER_SCREEN}`],
  ["openings in your foundation, vents, siding, and roof.", "openings in your foundation, siding, and roof. First make sure no animals are inside: shutting bats in is illegal in Florida."],
  ["mesh screens over vents, and hardware cloth or wire mesh around crawl space entrances and cover small holes.", "mesh screens over attic and crawl space vents, and hardware cloth or wire mesh around crawl space entrances and cover small holes. Leave dryer vents and gas exhaust pipes unscreened, because trapped lint can catch fire and a blocked pipe can send carbon monoxide indoors."],
  ["Map every gap you find and prioritize sealing direct roofline and vent openings first.", "Map every gap you find. Once you're sure no animals are inside, start with roofline gaps and attic vents."],
  ["1/4 inch to 1/2 inch heavy-gauge hardware cloth for vents and soffits. Steel mesh prevents most rodents and birds from squeezing through.", `1/4 inch heavy-gauge hardware cloth for attic vents and soffits. Steel mesh prevents most rodents and birds from squeezing through. ${NEVER_SCREEN}`],
  ["Start by identifying and sealing entry points at the roofline, soffits, and vents using durable hardware cloth", "First make sure no animals are inside. Shutting bats in is illegal. Then seal entry points at the roofline and soffits, and cover attic vents, using durable hardware cloth"],
  ["Start by sealing obvious roofline gaps and trimming branches; then schedule a professional inspection", "Start by trimming branches and checking that no animals are inside; then seal obvious roofline gaps, and schedule a professional inspection"],
  ["Seal soffits, vent openings, and roofline gaps with steel mesh or metal flashing.", `Cover attic vents with steel mesh, and close soffit and roofline gaps with steel mesh or metal flashing. First make sure no animals are inside: shutting bats in is illegal in Florida. ${NEVER_SCREEN}`],
  ["install rodent-proof materials at soffits, vents,", "install rodent-proof materials at soffits, attic vents,"],
  ["close gaps at soffits, vents, and roof edges with durable screening", "close gaps at soffits, attic vents, and roof edges with durable screening"],
  ["adding protective mesh around vents and chimneys", "adding mesh over attic vents and proper caps on chimneys"],
  ["secure exterior doors and vents.", "secure exterior doors and crawl space vents."],
  ["permanent sealing of roofline gaps and vents prevents re-entry", "sealing roofline gaps and screening attic vents prevents re-entry"],
  ["Unscreened vents,", "Unscreened attic vents,"],
  ["Replace plastic vent screens with stainless steel options", "Replace plastic attic vent screens with stainless steel options"],
  ["repairing exterior screens and blocking vents with wire mesh", "repairing exterior screens and covering attic and crawl space vents with wire mesh"],
  ["Basic exclusion: sealing vents, small gaps", "Basic exclusion: screening attic vents, sealing small gaps"],
  [" Sealing vents, covering gaps", " Screening attic vents, covering gaps"],
  ["DIY vent plugs and mesh", "DIY mesh over attic vents"],
  ["Cap vents and cover broken soffit openings with heavy-gauge metal screens.", `Cover attic vents and broken soffit openings with heavy-gauge metal screens. First make sure no animals are inside: shutting bats in is illegal in Florida. ${NEVER_SCREEN}`],
  ["heavy-gauge stainless steel mesh on vents,", "heavy-gauge stainless steel mesh on attic vents,"],
  ["Yes for small, ground-level gaps you can use heavy-gauge hardware cloth or steel mesh to seal vents and foundation openings.", `Yes, once you're sure no animals are inside. For small, ground-level gaps, you can use heavy-gauge hardware cloth or steel mesh to cover crawl space vents and foundation openings. ${NEVER_SCREEN}`],
  ["Seal soffit gaps, vents, and openings larger than 0.3 inches.", `Screen attic vents, and seal soffit gaps and openings larger than 0.3 inches. First make sure no animals are inside: shutting bats in is illegal in Florida. ${NEVER_SCREEN}`],
  [" screen vents, seal gaps in soffits, and use heavy gauge hardware cloth on exposed crawlspaces. Small openings invite not only opossums but also rodents and snakes.", ` screen attic vents, seal gaps in soffits, and use heavy gauge hardware cloth on exposed crawlspaces. Small openings invite not only opossums but also rodents and snakes. ${NEVER_SCREEN}`],
  ["Install professional-grade mesh and metal flashing around vents and roof penetrations.", `Install professional-grade mesh over attic vents and metal flashing around roof penetrations. First make sure no animals are inside: shutting bats in is illegal in Florida. ${NEVER_SCREEN}`],
  ["Replace plastic vent covers", "Replace plastic attic vent covers"],
  [" with metal screens and cap chimneys to eliminate direct entry corridors.", ` with metal screens, and have a chimney professional fit a proper cap on any chimney, to eliminate direct entry corridors. ${NEVER_SCREEN}`],
  ["stainless-steel mesh for vents, metal flashing at roofline penetrations, chimney caps with welded screens, and properly fastened soffit closures. Avoid lightweight or glued solutions that animals can dislodge.", `stainless-steel mesh for attic and crawl space vents, metal flashing at roofline penetrations, chimney caps with welded screens (fitted by a chimney professional), and properly fastened soffit closures. Avoid lightweight or glued solutions that animals can dislodge. ${NEVER_SCREEN}`],
  ["use stainless-steel mesh, metal flashing, and closed-cell materials around vents and rooflines.", `use stainless-steel mesh on attic vents, and metal flashing and closed-cell materials along rooflines. First make sure no animals are inside: shutting bats in is illegal in Florida. ${NEVER_SCREEN}`],
  ["seal gaps larger than 0.3 inches around foundations, pipes, and vents.", `seal gaps larger than 0.3 inches around foundations and pipes, and screen attic vents. First make sure no animals are inside: shutting bats in is illegal in Florida. ${NEVER_SCREEN}`],
  ["These are the fixes it recommends.", "These are the fixes it recommends. Two openings should never be screened: the dryer vent, where trapped lint can catch fire, and any gas exhaust pipe, where a blockage can send carbon monoxide indoors."],
  ["Vents, drains, downspouts and plumbing covered with", "Attic and crawl space vents, drains, downspouts and plumbing covered with"],
  ["Flying squirrels can squeeze through small openings. Seal openings with hardware cloth or metal flashing after confirming no animals are inside.", `Flying squirrels can squeeze through small openings. Seal openings with hardware cloth or metal flashing after confirming no animals are inside. ${NEVER_SCREEN}`],
  [" Seal any openings, gaps, or damaged vents in your attic to prevent opossums from gaining access.", " Once you're sure none are inside, seal openings and gaps and screen the attic vents so opossums can't get in."],
  ["galvanized wire cloth with 1/2-inch mesh.", "galvanized wire cloth with 1/2-inch mesh. On attic and crawl space vents, 1/4-inch mesh is the better choice, because it also stops mice and smaller rats. A dryer vent or a gas water heater's exhaust pipe should never be screened, because a blocked one can start a fire or send carbon monoxide indoors."],
  ["torn screens, vents and gaps are blocked with wire mesh, as FWC recommends.", "torn screens, attic and crawl space vents and gaps are blocked with wire mesh, as FWC recommends."],
  ["Sturdy wire mesh over vents, openings and torn screens.", "Sturdy wire mesh over attic vents, openings and torn screens."],
  ["Vents, gaps and torn screens blocked with wire mesh", "Attic vents, gaps and torn screens blocked with wire mesh"],
  ["repair screens and block vents and gaps with sturdy wire mesh, as FWC recommends.", "repair screens and cover attic vents, crawl space vents and gaps with sturdy wire mesh, as FWC recommends. Keep mesh off the dryer vent, where it traps lint and can start a fire, and off any gas exhaust pipe, where it can send carbon monoxide indoors."],

  // A bat in the house: the health department comes first (CDC, Florida Department of Health)
  [ONE_BAT_OLD + BONNETED, `.${BONNETED}${ONE_BAT.slice(1)}`],
  [ONE_BAT_OLD, ONE_BAT],
  ["Exclusion only (a single bat in the living space can be caught and let outside any time)", "Exclusion only. For a single bat in the living space, call the county health department before you let it out: it may need a rabies test"],
  ["One bat flying in a room can usually be let out a window. If it may have touched anyone, call your county health department first.", "One bat flying in a room can usually be let out a window, but the CDC says to call your county health department first."],
  ["One bat flying in the house, no contact with anyone", "One bat flying in the house: it touched no person or pet, and everyone in the room was awake and sure of that"],
  ["Nobody, usually: let it out (steps below)", "Your county health department first, the CDC says. If they agree, let it out (steps below)"],
  ["A bat bit, scratched or may have touched someone", "A bat bit, scratched or may have touched a person or pet, or was in a room with someone asleep, a child alone or anyone who can't say what happened"],
  ["A hurt bat goes to a wildlife rehabilitator, and a colony", "A hurt bat that touched no person or pet goes to a wildlife rehabilitator, and a colony"],
  ["A bat on the ground, hurt or sick", "A bat on the ground outside, hurt or sick, that touched no person or pet"],
  ["If someone was bitten or scratched, wash the wound with soap and water and get medical help right away.", "If someone was bitten or scratched, wash the wound with soap and running water for 15 minutes and get medical help right away."],
  ["Only through a bite or scratch, which is why bats shouldn't be handled.", "Mostly through a bite or scratch, or if its saliva gets into a wound or your eyes, nose or mouth. That's why bats shouldn't be handled."],
  ["Your county health department, before letting the bat go", "Your county health department right away, and a doctor for any bite, scratch or touch. Don't let the bat go"],
  ["). Its steps:", "). The CDC says to talk with a public health expert before you let the bat go. So shut it in the room with the windows closed, and call your county health department. If they say it can go, these are FWC's steps:"],
  ["If you think there was contact, talk to your health department,", "If you think there was contact, or the bat was in a room with someone asleep, a child alone or anyone who can't say what happened, talk to your health department,"],
  ["If nobody touched it, you can usually let it out by opening a window in the room, as FWC describes. If it may have touched anyone, call your county health department first.", "Your county health department. The CDC says to talk with a public health expert before you let a bat go, because a bite can be too small to notice. Shut it in the room with the windows closed while you call. Tell them if it may have touched a person or pet, or was in a room with someone asleep, a child alone or anyone who can't say what happened. If they say it can go, open a window so it can leave, as FWC describes. If the health department is closed, leave the bat shut in and call animal control, or call again when it opens. If it bit, scratched or touched someone, don't wait for a call back: wash the spot with soap and running water for 15 minutes and see a doctor right away."],
  ["Close it into one room and open a window. If anyone may have touched it, call the county health department first.", "Shut it in one room with the windows closed, and call the county health department. If they say it can go, open a window so it can leave. If it touched anyone, wash the spot with soap and running water for 15 minutes and see a doctor right away."],
  [", and FWC allows one bat in the living space to be removed at any time of year: close it into one room and open a window so it can leave. But if anyone may have touched it, or someone woke up with it in the room, the CDC says to call your county health department before letting it go, so it can be tested.", ". The CDC says to call your county health department before you let it go, so shut it in one room with the windows closed, and keep people and pets out while you call. If they say it can go, open a window so it can leave. FWC allows that at any time of year. If it touched anyone, wash the spot with soap and running water for 15 minutes and see a doctor right away."],

  // Trapped animals: the time limit and the permit (FWC's rules before and from December 31, 2026)
  ["A decision within 24 hours.", "A quick decision."],
  ["A live-caught animal has to be released legally or humanely euthanized within 24 hours of capture or trap inspection.", `Release the squirrel on the spot or have it put down when you check the trap. If you take it off your property, the limit is ${LIMIT}. Once you know an animal is in the trap, go to it within 12 hours.`],
  ["Released legally or humanely euthanized within 24 hours of capture or inspection.", `When you check the trap, release a native animal on the spot or have it put down. Non-native wildlife can't be released, so have it put down. Let a cat or another pet go. If you take an animal off the property, the limit is ${LIMIT}.`],
  ["Release or humane euthanasia within 24 hours of capture or inspection.", `Release on the spot or euthanasia when you check the trap. If the raccoon is taken off the property, the limit is ${LIMIT}.`],
  [" 24 hours today, 12 hours for off-site release or euthanasia from December 31, 2026.", " when you check the trap, release a native animal on the spot or have it put down (non-native wildlife can't be released, but let a cat or another pet go), or do it within 12 hours of that check if you take it off your property (24 before December 31, 2026). If you know that something is in the trap, go within 12 hours. Never touch the animal, and keep children and pets away from the trap. If it has bitten or scratched a person or pet, leave it in the trap and call your county health department before you do anything with it. Wash the wound with soap and running water for 15 minutes and see a doctor right away, or a veterinarian for a pet."],
  [", and an animal caught alive has to be released legally or humanely put down within 24 hours of capture or inspection.", ". An animal taken off the property has to be released legally or put down within 12 hours of that check (24 before December 31, 2026)."],
  ["Live (cage) traps and locking wire snares. Leghold and body-gripping (steel) traps aren't legal without an FWC permit, and UF/IFAS notes FWC hasn't issued those permits for raccoons.", "Live (cage) traps. You can set one regular-size cage trap on your own property without an FWC permit. From December 31, 2026, more than one needs FWC's free permit and training. Don't use snares or steel traps: they have their own permits and limits."],
  ["Live traps or snares, or firearms during daylight where they're allowed. Steel traps need an FWC permit.", "Live cage traps, or firearms during daylight where they're allowed. You can set one regular-size cage trap on your own property without an FWC permit. From December 31, 2026, more than one, or most other kinds of trap, needs FWC's free permit and training, so leave snares and steel traps to permitted trappers. The trapping rules don't cover household rats and mice."],
  ["require most people who trap to complete FWC's annual registration and training, which", "require most people who trap to register with FWC every year and complete its training once, which"],
  // Only corrected here, not in lib/data/content/page-extras.ts, where another open change rewords the same line
  ["a no-cost permit with yearly registration and training, and nuisance", "a no-cost permit, renewed every year, and one-time training, and nuisance"],
  ["its new rules require annual registration and training at no cost for anyone using traps to capture wildlife", "its new rules require anyone using traps to capture wildlife to register every year and complete its training, at no cost"],
  ["Florida lets property owners trap most nuisance wildlife without notifying FWC, but traps must be checked every 24 hours,", "Florida lets property owners set one regular-size cage trap for most nuisance wildlife without a permit, but it must be checked every 24 hours,"],
  ["Florida property owners can trap most nuisance wildlife without telling FWC. Check traps at least every 24 hours.", "Florida property owners can set one regular-size cage trap for most nuisance wildlife without an FWC permit. Check it at least every 24 hours."],
  ["Not for a live trap on your own property under today's rules. From December 31, 2026, FWC's new rules require registration and training for most trappers, with an exemption for a homeowner using one regular-size cage trap on their own property.", "Not for one regular-size cage trap on your own property. From December 31, 2026, more than one needs FWC's free permit and training."],
  ["No FWC notice", "No FWC permit"],
  [" is needed for most nuisance wildlife on private property. Some species and methods need a permit.", " is needed for one regular-size cage trap for nuisance wildlife on your own property. More traps, other kinds and some species can need one."],
  ["FWC allows live traps without a permit for most cases, checked at least every 24 hours,", "You can set one regular-size cage trap at home for a gray squirrel without an FWC permit, checked at least every 24 hours,"],

  // Flying squirrel in the house (CDC on typhus and on bites)
  ["handle the situation gently. Cover the animal with a towel and move it outside if you can do so without risk.", "don't pick it up. Keep people and pets out of the room, close the inside doors, and open a window or outside door so it can leave. If it stays, call a wildlife pro. The CDC says to avoid contact with flying squirrels and their nests, which are linked to rare cases of typhus."],
  ["If a flying squirrel is in your living space, handle it carefully or call a wildlife pro. Clean any bites or scratches promptly and consult a veterinarian for pet exposures.", "If one is in your living space, don't handle it: give it an open window, or call a wildlife pro. Wash any bite or scratch right away with soap and running water for 15 minutes, and see a doctor. After contact with a flying squirrel or its nest, tell your doctor if you get a fever, headache or rash. For a pet, call a veterinarian."],

  // Raccoon droppings (CDC on raccoon roundworm)
  ["cap the chimney if needed, and remove any latrine with gloves.", "cap the chimney if needed, and clean up any latrine with care (see Safety below)."],
  ["Raccoon droppings can carry roundworm eggs. Wear gloves to clean up and wash your hands after.", "Raccoon droppings can carry roundworm eggs, and most chemicals don't kill them. The CDC's advice: wear disposable gloves and rubber boots or shoe covers, add an N95 respirator in a tight space like an attic, and mist the droppings lightly so they don't raise dust. Bag them for the landfill, pour boiling water carefully over outdoor surfaces, and wash your hands well. Don't use a torch indoors."],
  ["FWC and the CDC both advise wearing gloves, removing the droppings promptly and burning or burying them, or bagging them for the landfill. The CDC suggests boiling water or a propane flame-gun on decks and patios. Wash your hands afterwards.", "Keep children and pets away. The CDC advises disposable gloves, rubber boots or shoe covers, and a light mist of water to keep dust down. Bury the droppings or bag them for the landfill. Most chemicals don't kill roundworm eggs, but heat does, so pour boiling water carefully over decks and patios. Then wash your hands well."],
  ["Cleaning the latrine bare-handed.", "Cleaning the latrine without protection."],
  ["Raccoon droppings can carry roundworm eggs. FWC advises gloves. FWC and the CDC both say to burn or bury the droppings, and the CDC adds sending them to a landfill.", "The droppings can carry roundworm eggs, and most chemicals don't kill them. The CDC advises disposable gloves, boots or shoe covers, and an N95 respirator in a tight space like an attic."],
  ["FWC's advice for a latrine is gloves, and burning or burying the droppings. In an attic, that means bagging the droppings and the soiled insulation around them, then treating the area.", "FWC says to wear gloves, and the CDC adds shoe covers and an N95 respirator in a confined space. In an attic, look at the insulation first. If it's loose and pebble-like, stay out and don't disturb it: it can be vermiculite, which may contain asbestos (EPA), so call an asbestos professional. Otherwise, it means misting lightly to keep dust down, then bagging the droppings and the soiled insulation around them. Never use a torch there."],
  ["In a yard, FWC and the CDC advise gloves, prompt removal, and burning or burying the droppings or bagging them for the landfill, then washing your hands.", "In a yard, yes, with care. The CDC advises disposable gloves, boots or shoe covers and prompt removal. Bury the droppings or bag them for the landfill, then wash your hands."],

  // Rat droppings (CDC)
  [": Ensure proper ventilation in the area before cleaning.", ": Open doors and windows for 30 minutes before you clean, and stay out while the area airs."],
  ["Dampen the Area", "Soak the Droppings"],
  [": Lightly mist the droppings with a disinfectant solution to minimize the spread of particles.", ": Spray them with an EPA-registered disinfectant until very wet, and let it soak for 5 minutes or as long as the label says. Never sweep or vacuum them."],
  ["Open doors and windows and leave the area for a while before you go in.", "Open doors and windows for 30 minutes, and stay out of the area during that time."],
  // The words of an article that only Sanity has, whole and, should its last words change, in part
  ["Dampen the droppings and the surrounding area with a household disinfectant or a cleaning solution, and let it soak before you wipe.", "Spray the droppings and the area around them until very wet with an EPA-registered disinfectant. Let it soak for 5 minutes, or as long as the label says, before you wipe."],
  ["Dampen the droppings and the surrounding area with a household disinfectant or a cleaning solution", "Spray the droppings and the area around them until very wet with an EPA-registered disinfectant"],
  ["After exclusion, remove contaminated insulation and sanitize attic spaces.", "After exclusion, look at the insulation from the hatch. If it's loose and pebble-like, stay out and don't disturb it: it can be vermiculite, which may contain asbestos (EPA), so call an asbestos professional. Leave piles of droppings to a professional too. Otherwise, have an electrician repair any chewed wiring before you wet anything near it, air the attic out for 30 minutes, stay out of it meanwhile, and put on gloves. Soak droppings with disinfectant for 5 minutes and wipe them up; never sweep or vacuum them (CDC). Then bag contaminated insulation and sanitize attic spaces."],
  ["Once the population is removed, remove contaminated insulation, disinfect surfaces, and have an electrician or contractor repair any wiring or structural damage.", "Once the population is removed, look at the insulation from the hatch before anyone goes in. If it's loose and pebble-like, stay out and don't disturb it: it can be vermiculite, which may contain asbestos (EPA), so call an asbestos professional. Leave piles of droppings to a professional too. Otherwise, have an electrician repair any chewed wiring before you wet anything near it, air the attic out for 30 minutes, stay out of it meanwhile, put on gloves, soak droppings with disinfectant for 5 minutes and wipe them up. Never sweep or vacuum them (CDC). Bag contaminated insulation, disinfect surfaces, and have a contractor repair any structural damage."],

  // A hole in the wall (ESFI, EPA, CPSC)
  ["it may mean cutting a small access hole at the strongest spot.", "it may mean cutting a small access hole where the smell is strongest. Before anyone cuts, have the wall checked for lead paint if the house was built before 1978, and for asbestos in any older house. Wires and pipes can run behind the wall too, so switch off the power to that area at the breaker and cut with care, or have a professional do it."],

  // Rat bait is poison (EPA)
  ["Using bait stations, snap traps, and live traps, we implement targeted trapping methods without relying on harmful chemicals.", "We use bait stations, snap traps, and live traps, placed where the animals travel. The bait in a bait station is rat poison, so keep children and pets away from it."],
  ["Absolutely. We use safe wildlife removal methods that do not involve harmful poisons or toxic chemicals. Our approach is eco-friendly and pet-friendly, ensuring the safety of your family while effectively removing unwanted animals.", "Tell us about your children and pets before work starts, and keep them away from any trap or bait station. We lean on trapping and sealing rather than poison. Rat bait is poison, and the EPA says it can harm children and pets if it's misused."],
  ["prune tree branches away from roofs, secure soffit vents, and use bait stations in attics or near entry points with professional placement.", "prune tree branches away from roofs, and secure soffit vents."],

  // Opossums, birds and bats: what the law allows (FWC, U.S. Fish and Wildlife Service)
  [" Laws regarding live traps and relocating opossums vary by location, so it’s important to research and adhere to local regulations. If unsure, consult a wildlife removal expert.", " In Florida, a homeowner can live-trap a nuisance opossum, but it can only be released where it was caught, or on 40 or more connected acres in the same county with the landowner's written permission. Parks are off limits without written permission."],
  ["Many bat species, migratory birds, and some reptiles are protected and cannot be removed during maternity or breeding seasons.", `In Florida, ${BAT_SEASON}. Most wild birds are protected all year, and ${BIRDS}. Some reptiles are protected too.`],
  ["Some species, especially certain bats and migratory birds, are protected during maternity and nesting seasons and cannot be excluded until young have fledged.", `In Florida, ${BAT_SEASON}, and ${BIRDS}.`],
  ["Bats and some bird species have protected seasons when exclusions are restricted.", `In Florida, ${BAT_SEASON}, and ${BIRDS}.`],
  // The same two paragraphs as lib/writer-notes.ts may have left them
  ["Migratory birds and some reptiles are protected too, and cannot be removed during breeding seasons.", `Most wild birds are protected all year, and ${BIRDS}. Some reptiles are protected too.`],
  ["and some migratory birds are protected during nesting season.", `and ${BIRDS}.`],

  // Covering a hole in the soffit: only once it's empty
  [" Use removable metal flashing or rigid mesh to cover openings while you confirm no animals are present. Make these repairs reversible so they do not trap wildlife.", " First make sure nothing is using the opening. Then cover it with removable metal flashing or rigid mesh. If you're not sure, or bats or young animals may be inside, leave it open and get an inspection. Shutting bats in is illegal in Florida, and from April 16 to August 14 even a one-way device needs a state permit."],
  ["Yes. Rats, mice, and even bats can enter through gaps as small as one inch.", "Yes. Bats can get through a crevice of just 3/8 inch (FWC), and rats through a gap of about 1/2 inch."],
  ["Temporary weatherproofing is safe and useful when done correctly, but avoid permanent sealing until you confirm no animals are inside. Use metal-backed temporary covers and avoid blocking obvious exit routes.", "Only once you know that no animals are inside. Then a removable metal cover is a useful short-term fix. If you're not sure, leave the opening alone and have it checked."],
  ["and use reversible temporary fixes until a professional inspector confirms vacancies.", "and don't cover any opening until you know no animals are inside."],
];

const TRAPPING_RULES = "https://myfwc.com/wildlifehabitats/wildlife/trapping-rules/";

/** Whole paragraph → its new text, as in pt.ts, so it can carry a link or bold words. */
export const SAFER_PARAGRAPHS: Readonly<Record<string, string>> = {
  "5. Act within 24 hours of capture or inspection, as the rule requires.":
    `**5. Act when you check the trap.** Release the raccoon on the spot or have it put down, but if it has bitten or scratched a person or pet, leave it in the trap and call the county health department first. If you take it off your property, you have ${LIMIT}. When you know it's in there, go within 12 hours.`,
  "No permit for most cases. FWC says property owners, and trappers they hire, don't need to notify FWC or get its approval to take most nuisance wildlife from private property (FWC).":
    `**No permit for one cage trap at home.** You can set one regular-size cage trap on your own property for a nuisance gray squirrel without an FWC permit. From December 31, 2026, setting more than one needs FWC's free permit and training ([FWC](${TRAPPING_RULES})).`,
  "Employing live traps is an efficient approach to dealing with opossums. To maximize their effectiveness, bait these traps with appealing foods like fruits, canned cat food, or peanut butter. Once captured, it’s essential to handle the situation carefully, as opossums may become stressed. Seeking guidance from local wildlife removal experts for proper and safe opossum removal is recommended to ensure the well-being of both the captured animal and your property.":
    "Live traps work well for opossums. You can set one regular-size cage trap on your own property without an FWC permit. From December 31, 2026, more than one needs FWC's free permit and training. Bait the trap with fruit, canned cat food, or peanut butter. Decide what you'll do with the animal before you set the trap. Florida requires traps to be checked at least every 24 hours, and any other native animal caught by mistake has to be let go on the spot. A trapped opossum can only be released where it was caught, released on 40 or more connected acres in the same county with the landowner's written permission, or put down. Do it when you check the trap, or within 12 hours of that check if you take it off your property. Once you know that it's caught, go within 12 hours. Don't handle it, because opossums can bite. If it has bitten or scratched a person or pet, leave it in the trap and call your county health department before you do anything with it. Wash the wound with soap and running water for 15 minutes and see a doctor right away, or a veterinarian for a pet. See our guide to [Florida's wildlife trapping rules](/blog/florida-wildlife-trapping-rules/), or call a wildlife removal company.",
};

type Block = { _type: "block"; children: { text?: string }[]; markDefs?: unknown[] };

const isBlock = (v: unknown): v is Block => !!v && typeof v === "object" && (v as Block)._type === "block" && Array.isArray((v as Block).children);

/** A text or a paragraph with the lists above applied. Anything else, and any other text, comes back as it is. */
export function saferAdvice(v: unknown): unknown {
  if (typeof v === "string") return SAFER.reduce((t, [old, now]) => (t.includes(now) ? t : t.replaceAll(old, now)), v);
  if (!isBlock(v)) return v;
  const text = v.children.map((c) => c?.text ?? "").join("");
  if (!Object.hasOwn(SAFER_PARAGRAPHS, text)) return v;
  const { children, markDefs } = p(SAFER_PARAGRAPHS[text])[0] as Block;
  return { ...v, children, markDefs };
}
