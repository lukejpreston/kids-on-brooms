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

    // Rollable stats (normal & magic)
    html.find(".roll-stat").click(this._onRoll.bind(this));
    html.find(".roll-magic").click(this._onMagicRoll.bind(this));
  }

  /**
   * Handle standard stat rolls (stat die + stat bonus).
   * @param {Event} event   The originating click event
   * @private
   */
  async _onRoll(event) {
    event.preventDefault();
    const dataset = event.currentTarget.dataset;
    if (!dataset.roll) return;

    const statBonus = Number(dataset.statBonus) || 0;
    const formula = statBonus !== 0
      ? `1${dataset.roll} + ${statBonus}`
      : `1${dataset.roll}`;
    const baseLabel = dataset.label ? `Rolling ${dataset.label}` : "";
    const flavor = statBonus !== 0
      ? `${baseLabel} (Stat ${statBonus >= 0 ? "+" : ""}${statBonus})`.trim()
      : baseLabel;

    const roll = new Roll(formula, this.actor.getRollData());
    await roll.evaluate();
    await roll.toMessage({
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      flavor,
      rollMode: game.settings.get("core", "rollMode")
    });
  }

  /**
   * Handle magic stat rolls (stat die + magic die + stat bonus + magic bonus).
   * @param {Event} event   The originating click event
   * @private
   */
  async _onMagicRoll(event) {
    event.preventDefault();
    const dataset = event.currentTarget.dataset;
    if (!dataset.roll) return;

    const magicDie = dataset.magicDie || "d4";
    const statBonus = Number(dataset.statBonus) || 0;
    const magicBonus = Number(dataset.magic) || 0;
    const totalBonus = statBonus + magicBonus;

    const formula = totalBonus !== 0
      ? `1${dataset.roll} + 1${magicDie} + ${totalBonus}`
      : `1${dataset.roll} + 1${magicDie}`;

    const baseLabel = dataset.label ? `Rolling ${dataset.label} (Magic)` : "Magic Roll";
    const parts = [];
    if (statBonus !== 0) parts.push(`Stat ${statBonus >= 0 ? "+" : ""}${statBonus}`);
    if (magicBonus !== 0) parts.push(`Magic ${magicBonus >= 0 ? "+" : ""}${magicBonus}`);
    const flavor = parts.length ? `${baseLabel} (${parts.join(", ")})`.trim() : baseLabel;

    const roll = new Roll(formula, this.actor.getRollData());
    await roll.evaluate();
    await roll.toMessage({
      speaker: ChatMessage.getSpeaker({ actor: this.actor }),
      flavor,
      rollMode: game.settings.get("core", "rollMode")
    });
  }

  /** @override */
  async _onDropItem(event, data) {
    if ( !this.actor.isOwner ) return false;
    const item = await Item.implementation.fromDropData(data);
    if ( item?.type !== "trope" ) return super._onDropItem(event, data);
    return this._onDropTrope(item);
  }

  /**
   * Handle dropping a trope onto the character sheet, applying its details without embedding the item.
   * @param {Item} trope   The trope item being dropped
   * @private
   */
  _onDropTrope(trope) {
    const statLabels = {
      flight: "KOB.StatFlight",
      brains: "KOB.StatBrains",
      grit: "KOB.StatGrit",
      charm: "KOB.StatCharm",
      brawn: "KOB.StatBrawn",
      fight: "KOB.StatFight"
    };
    const lines = [];
    const stats = Object.entries(statLabels)
      .map(([key, label]) => trope.system.stats?.[key] ? `${game.i18n.localize(label)} ${trope.system.stats[key]}` : null)
      .filter(Boolean);
    if ( stats.length ) lines.push(`${game.i18n.localize("KOB.Stats")}: ${stats.join(", ")}`);
    if ( trope.system.strengths?.length ) {
      lines.push(`${game.i18n.localize("KOB.LikelyStrengths")}: ${trope.system.strengths.join(", ")}`);
    }
    if ( trope.system.flaws?.length ) {
      lines.push(`${game.i18n.localize("KOB.LikelyFlaws")}: ${trope.system.flaws.join(", ")}`);
    }
    if ( trope.system.questions?.length ) {
      lines.push(`${game.i18n.localize("KOB.Questions")}:`);
      lines.push(...trope.system.questions.map(q => `- ${q}`));
    }
    return this.actor.update({
      "system.details.trope": trope.name,
      "system.details.age": trope.system.age,
      "system.details.description": lines.join("\n")
    });
  }
}
