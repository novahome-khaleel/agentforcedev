1. Objective
Improve the consistency and machine-readability of NovaHome product-support responses by rewriting the existing Flex Prompt Template with:
- A defined JSON response structure.
- Two few-shot examples.
- Clear role, context, grounding, safety, and fallback instructions.
- A five-input Before/After comparison using the same questions.
Existing template: NovaHome_Product_Manual_Grounding
2. Why this matters
The existing prompt combines structured customer metrics from Data 360 with unstructured product-manual content retrieved through a custom Retriever. Day 33 focuses on how the model is instructed to use that context and how the answer is returned.

A structured response makes fields such as status, product category, steps, safety warnings, source information, follow-up requirements, and escalation flags easier for downstream components to interpret.
3. Version management
Version	Purpose	State
Version 2	Existing Day 32 working version	Preserved
Version 3	Day 33 Before/baseline prompt	Preserved
Version 4	Rewritten prompt with JSON instructions and few-shot examples	Saved; not activated
Version 4 was created separately so the original working version was not overwritten.
4. Existing resources retained
The Day 33 rewrite retained the existing input and grounding-resource configuration.
4.1 Template inputs
Label	API name	Purpose
User Query	User_Query	Customer's product-support or customer-information question
Customer Key	Customer_Key	Customer identifier used for the Data 360 Calculated Insight lookup
4.2 Apex action
Action: Get Customer Value
Apex class: GetCustomerValueAction
Calculated Insight: NH_Customer_CLV__cio
Data Space: default

Input mapping:
Apex input	Prompt input
Customer Key	Input.Customer_Key
Outputs used by the prompt:
- Customer Key
- Customer Lifetime Value
- Completed Transaction Count
- Average Transaction Value
- Success
- Message
4.3 Retriever
Retriever: NovaHome_Manuals_Hybrid_Index Retriever
Search index: NovaHome_Manuals_Hybrid_Index

Required input mapping:
Retriever input	Prompt input
searchText	Input.User_Query
The Apex and Retriever resources were retained during the prompt rewrite. No new search index or Apex action was created for Day 33.
5. Before baseline — Version 3
Five baseline inputs were run against Version 3 using customer key NH-CUST-008.
#	Product	Exact comparison question
1	Water Purifier	What are the installation requirements for my NovaHome water purifier?
2	Washing Machine	How should I maintain my NovaHome washing machine?
3	Refrigerator	How do I clean my NovaHome refrigerator?
4	Dishwasher	What should I check before the first wash cycle in the dishwasher, and how do I maintain its filter?
5	Air Conditioner	What safety checks should I perform, and how do I clean the air filter?
5.1 Baseline observations
Version 3 returned free-form responses rather than a consistent structured JSON object.
- Water purifier: Installation guidance was provided, with model-specific limitations noted.
- Washing machine: Maintenance and safety guidance was provided.
- Refrigerator: Cleaning guidance was provided, with model-specific limitations noted.
- Dishwasher: After rerunning with the exact comparison wording shown above, Version 3 returned dishwasher-specific first-cycle and filter-maintenance guidance.
- Air conditioner: Safety checks and user-accessible filter-cleaning guidance were provided, with model-specific limitations noted.
Dishwasher wording control: An earlier, less specific dishwasher query produced washing-machine guidance. To make the comparison fair, the dishwasher question was made explicit and rerun on Version 3. The controlled Version 3 result for the exact question above was dishwasher-specific. The earlier mismatched result is retained as a diagnostic observation, not counted as the final controlled baseline.
6. Version 4 — prompt rewrite
Version 4 was created from the existing template and rewritten to require a single JSON response.
6.1 Response structure
The prompt instructs the model to return one JSON object with these properties:
Property	Purpose
response_status	Answer outcome classification
product_category	Product category identified from the question and retrieved content
answer	Concise customer-facing answer
steps	Supported instructions as an array
safety_warnings	Relevant safety warnings as an array
customer_context	Customer metrics object when relevant and available; otherwise null
source_title	Retrieved manual title when identifiable
citations	Citation references only when actually provided
needs_follow_up	Whether more information is required
follow_up_question	Clarifying question or null
needs_escalation	Whether escalation is required
Allowed response_status values:
- ANSWERED
- PARTIALLY_ANSWERED
- INSUFFICIENT_INFORMATION
- CUSTOMER_DATA_UNAVAILABLE
6.2 Prompt instruction improvements
Version 4 contains explicit rules to:
1. Separate customer metrics from technical product guidance.
2. Use customer metrics only when relevant and when the Apex retrieval succeeds.
3. Use retrieved manuals as the source for product-related instructions.
4. Avoid inventing product specifications, warranty conditions, procedures, or safety guidance.
5. Acknowledge when model-specific information is absent.
6. Ignore retrieved chunks from unrelated product categories.
7. Return follow-up questions when the exact model or another necessary detail is missing.
8. Include source titles and citations only when supported by the retrieved result.
9. Keep every field in the defined JSON response structure.
10. Return JSON without Markdown fences or explanations outside the object.
6.3 Few-shot examples added
Two examples were added to the prompt:

Example 1 — Supported product answer: A washing-machine maintenance question demonstrates how to return supported maintenance steps and safety warnings in the JSON structure.

Example 2 — Insufficient model-specific information: A water-purifier filter-replacement question demonstrates a PARTIALLY_ANSWERED response, explains that there is no universal interval in the training manual, and asks for the exact model number.
Baseline:
![alt text](<Screenshot 2026-12-16 142740.png>)
![alt text](<Screenshot 2026-12-16 154914.png>)
![alt text](<Screenshot 2026-12-16 155321.png>)
![alt text](<Screenshot 2026-12-16 155406.png>)
![alt text](<Screenshot 2026-12-16 170430.png>)
![alt text](<Screenshot 2026-12-16 155635.png>)
JSON:
![alt text](<Screenshot 2026-12-16 160700.png>)
![alt text](<Screenshot 2026-12-16 165121.png>)
![alt text](<Screenshot 2026-12-16 165346.png>)
![alt text](<Screenshot 2026-12-16 165536.png>)
![alt text](<Screenshot 2026-12-16 165913.png>)
![alt text](<Screenshot 2026-12-16 170111.png>)