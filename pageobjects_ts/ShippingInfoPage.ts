import {test, expect, Page, Locator} from '@playwright/test';

export class ShippingInfoPage
{
    page: Page;
    ccNumber: Locator;
    expiryMonth: Locator;
    expiryDate: Locator;
    cvv: Locator;
    nameOnCard: Locator;
    couponCode: Locator;
    applyBtn: Locator;
    appyConfirmText: Locator;
    shippingEmail: Locator;
    selectCountry: Locator;
    countryResults: Locator;
    countryBtn: Locator;
    placeOrderBtn: Locator; 

    constructor(page: Page)
    {
        this.page = page;
        this.ccNumber = page.locator(".field [value='4542 9931 9292 2293']");
        this.expiryMonth = page.locator("select.input.ddl").first();
        this.expiryDate = page.locator("select.input.ddl").nth(1);
        this.cvv = page.locator(".small input").first();
        this.nameOnCard = page.locator(".field input[type='text']").nth(2);
        this.couponCode = page.locator(".small .ng-valid");
        this.applyBtn = page.locator(".small .btn");
        this.appyConfirmText = page.locator(".small .mt-1").nth(0);
        this.shippingEmail = page.locator("div label");
        this.selectCountry = page.getByPlaceholder('Select Country');
        this.countryResults = page.locator(".ta-results");
        this.countryBtn = page.locator("button");
        this.placeOrderBtn = page.locator(".actions .btnn");
    }

    async personalInfoDetails()
    {
        await this.ccNumber.fill("4542 9931 9292 2293");
        await this.expiryMonth.selectOption('05');
        await this.expiryDate.selectOption('10');
        await this.cvv.fill("123");
        await this.nameOnCard.fill("Abhijeet");
        await this.couponCode.fill("rahulshettyacademy");
        await this.applyBtn.click();
        await expect(this.appyConfirmText).toHaveText("* Coupon Applied");
    
    }

    async shippingInfoDetails(countrytext: string, country: string)
    {
        const shippingemail = await this.shippingEmail.textContent();
        //const emailfield = await page.locator(".input.txt.text-validated.ng-pristine.ng-valid.ng-touched");
        console.log(shippingemail);
        //expect(shippingemail).toHaveText(email);

        await this.selectCountry.pressSequentially(countrytext, { delay: 150 });
        const dropdown = await this.countryResults.waitFor();
        const optionsCount = await this.countryBtn.count();
        for (let i = 0; i < optionsCount; ++i) 
            {
                let text: any;
                text = await this.countryBtn.nth(i).textContent();
                if (text === country) 
                    {
                        await this.countryBtn.nth(i).click();
                        break;
                    }
                   // await page.locator()
           }
        
           
    }

    async placeOrder()
    {
        await this.placeOrderBtn.click();
    }
}
module.exports = {ShippingInfoPage};