import { useEffect, useState } from 'react';
import { roomCopy } from '../data/site';

type Part = keyof typeof roomCopy.greetings;

/** Morning 5:00–11:59, afternoon 12:00–16:59, evening otherwise (visitor's local time). */
const partOfDay = (d = new Date()): Part => {
  const h = d.getHours();
  if (h >= 5 && h < 12) return 'morning';
  if (h >= 12 && h < 17) return 'afternoon';
  return 'evening';
};

/** "good morning" / "good afternoon" / "good evening", kept current while the page is open. */
export function useGreeting(): string {
  const [part, setPart] = useState(partOfDay);
  useEffect(() => {
    const id = setInterval(() => setPart(partOfDay()), 60_000);
    return () => clearInterval(id);
  }, []);
  return roomCopy.greetings[part];
}
