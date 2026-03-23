import { Page } from "@playwright/test";
import { UserModel } from "../models/user.model";

export class UserRegistration {
  constructor(private page: Page) {}
  async register(user: UserModel) {
    await this.page
      .getByRole("textbox", { name: "First Name" })
      .fill(user.firstName);
    await this.page
      .getByRole("textbox", { name: "Last Name" })
      .fill(user.lastName);
    await this.page.getByRole("textbox", { name: "Email" }).fill(user.email);
    await this.page.locator("#reg-password").fill(user.password);
    await this.page
      .getByRole("textbox", { name: "Confirm Password" })
      .fill(user.password);
    await this.page.getByRole("button", { name: "Create Account" }).click();
  }
}
