import { describe, expect, it } from "vitest";
import { inputFromFile } from "../lib/input";
import { partOne, partTwo } from "./day_one";

const day = __dirname.split("/").at(-1)!;

describe(day, () => {
  describe("partOne", () => {
    it("handles example input", () => {
      expect(partOne(inputFromFile({ day, name: "example_01" }))).toEqual(
        186276,
      );
    });

    it("handles full input", () => {
      expect(partOne(inputFromFile({ day }))).toEqual(182499840);
    });
  });

  describe("partTwo", () => {
    it("handles example input", () => {
      expect(partTwo(inputFromFile({ day, name: "example_01" }))).toEqual(
        193050,
      );
    });

    it("handles full input", () => {
      expect(partTwo(inputFromFile({ day }))).toEqual(138043584);
    });
  });
});
