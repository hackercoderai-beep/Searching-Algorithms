import { readNumberArray } from "@/helpers/load-numbers";

export function binarySearch(nums: number[], target: number): number | undefined {
  let low = 0;
  let high = nums.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    if (nums[mid] === target) {
      return mid; // found it
    }

    if (nums[mid] < target) {
      low = mid + 1; // target is in the right half
    } else {
      high = mid - 1; // target is in the left half
    }
  }

  return undefined; // search space is empty: target not present
}

// Get the array's content
const nums = readNumberArray("src/data/sorted-decimal-array.json");

// Print out the index of 999.85 by calling on the func
console.log(binarySearch(nums, 999.85));
