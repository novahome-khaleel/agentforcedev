1. Purpose
The template description says Runtime Insights monitors other agents by querying RAG Quality, Session Tracing and GenAI Audit data in Data Cloud. It covers Session Tracing, Knowledge Quality Monitoring and Agent Health Monitoring for root-cause analysis.
2. Subagents observed
#	Subagent	Description observed
1	KnowledgeQualityMonitoring	RAG quality analysis, knowledge gaps, hallucination detection, retrieval quality, answer relevancy and quality leaderboards.
2	AgentHealthMonitoring	Aggregate agent health analysis, including escalation rates, abandonment rates, interaction errors and session performance.
3	AlertMetricDrilldown	Given an out-of-the-box alertable metric, returns the exact sessions behind it, worst-first and one row per conversation.
4	SessionDrilldown	Drills into one session by ID for root-cause analysis, including step timeline, error steps with payloads or conversation transcript.
5	AdvancedDiagnostics	Custom ad-hoc root-cause analysis using ANSI SQL queries against Data Cloud observability DMOs.
6	AgentCapabilities	Handles questions about what the monitoring agent can do.
3. Variables observed
Variable	Purpose observed
result_json	Structured result
summary_text	Summary text
currentRecordId	Salesforce ID of the current record
currentObjectApiName	API name of the current Salesforce object
currentPageType	Page type, such as record, list or home
currentAppName	Salesforce application name
currentMetricId	AHM alert metric ID from the alert-details page
currentMetricName	AHM metric name
currentAgentApiName	Agent API name the current AHM alert is scoped to
currentSessionId	Session ID currently in focus
alertName	Display name of the AHM alert
alertThreshold	Configured threshold value
alertOperator	Alert comparison operator or threshold direction
lastModified	Timestamp when the alert last triggered or was modified
sessionData	JSON array of session-level summaries for sessions that triggered the alert, up to 50
sessionAnalytics	JSON object of aggregated analytics across sessions on the current alert page
4. Proposed NovaHome monitoring KPIs
These are proposed KPIs for NovaHome; they are not measurements supplied by the inspected template.
KPI	Measurement objective
Answer Accuracy	Correctness of product-support answers
Retrieval Relevance	Relevance of retrieved manual chunks
Groundedness	Whether responses are supported by retrieved sources
Hallucination Rate	Frequency of unsupported information
Escalation Rate	Percentage of conversations escalated
Resolution Rate	Percentage of conversations resolved
Session Error Rate	Technical failures during conversations
Average Handling Time	Time taken to resolve customer requests
5. Proposed monitoring workflow
1. Capture agent interactions and available observability data.
2. Analyze knowledge retrieval quality.
3. Evaluate answer relevance and groundedness.
4. Monitor session errors, abandonment and escalation.
5. Drill into sessions associated with alerts.
6. Investigate root causes.
7. Improve prompts, retrievers, knowledge and actions.
8. Re-evaluate performance after changes.
6. NovaHome relevance
Runtime Insights is relevant to the existing NovaHome Service Agent v1 because the project already includes:
- Product-manual Hybrid and Enriched retrievers.
- Data Library grounding.
- Structured Data 360 customer context.
- Prompt instructions and response guardrails.
- Product-support test questions.
The monitoring template suggests a path from manual answer testing toward systematic quality and runtime monitoring.
7. Scope and limitations
The Runtime Insights template was inspected in Details mode. It was not selected, deployed or connected to NovaHome. Availability of the required observability data, permissions, Data Cloud objects and licensing must be verified before implementation.