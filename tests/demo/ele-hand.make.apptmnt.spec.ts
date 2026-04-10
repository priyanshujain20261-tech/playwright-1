import { expect, test } from "@playwright/test";

test.describe("Make Appointment", () => {
  test.beforeEach("Login With Creds", async ({ page }) => {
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
  });

  test("should make an appointment with non-default values", async ({ page }) => {
    
    //Dropdown
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    
    //Assert default option
    await expect(page.getByLabel("Facility")).toHaveValue("Tokyo CURA Healthcare Center")
    await page.getByLabel("Facility").selectOption("Tokyo CURA Healthcare Center")

    //select label or index
    await page.getByLabel("Facility").selectOption({label:"Hongkong CURA Healthcare Center"});
    await page.getByLabel("Facility").selectOption({index:0});

    //Assert the count
    let dropdownOptionsEle = page.getByLabel("Facility").locator("option")
    await expect(dropdownOptionsEle).toHaveCount(3)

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
