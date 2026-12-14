import {test as baseTest} from "@playwright/test";

interface TestDataForOrder
{
    username: string;
    password: string;
    productName: string;
};

export const customTest = baseTest.extend<{testDataForOrder: TestDataForOrder}>
(
    {
        testDataForOrder :
        {
            username : "abhijeetr@gmail.com",
            password : "Test@12345",
            productName : "ADIDAS ORIGINAL"
        }
    }
)