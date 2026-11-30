Objective
Connect Google BigQuery to Salesforce Data Cloud using zero-copy federation, expose the transaction data through a Direct Access (Accelerated) data stream, and verify that the data is accessible in Data Cloud.
Implementation summary
1. BigQuery source data
- Created the BigQuery TRANSACTIONS table.
- Loaded and verified 50 transaction records.
- Used the BigQuery transaction data as the source for the Data Cloud connection.
2. BigQuery connection
- Configured the BigQuery service account and required access roles.
- Established the NovaHome_BigQuery connection in Data Cloud.
- Selected the BigQuery transaction source for the Data Cloud data stream.
3. Data Cloud data stream
Property	Verified value
Data stream	NovaHome_Transactions
Source connection	NovaHome_BigQuery
Stream type	Direct Access (Accelerated)
Stream status	Active
Last run status	Success
Last processed records	50
Total records	50


4. Data Lake Object and field mapping
- Created the NovaHome_Transactions Data Lake Object (DLO).
- DLO API name shown in Data Cloud: NovaHome_Transactions__dll.
- Mapped transaction_date and transaction_id.
- Configured transaction_id as the primary key.
- Added a key qualifier for the transaction ID during the custom Data Model Object setup.
- The mapping review showed 6/6 fields mapped and Ready.
Fields visible in Data Explorer:
Field	Purpose
Data Source	Identifies the source connection
Data Source Object	Identifies the source table/object
Internal Organization	Source organization metadata
KQ_transaction_id	Key qualifier for the transaction ID
transaction_date	Transaction date
transaction_id	Transaction identifier and primary key


UI note: The Data Stream detail page showed five source fields, while the DLO mapping view and Data Explorer showed six columns after the key qualifier was added. These are different UI views of the source and mapped DLO fields.
5. Data verification
The Data Explorer view for NovaHome Transactions showed rows from NovaHome_BigQuery.
- Total records shown: 50
- Example transaction IDs visible included TXN-45, TXN-11, TXN-49, and TXN-35.
- The stream detail page showed Active status and a successful refresh.
![alt text](<Screenshot 2026-11-30 151346.png>)
![alt text](<Screenshot 2026-11-30 164000.png>)