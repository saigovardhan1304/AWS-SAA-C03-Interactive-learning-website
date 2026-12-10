# Research and verification

**2 December 2026.** AWS lists SAA-C03, 65 questions, 130 minutes and both single-response and multiple-response items. Secure, Resilient, High-Performing and Cost-Optimized account for 30%, 26%, 24% and 20% of scored content. The real exam includes 50 scored and 15 unscored questions. Its 720 passing score on the 100–1000 scaled range is separate from the raw percentages shown in local practice. [Exam overview](https://aws.amazon.com/certification/certified-solutions-architect-associate/) · [Exam guide](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html)

The 14 task identifiers in scope.json correspond to the official four domain pages. services-scope.json records the published in-scope service names across 16 categories. There are 119 entries and 118 distinct names because Redshift appears twice. AWS describes its list as non-exhaustive and subject to change. The inventory records what AWS lists. The project coverage report describes what the academy teaches. [AWS scope](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html)

## Slide review

Text was extracted from all 876 pages of the supplied v48 course. slide-inventory.json groups related topics, walkthroughs, recaps and administrative material into 112 contiguous ranges. Every page with fewer than 60 characters after removal of whitespace and boilerplate was rendered and inspected. Most such pages were section dividers. Others depicted instance-store performance, container hosts, a Cognito policy, workforce login, VPC setup, RPO and RTO, billing graphs and AppFlow. The PDF has no lecture audio. Small rasterized screenshot labels, historical price examples, and every visual connector in slides containing full text were not individually transcribed. The distributed material contains original explanations. The supplied deck and its images are excluded.

## Service changes that affect examples

| Name in older training materials | Current treatment | Official source |
| --- | --- | --- |
| Snow Family | Eligible existing customers can keep using Snowball Edge. New customers cannot order Snow Family devices. Evaluate DataSync, Data Transfer Terminal or partner options for a new transfer. Snow Family is still in the exam inventory. | [Availability change](https://docs.aws.amazon.com/snowball/latest/developer-guide/snowball-edge-availability-change.html) |
| Amazon QuickSight | The exam list uses Amazon Quick. The service became AWS Quick on 9 November 2026. The BI capability is AWS Quick Sight. | [Announcement](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-quick-aws-quick/) |
| Application Migration Service | This service is now AWS Transform MGN. The current rehosting name dates to 8 June 2026. | [Announcement](https://aws.amazon.com/about-aws/whats-new/2026/06/aws-transform-mgn-rebrand/) |
| Application Discovery Service | Closed to new customers on 7 November 2025. Account eligibility matters when selecting a current migration design. | [Availability notice](https://docs.aws.amazon.com/application-discovery/latest/userguide/application-discovery-service-availability-change.html) |
| AWS Data Pipeline | Closed to new customers in July 2024. Glue, Step Functions and managed Airflow are alternatives depending on the workload. | [Migration guidance](https://aws.amazon.com/blogs/big-data/migrate-workloads-from-aws-data-pipeline/) |
| AWS Proton | AWS scheduled end of support for 7 October 2026. Its name remains in the exam inventory. | [Deprecation guide](https://docs.aws.amazon.com/proton/latest/userguide/proton-end-of-support.html) |
| Amazon Pinpoint | Engagement support ended on 30 October 2026. Affected campaigns and continuing AWS End User Messaging APIs have different migration paths. | [AWS notice](https://docs.aws.amazon.com/pinpoint/latest/developerguide/doc-history.html) |
| S3 Object Lambda | Limited to existing customers and selected AWS partners since 7 November 2025. | [Availability notice](https://docs.aws.amazon.com/AmazonS3/latest/userguide/amazons3-ol-change.html) |
| Timestream for LiveAnalytics | Closed to new customers in June 2025. AWS suggests evaluating Timestream for InfluxDB. | [Availability notice](https://docs.aws.amazon.com/timestream/latest/developerguide/AmazonTimestreamForLiveAnalytics-availability-change.html) |
| RDS Custom for Oracle | AWS has announced an end-of-support date of 31 March 2027 for the Oracle variant. | [AWS notice](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/RDS-Custom-for-Oracle-end-of-support.html) |
| NAT gateways | State the availability mode. A traditional zonal public gateway uses a public subnet. Regional NAT can cover multiple workload AZs without a hosting public subnet. | [AWS announcement](https://aws.amazon.com/about-aws/whats-new/2025/11/aws-nat-gateway-regional-availability/) |
| Lambda invocation duration | Use the live quotas for the execution mode. AWS lists up to 30 minutes for normal invocations with exceptions for certain Managed Instances invocations. The old 15-minute figure is not universal. | [AWS quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) |

Prices, quotas, supported Regions and service eligibility can change. This review applies to the cited sources, and does not independently certify every sentence of independently authored course content.
