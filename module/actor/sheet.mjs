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
      const statBonus = Number(dataset.statBonus) || 0;
      const magic = Number(dataset.magic) || 0;
      const totalBonus = statBonus + magic;
      const formula = totalBonus !== 0
        ? `1${dataset.roll} + ${totalBonus}`
        : `1${dataset.roll}`;
      const baseLabel = dataset.label ? `Rolling ${dataset.label}` : "";
      const parts = [];
      if (statBonus !== 0) parts.push(`Stat ${statBonus >= 0 ? "+" : ""}${statBonus}`);
      if (magic !== 0) parts.push(`Magic ${magic >= 0 ? "+" : ""}${magic}`);
      const flavor = parts.length ? `${baseLabel} (${parts.join(", ")})`.trim() : baseLabel;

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
