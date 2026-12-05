import { describe, expect, it } from "vitest";
import { inputFromFile } from "../lib/input";
import { partOne, partTwo } from "./day_four";

const day = __dirname.split("/").at(-1)!;

describe(day, () => {
  describe("partOne", () => {
    it("handles example input", () => {
      expect(partOne(inputFromFile({ day, name: "example_01" }))).toEqual(16);
    });

    it("handles full input", () => {
      expect(partOne(inputFromFile({ day }))).toEqual(7902);
    });
  });

  describe("partTwo", () => {
    it.todo("handles example input", () => {
      expect(partTwo(inputFromFile({ day, name: "example_01" }))).toEqual(16);
    });

    it.todo("handles full input", () => {
      expect(partTwo(inputFromFile({ day }))).toEqual(42);
    });
  });
});
