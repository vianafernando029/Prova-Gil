export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomTime(): string {
  const h = randomInt(0, 23).toString().padStart(2, '0');
  const m = randomInt(0, 59).toString().padStart(2, '0');
  return `${h}:${m}`;
}