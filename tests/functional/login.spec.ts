import {test,expect} from "@playwright/test"

test("Should login successfully", async({ page }) => {

    // 1. Launch URL
    await page.goto("https://katalon-demo-cura.herokuapp.com/")
    await expect(page).toHaveTitle("CURA Healthcare Service")
    await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service")

    // 2. Click on make appoinment
    await page.getByRole("link", {name:"Make Appointment"}).click();
    await expect(page.getByText("Please login to make")).toBeVisible();

    // Login
    await page.getByLabel("Username").fill("John Doe")
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button",{name:"Login"}).click();

    //Assert a text
    await expect(page.locator("h2")).toContainText("Make Appointment")

})

