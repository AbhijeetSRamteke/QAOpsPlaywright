import {test, expect, Page, Locator} from '@playwright/test';

export class CartPage
{
    page : Page;
    list : Locator;
    checkOutBtn : Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.list = page.locator("div li");
       // this.itemText = page.locator("h3:has-text('ZARA COAT 3')");
        this.checkOutBtn = page.locator(".subtotal .btn");
    }

    async verifyProductInCart(productName: string)
    {
        await this.list.first().waitFor();
        const bool =  await this.getproductName(productName).isVisible();
        await expect(bool).toBeTruthy();
        // expect(await this.itemText.textContent()).toContain(productName);
        await this.list.first().waitFor();
    }

    async checkout()
    {
        await this.checkOutBtn.click();
    }

    getproductName(productName: string)
    {
        return this.page.locator("h3:has-text('"+productName+"')");
    }
}
module.exports = {CartPage};