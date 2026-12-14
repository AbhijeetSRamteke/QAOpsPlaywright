import { test, expect, request } from '@playwright/test';
import {APIUtils} from '../utils_ts/APIUtils'
const loginPayLoad = { userEmail: "abhijeetr@gmail.com", userPassword: "Test@12345" };
const orderPayLoad = { orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }] };

let response: { token: any; orderId: any; };

test.beforeAll(async () => 
    {
        
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayLoad);
    response = await apiUtils.createOrder(orderPayLoad);
    })

test('Place order', async ({ page }) => 
{
    await page.addInitScript(value => 
    {
        window.localStorage.setItem('token', value);
    }, response.token);


    await page.goto("https://rahulshettyacademy.com/client");

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
    for (let i = 0; i < await rows.count(); ++i) 
    {
        let rowOrderId:any;
        rowOrderId = await rows.nth(i).locator("th").textContent();
        if (response.orderId.includes(rowOrderId)) 
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

    let orderIdDetails:any;
    orderIdDetails = await page.locator(".col-text").textContent();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
    await page.pause();
})