1. Objective
Use Agent Script variables, conditional logic, and subagent transitions to combine deterministic business rules with the agent's natural-language reasoning.

The Day 40 exercise required an if/else transition and Preview evidence for both paths:
- Unverified path: isVerified == False routes the request to Service Customer Verification.
- Verified path: isVerified == True allows the customer-specific request to continue in Case Management.
2. Existing V7 components reviewed
The V7 Agent Script already contained:
- A mutable Boolean variable isVerified, initialized to False.
- The ServiceCustomerVerification subagent.
- The SendEmailVerificationCode action.
- The VerifyCustomer action and its verification outputs.
- A transition from successful verification back to the Agent Router.
- An existing verification check in OrderInquiries.
No duplicate verification variable was created. The existing isVerified variable was reused.
3. Configuration added
A deterministic if/else condition was added at the beginning of Case Management → Reasoning Instructions:
if @variables.isVerified == False:
    transition to @subagent.ServiceCustomerVerification
else:
    | Customer identity verification is complete for this session.
The existing Case Management instructions and actions were retained below this condition.
Expected behaviour
Variable value	Expected behaviour
isVerified = False	Transition to Service Customer Verification. Do not disclose customer-specific case information.
isVerified = True	Continue with Case Management instructions and perform the requested case operation.
4. Preview tests and evidence
Evidence 1 — If/Else condition in Case Management
Screenshot: image(20261228-085139).webp

The Agent Builder screenshot shows:
- If isVerified == False.
- Transition to Service Customer Verification.
- An Else branch with the verification-complete instruction.
- The existing Case Management instructions continuing below the condition.
Result: Configuration saved and visible in Version 7.
Evidence 2 — Unverified path (isVerified = False)
Screenshot: image(20261228-085417).webp

Preview was run with the request:
Show me the status of my latest support case.

The trace showed:
1. The request entered Case Management.
2. Case Management transitioned to Service Customer Verification.
3. Reasoning executed in Service Customer Verification.
4. The agent asked for a username or email address to begin verification.
5. The isVerified variable remained False before and after the transition.
Result: Unverified routing passed. No case details were disclosed in this test.
Evidence 3 — OTP action execution trace
The SendEmailVerificationCode action was invoked with:
{
  "customerToVerify": "khaleel.afsin@gmail.com"
}
Returned output included:
{
  "__action_execution_status__": "success",
  "verificationMessage": "If you have provided a valid email or username, you should receive a verification code to verify your identity. Please enter the code"
}
- Execution latency: 382 ms.
- Action execution status: success.
- OTP email received in Gmail: No.
Result: The action executed successfully, but the output does not confirm email delivery or identity verification. The OTP delivery issue is already known and has been reported to the mentor. Email troubleshooting was not repeated as part of this Day 40 exercise.
Evidence 4 — Verified branch tested in Preview (simulated)
Screenshots:
- image(20261228-091249).webp
- image(20261228-091726).webp
- image(20261228-091809).webp
For the branch-logic test, Preview was switched to Simulate mode and the context variable isVerified was manually overridden to True.

A case-number request was then tested. The Preview trace showed:
1. Transition to Case Management.
2. Case Management reasoning continued without redirecting to Service Customer Verification.
3. The Get Case By Verified Case Number action executed.
4. The action returned the requested test case details for case 00001041.
5. The response was evaluated as GROUNDED.
The preview displayed the case subject, description, and status, then offered to add a comment.

Result: The Else branch and the Case Management action path were exercised successfully with a simulated True value.

Important qualification: This was a Preview simulation. It is evidence that the verified branch's logic executes when the variable is true; it is not evidence that a real customer completed OTP verification.
Evidence 5 — Reset to the secure default (False)
Screenshot: image(20261228-091937).webp

After the simulated test, Preview was reset. The screenshot shows:
- isVerified = False.
- A fresh Preview conversation.
- The agent asking for a username or email address before helping with the case-number request.
Result: The temporary Preview override was cleared. The script's default remains False.
5. Final test results
Requirement	Result
Review V7 Agent Script and existing verification components	Done
Reuse the existing isVerified variable	Done
Add deterministic If/Else condition in Case Management	Done
Save the Agent Script	Done
Preview unverified path (False)	Passed
Confirm SendEmailVerificationCode action execution	Passed — delivery not confirmed
Preview verified branch (True)	Passed in Simulate mode
Execute Case Management case-retrieval action in simulated verified path	Passed; test case 00001041 returned and response evaluated Grounded
Reset Preview variable to default False	Done
Complete actual email OTP verification	Not completed — known OTP delivery issue



![alt text](<Screenshot 2026-12-28 142130.png>)
![alt text](<Screenshot 2026-12-28 143516.png>)
![alt text](<Screenshot 2026-12-28 144713.png>)