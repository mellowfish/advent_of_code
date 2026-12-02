import { describe, expect, it } from "vitest";
import { inputFromFile } from "../lib/input";
import { partOne, partTwo } from "./day_two";

const day = __dirname.split("/").at(-1)!;

describe(day, () => {
  describe("partOne", () => {
    it("handles example input", () => {
      expect(partOne("obbvb")).toEqual(16);
      expect(partOne("roygbv")).toEqual(11);
      expect(partOne("vbgyor")).toEqual(30);
      expect(partOne("vvvvvv")).toEqual(35);
    });

    it("handles full input", () => {
      expect(partOne(inputFromFile({ day }))).toEqual(3926);
    });
  });

  describe("partTwo", () => {
    it("handles example input", () => {
      expect(partTwo("rybryb")).toEqual(32);
      expect(partTwo("vrvbvg")).toEqual(33);
      expect(partTwo("groovyyoyo")).toEqual(55);
      expect(partTwo("roygbvroygbvroygbv")).toEqual(103);
    });

    it("handles full input", () => {
      expect(partTwo(inputFromFile({ day }))).toEqual(6259);
    });
  });
});
