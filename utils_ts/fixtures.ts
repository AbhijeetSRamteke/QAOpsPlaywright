import { APIUtils } from './APIUtils';
import {request} from '@playwright/test';
import {test as baseTest, Browser as browser, Page} from '@playwright/test';

const loginPayLoad = { userEmail: "abhijeetr@gmail.com", userPassword: "Test@12345" };
const orderPayLoad = { orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }] };


export const customtest = baseTest.extend<{ authenticatedPage: any; createOrder: any }>
({
    authenticatedPage: async({browser}: any, use: (arg0: any) => any) =>
    {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill("abhijeetr@gmail.com");
        await page.locator("#userPassword").fill("Test@12345");
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');
        await use(page);
    },
    createOrder: async({}: any, use: (arg0: { token: StringConstructor; orderId: StringConstructor; }) => any) =>
    {
        let response;
        const apiContext = await request.newContext();
        const apiUtils = new APIUtils(apiContext, loginPayLoad);
        response = await apiUtils.createOrder(orderPayLoad);
        await use(response);
    }
}
)