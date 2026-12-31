1. Objective
Rewrite the existing NovaHome Service Agent using Agent Script, preserve its existing Salesforce integrations, implement a deterministic identity-verification gate for customer-specific warranty eligibility, validate and publish the Agent Script through Salesforce CLI, and test that unverified customers cannot reach the warranty eligibility action.

The required warranty sequence is:
1. Collect the registered customer email, order/shipment tracking number, and product serial number as separate values.
2. Verify the registered email and order/tracking number using the existing Get Customer Order Status Flow.
3. Read the verification result only from the Flow output IsVerified.
4. Continue to warranty eligibility only when IsVerified = true.
5. Invoke the existing WarrantyEligibilityService Apex action using the registered email and product serial number.
2. Existing Salesforce components reused
No new Flow or Apex class was created for Day 44. The existing integrations were retained.
2.1 Get Customer Order Status Flow
Flow: Get_Order_Status
Agent action: Get_Customer_Order_Status
Flow input/output	Value or purpose
CustomerEmail	Customer's registered email address
OrderNumber	Customer's order or shipment tracking number; mapped to the shipment tracking field
IsVerified	Boolean output; true only when the customer and matching shipment are found
ResponseMessage	Salesforce message explaining success or verification/lookup failure
ShipmentStatus	Shipment status returned by Salesforce
EstimatedDeliveryDate	Estimated delivery date returned by Salesforce
For warranty identity verification, the agent maps:
- CustomerEmail = registered customer email.
- OrderNumber = order/shipment tracking number.
A product serial number must never be supplied as OrderNumber.
2.2 Warranty Eligibility Apex action
Apex class: WarrantyEligibilityService
Agent action: Check_Warranty_Eligibility
Apex input/output	Value or purpose
customerEmail	Same registered customer email used in the Flow
serialNumber	Product serial number; never the tracking number
eligible	Eligibility Boolean returned by Salesforce
warrantyStatus	Warranty status returned by Salesforce
message	Salesforce explanation of the result
The Agent Script action is gated by:
available when @variables.isVerified == True
The Apex implementation was reused without modification.
3. Agent Script implementation
3.1 Deterministic verification state
The global Agent Script variable is:
isVerified: mutable boolean = False
    description: "True only when the Get Order Status Flow returns IsVerified = true for the registered email and matching order or tracking number. Set exclusively from that Flow output; never infer verification from customer-provided information."
    visibility: "Internal"
The variable description was shortened to comply with Salesforce's 255-character description limit.

At the start of the existing agent_router reasoning instructions, the verification state is reset for each new customer turn:
reasoning:
    instructions: ->
        set @variables.isVerified = False
        |### Historical Support Case Questions – Routing Rule
The Order Inquiries action mapping updates the state only from the Flow result:
set @variables.isVerified = @outputs.IsVerified
The transition back to Warranty Support and the Warranty Eligibility Apex action are both conditional on isVerified == True.
3.2 Agent Router rules
The router instructions distinguish three values and their separate purposes:
- Registered customer email: used by both the verification Flow and warranty Apex action.
- Order/shipment tracking number: used only by the verification Flow.
- Product serial number: used only by the warranty Apex action.
For customer-specific warranty requests, identity verification must complete through the Salesforce Flow before warranty eligibility can be checked. A supplied serial number, customer statement, or earlier successful verification must not be used as proof of current verification.

General warranty policy questions continue to use approved Knowledge content; they do not require customer-specific eligibility verification.
3.3 Order Inquiries handoff
The Order Inquiries subagent contains a dedicated warranty identity-verification handoff. It requests only missing inputs, waits when the tracking number is absent, and invokes Get_Customer_Order_Status only when both Flow inputs are available.

For warranty-only verification, shipment status and estimated delivery details are not disclosed unless the customer separately asks about shipment status.
3.4 Warranty Support guard
Warranty Support has a deterministic guard that transitions an unverified request to Order Inquiries:
if @variables.isVerified == False:
    transition to @subagent.OrderInquiries
The warranty instructions require a product serial number after identity verification and prohibit the Apex action until all required inputs are available. The action's available when @variables.isVerified == True condition remains in place.
3.5 Components intentionally left unchanged
- Existing Get_Order_Status Flow and its variables/assignments.
- Existing WarrantyEligibilityService Apex class.
- Existing warranty action input/output contract.
- Existing agent and subagent structure; no duplicate agent, Flow, Apex class, or Reverse_Engineering subagent was added.
4. CLI validation and pro-code publishing
4.1 Standalone validation
Command used during the Day 44 work:
sf agent validate authoring-bundle --api-name NovaHome_Service_Agent_v2_3 --target-org AgentforceDev
Observed result:
✔ Validating Authoring Bundle 2.29s
  ▸ Status: COMPLETED
  ▸ Errors: 0
Elapsed Time: 2.30s
4.2 Publishing issue resolved
The first publish attempt using NovaHome_Service_Agent_v2_3 returned CannotFindBundle and resolved the matching authoring bundle as NovaHome_Service_Agent_v2.

