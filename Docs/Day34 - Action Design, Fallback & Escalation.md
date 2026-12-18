1. Day objective
Improve Agentforce action design and customer-safe execution by making action descriptions clearer, requiring confirmation before a record-changing operation, handling ambiguous requests with clarification, and routing sensitive requests through customer verification.

This day uses existing NovaHome Service Agent components. No new Apex class, Flow, object, or agent was required for the planned work.
2. Original plan requirements
Planned task	Outcome
Improve input/output descriptions of three agent actions	Completed
Enable user confirmation for a risky action (Raise Warranty Claim or equivalent)	Enabled on the existing Create Case with Enhanced Data action
Test an ambiguous request	Passed
Test a confirmation flow	Confirmation prompt generated and reviewed; actual Case creation remains gated by successful customer verification and explicit approval
Save Preview screenshots as evidence	Captured during the work
3. Action descriptions improved
The descriptions were refined to explain each action's purpose, required inputs, expected outputs, and limits to the Agentforce agent and administrators.
3.1 Check Warranty Eligibility
Action label: Check Warranty Eligibility
Reference: Apex invocable action backed by WarrantyEligibilityService.
- Action description: Checks whether a NovaHome product is eligible for warranty coverage by matching its product serial number and registered customer email against Salesforce warranty records. Returns the eligibility result, warranty status, and explanation.
- Customer Email input: Registered customer email associated with the product warranty. Used together with the serial number to locate and verify the correct warranty record.
- Serial Number input: Unique serial number printed on the NovaHome product or registration label. Used with the registered customer email to locate the warranty record.
- Eligible output: Indicates whether Salesforce confirms that the product meets the configured warranty eligibility criteria. Use the Message and Warranty Status outputs to explain the result.
- Message output: Salesforce explanation of the warranty lookup result, including why the product is eligible, ineligible, or could not be found. Communicate the returned explanation without changing its meaning.
- Warranty Status output: Current status returned by the matching Salesforce warranty record, such as Active, Expired, Claimed, Cancelled, or Not Found. Do not independently infer or recalculate this value.
3.2 Get Customer Order Status
Action label: Get Customer Order Status
Reference: Flow action backed by Get_Order_Status.
- Action description: Verifies a customer's registered email address and order or tracking number against Salesforce shipment records. Returns the verified shipment status, estimated delivery date, and a message explaining the lookup result. Use for existing order and shipment inquiries only.
- CustomerEmail input: Customer's registered email address used to verify identity and confirm that the shipment belongs to the customer. Must match the email associated with the shipment record.
- OrderNumber input: Order or shipment tracking number provided by the customer. Used with the registered email address to locate and verify the correct shipment record.
- EstimatedDeliveryDate output: Estimated delivery date returned by the Get Order Status Flow for the verified shipment. Communicate the returned date without inventing or changing it.
- ResponseMessage output: Customer-facing result returned by the Flow. Explains whether the shipment lookup succeeded or why verification or retrieval failed.
- ShipmentStatus output: Current shipment status returned by Salesforce for the matching verified shipment. Report the returned status without assuming or inventing shipment events.
3.3 Create Case with Enhanced Data
Action label: Create Case with Enhanced Data
Reference: Flow action backed by SvcCopilotTmpl__CreateCaseEnhancedData.
- Action description: Creates a Salesforce support Case for a verified NovaHome customer using the approved case subject and description. Includes relevant conversation context and messaging-session information when available. Execute only after presenting the proposed case details and receiving explicit customer confirmation.
- Verified Customer ID input: Salesforce Contact ID of the customer whose identity has been verified. Used to associate the new Case with the correct customer. Do not use an unverified or guessed customer ID.
- Messaging Session ID input: Salesforce messaging session ID associated with the current customer conversation. Used to link the Case to its originating conversation when available.
- Case Subject input: Short subject summarizing the customer's main issue. Keep it fewer than seven words and use a clear, descriptive summary.
- Case Description input: Concise description of the customer's issue, relevant details, troubleshooting already performed, and important conversation context. Limit the description to three sentences and do not invent information.
- Case record output: Salesforce Case record successfully created for the verified customer. Use the returned record to communicate the creation result and available Case details. Do not claim creation succeeded unless the action returns a record.
4. Confirmation control
The existing Create Case with Enhanced Data agent action has Require user confirmation enabled (require_user_confirmation: True). This is the selected equivalent of the plan's example risky action, Raise Warranty Claim.

The Case Management instructions require the agent to:
1. Prepare a concise Case Subject and Description from the customer's request.
2. Present the proposed details to the customer.
3. Ask explicitly whether the customer wants the Case created.
4. Invoke the create action only after the customer confirms.
5. Report success only when the action returns a Case record.
The Case subject should be fewer than seven words. The description should be no more than three sentences and must preserve the facts supplied by the customer.
5. Clarification, routing, and verification safeguards
Ambiguous request handling
The Order Inquiries reasoning instructions were updated so that vague requests are clarified before collecting personal details or invoking an action.

Example ambiguous request:
I need help with my NovaHome order.

Expected clarification:
What would you like help with—checking shipment status, reporting a delivery problem, retrieving existing order details, or something else?

Preview result: Passed. The agent routed to Order Inquiries and asked the customer to clarify their need without prematurely requesting the registered email or tracking number.
Case Management routing
An explicit request to create a support Case was added to the Agent Router routing guidance, with a transition to the existing CaseManagement subagent. Ordinary product troubleshooting questions without a request to create a Case continue to route to General FAQ.

![alt text](<Image 10.png>)
![alt text](<Image 11.png>)
![alt text](<Image 12.png>)
![alt text](<Image 13.png>)
![alt text](<Image 14.png>)
![alt text](<Image 15.png>)

![alt text](<Screenshot 2026-12-17 152552.png>)
![alt text](<Screenshot 2026-12-17 160224.png>)
![alt text](<Screenshot 2026-12-17 154820.png>)
