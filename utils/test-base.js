const base = require("@playwright/test");

exports.customtest = base.test.extend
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