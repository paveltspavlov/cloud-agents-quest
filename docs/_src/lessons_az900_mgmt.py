"""Original AZ-900 management and governance lessons."""
from lesson_lib import L, table
from learn import (
    U_COSTFACT, U_CALC, U_COSTMGMT, U_TAGS, U_COSTOPT, U_PURVIEW, U_POLICY, U_LOCKS,
    U_STP, U_TOOLS, U_ARC, U_ARM, U_ADVISOR, U_HEALTH, U_MONITOR,
    AZ_COST, AZ_GOV, AZ_DEPLOY, AZ_MONITOR,
)

COSTDOC = {"title": "Microsoft Cost Management overview", "url": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/overview-cost-management"}
POLDOC = {"title": "Azure Policy overview", "url": "https://learn.microsoft.com/en-us/azure/governance/policy/overview"}
ARMDOC = {"title": "Azure Resource Manager overview", "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview"}
ADVDOC = {"title": "Azure Advisor overview", "url": "https://learn.microsoft.com/en-us/azure/advisor/advisor-overview"}
HLTHDOC = {"title": "Azure Service Health overview", "url": "https://learn.microsoft.com/en-us/azure/service-health/overview"}
MONDOC = {"title": "Azure Monitor overview", "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/overview"}

LESSONS = []
A = LESSONS.append

A(L(
    "cost-factors", "Describe factors that can affect costs in Azure", "What moves the Azure bill", "management",
    explain=[
        "Azure cost depends on what you deploy, where you deploy it, and how long it runs. Resource type and size matter: a larger VM costs more than a smaller one. Region matters because prices can differ. Usage meters matter: compute hours, stored gigabytes, transactions, and outbound data transfer are common meters.",
        "Network traffic is a frequent surprise. Inbound data is often free; outbound data transfer can be billed. Check the current pricing page rather than memorising a rule for every case.",
        "The pricing model changes the rate: pay-as-you-go, reservations, savings plans, and Spot. Licences, such as Azure Hybrid Benefit for eligible Windows or SQL licences, can also change cost. Learn's cost unit describes these factors.",
        "Idle resources still cost money if they are allocated. An unused public IP, a forgotten disk, or a VM that is stopped but still allocated can continue to bill, depending on the resource. Deallocate or delete what you do not need.",
    ],
    why="Cost questions list a change — bigger VM, new region, more outbound traffic — and ask whether the bill moves.",
    terms=[
        ("Meter", "A billable dimension, such as hours or gigabytes."),
        ("Egress", "Data leaving a region or leaving Azure."),
        ("Azure Hybrid Benefit", "A benefit that can reduce cost when you reuse eligible on-premises licences."),
    ],
    relate=[
        "The pricing calculator estimates these factors before you deploy.",
        "Cost Management tracks them after you deploy.",
    ],
    example="A team copies a production VM size into a second region for a demo and leaves both running. Cost rises because of the extra size-hours and because the second region may have a different rate.",
    compare=table(
        "Common cost factors",
        ["Factor", "How it moves cost"],
        [
            ["Resource type and size", "Larger or more capable SKUs cost more"],
            ["Region", "Rates can differ by region"],
            ["Usage and time", "More hours, GB, or transactions cost more"],
            ["Data transfer", "Outbound transfer is a common billed meter"],
            ["Pricing model", "Commitments and Spot change the rate"],
        ],
    ),
    traps=[
        "Stopping a VM is not always the same as deallocating it. Learn the current billing behaviour if a design depends on it.",
        "A free-tier or credit offer is not unlimited.",
        "Do not memorise prices.",
    ],
    remember=[
        "Type, size, region, time, meters, and transfer drive cost.",
        "Idle allocated resources still bill.",
        "Check current pricing; do not invent numbers.",
    ],
    sources=[U_COSTFACT, U_COSTOPT, AZ_COST],
))

A(L(
    "pricing-calculator", "Explore the pricing calculator", "Estimating a bill before you deploy", "management",
    explain=[
        "The Azure pricing calculator is a public website tool that estimates the cost of Azure services before you deploy them. You add products, choose region, size, hours, and pricing options, and read an estimate.",
        "The calculator is for planning. It is not the invoice. Real usage, data transfer, and support plans can differ from the estimate.",
        "Learn notes that the older Total Cost of Ownership (TCO) calculator has been retired. Fundamentals questions that still mention comparing on-premises and Azure cost should be answered with current Microsoft cost tools, not with a retired calculator as if it were still the recommended path.",
        "Use the calculator with the same discipline as any estimate: write down the assumptions (hours per month, region, redundancy) so someone else can reproduce the number.",
    ],
    why="The study skill is to explore the calculator: know what it is for, and not confuse it with Cost Management.",
    terms=[
        ("Pricing calculator", "Estimates Azure cost before deployment."),
        ("Estimate", "A planning figure, not a bill."),
        ("TCO calculator", "A retired tool that compared on-premises and Azure cost."),
    ],
    relate=[
        "Cost Management shows actual spend and budgets after resources exist.",
        "Cost factors are the inputs you type into the calculator.",
    ],
    example="Before a pilot, a team prices two B-series VMs, a storage account, and expected outbound traffic in the calculator. After the pilot, they compare the estimate with Cost Management.",
    compare=table(
        "Calculator and Cost Management",
        ["Tool", "When", "Answers"],
        [
            ["Pricing calculator", "Before or during design", "What might this cost?"],
            ["Cost Management", "After resources exist", "What did this cost, and will we exceed the budget?"],
        ],
    ),
    traps=[
        "The calculator does not stop spend.",
        "The TCO calculator is retired; do not send learners to it as the current tool.",
        "An estimate that ignores hours or egress will be wrong.",
    ],
    remember=[
        "Calculator: estimate before you deploy.",
        "Cost Management: actual spend after you deploy.",
        "TCO calculator: retired.",
    ],
    sources=[U_CALC, AZ_COST],
))

A(L(
    "cost-management", "Describe cost management capabilities in Azure", "Seeing, forecasting, and limiting spend", "management",
    explain=[
        "Microsoft Cost Management is the set of tools that analyse, forecast, and help control Azure spend after resources exist. You can view cost by subscription, resource group, resource, or tag, set budgets, and create alerts when spend or forecast spend crosses a threshold.",
        "Cost analysis lets you filter and group the bill so you can see which service or tag is growing. Budgets do not automatically stop resources unless you add an action; a budget alert is a warning, not a kill switch, unless you design one.",
        "Cost Management also supports exports and integration with billing scopes. Fundamentals study needs the capabilities: analyse, alert, budget, and forecast.",
        "Tags make cost reports useful. Without tags, you can still see spend, but you cannot easily split it by project.",
    ],
    why="Cost Management is the after-deploy twin of the pricing calculator.",
    terms=[
        ("Budget", "A spend threshold you track."),
        ("Cost analysis", "Interactive view of actual and forecast cost."),
        ("Alert", "A notification when a budget or anomaly condition is met."),
    ],
    relate=[
        "Tags group cost. Advisor can recommend idle-resource savings.",
        "Subscriptions are a common billing scope.",
    ],
    example="A department sets a monthly budget on its subscription and an alert at 80 percent of forecast. When the alert fires, the team finds a scale set that never scaled in.",
    traps=[
        "A budget alert does not by itself deallocate VMs.",
        "Cost Management is not the pricing calculator.",
        "Forecasts are estimates based on usage patterns, not promises.",
    ],
    remember=[
        "Cost Management: analyse, forecast, budget, alert.",
        "Budgets warn; they do not automatically stop spend unless you add actions.",
        "Use tags to split the bill.",
    ],
    sources=[U_COSTMGMT, COSTDOC, AZ_COST],
))

A(L(
    "tags", "Describe the purpose of tags", "Labels for organisation, cost, and operations", "management",
    explain=[
        "A tag is a name and value pair you attach to a resource, resource group, or subscription. Examples are Environment=Production or CostCenter=Finance.",
        "Tags help you organise resources, search and filter them, group costs, and drive automation. They are metadata. They do not change how a VM runs.",
        "Tags are not inherited by default from a resource group to its resources. If you need every resource tagged, use Azure Policy to require or inherit tags.",
        "Not every resource type supports tags. Check the current docs if a design depends on tagging a specific type. Do not invent a maximum tag count from memory.",
    ],
    why="Tag questions ask for the purpose: organisation and cost grouping, not security enforcement.",
    terms=[
        ("Tag", "A name-value label on a resource."),
        ("Cost allocation", "Splitting a bill by tag values."),
    ],
    relate=[
        "Cost Management can group by tag.",
        "Policy can require tags. RBAC does not use tags as permissions.",
    ],
    example="Every production resource is tagged Environment=Production and Owner=Payroll. Cost analysis then shows payroll's share of the bill. A policy denies new resources that lack those tags.",
    compare=table(
        "Tags and look-alikes",
        ["Tool", "Purpose"],
        [
            ["Tags", "Label resources for organisation and cost"],
            ["Resource locks", "Prevent delete or change"],
            ["Azure Policy", "Enforce rules, including required tags"],
            ["RBAC", "Grant permissions"],
        ],
    ),
    traps=[
        "Tags are not security boundaries.",
        "Tags on a resource group do not automatically appear on child resources.",
        "A tag named Owner does not grant that person access.",
    ],
    remember=[
        "Tags are labels for organisation, search, and cost.",
        "They are not inherited unless you enforce that.",
        "Policy can require tags.",
    ],
    sources=[U_TAGS, AZ_COST],
))

A(L(
    "purview", "Describe the purpose of Microsoft Purview in Azure", "Knowing what data you have and governing it", "management",
    explain=[
        "Microsoft Purview is a family of data governance, risk, and compliance solutions. On the AZ-900 study guide, the purpose is to understand and govern data across the estate: discover data, classify it, and track lineage.",
        "A data map can scan sources and record what exists. Classification labels sensitive information such as personal data. Lineage shows where data came from and where it moved.",
        "Purview is not Azure Policy. Policy governs Azure resource configuration. Purview governs data assets. They can support the same compliance programme.",
        "Product names inside the Purview family change. Fundamentals study needs the purpose: unified data governance, not a click-path through a renamed portal.",
    ],
    why="Purview questions fail when learners pick Policy, Defender, or Cost Management.",
    terms=[
        ("Data governance", "Discovering, classifying, and managing data assets."),
        ("Classification", "Labelling data by sensitivity or type."),
        ("Lineage", "The path data took from source to report."),
    ],
    relate=[
        "Policy can require encryption on a storage account. Purview can tell you that the account holds personal data.",
        "The Service Trust Portal publishes Microsoft compliance documents; it is not Purview.",
    ],
    example="A bank scans databases with Purview, finds columns that contain national identifiers, and labels them. Analysts can then see lineage from those columns to a report.",
    traps=[
        "Purview does not replace RBAC.",
        "Purview is not a backup product.",
        "Do not confuse Purview with Microsoft Purview compliance features in Microsoft 365 without checking the current docs.",
    ],
    remember=[
        "Purview: discover, classify, and govern data.",
        "Lineage shows where data moved.",
        "Policy governs resources; Purview governs data.",
    ],
    sources=[U_PURVIEW, AZ_GOV],
))

A(L(
    "policy", "Describe the purpose of Azure Policy", "Rules for what resources may look like", "management",
    explain=[
        "Azure Policy evaluates resource properties against rules and can audit, deny, or remediate. Examples: allowed regions, required tags, denied public IP addresses, or a required encryption setting.",
        "A policy definition is the rule. An assignment applies it at a scope. An initiative, or policy set, groups several definitions so you can assign a compliance package together.",
        "Policy is evaluated when resources are created or updated, and on a periodic compliance scan. Deny stops a non-compliant create. Audit records it. DeployIfNotExists and Modify can remediate, depending on the definition.",
        "Policy does not grant user permissions. A user with Contributor can still be denied by Policy. A user without RBAC cannot create a resource even if Policy would allow it.",
    ],
    why="Policy versus RBAC versus locks is a core AZ-900 contrast.",
    terms=[
        ("Policy definition", "A single rule."),
        ("Initiative", "A group of policy definitions."),
        ("Assignment", "Applying a policy or initiative at a scope."),
        ("Compliance", "Whether resources meet the assigned rules."),
    ],
    relate=[
        "Management groups are a common Policy scope.",
        "Locks stop delete even when Policy would allow the resource to exist.",
    ],
    example="An initiative requires tags and denies storage accounts that allow public blob access. A developer with Contributor tries to create a public account and receives a deny error.",
    compare=table(
        "Policy, RBAC, and locks",
        ["Tool", "Controls", "Example"],
        [
            ["Azure Policy", "Resource configuration", "Deny public storage"],
            ["Azure RBAC", "Who may act", "Only the ops group may create VMs"],
            ["Resource lock", "Delete or change", "Cannot delete the production database"],
        ],
    ),
    traps=[
        "Policy is not a firewall.",
        "Audit does not block.",
        "An initiative is not a resource group.",
    ],
    remember=[
        "Policy: rules for resource properties.",
        "Definitions, initiatives, assignments.",
        "RBAC is who; Policy is what the resource may be.",
    ],
    sources=[U_POLICY, POLDOC, AZ_GOV],
))

A(L(
    "locks", "Describe the purpose of resource locks", "Stopping accidental delete or change", "management",
    explain=[
        "A resource lock prevents accidental deletion or modification. There are two lock levels: CanNotDelete, which allows read and modify but not delete, and ReadOnly, which allows read but not modify or delete.",
        "Locks can be applied to a subscription, resource group, or resource. A lock on a parent is inherited by children.",
        "Locks apply even to owners. To delete a locked resource, someone with permission must first remove the lock. That extra step is the point.",
        "Locks are not RBAC and not Policy. A lock does not grant access. It restricts destructive actions on resources that already exist.",
    ],
    why="Lock questions describe an accidental delete. The answer is a lock, not a tag and not a budget.",
    terms=[
        ("CanNotDelete", "Modify is allowed; delete is blocked."),
        ("ReadOnly", "Read is allowed; modify and delete are blocked."),
        ("Inheritance", "Child resources receive a parent lock."),
    ],
    relate=[
        "RBAC decides who may try. A lock decides whether delete or change is allowed at all.",
        "Policy decides whether a new resource is allowed to be created.",
    ],
    example="The production database resource group has a CanNotDelete lock. An administrator can resize a setting if RBAC allows it, but cannot delete the group until the lock is removed.",
    compare=table(
        "Lock levels",
        ["Lock", "Read", "Modify", "Delete"],
        [
            ["CanNotDelete", "Yes", "Yes", "No"],
            ["ReadOnly", "Yes", "No", "No"],
        ],
    ),
    traps=[
        "ReadOnly can surprise automation that needs to update a resource.",
        "A lock is not a backup.",
        "Owner does not bypass a lock without removing it.",
    ],
    remember=[
        "CanNotDelete: no delete. ReadOnly: no change and no delete.",
        "Locks inherit downward.",
        "Remove the lock before a planned delete.",
    ],
    sources=[U_LOCKS, AZ_GOV],
))

A(L(
    "portal", "Describe the Azure portal", "The web console for Azure", "management",
    explain=[
        "The Azure portal is a web-based console for creating, managing, and monitoring Azure resources. You sign in with an Entra ID account, choose a subscription, and work through blades and search.",
        "The portal is convenient for learning and for occasional tasks. It is a poor sole tool for repeatable production changes, because clicks are hard to review and repeat. Scripts, templates, and pipelines use the same ARM APIs underneath.",
        "The portal can show cost, Advisor recommendations, Service Health, and Monitor charts. It is a front door, not a separate control plane.",
        "Access to the portal still depends on RBAC. Signing in does not mean you can see every subscription.",
    ],
    why="Portal questions are definition questions: web console, same APIs as the CLI, still governed by RBAC.",
    terms=[
        ("Azure portal", "The browser console for Azure."),
        ("Blade", "A portal pane for a resource or service."),
    ],
    relate=[
        "Cloud Shell, CLI, and PowerShell are the command-line companions.",
        "ARM receives the requests the portal sends.",
    ],
    example="A student creates a first resource group in the portal to see the result. The team's production pipeline later creates the same group from a template, without anyone clicking.",
    traps=[
        "The portal is not the only way to manage Azure.",
        "Portal access is not anonymous.",
        "A portal preview feature is not automatically GA.",
    ],
    remember=[
        "The portal is the web console.",
        "It calls the same management APIs as the CLI.",
        "RBAC still applies.",
    ],
    sources=[U_TOOLS, AZ_DEPLOY],
))

A(L(
    "cli-tools", "Describe Azure Cloud Shell, Azure CLI, and Azure PowerShell", "Command-line ways to manage Azure", "management",
    explain=[
        "Azure CLI is a cross-platform command-line tool. Commands start with `az`. It suits bash scripts and people who work in Linux, macOS, or Windows terminals.",
        "Azure PowerShell is a set of PowerShell cmdlets, often starting with `Az`. It suits administrators who already automate with PowerShell.",
        "Azure Cloud Shell is a browser-based shell in the portal. It can run Azure CLI or Azure PowerShell, with tools already installed, and it can persist files in a storage share. You do not need to install the CLI on the laptop you are using.",
        "All three call Azure Resource Manager. They are management-in-the-cloud tools. Choose by the language your team already uses, not by a belief that one is more official.",
    ],
    why="The study guide groups these tools. Match CLI, PowerShell, and the browser shell.",
    terms=[
        ("Azure CLI", "Cross-platform `az` commands."),
        ("Azure PowerShell", "`Az` cmdlets for PowerShell."),
        ("Cloud Shell", "Browser shell with CLI and PowerShell ready to use."),
    ],
    relate=[
        "The portal is the graphical companion.",
        "IaC tools also call ARM; CLI and PowerShell can deploy templates.",
    ],
    example="An operator on a locked-down PC opens Cloud Shell in the portal and runs an Azure CLI command to list VMs. A Windows automation team uses Azure PowerShell in a scheduled job.",
    compare=table(
        "Command-line tools",
        ["Tool", "Where it runs", "Language"],
        [
            ["Azure CLI", "Local terminal or Cloud Shell", "az commands"],
            ["Azure PowerShell", "Local PowerShell or Cloud Shell", "Az cmdlets"],
            ["Cloud Shell", "Browser", "CLI or PowerShell"],
        ],
    ),
    traps=[
        "Cloud Shell is not a virtual machine you keep as a pet server.",
        "CLI and PowerShell are not different clouds.",
        "Installing the CLI does not grant Azure permissions.",
    ],
    remember=[
        "CLI: az. PowerShell: Az cmdlets. Cloud Shell: browser shell.",
        "All of them call ARM.",
    ],
    sources=[U_TOOLS, AZ_DEPLOY],
))

A(L(
    "arc", "Describe the purpose of Azure Arc", "Projecting non-Azure machines into Azure management", "management",
    explain=[
        "Azure Arc lets you manage servers, Kubernetes clusters, and some data services that run outside Azure — on-premises or in another cloud — as if they were Azure resources. They appear in Azure Resource Manager, so you can apply inventory, Policy, tags, and some Defender capabilities.",
        "Arc is a management bridge. It does not move the machine into an Azure datacenter. The workload stays where it is.",
        "Arc supports hybrid and multicloud operations. A factory server can keep running on-site and still show up in the same portal as Azure VMs.",
        "Arc is not Azure Migrate. Migrate moves workloads. Arc manages them in place.",
    ],
    why="Arc questions describe on-premises or other-cloud machines that must be governed with Azure tools.",
    terms=[
        ("Azure Arc", "Projects external resources into Azure management."),
        ("Hybrid management", "One control plane for Azure and non-Azure resources."),
    ],
    relate=[
        "Hybrid cloud is the model; Arc is a tool that helps manage it.",
        "Policy and tags can apply to Arc-enabled servers.",
    ],
    example="A retailer has 200 store servers that cannot move yet. Azure Arc connects them so the security team can see inventory and assign Policy from Azure.",
    traps=[
        "Arc does not relocate the server to Azure.",
        "Arc is not ExpressRoute, though connectivity is required.",
        "Arc is not a replacement for Entra ID.",
    ],
    remember=[
        "Arc manages resources outside Azure from Azure.",
        "The workload stays where it runs.",
        "Migrate moves; Arc manages in place.",
    ],
    sources=[U_ARC, AZ_DEPLOY],
))

A(L(
    "iac", "Describe infrastructure as code (IaC)", "Declaring infrastructure in files", "management",
    explain=[
        "Infrastructure as code means you describe the desired infrastructure in files, store those files in version control, and deploy them with a tool. The same files can create a test environment and a production environment.",
        "IaC replaces one-off portal clicks with a repeatable definition. Reviews, pull requests, and pipelines become possible. Drift — a manual change that no longer matches the file — can be detected.",
        "Azure supports several IaC styles: ARM templates and Bicep are Azure-native. Other tools, such as Terraform, can also manage Azure. Fundamentals study asks you to describe IaC, not to master every language.",
        "IaC still needs permissions, testing, and secrets hygiene. A template in a public repository must not contain passwords.",
    ],
    why="IaC is the general idea. ARM templates are one Azure implementation, covered in the next lesson.",
    terms=[
        ("Infrastructure as code", "Infrastructure defined in versioned files and deployed by tools."),
        ("Declarative", "You state the desired result; the tool figures out the steps."),
        ("Drift", "Live resources no longer match the definition."),
    ],
    relate=[
        "ARM and Bicep are Azure IaC languages.",
        "Manageability of the cloud includes templates.",
    ],
    example="A team stores a Bicep file that defines a web app and a database. A pipeline deploys it to test, then to production. Nobody rebuilds production from memory in the portal.",
    compare=table(
        "Portal clicks and IaC",
        ["", "Portal clicks", "IaC"],
        [
            ["Repeatability", "Hard", "High"],
            ["Review", "Hard to diff", "Files can be reviewed"],
            ["Best for", "Learning, rare tasks", "Environments you must recreate"],
        ],
    ),
    traps=[
        "IaC is not only ARM JSON. The idea is broader than one syntax.",
        "A script that creates resources is automation; declarative IaC describes the end state.",
        "IaC does not remove the need for RBAC.",
    ],
    remember=[
        "IaC: infrastructure in versioned files.",
        "Repeatable, reviewable, less drift.",
        "ARM, Bicep, and other tools can implement it.",
    ],
    sources=[U_ARM, AZ_DEPLOY],
))

A(L(
    "arm", "Describe Azure Resource Manager (ARM) and ARM templates", "The management layer and its templates", "management",
    explain=[
        "Azure Resource Manager is the management layer that receives requests from the portal, CLI, PowerShell, SDKs, and templates. ARM authenticates the caller, checks RBAC, and talks to the resource providers that create the actual resources.",
        "Because every tool goes through ARM, you get consistent management, RBAC, tags, locks, and Policy no matter which tool you used.",
        "An ARM template is a JSON file that declares the resources you want. ARM deploys the template as a single unit. Templates are idempotent: deploying the same template again aims to leave the same result, rather than creating duplicates blindly.",
        "Bicep is a clearer language that compiles to ARM templates. Fundamentals study still names ARM and ARM templates; knowing that Bicep exists is useful background.",
    ],
    why="ARM questions ask what ARM is: the management plane, not a virtual machine product.",
    terms=[
        ("ARM", "Azure Resource Manager, the management layer."),
        ("Resource provider", "A service that implements a resource type, such as Microsoft.Compute."),
        ("ARM template", "A JSON declaration of resources to deploy."),
        ("Idempotent", "Repeating the deployment does not create a second unintended copy."),
    ],
    relate=[
        "IaC is the practice; ARM templates are one format.",
        "Resource groups are an ARM construct.",
    ],
    example="A CLI command, a portal click, and a template deployment that all create the same storage account all go through ARM. Policy and RBAC are checked in that path.",
    compare=table(
        "ARM pieces",
        ["Piece", "Job"],
        [
            ["ARM", "Receive, authorise, and route management requests"],
            ["Resource provider", "Create and manage a family of resources"],
            ["ARM template", "Declare a set of resources as code"],
        ],
    ),
    traps=[
        "ARM is not Azure Monitor.",
        "A template is not a running resource.",
        "ARM does not replace Entra ID; it relies on it for identity.",
    ],
    remember=[
        "ARM is the management layer every tool uses.",
        "Templates declare resources in JSON.",
        "Bicep compiles to ARM templates.",
    ],
    sources=[U_ARM, ARMDOC, AZ_DEPLOY],
))

A(L(
    "advisor", "Describe the purpose of Azure Advisor", "Personalised recommendations", "management",
    explain=[
        "Azure Advisor analyses your configuration and usage and recommends improvements in cost, security, reliability, operational excellence, and performance.",
        "Examples include shutting down unused VMs, enabling backup, or resizing an underused resource. Advisor is a recommendation engine. It does not silently change production unless you act.",
        "Advisor is not Azure Monitor. Monitor collects metrics and logs. Advisor reads configuration and usage and suggests actions.",
        "Security recommendations in Advisor overlap with Defender for Cloud. Defender is the deeper security posture product; Advisor is the broader best-practice list.",
    ],
    why="Advisor questions ask for recommendations across those categories, not for log queries.",
    terms=[
        ("Advisor", "Azure's recommendation service."),
        ("Recommendation category", "Cost, security, reliability, operational excellence, or performance."),
    ],
    relate=[
        "Cost Management shows the bill; Advisor may explain how to reduce it.",
        "Service Health reports Azure incidents; Advisor reports your configuration.",
    ],
    example="Advisor flags a VM that has been idle and recommends resizing or shutting it down. The owner reviews the recommendation and acts.",
    traps=[
        "Advisor does not replace monitoring alerts.",
        "A recommendation is not an automatic change.",
        "Advisor is not Service Health.",
    ],
    remember=[
        "Advisor recommends across cost, security, reliability, operations, and performance.",
        "You decide whether to act.",
    ],
    sources=[U_ADVISOR, ADVDOC, AZ_MONITOR],
))

A(L(
    "service-health", "Describe Azure Service Health", "Azure's health, not your app's metrics", "management",
    explain=[
        "Azure Service Health tells you about the health of Azure itself: incidents, planned maintenance, and health advisories that can affect your resources. It is personalised to the regions and services you use.",
        "Service Health has views for Azure status (global), Service Health (your services and regions), and Resource Health (a specific resource).",
        "Service Health is not Azure Monitor. Monitor watches your resources' metrics and logs. Service Health watches Microsoft's platform events.",
        "You can create alerts so a platform incident in your region notifies the team.",
    ],
    why="When the question is 'Azure is having an outage in our region', the tool is Service Health, not Advisor.",
    terms=[
        ("Azure status", "Global view of Azure health."),
        ("Service Health", "Health of the services and regions you use."),
        ("Resource Health", "Health of one of your resources."),
    ],
    relate=[
        "Monitor Application Insights watches your application.",
        "Region pairs and zones are how you design around platform incidents.",
    ],
    example="A team receives a Service Health alert about planned maintenance on their VM family in West Europe. They check Resource Health for each VM and follow the maintenance window.",
    compare=table(
        "Health and monitoring tools",
        ["Tool", "Watches"],
        [
            ["Service Health", "Azure platform incidents and maintenance"],
            ["Resource Health", "One resource's platform health"],
            ["Azure Monitor", "Your metrics, logs, and alerts"],
            ["Advisor", "Best-practice recommendations"],
        ],
    ),
    traps=[
        "Service Health does not show your application's request latency.",
        "A green Azure status page does not prove your app is healthy.",
        "Resource Health is not a substitute for guest OS monitoring.",
    ],
    remember=[
        "Service Health: Azure platform events that affect you.",
        "Monitor: your telemetry.",
        "Advisor: recommendations.",
    ],
    sources=[U_HEALTH, HLTHDOC, AZ_MONITOR],
))

A(L(
    "monitor", "Describe Azure Monitor, including Log Analytics, Azure Monitor alerts, and Azure Monitor Application Insights",
    "Metrics, logs, alerts, and application telemetry", "management",
    explain=[
        "Azure Monitor collects and analyses telemetry from Azure resources, and from some on-premises and other-cloud sources. It covers metrics (numeric time series) and logs (records you query).",
        "Log Analytics is the workspace and query experience for log data. You write queries, often in Kusto Query Language, to investigate errors and trends.",
        "Azure Monitor alerts fire when a metric, log query, or activity log condition is met. An alert can notify people or trigger an action group.",
        "Application Insights is the application performance monitoring feature of Azure Monitor. It collects requests, failures, dependencies, and traces from application code so you can see why a request was slow or failed.",
        "Monitor is about your workloads. Service Health is about Azure platform incidents. Advisor is about recommendations.",
    ],
    why="The study guide names Monitor and three companions. Match logs, alerts, and application telemetry.",
    terms=[
        ("Metric", "A numeric measurement over time, such as CPU percent."),
        ("Log Analytics", "Workspace and queries for log data."),
        ("Alert", "A rule that fires when a condition is met."),
        ("Application Insights", "APM for application requests and failures."),
    ],
    relate=[
        "Activity logs record management operations on Azure resources.",
        "Autoscaling can use Monitor metrics.",
    ],
    example="CPU on a scale set stays high, a Monitor metric alert fires, and autoscale adds an instance. Separately, Application Insights shows that a dependency call to SQL is the slow part of checkout.",
    compare=table(
        "Monitor family",
        ["Piece", "Job"],
        [
            ["Azure Monitor", "Collect and analyse metrics and logs"],
            ["Log Analytics", "Store and query logs"],
            ["Alerts", "Notify or act when a condition is met"],
            ["Application Insights", "Application requests, failures, dependencies"],
        ],
    ),
    traps=[
        "Monitor is not Service Health.",
        "Application Insights is not a replacement for infrastructure metrics.",
        "An alert without an action group notifies nobody.",
    ],
    remember=[
        "Monitor: metrics and logs for your resources.",
        "Log Analytics queries logs. Alerts react. Application Insights watches the app.",
    ],
    sources=[U_MONITOR, MONDOC, AZ_MONITOR],
))
