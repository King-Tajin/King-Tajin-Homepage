export type GameId = "minecraft" | "slots-and-daggers";

export interface GameOption {
  id: GameId;
  label: string;
  source: string;
  icon: string;
}

export const DEFAULT_GAME: GameId = "minecraft";

export const GAMES: GameOption[] = [
  {
    id: "minecraft",
    label: "Minecraft",
    source: "Modrinth",
    icon: "/images/icons/minecraft_social_icon.png",
  },
  {
    id: "slots-and-daggers",
    label: "Slots and Daggers",
    source: "Thunderstore",
    icon: "/images/icons/S&D.png",
  },
];

export const getGame = (id: GameId): GameOption =>
  GAMES.find((game) => game.id === id) ?? GAMES[0];
