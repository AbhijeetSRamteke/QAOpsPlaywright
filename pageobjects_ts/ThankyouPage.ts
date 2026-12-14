import {test, expect, Page, Locator} from '@playwright/test';

export class ThankyouPage
{
    page: Page;
    thankyouPage: Locator;
    orderIdLoc: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.thankyouPage = page.locator(".hero-primary");
        this.orderIdLoc = page.locator(".em-spacer-1 .ng-star-inserted").nth(0);
    }

    async confirmMessage()
    {
        await this.thankyouPage.waitFor();
        const confirmMessage = await this.thankyouPage.textContent();
        expect(confirmMessage).toBe(" Thankyou for the order. ");
        console.log(confirmMessage);
    }

    async confirmOrderId()
    {
        await this.orderIdLoc.waitFor();
        const orderId = await this.orderIdLoc.textContent();
        //expect(confirmOrderId).toBe(" | 6b052c24f1e24e33a3c593e3 | ");
        console.log(orderId);
        return orderId;
    }
}
module.exports = {ThankyouPage};