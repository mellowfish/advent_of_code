function tallyInventory(input: string): [number, number][] {
  const tallyMap = new Map<number, number>();
  input.split("\n").forEach((line) => {
    const partId = parseInt(line);
    const newCount = (tallyMap.get(partId) ?? 0) + 1;
    tallyMap.set(partId, newCount);
  });
  return [...tallyMap.entries()].sort((a, b) => {
    if (a[1] < b[1]) {
      return -1;
    }
    if (a[1] > b[1]) {
      return 1;
    }
    return 0;
  });
}

export function partOne(input: string): number {
  return tallyInventory(input)
    .slice(-3)
    .reduce((total, [partId, _count]) => total * partId, 1);
}

export function partTwo(input: string): number {
  return tallyInventory(input)
    .slice(0, 3)
    .reduce((total, [partId, _count]) => total * partId, 1);
}
