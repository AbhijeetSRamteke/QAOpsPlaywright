Feature: Ecommerce Validations
@Validations
@foo

Scenario Outline: Placing the Order
    Given a login to Ecommerce application with "abhijeetr@gmail.com" and "Test@12345"
    When Add "ZARA COAT 3" to the cart
    Then Verify "ZARA COAT 3" is displayed in the cart
    When Enter valid details and Place the order
    Then Verify order is present in the OrderHistory

    Examples:
    | username            | password    |
    | abhijeetr@gmail.com | Test@12345  |
