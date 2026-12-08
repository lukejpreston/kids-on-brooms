/**
 * Extend the base ActorSheet to support Kids on Brooms characters.
 * @extends {ActorSheet}
 */
export class KidsOnBroomsActorSheet extends ActorSheet {
  /** @override */
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["kids-on-brooms", "sheet", "actor"],
      template: "systems/kids-on-brooms/templates/actor/character-sheet.hbs",
      width: 600,
      height: 800,
      tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "stats" }]
    });
  }

  /** @override */
  getData() {
    const context = super.getData();
    const actorData = context.data;
    context.system = actorData.system;
    context.flags = actorData.flags;
    return context;
  }

  /** @override */
  activateListeners(html) {
    super.activateListeners(html);

    // Rollable stats
    html.find(".roll-stat").click(this._onRoll.bind(this));
  }

  /**
   * Handle clickable rolls.
   * @param {Event} event   The originating click event
   * @private
   */
  async _onRoll(event) {
    event.preventDefault();
    const element = event.currentTarget;
    const dataset = element.dataset;

    if (dataset.roll) {
      const magic = Number(dataset.magic) || 0;
      const formula = magic > 0 ? `1${dataset.roll} + ${magic}` : `1${dataset.roll}`;
      const baseLabel = dataset.label ? `Rolling ${dataset.label}` : "";
      const flavor = magic > 0 ? `${baseLabel} (Magic +${magic})`.trim() : baseLabel;

      const roll = new Roll(formula, this.actor.getRollData());
      await roll.evaluate();
      await roll.toMessage({
        speaker: ChatMessage.getSpeaker({ actor: this.actor }),
        flavor,
        rollMode: game.settings.get("core", "rollMode")
      });
    }
  }
}
