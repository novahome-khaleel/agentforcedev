1. Day 24 objective
Apply the week's Data 360 learning to NovaHome data by creating
calculated insights, a high-value and at-risk segment, a customer data
graph, and a proactive warranty-expiry action that creates a Salesforce
Task.
2. Work completed
2.1 Calculated Insights
The following Calculated Insights were shown as Active with a
Successful last run:
  Calculated Insight      Purpose                 Observed status
  NovaHome Customer       Summarizes customer     Active; last run
Lifetime Value          order value             successful

  NovaHome Open Cases 90  Identifies customers    Active; last run
Days                    with recent open cases  successful

  NovaHome Warranty       Counts active           Active; last run
Expiring 60 Days        warranties expiring     successful
within 60 days by
customer                
NovaHome Open Cases 90D Additional/alternate    Active; last run
open-case insight       successful
visible in the list
Warranty Expiring 60 Days SQL
SELECT
    "Loyalty_Member_c__c" AS "CustomerId__c",
    COUNT(DISTINCT "Id__c") AS "WarrantiesExpiring60d__c"
FROM "NovaHome_Warranty__dlm"
WHERE
    "Warranty_End_Date_c__c" >= CURRENT_DATE
    AND "Warranty_End_Date_c__c" <= CURRENT_DATE + INTERVAL '60' DAY
    AND "Warranty_Status_c__c" = 'Active'
    AND "Loyalty_Member_c__c" IS NOT NULL
GROUP BY "Loyalty_Member_c__c"
The calculated insight output exposed CustomerId__c and
WarrantiesExpiring60d__c.
2.2 Warranty-expiry Data Action and Flow
A Data Cloud-triggered Flow was configured using the
NovaHome_Warranty_Expiring_60_Days__cio calculated insight object. The
Data Action Target's Event Activity page showed:
- Events identified: 1
- Events processed: 1
- Events published: 1
- Events failed: 0
A flow was configured to check for an existing
Warranty Expiry Follow-up Task and create one when no matching Task
was found. The Task configuration included Subject, Status, Priority,
Description, Due Date, and customer association.
2.3 Warranty DMO-triggered Flow validation
A separate Data Cloud-triggered Flow was configured on
NovaHome_Warranty__dlm:
1. Get the related Loyalty_Member__c record using the warranty's
   Loyalty_Member_c__c value.
2. Check whether the warranty end date is within 60 days.
3. Create a Warranty Expiry Follow-up Task.
4. Map Task WhoId (Name ID) to Get_Loyalty_Member.Contact__c.
The debug log confirmed: - The Loyalty Member record was retrieved
successfully. - The Warranty_Expires_Within_60_Days decision outcome
was executed. - The Task creation element prepared a Task with due date
23 December 2026, Status Not Started, Priority Normal, and
Subject Warranty Expiry Follow-up. - WhoId was mapped to Contact
ID 003gK00001EfwKVQAZ.

Important validation limitation: The debug interview ran in rollback
mode. Therefore, the Task shown in the debug log was not committed to
Salesforce. A successful non-rollback, end-to-end Task creation was not
confirmed in the final debug evidence.
3. Items not completed or not verified
  Item                                Day 24 outcome
  Calculated Insights                 Created and successful runs
observed

  High-value & at-risk segment        Skipped temporarily

  Customer 360 Data Graph (Individual Not completed; access/relationship
→ Orders → Cases → Warranties)      limitations were encountered

  Warranty-expiry Data Action         Target created; one event
identified, processed and published

  Proactive Task creation             Flow logic configured and debugged;
final committed Task creation not
verified
CI SQL and Flow evidence            Captured during the work; save the
relevant screenshots/logs in the
project repository
4. Key technical notes
- The warranty-expiry insight groups active warranties by
  Loyalty_Member_c__c.
- The Data Cloud-triggered Flow retrieves the Loyalty Member by
  matching its record ID to the calculated insight's CustomerId__c.
- The Task's WhoId should use the Loyalty Member's Contact__c
  lookup to associate the Task with the Contact.
- A debug run in rollback mode validates the flow path and field
  mappings, but does not create a persistent Task.

  ![alt text](<Screenshot 2026-12-03 133737.png>)
  ![alt text](<Screenshot 2026-12-03 124351.png>)
  ![alt text](<Screenshot 2026-12-03 120135.png>)
  ![alt text](<Screenshot 2026-12-03 145948.png>)
  ![alt text](<Screenshot 2026-12-03 150316.png>)
  ![alt text](<Screenshot 2026-12-03 150058.png>)