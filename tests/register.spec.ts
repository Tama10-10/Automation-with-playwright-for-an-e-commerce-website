import { faker } from "@faker-js/faker";
import { expect, Page, test } from "@playwright/test";
import { generateRandomNumber } from "../randomNumber";
let page: Page;
test.beforeAll(async ({ browser }) => {
  page = await browser.newPage();
});
test("User registration", async () => {
  await page.goto("https://ratul.staging.dokandev.com");
  const link = await page.getByRole("link", { name: "Signup" });
  await page.waitForTimeout(5000);
  await link.click();
  await page
    .getByRole("textbox", { name: "First Name" })
    .fill(faker.person.firstName());
  await page
    .getByRole("textbox", { name: "Last Name" })
    .fill(faker.person.lastName());
  await page
    .getByRole("textbox", { name: "Email" })
    .fill(`tamadebnath200${generateRandomNumber(1000, 9999)}@gmail.com`);
  await page.locator("#reg-password").fill("123456");
  await page.getByRole("textbox", { name: "Confirm Password" }).fill("123456");
  await page.getByRole("button", { name: "Create Account" }).click();
  const text = await page
    .getByRole("heading", { name: "Welcome to Ratul's Den Please Login" })
    .textContent();
  expect(text).toContain("Welcome to Ratul's DenPlease Login");
  // await page.pause();
});
test("User login", async () => {
  //await page.goto("https://ratul.staging.dokandev.com/login");
  await page
    .getByRole("textbox", { name: "Email" })
    .fill("tamadebnath200@gmail.com");
  await page.getByRole("textbox", { name: "Password" }).fill("123456");
  await page.getByRole("button", { name: "Sign in" }).nth(0).click();
  await expect(page.getByRole("button", { name: "Hello Tama" })).toBeVisible();
  //await page.pause();
});
test("Doing Shopping", async () => {
  await page.getByRole("button", { name: "Categories" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Accessories" })
    .click();
  await page.getByPlaceholder("Min").fill("20");
  await page.getByPlaceholder("Max").fill("60");
  await page.getByRole("button", { name: "Apply" }).click();
  await page.getByRole("img", { name: "logo-hooded-sweatshirt" }).click();
  await page.getByRole("button", { name: "+" }).click();
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await page.getByRole("button", { name: "Go to Cart" }).click();
  await page.getByRole("button", { name: "Proceed to Checkout" }).click();
  await page.pause();
});
