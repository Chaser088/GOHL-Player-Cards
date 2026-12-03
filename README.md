# GOHL Player Cards

A small website that turns the GOHL stats spreadsheet into a percentile card for every player. You can search for a player, open their card, and download it as an image.

## Running it on your computer

### One-time setup

1. Install Node.js (version 20 or newer). Download the "LTS" installer from https://nodejs.org and run it.
2. Open Terminal and check it worked:
   ```
   node -v
   ```
   You should see something like `v20.x.x` or higher.
3. Get the code (skip this if you already have the folder):
   ```
   git clone https://github.com/Chaser088/GOHL-Player-Cards.git
   ```
4. Go into the folder and install the app's dependencies:
   ```
   cd GOHL-Player-Cards
   npm install
   ```

### Every time you want to run it

1. In Terminal, from the `GOHL-Player-Cards` folder:
   ```
   git pull
   npm run dev
   ```
2. Open http://localhost:3000 in your browser.
3. To stop the app, press `Ctrl + C` in Terminal.

If `git pull` brought in new changes and the app then fails to start, run `npm install` again and retry.

## Using the site

- The home page lists every player, ranked by overall score. Use the search box and the team/position filters to find someone.
- Click a player to open their card.
- Click **Download image** at the top right of a card to save it as a PNG.

The circles on each card are league percentiles from 0 to 100: green is 70 or above, yellow is 50 to 69, red is below 50.

## Updating the stats

The site reads one file:

```
Desktop/GOHL-Player-Cards/GOHL Data 2026_27 - Sheet2 (1).csv
```

To update the cards, export the sheet as a CSV and save it over that file, keeping the same name and the same column headers. Then stop the app (`Ctrl + C`) and start it again with `npm run dev`.

If you need to use a different file name, change the path at the top of `lib/players.ts`.

## Changing which stats appear on the card

Open `lib/players.ts`. Near the top are three lists: `DEFENSE`, `SHOOTING` and `PLAYDRIVING`. Each line is a pair: the label shown on the card, then the spreadsheet column it comes from. For example:

```
["Hits", "Hits/60 P"],
```

Add, remove or reorder lines to change the card. The column name must match the spreadsheet header exactly, and it should be a percentile column (the ones ending in `P`).

## Troubleshooting

- **`npm: command not found`**: Node.js isn't installed, or Terminal was open during the install. Close Terminal, reopen it, and try again.
- **"Port 3000 is in use"**: the app is already running in another Terminal window. Use the address it prints instead (usually http://localhost:3001), or close the other window.
- **A player is missing or a number looks wrong**: check that row in the CSV. Rows without a player name are skipped, and blank cells show as 0.
