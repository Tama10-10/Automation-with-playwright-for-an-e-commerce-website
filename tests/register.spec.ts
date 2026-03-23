import { faker } from "@faker-js/faker";
import { expect, Page, test } from "@playwright/test";
import { UserModel } from "../models/user.model";
import { LoginPage } from "../pages/login";
import { UserRegistration } from "../pages/register";
import { generateRandomNumber, readData, saveData } from "../utils/util";
let page: Page;
test.beforeAll(async ({ browser }) => {
  page = await browser.newPage();
});
test("User registration", async () => {
  await page.goto("https://ratul.staging.dokandev.com");
  const link = await page.getByRole("link", { name: "Signup" });
  await page.waitForTimeout(5000);
  await link.click();
  const registration = new UserRegistration(page);
  const email1 = `tamadebnath200${generateRandomNumber(1000, 9999)}@gmail.com`;
  const user: UserModel = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: email1,
    password: "123456",
  };
  await registration.register(user);
  saveData("resources/users.json", user);
  const text = await page
    .getByRole("heading", { name: "Welcome to Ratul's Den Please Login" })
    .textContent();
  expect(text).toContain("Welcome to Ratul's DenPlease Login");
  // await page.pause();
});
test("User login", async () => {
  //await page.goto("https://ratul.staging.dokandev.com/login");
  const loginPage = new LoginPage(page);
  const userData: UserModel = readData("resources/users.json");
  await loginPage.userLogin(userData.email, userData.password);
  //await page.pause();
});
test("Doing Shopping", async () => {
  await page.waitForTimeout(5000);
  await page.getByRole("button", { name: "Categories" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Digital" })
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
