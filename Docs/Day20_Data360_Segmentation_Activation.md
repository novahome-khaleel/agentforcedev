1. Learning objectives
- Understand Data 360 segments and segment population.
- Understand activation targets and activation membership.
- Understand how Data 360 data actions can trigger Flow or Platform Events for proactive agents.
2. Planned hands-on task
The learning plan specifies:
1. Build a segment named Customers with ≥1 open case using the calculated insight created on Day 19.
2. Check the segment population count.
3. Publish the segment to a Data 360 activation target.
3. Work completed and verified
Segment
Item	Verified value
Segment name	Test Segment
Data space	default
Segment On	Individual
Segment status	Active
Segment population	3
Publish interval	NO_REFRESH
Last publish status	Success
Last publish completed	30 November 2026, 12:01 AM


Activation
Item	Verified value
Activation name	NovaHome_Test_Segment_Activation
Activation target	Data Cloud Segments
Activation data space	default
Activation membership	Individual (default, based on selected segment)
Included attributes	Individual ID; Email Address
Email address path	Contact Point Email.Party > Individual.Individual Id
Activation status	Active
Activation refresh type	Incremental Refresh
Activation history publish type	FULL REFRESH
Activation history status	Success
Activation count	3
Activation last publish completed	30 November 2026, 12:07 AM


4. Execution notes
- The activation target list was initially empty. A target named Data Cloud Segments was created for the default data space and became Active.
- A new activation was configured for Test Segment.
- Email contact point was selected. Phone was not selected.
- The activation was named NovaHome_Test_Segment_Activation.
- The segment publish initially showed Publishing; after refresh, the segment publish status changed to Success and the segment population showed 3.
- The activation history initially showed Publishing...; after refresh, it changed to Success with an activation count of 3.
- No additional Full Refresh is required for this completed run.

![alt text](image-1.png)