# Kids on Brooms for Foundry VTT (v14)

A lightweight, thematic Foundry VTT system for the **Kids on Brooms** roleplaying game, built following the modern patterns of the `dnd5e` system for Foundry v14 compatibility.

## Features

- **Thematic Character Sheets:** A layout inspired by the physical character sheet with tabs for Stats, Details, and Inventory.
- **Core Stat Management:** Track Brains, Brawn, Fight, Flight, Charm, and Grit with assigned die types (d4-d20).
- **Adversity & Magic Tracking:** Dedicated fields for Adversity Tokens and Magic bonuses.
- **Inventory & Details:** Specialized sections for Wands, Brooms, Tropes, and character backgrounds.
- **Interactive Rolling:** Clickable stat labels to trigger rolls using the assigned die type.

## Installation

To install this system in your local Foundry VTT environment, follow these steps:

1.  **Locate your User Data folder:**
    - Open Foundry VTT.
    - Go to the **Configuration** tab.
    - Note the **User Data Path**.
2.  **Navigate to the Systems folder:**
    - Open your file explorer and go to `<User Data Path>/Data/systems`.
3.  **Clone or Copy the Files:**
    - Create a new folder named `kids-on-brooms`.
    - Copy all the files from this repository into that folder.
    - *Alternatively, if using git:* `git clone https://github.com/your-username/kids-on-brooms.git`
4.  **Restart Foundry VTT:**
    - Once the files are in place, restart Foundry VTT.
5.  **Create a World:**
    - Go to the **Game Worlds** tab.
    - Click **Create World**.
    - Select **Kids on Brooms** from the **Game System** dropdown.

## Development

This system is built using:
- **ES Modules (.mjs)** for clean, modular JavaScript logic.
- **Handlebars (.hbs)** for flexible and dynamic character sheets.
- **CSS Grid/Flexbox** for a responsive and organized UI.

### Project Structure
- `module/`: Core JavaScript logic (Actors, Sheets).
- `templates/`: Handlebars templates for the UI.
- `css/`: System styling.
- `lang/`: Localization files.
- `system.json`: System manifest.
- `template.json`: Data schema definitions.

## Credits

Created by Luke Preston. Based on the *Kids on Brooms* RPG by Hunters Entertainment and Renegade Game Studios.
