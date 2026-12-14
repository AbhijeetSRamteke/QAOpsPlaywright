const {test, expect} = require('@playwright/test');

/*
page is a built-in object provided by Playwright that represents a single tab 
or window in the browser

async function is used to handle asynchronous operations, 
allowing us to use the await keyword for promises

async is used to define an asynchronous function, which allows us to use the await 
keyword to wait for promises to resolve before proceeding with the next line of code

The test function is provided by Playwright's test runner and is used to define a 
test case. It takes a string description of the test and an asynchronous function 
that contains the test logic.

await is used to pause the execution of the code until a promise is resolved. 
In this case, it is used to wait for the page to navigate to the specified URL 
before proceeding with the test.

'UI Basics Test' is the name of the test case, which describes what the test is about.

=> is a fat arrow function, which is a shorthand syntax for defining anonymous 
functions in JavaScript. 

- fixtures are used to set up the initial state of the application before running the test.
- fixtures can include things like creating test data, logging in a user, or setting up a 
database connection. In this case, the fixture is used to navigate to the application before running the test.
- fixtures are a way to provide a consistent and repeatable environment for running tests, 
which helps to ensure that tests are reliable and produce consistent results.
- fixtures are typically defined in a separate file and imported into the test file, 
allowing for easy reuse across multiple tests.
- fixtures can also be used to clean up after tests, such as deleting test data or 
closing database connections, to ensure that the environment is left in a clean state for 
the next test.
- fixtures can be used to improve the performance of tests by reducing the amount of setup and 
teardown required for each test case, allowing tests to run faster and more efficiently.
- fixtures are globally available in Playwright tests, meaning that they can be accessed from any 
test file without needing to import them explicitly. This makes it easy to share fixtures 
across multiple tests and maintain a consistent testing environment.
- fixtures are global variables that can be accessed from any test file, 
allowing for easy sharing of test data and setup across multiple tests.

*/

test('Browser Context Playwright Test', async ({ browser }) => {

  
    //browser is a built-in object provided by Playwright that represents the browser instance.
    //chrome - plugins/cookies
    const context = await browser.newContext(); 
    /* newcontext() is a method provided by Playwright that creates a new browser context, 
    which is an isolated environment for running tests. Each context has its own cookies, 
    cache, and storage, allowing tests to run independently of each other. */
    const page = await context.newPage();
    /*newPage() is a method provided by Playwright that creates a new page (tab) in the 
    browser context. */
      const userName = page.locator("#username");
    const signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    console.log(await page.title());

    // have to use 'css selector' as 'xpath' is not recommended as it is brittle and 
    // can break easily if the UI changes and 
    // is recommended by playwright team to use 'css selector' instead of 'xpath'
    await userName.fill("rahulshetty");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    await signIn.click();
    //wait until this locator shown up on the page.
    console.log(await page.locator("[style*='block']").textContent());
    //textContent() is a method provided by Playwright that retrieves the text content of an 
    // element on the page.
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    //toContainText() is a method provided by Playwright that checks if an element on the page
    //  contains the specified text.

    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();

    // console.log(await cardTitles.first().textContent());
     console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

    
});

test('Page Playwright Test', async ({ page }) => {  
    /*page is a in-built fixture provided by Playwright that represents a single tab or window 
     in the browser.  */  
  // Navigate to the application
  await page.goto("https://google.com");
    console.log(await page.title());
    await expect(await page.title()).toBe("Google");
    await expect(page).toHaveTitle("Google");
});

/* 
- css selector is a pattern used to select and style HTML elements based on their attributes,
- id, class, or other properties. It is used in web development to apply styles to specific 
elements on a webpage.

- type method is used to simulate typing text into an input field or textarea element on a webpage.
- click method is used to simulate a mouse click on an element on a webpage, 
such as a button or link.
- fill method is used to set the value of an input field or textarea element on a webpage, 
replacing any existing value.
- Playwright provides a set of methods for interacting with web elements, including type, 
click, and fill. 
These methods allow developers to automate user interactions with web pages for testing 
and other purposes.

*/

test('UI Controls', async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const userName = page.locator("#username");
  const signIn = page.locator("#signInBtn");
  const documentLink = page.locator("[href*='documents-request']");
  const dropdown = page.locator("select.form-control");
  await dropdown.selectOption("consult");
  await page.locator(".radiotextsty").last().click();
  await page.locator("#okayBtn").click();
  
 //assertion
  console.log(await page.locator(".radiotextsty").last().isChecked());
  await expect(page.locator(".radiotextsty").last()).toBeChecked();
  await page.locator("#terms").click();
  await expect(page.locator("#terms")).toBeChecked();
  await page.locator("#terms").uncheck();
  expect(await page.locator("#terms").isChecked()).toBeFalsy();
  await expect(documentLink).toHaveAttribute("class", "blinkingText");

 await page.pause();
});


test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
 
 })