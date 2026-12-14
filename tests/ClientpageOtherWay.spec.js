const { test, expect } = require('@playwright/test');

test('@Web Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "abhijeetr@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Test@12345");
   await page.getByRole("button", { name: "Login" }).click();

   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   await page.locator(".card-body").filter({hasText: "ZARA COAT 3"}).getByRole("button", {name: "Add To Cart"}).click();
  
   await page.getByRole("listitem").getByRole("button", {name: "Cart"}).click();
   await page.locator("div li").first().waitFor();
   const cartItem = await page.getByText("ZARA COAT 3").isVisible();
   expect(cartItem).toBeTruthy();
   await page.locator("div li").first().waitFor();
   await page.getByRole("listitem").getByRole("button", {name: "Checkout"}).click();

   await page.locator(".field [value='4542 9931 9292 2293']").fill("4542 9931 9292 2293");
   await page.locator("select.input.ddl").first().selectOption('05');
   await page.locator("select.input.ddl").nth(1).selectOption('10');
   await page.locator(".small input").first().fill("123");
   await page.locator(".field input[type='text']").nth(2).fill("Abhijeet");
   await page.locator(".small .ng-valid").fill("rahulshettyacademy");
   await page.getByRole("button", {name: "Apply Coupon"}).click();
   const couponMessage = await page.getByText("* Coupon Applied").textContent();
   expect(couponMessage).toBe("* Coupon Applied");
   //await expect(page.locator(".small .mt-1").nth(0)).toHaveText("* Coupon Applied");

   const shippingemail = await page.locator("div label").textContent();
   //const emailfield = await page.locator(".input.txt.text-validated.ng-pristine.ng-valid.ng-touched");
   if(shippingemail === email)
   {   
    console.log(shippingemail);
   }
   //expect(shippingemail).toHaveText(email);

   await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 });
   await page.getByRole("button", {name: "India"}).nth(1).click();

   await page.getByText("PLACE ORDER").click();
   await page.getByText("Thankyou for the order.").waitFor();
   const confirmMessage = await page.getByText("Thankyou for the order.").textContent();
   expect(confirmMessage).toBe(" Thankyou for the order. ");
   console.log(confirmMessage);

   await page.locator(".em-spacer-1 .ng-star-inserted").waitFor();
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   //expect(confirmOrderId).toBe(" | 6b052c24f1e24e33a3c593e3 | ");
   console.log(orderId);

   await page.getByRole("listitem").getByRole("button", {name: "ORDERS"}).click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).getByRole("button").first().click();
         break;
      }
   }

   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
   await page.pause();
})