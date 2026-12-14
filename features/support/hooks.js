const playwright = require('@playwright/test');
const {POManager} = require('../../pageobjects/POManager');
const {Before, After, AfterStep, Status} = require('@cucumber/cucumber');

Before(async function () {
    const browser = await playwright.chromium.launch({
    headless: true
    });
    const context = await browser.newContext(); 
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
});

AfterStep(async function({result}){
    console.log("I am last to execute");
    if(result.status === Status.FAILED)
    {
        await this.page.screenshot({path: 'screenshot1.png'});
    }
});

After(async function({}){
    console.log("I am last to execute");
    
})