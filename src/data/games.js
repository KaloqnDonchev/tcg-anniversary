// Order matches TCG_Anniversary.docx.
// `logo`: put the official logo in public/logos/ and set the path here
// (transparent SVG or PNG, ideally ~600px wide). While it is null the tile and
// the mission screen show the game's name set in type instead.
export const games = [
  { id: 'riftbound', name: 'Riftbound', logo: null },
  { id: 'mtg', name: 'Magic: the Gathering', logo: null },
  { id: 'fab', name: 'Flesh and Blood', logo: null },
  { id: 'onepiece', name: 'One Piece', logo: null },
  { id: 'lorcana', name: 'Disney Lorcana', logo: null },
]

export const gameById = Object.fromEntries(games.map((g) => [g.id, g]))