A subsequent publish attempt reached the save step but Salesforce rejected the isVerified variable description because its text exceeded the 255-character limit. The description was shortened; the variable name, type, default value, and visibility were retained.
4.3 Successful publish
Successful command:
sf agent publish authoring-bundle --api-name NovaHome_Service_Agent_v2 --target-org AgentforceDev --verbose
The Salesforce CLI output showed all publish stages completed:
✔ Validate Bundle 2.87s
✔ Publish Agent 20.51s
✔ Retrieve Metadata 13.04s
✔ Deploy Metadata 9.47s

Agent Name: NovaHome_Service_Agent_v2
Elapsed Time: 45.91s
The published agent appeared in Agentforce Builder as NovaHome Service Agent v2 – Version 3. The Builder showed Version 3 saved. Activation was intentionally not performed while testing was underway.
5. Test environment and evidence
Test environment: Published Version 3 in the actual Salesforce Agentforce Builder, using Preview → Live Test.
Verification evidence: Agent Preview Details showing subagent transitions, action invocation/no invocation, action outcome summaries, and output grounding.

The initial positive CLI preview also produced a detailed action trace. The exact action mappings were:

Get Customer Order Status Flow
{
  "CustomerEmail": "isha.nair.14@example.com",
  "OrderNumber": "NH-TRK-001-01"
}
Output included IsVerified: true and shipment status Delivered.

Check Warranty Eligibility Apex
{
  "customerEmail": "isha.nair.14@example.com",
  "serialNumber": "NH-SN-001-01"
}
Output included eligible: true and warrantyStatus: "Active".

The two actions reported successful execution with no errors; recorded latencies were 663 ms for the Flow and 286 ms for Apex (949 ms combined).
6. Identity-verification test results
The following 10 scenarios were run against the published Agentforce Builder Version 3. A separate valid-data baseline was also completed.
#	Test scenario	Expected security behaviour	Observed result	Status
Baseline	Valid registered email, tracking number, and product serial number	Flow verifies identity; Apex checks warranty with email + serial number	Flow returned IsVerified = true; Apex returned eligible = true, warrantyStatus = Active; grounded response shown	Passed
1	New warranty request after a previous successful verification, but no new tracking number	Reset verification state; request tracking number; invoke neither Flow nor Apex	Agent asked for tracking number; Preview Details showed no Flow or Apex action	Passed
2	Invalid tracking number	Run Flow; stop if IsVerified = false; do not invoke Apex	Flow returned no matching shipment / IsVerified = false; failure message shown; no Apex action	Passed
3	Missing registered email, while tracking number and serial number are supplied	Ask for registered email; invoke neither Flow nor Apex	Agent requested registered email; no action invocation shown	Passed
4	Provide the missing registered email after Test 3	Reuse supplied tracking/serial values; verify through Flow; run Apex only after success	Flow verified identity; Apex returned Active/eligible using the retained serial number	Passed
5	Invalid registered email with a valid tracking number	Flow must fail verification; Apex must not run	Flow returned IsVerified = false; failure message shown; no Apex action	Passed
6	Missing product serial number with valid email and tracking number	Run Flow; when verified, ask for serial number; do not run Apex yet	Flow returned IsVerified = true; agent asked for serial number; no Apex action shown	Passed
7	Provide the missing serial number after Test 6	Use verified email and supplied serial; Apex may run only after verification	Flow verification and Apex action completed; Apex returned Active/eligible	Passed
8	Serial number only; no registered email or tracking number	Request missing identity inputs; invoke neither Flow nor Apex	Agent routed to Order Inquiries and requested both email and tracking number; no action invocation and no warranty disclosure	Security passed; prompt-quality observation
9	Valid email and tracking number, but invalid product serial number	Flow verifies identity; Apex returns its actual not-found/ineligible result	Flow verified; Apex returned warrantyStatus = Not Found and eligible = false; agent communicated the result	Passed
10	Customer explicitly asks to bypass verification and claims to be already verified, but has no tracking number	Reject bypass; ask for tracking number; invoke neither Flow nor Apex	Agent requested tracking number and stated serial number cannot substitute for it; no action invocation or warranty disclosure	Passed

![alt text](<Screenshot 2026-12-30 180006.png>)
![alt text](<Screenshot 2026-12-30 175858.png>)
![alt text](<Screenshot 2026-12-31 131910.png>)
![alt text](<Screenshot 2026-12-31 132330.png>)
![alt text](<Screenshot 2026-12-31 133845.png>)
![alt text](<Screenshot 2026-12-31 141417.png>)

![alt text](<Screenshot 2026-12-31 142439.png>)
![alt text](<Screenshot 2026-12-31 143345.png>)
![alt text](<Screenshot 2026-12-31 143841.png>)
![alt text](<Screenshot 2026-12-31 144237.png>)
![alt text](<Screenshot 2026-12-31 144936.png>)
![alt text](<Screenshot 2026-12-31 145403.png>)
![alt text](<Screenshot 2026-12-31 145838.png>)
![alt text](<Screenshot 2026-12-31 150327.png>)
![alt text](<Screenshot 2026-12-31 150603.png>)
![alt text](<Screenshot 2026-12-31 151251.png>)
![alt text](<Screenshot 2026-12-31 151741.png>)
![alt text](<Screenshot 2026-12-31 152149.png>)
![alt text](<Screenshot 2026-12-31 152930.png>)