import {test, expect, request } from '@playwright/test';
import { APIUtils } from '../utils_ts/APIUtils';
const loginPayLoad = { userEmail: "abhijeetr@gmail.com", userPassword: "Test@12345" };
const orderPayLoad = { orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
const fakePayLoadOrders = {data:[],message:"No Orders"};

let response: any;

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

    //intercepting response -> API response -> playwright fake response -> browser -> render data on front end
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async route =>
    {
        const response = await page.request.fetch(route.request());
        let body = JSON.stringify(fakePayLoadOrders);
        await route.fulfill({
            response,
            body,
        })
    })

    await page.locator("button[routerlink*='myorders']").click();
    console.log(await page.locator(".mt-4").textContent());
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
    for (let i = 0; i < await rows.count(); ++i) 
    {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (response.orderId.includes(rowOrderId)) 
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
    await page.pause();
})