import { test, expect } from "vitest";
import { binarySearch } from "@/binary-search";
import { readNumberArray } from "@/helpers/load-numbers";

const nums = readNumberArray("src/data/sorted-decimal-array.json");

test("returns the index of the target when it is found", () => {
  expect(binarySearch(nums, 999.85)).toBe(999);
});

test("returns undefined when the target is missing", () => {
  expect(binarySearch(nums, 1234.56)).toBeUndefined();
});
