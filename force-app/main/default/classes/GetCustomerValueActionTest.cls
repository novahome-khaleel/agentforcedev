@IsTest
private class GetCustomerValueActionTest {

    @IsTest
    static void testBlankCustomerId() {
        GetCustomerValueAction.Request request =
            new GetCustomerValueAction.Request();
        request.customerId = '';

        Test.startTest();
        List<GetCustomerValueAction.Response> responses =
            GetCustomerValueAction.getCustomerValue(
                new List<GetCustomerValueAction.Request>{ request }
            );
        Test.stopTest();

        System.assertEquals(1, responses.size());
        System.assertEquals(false, responses[0].success);
        System.assertEquals(
            'Please provide a Customer ID.',
            responses[0].message
        );
    }
}
