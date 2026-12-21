1. Purpose
The Agentforce Service Agent template is described as delivering personalized customer interactions with an autonomous AI agent, supporting common inquiries and escalating complex issues.
2. Subagents observed
#	Subagent	Description observed in template
1	Service Customer Verification	Verifies customer identity before granting access to sensitive data. The description mentions orders, order status, deliveries, reservations, password resets, account management and cases.
2	General FAQ	Searches knowledge articles and provides information about company products, policies and procedures.
3	Case Management	Handles support-case inquiries, including providing case information, updating existing cases and creating new cases.
4	Account Management	Handles contact-information changes and password-reset inquiries.
5	Reservation Management	Handles requests to create reservations at desired time slots.
6	Delivery Issues	Handles delivery problems, including late deliveries or scheduling changes.
7	Order Inquiries	Handles questions about orders, order status and updates.
8	Escalation	Handles requests to transfer conversations to a live human agent.
9	Off Topic	Redirects conversations when requests go off-topic.
10	Ambiguous Question	Redirects conversations when requests are too ambiguous.
3. Variables observed
Variable	Description observed
authenticationKey	Stores the authentication key used to generate the verification code.
customerId	Stores the Salesforce user ID or Contact ID.
customerType	Stores the customer ID type, such as Salesforce user or contact.
isVerified	Boolean indicating whether the customer code is verified.
EndUserId	May also be referred to as MessagingEndUser ID.
RoutableId	May also be referred to as MessagingSession ID.
ContactId	May also be referred to as MessagingEndUser ContactId.
EndUserLanguage	May also be referred to as MessagingSession EndUserLanguage.
ChannelType	May also be referred to as MessagingSession ChannelType.
VerifiedCustomerId	May also be referred to as VerifiedCustomerId.
emailCaseId	Salesforce Case ID created by an inbound email.
endUserEmail	Email address of the end user who sent the inbound email.
endUserContactId	Salesforce Contact ID associated with the inbound-email sender.
4. Comparison with NovaHome Service Agent v1
Capability	Standard Service Agent	NovaHome
Customer verification	Dedicated subagent	Existing identity-verification foundation; compare implementation details before claiming equivalence
Product FAQ	Knowledge articles	Product manuals and RAG retrievers
Customer context	Messaging and customer variables	Data 360 calculated insights
Warranty eligibility	Not explicitly listed in the template summary	WarrantyEligibilityService
Customer lifetime value	Not explicitly listed in the template summary	GetCustomerValueAction and NH_Customer_CLV__cio
Case management	Dedicated subagent	Existing case capabilities should be inventoried and compared
Order inquiries	Dedicated subagent	Existing order-related capabilities should be inventoried and compared
Delivery issues	Dedicated subagent	Potential future enhancement
Escalation	Dedicated subagent	Existing escalation design
Knowledge grounding	Standard Knowledge action	Hybrid and Enriched retrievers, Data Library and citations
5. Potential NovaHome design opportunities
Evaluate whether to introduce dedicated capabilities for:
1. Case Management.
2. Order Inquiry.
3. Delivery Issues.
4. Escalation.
5. Customer verification before sensitive operations.
These are assessment recommendations, not completed implementation tasks.