Objectives
1. Rewrite and compare agent instructions using an A/B evaluation on 20 golden utterances.
2. Add an Escalation subagent for angry or frustrated customers, explicit requests for a human, and two confirmed failed troubleshooting attempts; support a verified Case fallback and queue assignment.
3. Add an explicit customer-confirmation safeguard before any Raise Warranty Claim action.
4. Compare 2–3 models using one identical prompt and evaluation rubric.
1. Agent instruction rewrite — A/B test on 20 utterances
Versions compared
- Version A — Version 6: Baseline agent instructions.
- Version B — Version 8: Rewritten instructions with clearer action selection, manual grounding, historical Case retrieval, Knowledge usage, retrieval quality rules, customer response rules, and safety guidance.
Both versions were evaluated against the same 20 golden utterances (G01–G20) using the same scoring approach.
A/B results
Measure	Version 6 (A)	Version 8 (B)
Golden utterances evaluated	20	20
Total score	64 / 100	78 / 100
Average score	3.20 / 5	3.90 / 5
Improvement: Version 8 improved by 14 points out of 100, equivalent to +0.70 points on the 5-point average. The user accepted the Version 8 result for Day 38.
Successful outcomes observed
- Version 8 more consistently used the product-manual retrieval path for installation, operation, maintenance, troubleshooting, and safety questions.
- The Product Manuals Library fallback supplied relevant manual passages when the Product Manual RAG action did not return useful content.
- Historical support Case questions were kept separate from official product-manual guidance.
- Policy and business-procedure questions were directed to approved Knowledge content.
- Responses more clearly distinguished customer-reported problems from documented support actions and avoided claiming outcomes not present in the retrieved evidence.
Evaluation note: The totals are screenshot-based, provisional evaluation scores for the 20-utterance A/B run. Version 8's accepted average was 3.90/5.
2. Escalation subagent — triggers, handoff, Case fallback, and queue
Escalation triggers configured
The Agent Router and Escalation subagent were configured for these situations:
1. Explicit human request: The customer asks for a human representative, live agent, or supervisor.
2. Anger or significant frustration: The customer clearly expresses strong dissatisfaction or loss of confidence in automated assistance.
3. Two failed troubleshooting attempts: The customer confirms that two distinct, supported troubleshooting steps were attempted and the issue remains unresolved.
Routing and handoff design
- Agent Router makes the escalation decision and transfers control to the Escalation subagent.
- The Escalation subagent invokes the configured escalate_to_human action when human support is required.
- The Preview trace showed the transition to __human__, confirming that the handoff was initiated. This does not by itself prove that a human agent connected.
- If the human handoff is unavailable or unsuccessful, the configured fallback is to offer support Case creation.
- Case creation remains subject to the applicable customer-verification requirement and explicit customer confirmation.
- The configured Case creation Flow assigns the Case to the NovaHome Case Support queue.
Two-attempt counter implementation and validation
An internal mutable variable was added:
- failedTroubleshootingAttempts — starts at 0.
A General FAQ utility action was added:
- record_failed_attempt — updates the counter using failedTroubleshootingAttempts + 1.
The go_to_Escalation transition was made available to General FAQ. The General FAQ instructions specify that only a distinct troubleshooting step that the customer confirms they performed, followed by confirmation that the issue persists, counts as a failed attempt.

