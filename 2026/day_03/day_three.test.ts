import { describe, expect, it } from "vitest";
import { inputFromFile } from "../lib/input";
import { grid } from "../lib/text";
import { partOne, partTwo } from "./day_three";

const day = __dirname.split("/").at(-1)!;

describe(day, () => {
  describe("partOne", () => {
    it("handles example input", () => {
      expect(
        partOne(grid`
          #...#
          .....
          .....
          .....
          #...#
        `),
      ).toEqual(1);
      expect(
        partOne(grid`
          .#..#
          .....
          .....
          .#..#
          .....
        `),
      ).toEqual(1);
      expect(
        partOne(grid`
          .....
          .....
          .##..
          .##..
          .....
        `),
      ).toEqual(1);
      expect(
        partOne(grid`
          #.###
          .##.#
          ##.##
          .#.#.
          .##.#
        `),
      ).toEqual(1);

      expect(
        partOne(grid`
          #..#
          .##.
          .##.
          #..#
        `),
      ).toEqual(2);
      expect(
        partOne(grid`
          #...#
          .....
          ..#.#
          .....
          #.#.#
        `),
      ).toEqual(2);
      expect(
        partOne(grid`
          #...#..
          .......
          ..#...#
          .......
          #...#..
          .......
          ..#...#
        `),
      ).toEqual(2);
      expect(
        partOne(grid`
          .##..
          .##.#
          .....
          #.##.
          ..##.
        `),
      ).toEqual(2);

      expect(
        partOne(grid`
          #.#.#
          .....
          #.#.#
          .....
          #.#.#
        `),
      ).toEqual(5);

      expect(
        partOne(grid`
          #####
          #####
          #####
          #####
          #####
        `),
      ).toEqual(30);
    });

    it("handles full input", () => {
      expect(partOne(inputFromFile({ day }))).toEqual(288);
    });
  });

  describe("partTwo", () => {
    it.todo("handles example input", () => {
      expect(
        partTwo(grid`
          #...#
          .....
          .....
          .....
          #...#
        `),
      ).toEqual(1);
      expect(
        partTwo(grid`
          .#...
          ....#
          .....
          #....
          ...#.
        `),
      ).toEqual(1);
      expect(
        partTwo(grid`
          ..#..
          .....
          #...#
          .....
          ..#..
        `),
      ).toEqual(1);

      expect(
        partTwo(grid`
          #..#..#
          .......
          .......
          #..#..#
          .......
          .......
          #..#..#
        `),
      ).toEqual(6);
      expect(
        partTwo(grid`
          ..#....
          ....#..
          .#....#
          ...#...
          #....#.
          ..#....
          ....#..
        `),
      ).toEqual(6);

      expect(
        partTwo(grid`
          #.###
          .##.#
          ##.##
          .#.#.
          .##.#
        `),
      ).toEqual(5);

      expect(
        partTwo(grid`
          #######
          #######
          #######
          #######
          #######
          #######
          #######
        `),
      ).toEqual(196);
    });

    it.todo("handles full input", () => {
      expect(partTwo(inputFromFile({ day }))).toEqual(42);
    });
  });
});
