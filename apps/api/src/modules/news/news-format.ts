const formatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export function formatNewsDate(date: string): string { return formatter.format(new Date(date + 'T00:00:00Z')); }
export function publicNews<T extends {date:string}>(items: T[]) {
  return [...items].reverse().sort((a,b)=>b.date.localeCompare(a.date)).map(item=>({...item,date:formatNewsDate(item.date),dateISO:item.date}));
}
