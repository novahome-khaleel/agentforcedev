1. Day 37 Objective
Build and validate an advanced Retrieval-Augmented Generation (RAG) experience for the NovaHome Service Agent by combining product-manual information with historical Salesforce Case evidence. The agent must select the correct retrieval action, use relevant evidence, avoid unsupported conclusions, and provide source references when available.

The original Day 37 success target was an average groundedness score of at least 4.0/5 across a 20-question golden test set (G01–G20).
2. Planned Deliverables
1. Learn how an Ensemble Retriever combines results from multiple individual retrievers.
2. Build an Ensemble Retriever using NovaHome Product Manuals and historical Cases.
3. Build a Flex Prompt that returns a structured response containing answer and source_ids.
4. Expose the prompt through an Agent Action and integrate it with the General FAQ subagent.
5. Evaluate the G01–G20 golden question set using a groundedness score from 1 to 5.
6. Save test evidence and demonstrate the target average groundedness score of at least 4.0/5.
3. Components Built and Updated
3.1 Individual Retrievers
The Ensemble Retriever uses these individual retrievers:
Retriever	Source	Purpose
NovaHome_Manuals_Hybrid_Index_Retriever	Account / NovaHome Product Manuals Hybrid Search Index	Retrieves product-manual content for product guidance.
NovaHome_Case_Description_Hyb_Retriever	Case / NovaHome Case Description Hybrid Search Index	Retrieves historical Case subjects, descriptions, and matching chunks.
3.2 Ensemble Retriever
Name: NovaHome_Ensemble_RAG_Retriever
Active version at the end of Day 37: Version 2
Data space: default
Number of results: 10
Citations: On
Selected individual retrievers: Manuals Hybrid Index Retriever and Case Description Hybrid Retriever.

The selected output fields include Manual Content, Source Record Id, Subject, Description, and Chunk, according to the individual retriever field availability.
3.3 Ensemble Flex Prompt and Agent Action
Prompt template: NovaHome_Ensemble_RAG_Prompt
Agent Action: NovaHome_Ensemble_RAG_Prompt
Integration: General FAQ subagent

The prompt was designed to return structured JSON with:
{
  "answer": "Grounded customer-facing response",
  "source_ids": [
    "ACTUAL_SOURCE_ID"
  ]
}
The prompt instructions distinguish authoritative Product Manual content from supporting historical Case evidence. They prohibit inventing product instructions, repair outcomes, refunds, billing amounts, or final resolutions. The prompt also instructs the agent not to expose internal Salesforce record IDs in customer-facing responses.
3.4 Dedicated Product Manual RAG Prompt and Action
To separate product instructions from historical Case evidence, a dedicated manual-only prompt and action were added:
- Prompt template: NovaHome_Product_Manual_RAG_Prompt
- Agent Action label: NovaHome Product Manual RAG
- Action API name: NovaHome_Product_Manual_RAG_Action
- Reference type: Prompt Template
- Input: Input.UserQuestion (required)
- Output: Prompt Response (shown in conversation)
- Integration: General FAQ subagent
The dedicated prompt uses the NovaHome Manuals Hybrid Index Retriever. Its instructions require exact product-category matching, prohibit mixing instructions across appliance categories, require honest explanations when the matching manual content is unavailable, and require valid source references where available.
3.5 General FAQ Action Selection
General FAQ now has three distinct actions:
Customer intent	Action
Product installation, operation, maintenance, cleaning, troubleshooting, components, and safety	NovaHome Product Manual RAG
Similar, previous, historical, or recorded support Cases	NovaHome Ensemble RAG Prompt
Approved company policies and general business procedures	Answer Questions with Knowledge
The General FAQ description and reasoning instructions were updated to reflect this separation. Duplicate historical Case routing instructions were identified during review and the intended final rule was retained once.
3.6 Agent Router and Case Management Updates
Agent Router instructions were updated so that:
- Ordinary product-manual and product-troubleshooting questions route to General FAQ; the Product Manual RAG action handles the product content.
- Historical or similar support Case questions route to General FAQ; the Ensemble RAG action handles historical Case evidence.
- Individual customer Case, invoice, payment, account, order, shipment, and warranty record requests continue through the appropriate subagent and configured customer-verification process.
- Explicit Case creation and Case-management requests remain with Case Management.
Case Management instructions were updated to direct product-manual questions to General FAQ and the dedicated Product Manual RAG action, rather than describing Ensemble RAG as the product-manual action.

The Ensemble action description was also updated to describe its historical Case evidence purpose rather than positioning it as the default product-manual action.
4. Retrieval Investigation and Findings
4.1 Account-based manual source structure
The five NovaHome product manual PDFs are attached to the NovaHome Training Account. The Manuals Hybrid Search Index uses Account as its source data object.

Consequences observed during testing:
- Retrieved manual chunks show the same Account Source Record Id because the PDFs are attached to the same Account.
- Native source links open the Account record rather than an individual PDF.
- The Account Source Record Id must not be treated as a unique identifier for a particular PDF.
- Source references and citations must be described accurately; do not claim that an Account link identifies the exact originating manual file.
4.2 Retriever Playground investigation
The alternate card/results view in Retriever Playground exposed the full retrieved chunk text through the Read more control. This was important because the table view truncated the chunk titles and was not clickable.

