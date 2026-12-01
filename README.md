# Channel Nexus — Commercial Ecosystem Prototype

Independent portfolio concept for a unified vendor, distributor and reseller commercial workspace. All companies, transactions, revenue figures and scenarios are fictional. This is not a representation of an employer's system, implementation, data or architecture.

## Run the prototype
Open `index.html` in a modern browser. No build step, external libraries, API keys or backend required. The site can also be hosted as a static GitHub Pages project (see [GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)).

## Guided demo
1. Start in the Distributor perspective and review the opportunity feed and scenario estimates.
2. Switch to Vendor and publish an opportunity to Northstar Systems (the demo reseller), optionally choosing additional partner organizations. Observe the live revenue calculation.
3. Switch to Reseller. The targeted opportunity appears; other vendors' campaigns not addressed to Northstar do not. Register interest and post an update.
4. Switch back to Vendor, open the shared room and see the activity, update the stage or complete a task.
5. Use Reset demo to restore initial data. Changes are kept in browser local storage, not shared across visitors or devices.

## Revenue model
Matched annual revenue = sum of the selected, visible partners' synthetic annual baseline revenue. Incremental scenario = baseline × assumed uplift. Weighted scenario = incremental × assumed probability. Portfolio-wide baseline is deduplicated across visible open opportunities; incremental and weighted totals are sums of scenarios that may overlap and are not a deduplicated forecast, realized revenue, gross profit or model predictions.

## Boundaries
- Role switching is a front-end demonstration, not authentication or authorization. All data can be inspected in browser source. No confidential information should be entered.
- The concierge uses deterministic rules, not a live LLM. CRM/ERP integrations, quoting, contracting, incentives, real lifecycle data, cross-organization tenancy, and secure collaboration are future scope.
- A production system would require permissioned backend APIs, organization identity, tenant isolation, field-level access, audit trails, data quality controls, deduplication, human approvals and monitoring.
