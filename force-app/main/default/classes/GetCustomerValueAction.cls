public with sharing class GetCustomerValueAction {

    public class Request {
        @InvocableVariable(
            label='Customer ID'
            description='Customer identifier used by the Data 360 Calculated Insight.'
            required=true
        )
        public String customerId;
    }

    public class Response {
        @InvocableVariable(label='Success')
        public Boolean success;

        @InvocableVariable(label='Message')
        public String message;

        @InvocableVariable(label='Lifetime Value')
        public Decimal lifetimeValue;

        @InvocableVariable(label='Completed Transaction Count')
        public Integer completedTransactionCount;

        @InvocableVariable(label='Average Transaction Value')
        public Decimal averageTransactionValue;
    }

    @InvocableMethod(
        label='Get Customer Value'
        description='Retrieves customer lifetime value and transaction averages from the NH_Customer_CLV Data 360 Calculated Insight.'
    )
    public static List<Response> getCustomerValue(List<Request> requests) {
        List<Response> responses = new List<Response>();

        if (requests == null || requests.isEmpty()) {
            return responses;
        }

        for (Request request : requests) {
            Response response = new Response();
            response.success = false;

            if (request == null || String.isBlank(request.customerId)) {
                response.message = 'Please provide a Customer ID.';
                responses.add(response);
                continue;
            }

            String customerId = request.customerId.trim();

            try {
                String query =
                    'SELECT customer_key__c, ' +
                    'customer_lifetime_value__c, ' +
                    'completed_transaction_count__c, ' +
                    'average_transaction_value__c ' +
                    'FROM NH_Customer_CLV__cio ' +
                    'WHERE customer_key__c = :customerId ' +
                    'LIMIT 1';

                List<SObject> rows = Database.query(query);

                if (rows.isEmpty()) {
                    response.message =
                        'No customer value was found for Customer ID ' +
                        customerId +
                        '.';
                } else {
                    SObject row = rows[0];
                    response.success = true;
                    response.lifetimeValue =
                        (Decimal)row.get('customer_lifetime_value__c');
                    response.completedTransactionCount =
                        getInteger(row.get('completed_transaction_count__c'));
                    response.averageTransactionValue =
                        (Decimal)row.get('average_transaction_value__c');
                    response.message =
                        'Found customer value data for Customer ID ' +
                        customerId +
                        '.';
                }
            } catch (Exception ex) {
                response.message =
                    'Unable to retrieve the customer value. Verify Data 360 access and the NH_Customer_CLV__cio Calculated Insight.';
            }

            responses.add(response);
        }

        return responses;
    }

    private static Integer getInteger(Object value) {
        if (value == null) {
            return null;
        }

        if (value instanceof Integer) {
            return (Integer)value;
        }

        return Decimal.valueOf(String.valueOf(value)).intValue();
    }
}