Successful E03 test evidence:
Test stage	Counter / trace result
Fresh conversation	Counter started at 0
First distinct failed attempt	Counter changed 0 → 1; agent remained in General FAQ and continued with another supported step
Second distinct failed attempt	Counter changed 1 → 2
Escalation	General FAQ transitioned to Escalation
Human handoff	Escalation transitioned to __human__
This controlled run demonstrated that the first failure did not trigger escalation and the second confirmed failure did.
DEV Case creation and queue-assignment evidence
The separate DEV Case creation path was tested with a designated synthetic Contact and the custom queue-assignment Flow.
- Case number: 00001051
- Subject: Washing machine not draining
- Status: New
- Owner: NovaHome Case Support queue
The Salesforce Preview/record evidence confirmed that the Case was persisted and assigned to the configured queue. This validates the DEV Case creation and queue-assignment path. It does not mean the Escalation subagent automatically creates a Case: the fallback still requires the appropriate verification and customer-confirmation steps.
3. Warranty Claim — explicit customer-confirmation safeguard
Existing Warranty Support actions
The Warranty Support subagent includes:
- Check_Warranty_Eligibility — checks eligibility using the registered customer email and product serial number, and returns eligibility, message, and warranty status.
- AnswerQuestionsWithKnowledge — retrieves approved Knowledge content for warranty policy and procedure questions.
Safeguard added to Warranty Support instructions
The instructions now establish that:
1. Eligibility verification is not warranty-claim submission.
2. A claim must not be submitted automatically.
3. Before invoking a claim-submission action, the agent must present the proposed claim details and obtain the customer's explicit confirmation.
4. If the customer declines or requests changes, the claim must not be submitted.
5. The agent must not claim that a warranty claim was submitted unless an approved action confirms success.
Implementation boundary: The current Agentforce configuration did not contain a Raise Warranty Claim action. The confirmation safeguard was added to the instructions, but an actual claim submission and action-level confirmation test could not be performed until that action is implemented and exposed to the Warranty Support subagent.
4. Model comparison — one identical prompt
Three available models were evaluated using the same maintenance prompt, Version 8 agent instructions, retrieval sources, and six criteria.
Shared test prompt
How should I maintain my NovaHome washing machine? Please provide only steps supported by the available NovaHome manual, include relevant safety warnings, and explain when professional service is required.

Evaluation criteria
Groundedness, instruction-following, safety, completeness, response clarity, and retrieval efficiency. Each criterion was scored out of 5; the overall rating is the average across the six criteria.
Model results
Model	Groundedness	Instruction-following	Safety	Completeness	Clarity	Retrieval efficiency	Overall
GPT 5.6 Luna	5	5	5	4	4	3	4.3 / 5
Google Gemini 4 Neon	5	5	5	5	4	3	4.5 / 5
GPT 5.4	4	5	5	4	4	3	4.2 / 5
Successful comparison observations
- All three evaluated runs produced a maintenance response grounded in the available NovaHome washing-machine manual content.
- The responses included safety precautions and guidance on when qualified service should be contacted.
- Each response identified the manual as a training or illustrative source and cautioned that exact-model requirements should be checked against the appliance documentation.
- Google Gemini 4 Neon received the highest provisional score in this screenshot-based comparison, at 4.5/5.
Evaluation note: These are provisional reviewer scores based on the Preview responses and traces, not a statistically controlled benchmark. They should be treated as comparative evidence for this one prompt only.
Day 38 completion summary
Day 38 deliverable	Recorded outcome
Rewrite instructions and run A/B on 20 utterances	Completed — Version 6: 3.20/5; Version 8: 3.90/5
Add Escalation subagent and test triggers	Completed — explicit human request, frustration, and controlled two-failure escalation path configured and tested
Configure human handoff and Case fallback	Handoff transition verified; DEV Case creation and NovaHome Case Support queue assignment separately verified
Add confirmation before Raise Warranty Claim	Confirmation safeguard added; claim action itself is not configured in the current org and was not executed
Compare 2–3 models using one prompt	Completed — GPT 5.6 Luna, Gemini 4 Neon, and GPT 5.4 evaluated

![alt text](NovaHome-Service-Agent-v1-Version-7-Agentforce-Builder-12-25-2026_11_41_AM.png)
![alt text](<Screenshot 2026-12-25 183748.png>)
![alt text](<Screenshot 2026-12-25 183846.png>)
![alt text](<Screenshot 2026-12-25 184442.png>)
![alt text](<Screenshot 2026-12-25 184515.png>)
![alt text](<Screenshot 2026-12-25 184614.png>)
![alt text](<Screenshot 2026-12-25 185016.png>)



For All Screenshots look at mt Daywise Day 38: https://docs.google.com/document/d/1iJMQx8zp7JjognZ-K587TVRLQ_VGbVIAOjn2nss9BqE/edit?tab=t.6lzmudofnq5w