const ENERGY_OPTIONS = [
  {
    id: "relax",
    label: "Desligar o Cérebro",
    genres: "casual,indie,puzzle,simulation",
  },
  {
    id: "story",
    label: "História Imersiva",
    genres: "adventure,role-playing-games-rpg",
  },
  {
    id: "action",
    label: "Ação Rápida",
    genres: "action,shooter,fighting,arcade",
  },
];

const TIME_OPTIONS = [
  {
    id: "15",
    label: "15 min (Rápido)",
    maxPlaytime: 5,
  },
  {
    id: "45",
    label: "45 min (Médio)",
    maxPlaytime: 20,
  },
  {
    id: "120",
    label: "2h+ (Maratona)",
    maxPlaytime: 999,
  },
];

const PLATFORMS = [
  "Steam",
  "PlayStation",
  "Xbox",
  "Epic",
  "Ubisoft",
  "Outro",
];

export { ENERGY_OPTIONS, TIME_OPTIONS, PLATFORMS };