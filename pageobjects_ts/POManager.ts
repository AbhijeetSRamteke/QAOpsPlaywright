import {Page} from '@playwright/test';
import {LoginPage} from './LoginPage';
import {DashboardPage} from './DashboardPage';
import {CartPage} from './CartPage';
import {ShippingInfoPage} from './ShippingInfoPage';
import {ThankyouPage} from './ThankyouPage';
import {OrderHistoryPage} from './OrderHistoryPage';

export class POManager
{
    page: Page;
    loginpage: LoginPage;
    dashboardpage: DashboardPage;
    cartpage: CartPage;
    shippinginfopage: ShippingInfoPage;
    thankyoupage: ThankyouPage;
    orderhistorypage: OrderHistoryPage;

    constructor(page: Page)
    {
        this.page = page;
        this.loginpage = new LoginPage(this.page);
        this.dashboardpage = new DashboardPage(this.page);
        this.cartpage = new CartPage(this.page);
        this.shippinginfopage = new ShippingInfoPage(this.page);
        this.thankyoupage = new ThankyouPage(this.page);
        this.orderhistorypage = new OrderHistoryPage(this.page);
    }

    getLoginPage()
    {
        return this.loginpage;
    }

    getDashboardPage()
    {
        return this.dashboardpage;
    }

    getCartPage()
    {
        return this.cartpage;
    }

    getShippingInfoPage()
    {
        return this.shippinginfopage;
    }

    getThankyouPage()
    {
        return this.thankyoupage;
    }

    getOrderHistoryPage()
    {
        return this.orderhistorypage;
    }
}
module.exports = {POManager};