![alt text](image-4.png)

![alt text](image-5.png)

![alt text](image-6.png)

![alt text](image-7.png)

# NovaHome Data Governance Note — Day 25

1. NovaHome classifies customer personal information using Data Cloud governance tags.
2. Customer Email is classified with `Personal Data.PII.Email`.
3. Customer Phone is classified with `Personal Data.PII.Phone Number`.
4. Loyalty Member Name is classified with `Personal Data.PII`.
5. Contact ID is classified with `Personal Data.PII`.
6. Membership Number is classified with `Personal Data.PII`.
7. All five field tags are Active and Attached in the default Data Space.
8. Einstein Trust Layer Large Language Model Data Masking is enabled.
9. Prompt Preview detected and masked customer Name, Email and Phone using placeholders before LLM processing.
10. NovaHome must verify masking behavior and apply appropriate access, consent, and data-handling controls before exposing customer information through AI agents.