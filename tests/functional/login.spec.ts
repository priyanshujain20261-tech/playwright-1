// import {test,expect} from "@playwright/test"

// test("Should login successfully", async({ page }) => {

//     // 1. Launch URL
//     await page.goto("https://katalon-demo-cura.herokuapp.com/")
//     await expect(page).toHaveTitle("CURA Healthcare Service")
//     await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service")

//     // 2. Click on make appoinment
//     await page.getByRole("link", {name:"Make Appointment"}).click();
//     await expect(page.getByText("Please login to make")).toBeVisible();

//     // Login
//     await page.getByLabel("Username").fill("John Doe")
//     await page.getByLabel("Password").fill("ThisIsNotAPassword");
//     await page.getByRole("button",{name:"Login"}).click();

//     //Assert a text
//     await expect(page.locator("h2")).toContainText("Make Appointment")

// })

// import { test } from '@playwright/test';

// test('extract exact company names', async ({ page }) => {

//   // 🔽 Block heavy resources (avoid timeout)
//   await page.route('**/*', (route) => {
//     const type = route.request().resourceType();
//     if (['image', 'stylesheet', 'font'].includes(type)) {
//       route.abort();
//     } else {
//       route.continue();
//     }
//   });

//   // 🔽 Open page
//   await page.goto('https://sbcevents.com/sbc-summit/exhibitors/', {
//     waitUntil: 'domcontentloaded',
//     timeout: 60000
//   });

//   // 🔽 Accept cookies if present
//   const acceptBtn = page.locator('text=Accept');
//   if (await acceptBtn.isVisible().catch(() => false)) {
//     await acceptBtn.click();
//   }

//   // 🔽 Click "Show More" until all companies load
//   while (true) {
//     const showMore = page.locator('text=Show more');

//     if (await showMore.isVisible().catch(() => false)) {
//       await showMore.click();
//       await page.waitForTimeout(2000);
//     } else {
//       break;
//     }
//   }

//   // 🔥 🔽 KEY PART: Target ONLY correct spans
//   const names = await page.locator('span[class^="ng-tns-c32-"]').evaluateAll(elements =>
//     elements
//       .map(el => el.textContent?.trim())
//       .filter(text => text && text.length > 0)
//   );

//   // 🔽 Remove duplicates
//   const uniqueNames = [...new Set(names)];

//   console.log('Total Companies:', uniqueNames.length);
//   console.log(uniqueNames);

// });


import { test } from '@playwright/test';

test('extract company names (final)', async ({ page }) => {

  const allResponses: any[] = [];

  // 🔽 Capture EVERY API response
  page.on('response', async (response) => {
    try {
      const contentType = response.headers()['content-type'] || '';

      if (contentType.includes('application/json')) {
        const data = await response.json();
        allResponses.push(data);
      }
    } catch (e) {}
  });

  await page.goto('https://sbcevents.com/sbc-summit/exhibitors/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  // 🔽 Accept cookies
  const accept = page.locator('text=Accept');
  if (await accept.isVisible().catch(() => false)) {
    await accept.click();
  }

  // 🔽 Trigger loading
  while (true) {
    const btn = page.locator('text=Show more');

    if (await btn.isVisible().catch(() => false)) {
      await btn.click();
      await page.waitForTimeout(2000);
    } else break;
  }

  // 🔽 DEBUG: See what API returned
  console.log('Captured API responses:', allResponses.length);

  // 🔥 Extract company names from ANY structure
  const names: string[] = [];

  function extractNames(obj: any) {
    if (!obj) return;

    if (Array.isArray(obj)) {
      obj.forEach(extractNames);
    } else if (typeof obj === 'object') {
      for (const key in obj) {
        if (
          key.toLowerCase().includes('name') &&
          typeof obj[key] === 'string' &&
          obj[key].length < 50
        ) {
          names.push(obj[key]);
        }
        extractNames(obj[key]);
      }
    }
  }

  allResponses.forEach(extractNames);

  const unique = [...new Set(names)];

  console.log('Total Companies:', unique.length);
  console.log(unique);
});