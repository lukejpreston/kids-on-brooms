/**
 * Extend the base ItemSheet to support Kids on Brooms items.
 * @extends {ItemSheet}
 */
export class KidsOnBroomsItemSheet extends ItemSheet {
  /** @override */
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["kids-on-brooms", "sheet", "item"],
      width: 520,
      height: 600
    });
  }

  /** @override */
  get template() {
    return `systems/kids-on-brooms/templates/item/${this.item.type}-sheet.hbs`;
  }

  /** @override */
  getData() {
    const context = super.getData();
    const itemData = context.data;
    context.system = itemData.system;
    context.flags = itemData.flags;

    if ( this.item.type === "trope" ) {
      context.strengthsText = context.system.strengths?.join("\n") ?? "";
      context.flawsText = context.system.flaws?.join("\n") ?? "";
      context.questionsText = context.system.questions?.join("\n") ?? "";
      const statLabels = {
        flight: "KOB.StatFlight",
        brains: "KOB.StatBrains",
        grit: "KOB.StatGrit",
        charm: "KOB.StatCharm",
        brawn: "KOB.StatBrawn",
        fight: "KOB.StatFight"
      };
      context.stats = Object.entries(statLabels).map(([key, label]) => ({
        key,
        label,
        value: context.system.stats?.[key] ?? "d4"
      }));
    }
    return context;
  }

  /** @override */
  _updateObject(event, formData) {
    for ( const key of ["system.strengths", "system.flaws", "system.questions"] ) {
      if ( typeof formData[key] === "string" ) {
        formData[key] = formData[key].split("\n").map(s => s.trim()).filter(Boolean);
      }
    }
    return super._updateObject(event, formData);
  }
}
