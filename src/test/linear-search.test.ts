import { test, expect } from "vitest";
import { findFirst } from "@/linear-search";
import { readNumberArray } from "@/helpers/load-numbers";

const nums = readNumberArray("src/data/unsorted-decimal-array.json");

test("returns the index of the first occurrence of 694.76 when it is found", () => {
  expect(findFirst(nums, 694.76)).toBe(999);
});

test("returns undefined when the target is missing", () => {
  expect(findFirst(nums, 1234.56)).toBeUndefined();
});
