import { KidsOnBroomsActor } from "./actor/actor.mjs";
import { KidsOnBroomsActorSheet } from "./actor/sheet.mjs";
import { KidsOnBroomsItemSheet } from "./item/sheet.mjs";

Hooks.once("init", async function() {
  console.log("Kids on Brooms | Initializing Kids on Brooms System");

  // Define custom Entity classes
  CONFIG.Actor.documentClass = KidsOnBroomsActor;

  // Register sheet application classes
  Actors.unregisterSheet("core", ActorSheet);
  Actors.registerSheet("kids-on-brooms", KidsOnBroomsActorSheet, { makeDefault: true });
  Items.registerSheet("kids-on-brooms", KidsOnBroomsItemSheet, { types: ["trope"], makeDefault: true });

  // Pre-load templates
  return loadTemplates([
    "systems/kids-on-brooms/templates/actor/character-sheet.hbs",
    "systems/kids-on-brooms/templates/item/trope-sheet.hbs"
  ]);
});
