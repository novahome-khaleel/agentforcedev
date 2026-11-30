Calculated Insights aggregate and organize Data Cloud data into reusable metrics and dimensions. These outputs can support reporting and downstream analytics.
Calculated Insights created
1. NovaHome Case Status Summary
- API Name: NovaHome_Case_Status_Summary__cio
- Insight Type: Calculated
- Status: Active
- Last Run Status: Success
- Output fields observed:
  - Total Cases — Number metric (aggregate)
  - Case Status — Text dimension
- Purpose: Summarizes case volume by status for service operations analysis.
2. NovaHome Case Priority Summary
- API Name: NovaHome_Case_Priority_Summary__cio
- Insight Type: Calculated
- Status: Active
- Last Run Status: Success
- Output fields observed:
  - Count of Case ID — Number metric (aggregate)
  - Case Priority — Text dimension
- Purpose: Summarizes case volume by priority to help identify priority-related support trends.
3. NovaHome Cases by Account
- API Name: NovaHome_Cases_by_Account__cio
- Insight Type: Calculated
- Status: Active
- Last Run Status: Success (after initial processing)
- Description configured in Salesforce: Calculates the total number of Cases for each Account to identify customer support volume and highlight accounts requiring additional service attention.
- Output fields observed:
  - Account Name — Text dimension
  - Count Case Id — Number metric (aggregate)
- Data preparation: Joined the Account and Case data sources using the Account relationship / Account ID. The join was configured in the Data Cloud visual editor.
- Report validation: Created and saved NovaHome Cases by Account Report from the calculated insight. The captured report output displayed XYZ Technologies with a count of 1 at the time of the screenshot.
Validation summary
Calculated Insight	Status	Last Run
NovaHome Case Status Summary	Active	Success
NovaHome Case Priority Summary	Active	Success
NovaHome Cases by Account	Active	Success


Screenshots
Join configuration and data preparation

NovaHome Cases by Account insight

Report validation