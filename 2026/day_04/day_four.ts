const _letters = ["r", "o", "y", "g", "b", "v"];

export function permute(brokenBarcode: string[]): string[][] {
  let uniqueLetters = [
    ...new Set(brokenBarcode.filter((letter) => letter !== "?")),
  ];
  if (uniqueLetters.length === 0) {
    uniqueLetters = ["r"];
  }
  let permutations = [brokenBarcode];
  for (let i = 0; i < brokenBarcode.length; i++) {
    if (brokenBarcode[i] !== "?") {
      continue;
    }
    permutations = permutations
      .map((barcode) =>
        uniqueLetters.map((letter) => barcode.toSpliced(i, 1, letter)),
      )
      .flat(1);
  }
  return permutations;
}

function instructionsCoverBarcode(
  instructions: string[],
  barcode: string[],
): boolean {
  const countInstructions = instructions.length;
  for (let i = 0; i < barcode.length; i++) {
    if (barcode[i] !== instructions[i % countInstructions]) {
      return false;
    }
  }
  return true;
}

export function fixBarcode(brokenBarcode: string[]): string[][] {
  return permute(brokenBarcode)
    .map((barcode) => {
      const instructions: string[] = [];
      for (let i = 0; i < barcode.length; i++) {
        instructions.push(barcode[i]!);
        if (instructionsCoverBarcode(instructions, barcode)) {
          return [barcode, instructions];
        }
      }
      return [barcode, barcode];
    })
    .sort(([_barcodeA, instructionsA], [_barcodeB, instructionsB]) => {
      if (instructionsA!.length < instructionsB!.length) {
        return -1;
      }
      if (instructionsB!.length < instructionsA!.length) {
        return 1;
      }
      return 0;
    })[0]!;
}

export function partOne(input: string): number {
  return input
    .split("\n")
    .map((line) => {
      const brokenBarcode = line.split("");
      const [_fixedBarcode, instructions] = fixBarcode(brokenBarcode);
      return instructions!.length;
    })
    .reduce((sum, num) => sum + num, 0);
}

export function partTwo(input: string): number {
  const brokenBarcode = input.split("").filter((letter) => letter !== "\n");
  const [fixedBarcode, instructions] = fixBarcode(brokenBarcode);
  console.log(`${fixedBarcode}: ${instructions}`);
  return instructions!.length;
}
