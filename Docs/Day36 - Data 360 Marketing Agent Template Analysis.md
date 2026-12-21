1. Purpose
The template description states that the Data 360 Marketing Agent helps marketing users create and manage segments in Data 360.
2. Subagents observed
#	Subagent	Description observed
1	Segment Builder	Guided segment builder. The only place segments are created. Collects segment type and publish cadence, then extracts conditions, selects the entity, maps conditions, resolves values and paths, generates the DSL and merges or saves it.
2	Segment Management	Standalone operations on a single segment outside the guided build flow, including looking up a segment, renaming, publishing, changing cadence and other segment operations.
3	Segment Overlap	Multi-segment operations to compute population overlap and create a nested segment from overlapping populations.
3. Variables observed
The screenshot exposed a large set of workflow and segment-state variables. Important examples include:
Variable	Purpose observed
segment_type	Segment type, such as UI-built or Waterfall
publish_type	Publishing cadence
publish_schedule	Publishing schedule
publish_schedule_info	Additional custom schedule information
additional_schedule_enabled	Whether an additional schedule can be offered
is_edit_canvas	Whether the user is editing the segment canvas
currentObjectApiName	Current Salesforce object API name
currentAppName	Current Salesforce application
currentPageType	Current page type
currentRecordId	Current Salesforce record ID
segment_on_entity	DMO API name for the segment entity
next_step	Workflow state for segment-building steps
attributes_confirmed	Whether attributes have been confirmed
paths_confirmed	Whether mapped conditions have been confirmed
dsl_confirmed	Whether the DSL has been confirmed
awaiting_user	Whether the workflow is waiting for user input
awaiting_user_hold	Whether the workflow is held awaiting input
canvas_left	Whether the user navigated away from the segment canvas
user_utterance	User's verbatim request
agent_task_id	Current agent task identifier
conditions_json	Extracted conditions
extract_candidates_json	Candidate groupings extracted from the request
rewritten_utterance	Rewritten user request
condition_mappings_json	Condition-to-DMO mappings
path_mappings_json	Resolved path mappings
generated_filters	Generated include filters
generated_exclude_filters	Generated exclude filters
segmentId	Current segment ID
this_segment_id	Segment ID for the current turn
merge_mode	How new criteria combine with existing criteria
canvas_criteria_json	Existing include/exclude criteria
current_segment_on	Current segment DMO context
dataspace	Data Space developer name
headless_segment_id	ID for a headless segment
target_segment_name	Display name of the target segment
pass2_batching	Controls Pass-2 attribute batching
mapping_dmos_json	DMO mappings
relevant_attributes_json	Relevant attributes
selected_cis_json	Selected Calculated Insights
nested_segments_json	Existing nested segments
current_include_criteria_json	Existing inclusion criteria
current_exclude_criteria_json	Existing exclusion criteria
4. NovaHome use cases
Existing NovaHome data capabilities provide a foundation for future segmentation work:
- Customer lifetime value from NH_Customer_CLV__cio.
- Completed transaction count.
- Average transaction value.
- Transaction history in Data 360.
Potential segments:
1. High-Value Customers — use customer lifetime value.
2. Warranty Expiring Customers — use available warranty and expiry data.
3. High-Value At-Risk Customers — combine value and risk indicators if the required data is available.
4. Repeat Customers — use completed transaction count.
Potential segment overlap:
- Identify customers who are both high-value and approaching warranty expiry.
- Use the overlap to inform a targeted renewal campaign.
5. Business opportunities
- Personalized customer engagement.
- Warranty renewal campaigns.
- Targeted product recommendations.
- Customer retention initiatives.
- Cross-sell and upsell analysis.
6. Scope and limitations
These are proposed NovaHome use cases. The Marketing Agent template was inspected in Details mode only. No segment was created, published or connected to a NovaHome campaign during Day 36.