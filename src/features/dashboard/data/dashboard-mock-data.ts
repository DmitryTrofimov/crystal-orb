export const stats = [
  {
    label: "Total Cards",
    value: "4 728",
    accent: "blue" as const,
  },
  {
    label: "Unique Cards",
    value: "312",
    accent: "purple" as const,
  },
  {
    label: "Decks",
    value: "12",
    accent: "gold" as const,
  },
  {
    label: "Foils",
    value: "18",
    accent: "teal" as const,
  },
];

export const raritySegments = [
  { name: "Common", percent: 46, color: "#a855f7" },
  { name: "Uncommon", percent: 28, color: "#4d8cff" },
  { name: "Rare", percent: 17, color: "#eab308" },
  { name: "Mythic Rare", percent: 9, color: "#f97316" },
];

export const recentActivity = [
  {
    id: "1",
    title: "Scanned 12 new cards",
    time: "2h ago",
    icon: "camera" as const,
    accent: "#4d8cff",
  },
  {
    id: "2",
    title: "Created a new deck: Mono-Blue Control",
    time: "3h ago",
    icon: "deck" as const,
    accent: "#a855f7",
  },
  {
    id: "3",
    title: "AI analysis completed: Your deck is ready!",
    time: "4h ago",
    icon: "sparkles" as const,
    accent: "#a855f7",
  },
];
