const { test, expect } = require('@playwright/test');

let webContext;

test.beforeAll(async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
   const email = "abhijeetr@gmail.com";
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Test@12345");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState: 'state.json'});

})

test('@Web Client App login', async ({}) => {
   //js file- Login js, DashboardPage
   const email = "abhijeetr@gmail.com";
   const productName = 'ZARA COAT 3';
   const page = await webContext.newPage();
   await page.goto("https://rahulshettyacademy.com/client");
   const products = page.locator(".card-body");
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles);

   const count = await products.count();
   for (let i = 0; i < count; ++i) {
      if (await products.nth(i).locator("b").textContent() === productName) {
         //add to cart
         await products.nth(i).locator(':text("Add To Cart")').click();
         break;
      }
   }
   await page.locator("[routerlink*='cart']").click();
   await page.locator("div li").first().waitFor();
   const cartItem = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(cartItem).toBeTruthy();

   await page.locator("div li").first().waitFor();
   await page.locator(".subtotal .btn").click();
   await page.locator(".field [value='4542 9931 9292 2293']").fill("4542 9931 9292 2293");
   await page.locator("select.input.ddl").first().selectOption('05');
   await page.locator("select.input.ddl").nth(1).selectOption('10');
   await page.locator(".small input").first().fill("123");
   await page.locator(".field input[type='text']").nth(2).fill("Abhijeet");
   await page.locator(".small .ng-valid").fill("rahulshettyacademy");
   await page.locator(".small .btn").click();
   await expect(page.locator(".small .mt-1").nth(0)).toHaveText("* Coupon Applied");

   const shippingemail = await page.locator("div label").textContent();
   //const emailfield = await page.locator(".input.txt.text-validated.ng-pristine.ng-valid.ng-touched");
   console.log(shippingemail);
   //expect(shippingemail).toHaveText(email);

   await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 });
   const dropdown = await page.locator(".ta-results").waitFor();
   const optionsCount = await page.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await page.locator("button").nth(i).textContent();
      if (text === " India") {
         await page.locator("button").nth(i).click();
         break;
      }
      await page.locator()

   }

   await page.locator(".actions .btnn").click();
   await page.locator(".hero-primary").waitFor();
   const confirmMessage = await page.locator(".hero-primary").textContent();
   expect(confirmMessage).toBe(" Thankyou for the order. ");
   console.log(confirmMessage);

   await page.locator(".em-spacer-1 .ng-star-inserted").waitFor();
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   //expect(confirmOrderId).toBe(" | 6b052c24f1e24e33a3c593e3 | ");
   console.log(orderId);

   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }

   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
   await page.pause();
})