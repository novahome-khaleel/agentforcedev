


1. Learning objectives
- Understand Data Graphs as structured customer context for Agentforce.
- Understand the semantic layer concept and how shared business definitions and metrics support consistent analytics, including Tableau Semantics.
2. Data Graph implementation
Created and built the following Data Graph:
Property	Value
Data Graph API name	NovaHome_Customer_Profile
Primary Data Model Object	Individual
Data space	default
Type	Standard Data Graph
Refresh schedule	Daily
Status	Active
Last refreshed	30-Nov-2026, 1:20 AM
Latest refresh status	Success
Records processed	251

![alt text](image-3.png)

Selected Data Model Objects
The graph contains six objects:
1. Individual (primary)
2. Contact Point Email
3. Contact Point Phone
4. Account
5. Account Contact
6. Contact Point Address
Field selection shown in the builder
Data Model Object	Selected fields
Individual	6 / 21
Contact Point Email	5 / 11
Contact Point Phone	6 / 12
Account	6 / 33
Account Contact	8 / 34
Contact Point Address	9 / 19
Total across selected objects	40 / 130


The builder summary showed 18/200 non-key fields selected across the available model. The per-object counts include key fields; the two figures are therefore not the same measure.
3. JSON Preview
Opened the Data Graph's JSON Preview. It displayed the JSON schema with typed placeholders such as <TEXT> and nested arrays for related objects.

This verifies that the graph's JSON structure/schema preview is available. It did not display a populated customer record for a selected Individual. The plan asks for a JSON preview for one person; because the preview shown contained placeholders rather than a populated record, record-specific JSON output is not verified. This limitation is documented rather than claiming that a populated record was previewed.

JSON:

{
  "ssot__FirstName__c": <TEXT>,
  "ssot__Id__c": <TEXT>,
  "KQ_Id__c": <TEXT>,
  "KQ_PrimaryAccountId__c": <TEXT>,
  "ssot__LastName__c": <TEXT>,
  "ssot__PrimaryAccountId__c": <TEXT>,
  "ssot__ContactPointPhone__dlm": [
    {
      "ssot__Id__c": <TEXT>,
      "ssot__FormattedE164PhoneNumber__c": <TEXT>,
      "KQ_Id__c": <TEXT>,
      "KQ_PartyId__c": <TEXT>,
      "ssot__PartyId__c": <TEXT>,
      "ssot__TelephoneNumber__c": <TEXT>
    },
    {
      "ssot__Id__c": <TEXT>,
      "ssot__FormattedE164PhoneNumber__c": <TEXT>,
      "KQ_Id__c": <TEXT>,
      "KQ_PartyId__c": <TEXT>,
      "ssot__PartyId__c": <TEXT>,
      "ssot__TelephoneNumber__c": <TEXT>
    }
  ],
  "ssot__Account__dlm": [
    {
      "ssot__AccountBusinessType__c": <TEXT>,
      "ssot__Description__c": <TEXT>,
      "ssot__Id__c": <TEXT>,
      "ssot__Name__c": <TEXT>,
      "ssot__Number__c": <TEXT>,
      "KQ_Id__c": <TEXT>
    },
    {
      "ssot__AccountBusinessType__c": <TEXT>,
      "ssot__Description__c": <TEXT>,
      "ssot__Id__c": <TEXT>,
      "ssot__Name__c": <TEXT>,
      "ssot__Number__c": <TEXT>,
      "KQ_Id__c": <TEXT>
    }
  ],
  "ssot__AccountContact__dlm": [
    {
      "ssot__Id__c": <TEXT>,
      "ssot__ContactEmailId__c": <TEXT>,
      "ssot__FirstName__c": <TEXT>,
      "ssot__IndividualId__c": <TEXT>,
      "KQ_Id__c": <TEXT>,
      "KQ_IndividualId__c": <TEXT>,
      "ssot__LastName__c": <TEXT>,
      "ssot__MobilePhoneId__c": <TEXT>
    },
    {
      "ssot__Id__c": <TEXT>,
      "ssot__ContactEmailId__c": <TEXT>,
      "ssot__FirstName__c": <TEXT>,
      "ssot__IndividualId__c": <TEXT>,
      "KQ_Id__c": <TEXT>,
      "KQ_IndividualId__c": <TEXT>,
      "ssot__LastName__c": <TEXT>,
      "ssot__MobilePhoneId__c": <TEXT>
    }
  ],
  "ssot__ContactPointAddress__dlm": [
    {
      "ssot__AddressLine1__c": <TEXT>,
      "ssot__CityId__c": <TEXT>,
      "ssot__Id__c": <TEXT>,
      "ssot__CountryId__c": <TEXT>,
      "KQ_Id__c": <TEXT>,
      "KQ_PartyId__c": <TEXT>,
      "ssot__PartyId__c": <TEXT>,
      "ssot__PostalCodeId__c": <TEXT>,
      "ssot__StateProvinceId__c": <TEXT>
    },
    {
      "ssot__AddressLine1__c": <TEXT>,
      "ssot__CityId__c": <TEXT>,
      "ssot__Id__c": <TEXT>,
      "ssot__CountryId__c": <TEXT>,
      "KQ_Id__c": <TEXT>,
      "KQ_PartyId__c": <TEXT>,
      "ssot__PartyId__c": <TEXT>,
      "ssot__PostalCodeId__c": <TEXT>,
      "ssot__StateProvinceId__c": <TEXT>
    }
  ],
  "ssot__ContactPointEmail__dlm": [
    {
      "ssot__Id__c": <TEXT>,
      "ssot__EmailAddress__c": <TEXT>,
      "KQ_Id__c": <TEXT>,
      "KQ_PartyId__c": <TEXT>,
      "ssot__PartyId__c": <TEXT>
    },
    {
      "ssot__Id__c": <TEXT>,
      "ssot__EmailAddress__c": <TEXT>,
      "KQ_Id__c": <TEXT>,
      "KQ_PartyId__c": <TEXT>,
      "ssot__PartyId__c": <TEXT>
    }
  ]
}



![alt text](image-2.png)