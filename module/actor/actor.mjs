/**
 * Extend the base Actor class to support Kids on Brooms mechanics.
 * @extends {Actor}
 */
export class KidsOnBroomsActor extends Actor {
  /** @override */
  prepareData() {
    super.prepareData();
  }

  /** @override */
  prepareDerivedData() {
    const actorData = this;
    const systemData = actorData.system;

    // Any derived data logic goes here
    // For Kids on Brooms, most data is stored directly
  }
}
