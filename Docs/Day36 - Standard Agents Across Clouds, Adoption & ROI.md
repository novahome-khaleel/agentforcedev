1. Objectives
- Explore standard Agentforce templates across business functions.
- Understand their subagents, actions and variables.
- Compare standard templates with the existing NovaHome Service Agent v1.
- Identify reusable patterns and future customization opportunities.
- Understand enterprise adoption, governance and ROI measurement.
2. Templates explored
Template	Business area	Purpose
Agentforce Employee Agent	Employee operations	Internal employee assistance
Agentforce Service Agent	Customer service	Customer support automation
Data 360 Marketing Agent	Marketing	Customer segmentation and management
Agentforce Runtime Insights	Agent operations	Monitoring and diagnostics
3. Key learning
Employee Agent
The inspected template contained:
- Agent Router
- General FAQ
- Ambiguous Question
- Off Topic
The Agent Router used transition actions to route to General FAQ, Off Topic or Ambiguous Question.

General FAQ included the standard action Answer Questions with Knowledge:
- API name: AnswerQuestionsWithKnowledge
- Reference action: streamKnowledgeSearch
- Inputs: Query, Citations Url, RAG Feature Configuration Id, Citations Enabled
- Outputs: Knowledge Summary, Citation Sources
Service Agent
The inspected template contained ten subagents:
1. Service Customer Verification
2. General FAQ
3. Case Management
4. Account Management
5. Reservation Management
6. Delivery Issues
7. Order Inquiries
8. Escalation
9. Off Topic
10. Ambiguous Question
The template also exposed customer identity and messaging variables. See Day_36_Service_Agent_Template_Analysis.md.
Data 360 Marketing Agent
The inspected template contained:
1. Segment Builder
2. Segment Management
3. Segment Overlap
Its variables support guided segmentation, attribute selection, condition mapping, publishing, segment management and overlap workflows. See Day_36_Data_360_Marketing_Agent_Analysis.md.
Agentforce Runtime Insights
The inspected template contained:
1. KnowledgeQualityMonitoring
2. AgentHealthMonitoring
3. AlertMetricDrilldown
4. SessionDrilldown
5. AdvancedDiagnostics
6. AgentCapabilities
Its description identifies RAG quality, session tracing, GenAI audit data and Data Cloud observability as monitoring areas. See Day_36_Runtime_Insights_Agent_Analysis.md.
4. Relationship to NovaHome
The existing NovaHome Service Agent v1 remains the primary customer-support implementation. The standard templates are reference architectures; they do not replace or duplicate the existing implementation.

Existing NovaHome capabilities include:
- Product-manual grounding using Hybrid and Enriched retrievers.
- Data 360 customer context.
- NH_Customer_CLV__cio.
- GetCustomerValueAction.
- WarrantyEligibilityService.
- Knowledge citations and response guardrails.

![alt text](<Image 18.png>)
![alt text](New-Agent-Agentforce-Builder-Emp.png)
![alt text](New-Agent-Agentforce-Builder-Service.png)
![alt text](New-Agent-Agentforce-Builder-Marketing.png)
![alt text](<New-Agent-Agentforce-Builder-Agent Insights.png>)