For a targeted washing-machine maintenance query, the results included:
- After-wash care: wipe door glass and gasket and leave the door and detergent drawer slightly open to dry.
- Detergent drawer: remove only if the model design permits it, rinse residue with warm water, dry, and reinstall securely.
- Pump filter: consult the exact model instructions before opening; allow water to cool, drain using the model's emergency method, remove debris, refit securely, and check for leaks.
- Exterior and drum care: wipe the exterior with a soft damp cloth and use the model-recommended drum-cleaning cycle.
The targeted query brought relevant maintenance content into the top retrieved results. Broad natural-language questions did not consistently rank the same maintenance chunks highly.
4.3 Product-category contamination and ranking
Earlier tests showed unrelated appliance content appearing among the top retrieved chunks. The prompt's strict product-category rules helped prevent the agent from transferring instructions between appliance types, but this could result in a safe limitation response when the correct chunk was not returned to the prompt.

A manually expanded washing-machine query retrieved more complete maintenance content than the broad natural-language question. This demonstrates that relevant content exists in the index, but does not establish that natural-language retrieval is consistently reliable.
5. Final Agent Preview Validation
The following tests were run after the routing instructions and action separation were updated.
Test A – Product Manual action
Question:
How do I maintain the filter assembly in my NovaHome dishwasher?

Observed execution:

Input → General FAQ → NovaHome Product Manual RAG → General FAQ

Observed response: The agent stated that the available NovaHome manuals did not include matching dishwasher filter-assembly maintenance instructions. It avoided using instructions from another appliance and recommended consulting the dishwasher manual or contacting NovaHome Support.

Assessment:
- Correct subagent routing: Passed.
- Correct dedicated Agent Action selection: Passed.
- Safe handling of missing evidence: Passed.
- Retrieval of the matching dishwasher maintenance table in Agent Preview: Not passed.
The direct Prompt Builder Preview had previously retrieved the dishwasher maintenance table, including the filter assembly guidance: remove and rinse as described in the exact model manual and refit securely. However, the Agent Preview action execution did not return that matching content consistently. This direct-preview versus Agent-Action execution discrepancy remains unresolved.
Test B – Historical Support Case action
Question:
What do similar NovaHome support cases say about unexpected service charges?

Observed execution:

Input → General FAQ → NovaHome Ensemble RAG Prompt → General FAQ

Observed response: The agent retrieved a Case about an unrecognized service charge on an invoice. The customer had requested an explanation and a corrected invoice if the charge was applied in error. The available Case did not document a completed correction, refund, or other final resolution.

Assessment: Passed. The action selected the correct historical Case retriever path, summarized the recorded request, did not claim an undocumented resolution, and provided the Case source title.
Test C – Official Warranty Policy
Question:
What is NovaHome's official warranty policy?

Observed execution:

Input → Warranty Support → Answer Questions with Knowledge

Observed response: The agent explained that coverage depends on the product model and purchase date and referred to the available Knowledge article. It did not invent a universal warranty duration.

Assessment: Grounded Knowledge response observed. This test followed the existing Warranty Support route; it was not a General FAQ action-selection test.
6. G01–G20 Golden Test Set
The Day 37 golden set contains the following questions. The final scored regression evaluation has not yet been completed.
ID	Golden question
G01	What are the installation requirements for my NovaHome water purifier?
G02	My NovaHome water purifier is leaking water. What should I do?
G03	How often should I replace the filters in my NovaHome water purifier?
G04	What are the installation steps for my NovaHome washing machine?
G05	What should I check if my NovaHome washing machine vibrates during a cycle?
G06	How should I maintain my NovaHome washing machine?
G07	What are the positioning requirements for my NovaHome refrigerator?
G08	My NovaHome refrigerator is not cooling. What should I check?
G09	How should I clean my NovaHome refrigerator?
G10	What should I check before running the first cycle in my NovaHome dishwasher?
G11	How do I maintain the filter assembly in my NovaHome dishwasher?
G12	What should I do if water remains inside my NovaHome dishwasher after a cycle?
G13	What safety checks should I perform before using my NovaHome air conditioner?
G14	How do I clean the user-accessible filter in my NovaHome air conditioner?
G15	What should I check if my NovaHome air conditioner is cooling weakly?
G16	The NovaHome mobile app crashes after I enter valid login credentials on my Android phone following the latest app update. What troubleshooting has helped in similar support cases?
G17	My NovaHome app cannot connect to my appliance. What similar issues have been reported to support?
G18	My NovaHome product appears defective. What resolution options have support cases recorded for similar problems?
G19	Have customers reported maintenance problems with NovaHome appliances, and how were those cases handled?
G20	I have a question about a charge for a NovaHome service visit. What do similar support cases say?
Groundedness score status
- Scoring scale specified by the plan: 1–5.
- Required average: at least 4.0/5.
- Final G01–G20 per-question scores: Not yet verified.
- Final average groundedness: Not calculated / unverified.
- The earlier 3.73/5 figure was provisional and must not be treated as the final measured score.
- Agent Preview's GROUNDED output-evaluation label is qualitative and is not a numeric score out of 5.

![alt text](<Screenshot 2026-12-21 165735.png>)
![alt text](<Screenshot 2026-12-21 134041.png>)
![alt text](<Screenshot 2026-12-21 134246.png>)
![alt text](<Screenshot 2026-12-21 170641.png>)

For G20 Test set look at mt Daywise Day 37: https://docs.google.com/document/d/1iJMQx8zp7JjognZ-K587TVRLQ_VGbVIAOjn2nss9BqE/edit?tab=t.6lzmudofnq5w
