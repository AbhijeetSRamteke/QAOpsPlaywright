import {test, expect, Page, Locator} from '@playwright/test';

export class OrderHistoryPage
{
    page: Page;
    orderTable: Locator;
    orderRow: Locator;
    orderIdText: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.orderTable = page.locator("tbody");
        this.orderRow =  page.locator("tbody tr");
        this.orderIdText = page.locator(".col-text");
    }

    async searchAndSelectOrder(orderId: string)
    {
        await this.orderTable.waitFor();
        for (let i = 0; i < await this.orderRow.count(); ++i)
        {
            let rowOrderId : any
            //rowOrderId = (await this.orderRow.nth(i).locator("th").textContent()).trim();
            rowOrderId = (await this.orderRow.nth(i).locator("th").textContent() ?? "").trim();
            if (orderId.includes(rowOrderId))
            {
                await this.orderRow.nth(i).locator("button").first().click();
                return rowOrderId;
            }
        }
        throw new Error(`Order ${orderId} was not found in order history`);
    }

    async getOrder(selectedOrderId: any)
    {
        const orderIdDetails = await this.orderIdText.textContent();
        await expect(this.orderIdText).toContainText(selectedOrderId, { timeout: 5000 });
        await expect(selectedOrderId.includes(orderIdDetails)).toBeTruthy();
        await this.page.pause();
    }
}
module.exports = {OrderHistoryPage};