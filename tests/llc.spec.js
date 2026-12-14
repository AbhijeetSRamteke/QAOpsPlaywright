import { test, expect } from '@playwright/test';

test('Playwright special locator', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator("input[name='name']").nth(0).fill("Abhijeet");
    await page.locator("input[name='email']").fill("abhijeetr@gmail.com")
    await page.getByPlaceholder("Password").fill("Test@12345");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Employed").check();
    await page.getByRole("button", {name: "Submit"}).click();
    await page.getByText(" The Form has been submitted successfully!.").isVisible();

    //5 second wait is bydefault for expect assertion, we can change it by passing timeout in toBeVisible method
    await expect (page.getByText(" The Form has been submitted successfully!.")).toBeVisible({timeout: 10000});

    await page.getByRole("link", {name: "Shop"}).click();
    await page.locator("app-card").filter({hasText: "Samsung Note 8"}).getByRole("button").click();

})

test('Playwright test level timeout', async ({ page }) => {

    test.setTimeout(20000); //20 seconds timeout for this test, default is 30 seconds
    const slowexpect = expect.configure({ timeout: 10000 });
    page.setDefaultTimeout(9000); 
//9 seconds timeout for all actions in this test, default is 30 seconds

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator("input[name='name']").nth(0).fill("Abhijeet");
    await page.locator("input[name='email']").fill("abhijeetr@gmail.com")
    await page.getByPlaceholder("Password").fill("Test@12345");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Employed").check();
    await page.getByRole("button", {name: "Submit"}).click();
    await page.getByText(" The Form has been submitted successfully!.").isVisible();

    //5 second wait is bydefault for expect assertion, we can change it by passing timeout in toBeVisible method
    await slowexpect (page.getByText(" The Form has been submitted successfully!.")).toBeVisible({timeout: 10000});

    await page.getByRole("link", {name: "Shop"}).click();
    await expect(page.locator(".col-lg-3 .my-4")).toHaveText("Shop Name");
    await page.locator("app-card").filter({hasText: "Samsung Note 8"}).getByRole("button").click();

})

