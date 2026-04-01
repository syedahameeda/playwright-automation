import { Page, expect, Locator } from "@playwright/test";
import practicetestdata from '../testdata/practicetestdata.json';
export default class negative{
 
  firstNameInput;
  lastNameInput;
 
  mobileInput;
  submitBtn;
 
  constructor(public page: Page) {
    this.firstNameInput = page.getByRole("textbox", { name: "First Name" });
    this.lastNameInput = page.getByRole("textbox", { name: "Last Name" });
 
    this.mobileInput = page.getByRole("textbox", { name: "Mobile Number" });
 
    this.submitBtn = page.getByRole("button", { name: "Submit" });
  }
 
  async navigate(url: string) {
    await this.page.goto(url, { waitUntil: "domcontentloaded" });
  }
 
       
    async expectBorderError(input: any) {
        await expect(input).toHaveCSS("border-color", practicetestdata.bordercolor);
 
    }
 
}