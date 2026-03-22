import { Page } from "@playwright/test";

export class UserRegistration {
  constructor(private page: Page) {}
  async register(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
  ) {
    await this.page
      .getByRole("textbox", { name: "First Name" })
      .fill(firstName);
    await this.page.getByRole("textbox", { name: "Last Name" }).fill(lastName);
    await this.page.getByRole("textbox", { name: "Email" }).fill(email);
    await this.page.locator("#reg-password").fill(password);
    await this.page
      .getByRole("textbox", { name: "Confirm Password" })
      .fill(password);
    await this.page.getByRole("button", { name: "Create Account" }).click();
  }
}
