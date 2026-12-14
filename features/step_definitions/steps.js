const {When, Then, Given} = require('@cucumber/cucumber');
const playwright = require('@playwright/test');
const {POManager} = require('../../pageobjects/POManager');
const { expect } = require('@playwright/test');


Given('a login to Ecommerce application with {string} and {string}', {timeout: 100*1000}, async function (username, password) 
{
  const loginPage = this.poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(username, password);

});

When('Add {string} to the cart', async function (productName) {
  const dashboardPage = this.poManager.getDashboardPage();
  await dashboardPage.searchProduct(productName);
  await dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the cart', async function (productName) {
  const cartPage = this.poManager.getCartPage();
  await cartPage.verifyProductInCart(productName);
  await cartPage.checkout();
});

When('Enter valid details and Place the order', {timeout: 100*1000}, async function () {
  const shippingInfoPage = this.poManager.getShippingInfoPage();
  await shippingInfoPage.personalInfoDetails();
  await shippingInfoPage.shippingInfoDetails("ind", " India");
  await shippingInfoPage.placeOrder();
});

Then('Verify order is present in the OrderHistory', async function () {
  const thankyouPage = this.poManager.getThankyouPage();
  await thankyouPage.confirmMessage();
  const orderId = await thankyouPage.confirmOrderId();
  await this.page.locator("button[routerlink*='myorders']").click();
  const orderhistorypage = this.poManager.getOrderHistoryPage();
  const selectedOrderId = await orderhistorypage.searchAndSelectOrder(orderId);
  await orderhistorypage.getOrder(selectedOrderId);
});