# Mugli 🦆

A funny cartoon landing page for proud Muggles, built with React and Vite. It uses plain CSS and needs no network access at runtime.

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
  styles/global.css       colours, buttons, sections, toast and confetti
  components/
    Nav.jsx               sticky top bar
    Hero.jsx              headline and the joke-telling Muggle
    MuggleCharacter.jsx   SVG Muggle with a rubber duck
    Inventions.jsx        "Amazing Muggle Inventions" grid
    InventionCard.jsx     one invention card (Fellytone, Eckeltricity, …)
    MuggleTest.jsx        "Cast the Spell!" quiz (always 100% Muggle)
    Reviews.jsx           silly wizard reviews
    JoinClub.jsx          "Join the Non-Magical Club" call to action
    Footer.jsx, Toast.jsx, Confetti.jsx, Wave.jsx, SectionTitle.jsx
```
