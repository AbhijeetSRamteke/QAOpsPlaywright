const {test, expect } = require('@playwright/test');
class CartPage
{
    constructor(page)
    {
        this.page = page;
        this.list = page.locator("div li");
       // this.itemText = page.locator("h3:has-text('ZARA COAT 3')");
        this.checkOutBtn = page.locator(".subtotal .btn");
    }

    async verifyProductInCart(productName)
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

    getproductName(productName)
    {
        return this.page.locator("h3:has-text('"+productName+"')");
    }
}
module.exports = {CartPage};