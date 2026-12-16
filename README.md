# Mugli 🦆

A wizard-school styled landing page for proud Muggles, built with React and Vite: midnight blue, burgundy and gold, parchment cards, floating candles and a starry castle sky. It uses plain CSS and SVG, only system/locally installed serif fonts, and needs no network access at runtime.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Other commands

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Project layout

```
src/
  App.jsx                 page layout plus shared confetti and toast state
  data.jsx                jokes, inventions, spells, reviews and perks
  styles/global.css       palette, fonts, parchment, buttons, toast and confetti
  components/
    NightSky.jsx          fixed starry sky, moon, shooting stars, floating candles
    Nav.jsx               sticky top bar with the original Mugli duck crest
    Hero.jsx              headline, castle silhouette and the joke-telling Muggle
    Castle.jsx            original SVG castle silhouette with lit windows
    MuggleCharacter.jsx   storybook SVG Muggle with a rubber duck
    Inventions.jsx        "Amazing Muggle Inventions" grid
    InventionCard.jsx     one invention card (Fellytone, Eckeltricity, …)
    MuggleTest.jsx        "Cast the Spell!" quiz (always 100% Muggle)
    Reviews.jsx           silly wizard reviews on sealed parchment letters
    JoinClub.jsx          "Join the Non-Magical Club" call to action
    Footer.jsx, Toast.jsx, Confetti.jsx, Divider.jsx, SectionTitle.jsx
```
