import { readNumberArray } from "@/helpers/load-numbers";

export function findFirst(nums: number[], target: number): number | undefined {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === target) {
      return i; // first match: stop right here
    }
  }
  return undefined; // target never appeared
}

// Get the array's content
const nums = readNumberArray("src/data/unsorted-decimal-array.json");

// Print out the first occurrence of 694.76 by calling on the func
console.log(findFirst(nums, 694.76));
