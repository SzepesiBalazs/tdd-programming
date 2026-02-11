/* import validatePassword from "../src/passwordValidator.js";

test("rejects passwords shorter than 8 characters", () => {
  expect(validatePassword("abcdefg")).toBe(false);
});

test("accept passwords longer or atleast 8 characters", () => {
  expect(validatePassword("abcdefgh")).toBe(true);
});

test("the password must contain atleast 1 letter.", () => {
  expect(validatePassword("12345678")).toBe(false);
}); */

import calculatePrice, { highSeason } from "../src/priceCalculator.js";

test("Price is 1000 for 1 night and +100 for booking.", () => {
  expect(calculatePrice(1)).toBe(1100);
});

test("Return undefined if night input is a string", () => {
  expect(calculatePrice("a")).toBe(undefined);
});

test("Return undefined if night input is an empty string", () => {
  expect(calculatePrice(" ")).toBe(undefined);
});

test("Price is 3100 after 4 days because its discounted and not in highseason", () => {
  expect(calculatePrice(4)).toBe(3100);
});

test("Price is 1350 for 1 night, because highSeason is on.", () => {
    const customdate = new Date("2026-08-11")
    expect(calculatePrice(1, customdate)).toBe(1350);
});

test("Price is 3850 for 4 night, because highSeason is on.", () => {
    const customdate = new Date("2026-08-11")
    expect(calculatePrice(4, customdate)).toBe(3850);
});

