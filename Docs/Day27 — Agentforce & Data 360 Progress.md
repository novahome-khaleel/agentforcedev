Objective
Learn the differences between vector, hybrid, and enriched search indexes; understand unstructured data model objects (UDMOs) and the role of Document AI; create a Hybrid Search index on Case Description; and inspect five generated chunks.
Why this matters
- Vector search retrieves content based on semantic similarity.
- Hybrid search combines semantic retrieval with keyword matching, which can help with both natural-language descriptions and exact terms such as product names or error codes.
- Enriched indexes can add AI-generated metadata or summaries to indexed content.
- UDMOs represent unstructured content and related file data in Data Cloud.
- Document AI supports extraction from documents, including content such as text, tables, and images, depending on the configured processing workflow.
For NovaHome, a Case Description index provides a searchable representation of customer-reported issues. This is a foundation for later retrieval and grounding in the Agentforce service experience.
Implementation completed
1. Checked for an existing Case search index
Searched the Search Indexes list for case. No existing Case search index was found, so a new index was created for the Day 27 exercise.
2. Created the Hybrid Search index
Search Index: NovaHome_Case_Description_Hyb
Setting	Value
Configuration name	NovaHome_Case_Description_Hyb
API name	NovaHome_Case_Description_Hyb
Data space	default
Search type	Hybrid Search
Source DMO	Case (ssot__Case__dlm)
Embedding model shown in configuration	E5 Large V2 Embedding Model
Description field	Included
Chunking strategy	Passage Extraction
Chunking configuration	Strip HTML: true; Max Tokens: 512


The configuration also included other Case fields selected by the Search Index Builder, including Origin, Closed, Case Priority, Escalated, Name, Product, Account, Individual, Closed When Created, Subject, Case Number, Case Type, and Case Status. The Description field was explicitly present in the configured fields.
3. Verified index processing
The Search Index Overview showed Search Index Last Runtime Status: Ready. Process History showed:
Metric	Result
Records processed	31
Records skipped	0
Size processed	5,369 bytes (as displayed)
Chunks created	225
Chunks deleted	0
Job status	SUCCEEDED


4. Inspected the generated Chunk DMO
Opened the generated semantic DMO:

NovaHome_Case_Description_Hyb chunk

The DMO showed:
- Object status: Ready
- Data space: default
- Mapped data streams: 0
- Mapped data lake objects: 1
In Data Explorer, selected this Chunk DMO and filtered the Data Source field:
- Operator: equals
- Value: ssot__Description__c
The filtered result showed Case Description chunks. Five visible records were inspected. The displayed text previews included:
1. Customer wants an updat...
2. Customer cannot connect...
3. Customer reports a loud ...
4. Customer reports the dev...
5. Customer reports the dev...
The Data Source column showed ssot__Description__c for the inspected rows. The Chunk column was visually truncated in the Data Explorer grid, so these are recorded as visible previews rather than full chunk text.
Evidence to keep in the repository
- Screenshot of the Search Index Overview showing NovaHome_Case_Description_Hyb and Ready status.
- Screenshot of Process History showing 31 records processed, 225 chunks created, and SUCCEEDED.
- Screenshot of the Chunk DMO in Data Explorer filtered to ssot__Description__c, showing at least five records.
Suggested screenshot filenames (use these names when saving the screenshots locally):

![alt text](<Screenshot 2026-12-04 181035.png>)
![alt text](image-9.png)