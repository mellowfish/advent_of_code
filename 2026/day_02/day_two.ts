type Waypoint = "r" | "o" | "y" | "g" | "b" | "v";
type Program = Waypoint[];

const waypointMap = {
  r: { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5 },
  o: { r: 5, o: 6, y: 1, g: 2, b: 3, v: 4 },
  y: { r: 4, o: 5, y: 6, g: 1, b: 2, v: 3 },
  g: { r: 3, o: 4, y: 5, g: 6, b: 1, v: 2 },
  b: { r: 2, o: 3, y: 4, g: 5, b: 6, v: 1 },
  v: { r: 1, o: 2, y: 3, g: 4, b: 5, v: 6 },
};

function programFromInput(input: string): Program {
  const program: Program = [];
  for (const letter of input) {
    if (waypointMap[letter as Waypoint] === undefined) {
      throw new Error(`invalid input: ${letter}`);
    }
    program.push(letter as Waypoint);
  }
  return program;
}

function runProgram(program: Program): number {
  let distance = 0;
  let currentWaypoint: Waypoint = "r";
  for (const nextWaypoint of program) {
    distance += waypointMap[currentWaypoint][nextWaypoint];
    currentWaypoint = nextWaypoint;
  }
  return distance;
}

export function partOne(input: string): number {
  return runProgram(programFromInput(input));
}

function optimizeProgramLength(program: Program): Program {
  const newProgram: Program = [];
  let currentWaypoint: Waypoint = "r";
  while (program.length > 0) {
    let nextWaypointDistance = 0;
    let nextWaypoint: Waypoint = "r"; // doesn't matter, immediately overwritten
    for (const possibleNextWaypoint of program) {
      const distance = waypointMap[currentWaypoint][possibleNextWaypoint];
      if (distance > nextWaypointDistance) {
        nextWaypointDistance = distance;
        nextWaypoint = possibleNextWaypoint;
      }
    }
    newProgram.push(nextWaypoint);
    program.splice(program.indexOf(nextWaypoint), 1);
    currentWaypoint = nextWaypoint;
  }
  return newProgram;
}

export function partTwo(input: string): number {
  return runProgram(optimizeProgramLength(programFromInput(input)));
}
