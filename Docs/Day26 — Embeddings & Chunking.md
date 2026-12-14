Objective
Upload one NovaHome product manual as an unstructured file, create a vector search index using the default parsing/chunking approach, run a vector_search query in Query Editor, and capture the top three retrieved chunks.
Why this matters
Vector search represents document content as embeddings so that an agent can retrieve relevant passages based on meaning, not only exact keyword matches. This gives the NovaHome Service Agent a foundation for answering product questions from approved manual content.
Work completed
1. Uploaded and attached the manual
- File: NovaHome_Washing_Machine_User_Manual_Day26.pdf
- File type: PDF
- File size shown in Salesforce: approximately 34 KB (Data Cloud Content Document Version showed 35,088 bytes)
- Salesforce record: NovaHome Training Account
- Attachment location: Account → Related → Notes & Attachments
- Content Document ID observed: 069gK00000GBl8sQAD
The file's Salesforce sharing panel showed NovaHome Training as a viewer. The Account's Related page also showed the manual under Notes & Attachments.
2. Enabled and verified Salesforce Files ingestion
Confirmed Setup → Salesforce Files → General Settings → Enable Files to be ingested into Data Cloud was checked.

Confirmed the installed Salesforce Standard Data Model managed package version was 1.132, above the minimum version discussed during setup.

Deployed the standard Content_Bundle, which created these streams:
Data stream	Status	Last run	Total records shown
ContentDocument_Home	Active	Success	1
ContentVersion_Home	Active	Success	2
ContentDocumentLink_Home	Active	Success	5


The initial ContentDocumentLink_Home run failed, then later succeeded. The three streams were ultimately active with successful latest runs.
3. Added the Account relationship to Content Document Relationship
In Data Cloud → Data Model → Content Document Relationship → Relationships, added the missing Account relationship while preserving the existing Content Document, Case, and Knowledge Article Version relationships.
Setting	Value
Object	Content Document Relationship
Field	Related Item
Key qualifier (field)	KQ_RelatedItemId
Cardinality	ManyToOne
Related object	Account
Related field	Account Id
Key qualifier (related)	KQ_Id


The Relationships page showed the new Account relationship as the fourth row.
4. Created the attachment-based Vector Search index
Search Index: NovaHome_Washing_Machine_Manual_Vector
Setting	Value
Data space	default
Search type	Vector Search
Source DMO	Account__dlm (Account)
File attachment DMO	ContentDocumentVersion__dlm
Index DMO	Account_index__dlm
Chunk DMO	Account_chunk__dlm
Parser	Default Parser
Pre-processing	None
Account fields selected for chunking	Account Description; Account Name
Field chunking strategy	Passage Extraction
PDF file extension strategy	Section Aware Chunking
Embedding model	E5 Large V2 Embedding Model
Search filtering fields	None
Ranking factors	None


The API Name displayed by Salesforce remained Account even though the configuration label was NovaHome_Washing_Machine_Manual_Vector.
5. Verified index processing
The index Process History showed:
Metric	Result
Records processed	15
Records skipped	0
Size processed	71,127 bytes (as displayed)
Chunks created	32
Chunks deleted	0
Job status	SUCCEEDED


The index Details page showed Search Index Last Run Status: Ready and File Attachments DMO ContentDocumentVersion__dlm.
6. Ran vector search in Query Editor
Workspace: Test
Data space: default
Question used: “How do I safely clean the washing machine pump filter?”

The first query attempt referenced v.KQ_RecordId__c, which is not returned by vector_search(), and failed. The corrected query joined the vector-search result to the chunk DMO by RecordId__c only. A distinct top-three query then succeeded.
SELECT DISTINCT
    v.Score__c AS Score__c,
    c.Chunk__c AS Chunk__c,
    c.ChunkSequenceNumber__c AS ChunkSequenceNumber__c,
    c.SourceRecordId__c AS SourceRecordId__c
FROM vector_search(
    TABLE(Account_index__dlm),
    'How do I safely clean the washing machine pump filter?',
    '',
    10
) v
JOIN Account_chunk__dlm c
    ON c.RecordId__c = v.RecordId__c
ORDER BY v.Score__c DESC
LIMIT 3;
Final Query Editor result:
- Duration: 39 ms
- Rows processed: 47
- Rows retrieved: 3
Rank	Similarity score	Chunk sequence	Retrieved text (truncated in UI)
1	0.827262282371521	3	After each wash Remove laundr...
2	0.8114455938339233	2	Connect the inlet hose securely ...
3	0.8066974878311157	1	NOVAHOME Washing Machine ...


All three result rows displayed the same source Account record ID (001gK00001unzXqQAI), corresponding to the NovaHome Training Account.
![alt text](<Screenshot 2026-12-04 171908.png>)
![alt text](image-8.png)