export type EventCategory =
  | "celebration"
  | "workshop"
  | "plantation"
  | "awareness"
  | "fundraiser"
  | "other";

export const EVENT_CATEGORIES: ReadonlyArray<{
  id: EventCategory;
  label: string;
}> = [
  { id: "celebration", label: "Celebration" },
  { id: "workshop", label: "Workshop" },
  { id: "plantation", label: "Plantation Drive" },
  { id: "awareness", label: "Awareness" },
  { id: "fundraiser", label: "Fundraiser" },
  { id: "other", label: "Community Event" },
];

export type CalendarEvent = {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string | null;
  endTime: string | null;
  location: string | null;
  category: EventCategory;
  description: string;
  createdAt: string;
};
