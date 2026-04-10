import { expect, test } from "@playwright/test";
import { log } from "../helpers/logger.js"

test.describe("Make Appointment", () => {
  test.beforeEach("Login With Creds", async ({ page },testInfo) => {

    const envConfig = testInfo.project.use as any;

    //Custom logs
    await log("info",`Launching the web app in ${envConfig.envName}`);

    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    await expect(page).toHaveTitle("CURA Healthcare Service");
    await expect(page.locator("h1")).toHaveText("CURA Healthcare Service");

    await page.getByRole("link", { name: "Make Appointment" }).click();
    await expect(
      page.getByText("Please login to make appointment"),
    ).toBeVisible();

    await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.locator("h2")).toContainText("Make Appointment");
    await log("info","The login is successful...")
    await log("error","The next page did not load...")
  });

  test("should make an appointment with non-default values",{annotation:{type:"Bug",description:"Defect:1234-Does not work in firefox"},tag:"@smoke"}, async ({ page }) => {
    
    //Dropdown
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    
    //Checkbox
    await page
      .getByLabel("Facility")
      .selectOption("Hongkong CURA Healthcare Center");
    
    //Radio Button
    await page.getByText("Apply for hospital readmission").click();

    await page.getByText("Medicaid").click();
    
    //Date input field
    await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();
    await page
      .getByRole("textbox", { name: "Visit Date (Required)" })
      .fill("05/10/2020");
    await page
      .getByRole("textbox", { name: "Visit Date (Required)" })
      .press("Enter");

    //Multi-line comment box
    await page.getByRole("textbox", { name: "Comment" }).click();
    await page
      .getByRole("textbox", { name: "Comment" })
      .fill("This is a multiline comment");

    //Button
    await page.getByRole("button", { name: "Book Appointment" }).click();
    
    //Assertion
    await expect(page.locator("h2")).toContainText("Appointment Confirmation");
    await expect(
      page.getByRole("link", { name: "Go to Homepage" }),
    ).toBeVisible();
  });
});
