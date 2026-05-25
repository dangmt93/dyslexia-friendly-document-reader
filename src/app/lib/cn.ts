import clsx from "clsx";
import type { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * A utility function that combines multiple class names into one.
 * It takes a variable number of arguments, each of which can be a string, an array of strings, or an object.
 * Strings are added to the class list as is. Arrays are flattened and added to the class list. Objects are
 * converted to class names using the `clsx` library, and then added to the class list.
 * The resulting class list is then passed to `twMerge` to handle tailwind class name merging.
 *
 * @param {ClassValue} classes - A variable number of arguments, each of which can be a string, an array of strings, or an object.
 * @returns {string} - A string containing all the class names, merged by `twMerge`.
 * 
 * @example
 * 	const classes = cn("bg-white", "text-black", { "border-2": pending }); // "bg-white text-black", adds "border-2" if pending is true
 */
export function cn(...classes: ClassValue[]): string {
    return twMerge(clsx(classes));
};
