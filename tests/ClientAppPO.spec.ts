import {test, expect} from '@playwright/test';
import { POManager } from '../pageobjects_ts/POManager';
//json->string -> js object
const dataset = JSON.parse(JSON.stringify(require("../utils/placeorderTestData.json")));
import {customTest} from '../utils_ts/test-base';


for(const data of dataset)
{
   test(`@web Client App login ${data.productName}`, async ({ page }) => 
   {
      const poManager = new POManager(page);
      const loginPage = poManager.getLoginPage();
      await loginPage.goTo();
      await loginPage.validLogin(data.username, data.password);
      const dashboardPage = poManager.getDashboardPage();
      await dashboardPage.searchProduct(data.productName);
      await dashboardPage.navigateToCart();
      const cartPage = poManager.getCartPage();
      await cartPage.verifyProductInCart(data.productName);
      await cartPage.checkout();

      const shippingInfoPage = poManager.getShippingInfoPage();
      await shippingInfoPage.personalInfoDetails();
      await shippingInfoPage.shippingInfoDetails("ind", " India");
      await shippingInfoPage.placeOrder();

      const thankyouPage = poManager.getThankyouPage();
      await thankyouPage.confirmMessage();
      let orderId: any;
      orderId = await thankyouPage.confirmOrderId();

      await page.locator("button[routerlink*='myorders']").click();
      const orderhistorypage = poManager.getOrderHistoryPage();
      
      const selectedOrderId = await orderhistorypage.searchAndSelectOrder(orderId);
      await orderhistorypage.getOrder(selectedOrderId);
   });
}

customTest(`Client App login`, async ({ page, testDataForOrder }) => 
{
   const poManager = new POManager(page);
   const loginPage = poManager.getLoginPage();
   await loginPage.goTo();
   await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
   const dashboardPage = poManager.getDashboardPage();
   await dashboardPage.searchProduct(testDataForOrder.productName);
   await dashboardPage.navigateToCart();
   const cartPage = poManager.getCartPage();
   await cartPage.verifyProductInCart(testDataForOrder.productName);
   await cartPage.checkout();
});
