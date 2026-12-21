1. Business objective
Expand the existing NovaHome Service Agent v1 into a governed Agentforce capability that improves customer support, reduces repetitive manual work, provides grounded product guidance and supports personalized customer engagement using Salesforce CRM and Data 360.
2. Starting point: existing NovaHome capabilities
The rollout begins with the existing Service Agent v1, not a new replacement implementation.

Existing project capabilities include:
- Product Support Assistant.
- Product-manual Hybrid and Enriched retrievers.
- Data Library grounding.
- Data 360 customer context.
- NH_Customer_CLV__cio.
- GetCustomerValueAction.
- WarrantyEligibilityService.
- Product-manual citations and response guardrails.
The exact production readiness and usage of each capability should be validated before rollout.
3. Phased implementation strategy
Phase 1 — Existing Service Agent pilot
Use NovaHome Service Agent v1 as the starting point.

Scope:
- Product support using manuals.
- Grounded responses and citations.
- Customer context from Data 360.
- Warranty eligibility assistance.
- Safety instructions and escalation handling.
Phase 2 — Service Agent enhancement
Assess gaps against the standard Service Agent template.

Potential capabilities:
- Dedicated customer verification.
- Case management.
- Order inquiries.
- Delivery issue handling.
- Dedicated escalation.
Only implement capabilities that address a validated business requirement and are not already adequately supported.
Phase 3 — Data 360 Marketing expansion
Evaluate Data 360 Marketing Agent capabilities.

Potential use cases:
- High-value customer segmentation.
- Warranty-expiration segments.
- Repeat-customer segments.
- High-value at-risk customer overlap.
- Targeted retention and engagement campaigns.
Segment creation, campaign execution and activation require separate design, permissions and validation.
Phase 4 — Agent monitoring and governance
Evaluate Runtime Insights and establish monitoring practices.

Potential scope:
- Knowledge quality.
- Retrieval relevance.
- Answer groundedness.
- Session health.
- Escalation and abandonment.
- Alert investigation and root-cause analysis.
Verify required Data Cloud observability data, permissions and licensing before implementation.
Phase 5 — Multi-agent expansion
After validating the Service and Marketing use cases, assess additional Sales and Employee agents and orchestration opportunities.
4. Expected business benefits
Area	Expected benefit	Validation method
Customer response	Faster responses to common questions	Compare response times
Support workload	Fewer repetitive manual tasks	Compare agent-handled and human-handled workload
Answer consistency	More consistent, grounded product guidance	Evaluate against approved test set
Warranty handling	More efficient eligibility triage	Measure handling time and accuracy
Customer engagement	More relevant customer campaigns	Measure campaign engagement
Customer retention	Better identification of retention opportunities	Compare cohort retention
Operations	Better visibility into agent quality and failures	Review monitoring metrics
These are expected outcomes, not measured achievements.
5. ROI measurement framework
Metrics to collect
- Number of customer conversations.
- Agent resolution rate.
- Human escalation rate.
- Average handling time.
- Customer satisfaction.
- Repeat-contact rate.
- Agent and Data 360 consumption costs.
- Implementation and ongoing support costs.
ROI formula
ROI (%) = ((Financial Benefits − Total Implementation and Operating Costs) / Total Implementation and Operating Costs) × 100
Measurement principles
1. Establish a baseline before rollout.
2. Define the measurement period and eligible interactions.
3. Avoid counting the same benefit twice.
4. Include implementation, licensing, consumption and support costs.
5. Separate estimated savings from verified financial benefits.
6. Report ROI only after actual pilot data is available.
6. Adoption and Center of Excellence
Establish an Agentforce Center of Excellence (CoE) responsible for:
- Agent architecture and design standards.
- Prompt and model governance.
- Data security and PII protection.
- Testing and evaluation.
- Release management.
- Monitoring and incident response.
- Business KPI and ROI reporting.
- Usage and operating-cost management.
7. Pilot-to-production adoption
1. Select a bounded customer-support use case.
2. Establish baseline service metrics.
3. Validate knowledge quality and safety.
4. Test customer verification and escalation paths.
5. Run a controlled pilot.
6. Review quality, adoption, operating costs and customer feedback.
7. Address gaps and obtain business approval.
8. Expand gradually to additional workflows.
8. Success criteria
The rollout should demonstrate:
- Reliable knowledge-grounded answers.
- Appropriate human escalation.
- Secure handling of customer data.
- Measurable improvement against baseline service metrics.
- Sustainable operating costs.
- Clear ownership and governance.