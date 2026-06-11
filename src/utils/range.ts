/**
 * Generate an array of numbers representing a range from min to max with a specified step.
 *
 * @param {number} min - The starting value of the range.
 * @param {number} max - The ending value of the range.
 * @param {number} step - The increment between each value in the range.
 * @returns {number[]} - An array of numbers representing the range.
 */
export const generateRange = (
    min: number,
    max: number,
    step: number,
): number[] =>
    Array.from(
        { length: Math.floor((max - min) / step) + 1 },
        (_, i) => Number((min + i * step).toFixed(10)),
        //! toFixed -> to avoid floating point precision issues, esp. when dealing with decimal steps
		
    );
