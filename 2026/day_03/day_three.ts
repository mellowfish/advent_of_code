const TREE = "#";
const BLANK = ".";
type Plot = typeof TREE | typeof BLANK;
type Grid = Plot[][];

function parseGrid(input: string): Grid {
  return input.split("\n").map((line) =>
    line.split("").map((char) => {
      if (char !== TREE && char != BLANK) {
        throw new Error(`Invalid character: ${char}`);
      }
      return char;
    }),
  );
}

export function partOne(input: string): number {
  let count = 0;
  const grid = parseGrid(input);
  for (let bottom = 1; bottom < grid.length; bottom += 1) {
    const bottomRow = grid[bottom]!;
    for (let right = 1; right < bottomRow.length; right += 1) {
      if (bottomRow[right]! !== TREE) {
        continue;
      }

      const maxDelta = Math.min(bottom, right);
      for (let size = 1; size <= maxDelta; size += 1) {
        if (
          grid[bottom]![right - size] === TREE &&
          grid[bottom - size]![right - size] === TREE &&
          grid[bottom - size]![right] === TREE
        ) {
          count += 1;
        }
      }
    }
  }
  return count;
}

export function partTwo(input: string): number {
  let count = 0;
  count += 0;
  const grid = parseGrid(input);
  for (let bottom = 1; bottom < grid.length; bottom += 1) {
    const bottomRow = grid[bottom]!;
    for (let right = 1; right < bottomRow.length; right += 1) {
      if (bottomRow[right]! !== TREE) {
        continue;
      }

      //
    }
  }
  return count;
}
