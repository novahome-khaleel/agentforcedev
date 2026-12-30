Objective
Learn MuleSoft API-led connectivity and build, publish, deploy, and test
a sample NovaHome Inventory System API.
Concepts covered
- API-led connectivity and System APIs
- Anypoint Platform and Design Center
- RAML API specification and Anypoint Exchange
- Mule application structure and APIkit
- HTTP Listener and APIkit Router
- CloudHub 2.0 deployment
API asset
- Asset: NovaHome_Inventory_System_API
- Asset ID: novahome_inventory_system_api
- Exchange version: 1.0.0
- API version: v1
- Visibility: Private
- Lifecycle: Development
- Specification: RAML 1.0
Implemented endpoints
  Method                  Endpoint                                Purpose
  GET                     /inventory                            Retrieve inventory
details

  GET                     /inventory/{productId}                Retrieve inventory for
a product
GET                     /inventory/{productId}/availability   Check stock
availability
Sample response
{
  "productId": "NH-WM-1001",
  "productName": "NovaHome Washing Machine",
  "availableQuantity": 25,
  "availability": "In Stock"
}
The implementation currently returns mock inventory data for
demonstration and testing.
CloudHub 2.0 deployment
- Application: novahome-inventory-api-20261230
- Environment: Sandbox
- Deployment target: Cloudhub-US-East-2 -- Shared Space
- Region: US-East-2
- Runtime: Mule 4.13.2 (Java 17)
- Application version: 1.0.1
- Replicas: 1
- Observed status: Running
- Public base URL:
https://novahome-inventory-api-20261230-vuac10.5sc6y6-2.usa-e2.cloudhub.io
Endpoint testing
All three deployed endpoints were opened in a browser and returned the
expected JSON response.

  Test   URL path                               Result
  1      /inventory                           Passed
2      /inventory/NH-WM-1001                Passed
3      /inventory/NH-WM-1001/availability   Passed
Full test URLs
1. https://novahome-inventory-api-20261230-vuac10.5sc6y6-2.usa-e2.cloudhub.io/inventory
2. https://novahome-inventory-api-20261230-vuac10.5sc6y6-2.usa-e2.cloudhub.io/inventory/NH-WM-1001
3. https://novahome-inventory-api-20261230-vuac10.5sc6y6-2.usa-e2.cloudhub.io/inventory/NH-WM-1001/availability
Issues encountered and resolution
- mvn mule:run failed because Mule Maven Plugin 4.10.3 does not
  provide a run goal. The application was started using the Anypoint
  Code Builder run capability instead.
- Initial CloudHub deployment failed because the selected target
  region did not match the configured default region. Deployment
  succeeded after selecting a target in the configured US-East-2
  region.
- Republishing Exchange asset version 1.0.0 returned
  ASSET_PRE_CONDITIONS_FAILED because that version was already
  published. The deployment popup packaged and deployed application
  version 1.0.1.
Evidence to retain
- RAML file: novahome_inventory_system_api.raml
- Mule implementation: nova-home-inventory-implementation.xml
- Runtime Manager screenshot showing the application Running and
  version 1.0.1
- Browser screenshots showing successful responses from all three
  endpoints
- Exchange asset details for NovaHome_Inventory_System_API version
  1.0.0
Outcome
Completed a RAML-based MuleSoft Inventory System API, published its API
specification to Anypoint Exchange, deployed the Mule application to
CloudHub 2.0, and verified all three GET endpoints against the public
deployment URL.

Day 43 practical implementation and endpoint verification:
Completed.

![alt text](<Screenshot 2026-12-29 142548.png>)
![alt text](<Screenshot 2026-12-29 150418.png>)
![alt text](<Screenshot 2026-12-29 151758.png>)
![alt text](<Screenshot 2026-12-29 183916.png>)
![alt text](<Screenshot 2026-12-29 154117.png>)


![alt text](<Screenshot 2026-12-30 144731.png>)
![alt text](<Screenshot 2026-12-30 144826.png>)
![alt text](<Screenshot 2026-12-30 144909.png>)

![alt text](<Screenshot 2026-12-30 154042.png>)
![alt text](<Screenshot 2026-12-30 154216.png>)
![alt text](<Screenshot 2026-12-30 154413.png>)
![alt text](<Screenshot 2026-12-30 154443.png>)
![alt text](<Screenshot 2026-12-30 154519.png>)