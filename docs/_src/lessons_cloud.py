"""Original Cloud Commons lessons. Paraphrased from Microsoft Learn; not copied."""
from lesson_lib import L, src, table
from learn import (
    U_WHATCLOUD, U_SHARED, U_MODELS, U_CONSUMPTION, U_HA, U_RELIABLE, U_SECGOV,
    U_MANAGE, U_SUSTAIN, U_IAAS, U_PAAS, U_SAAS, U_COSTOPT, U_FUNCTIONS,
    CLOUD_COMPUTE, CLOUD_BENEFITS, CLOUD_TYPES,
)

LESSONS = []
A = LESSONS.append

A(L(
    "define-cloud-computing", "Define cloud computing", "What cloud computing actually is", "basics",
    explain=[
        "Cloud computing is the delivery of computing services over the internet. Those services include servers, storage, databases, networking, analytics, and software. You rent them from a provider instead of buying and running all of the hardware yourself.",
        "The important shift is not the internet itself. Organisations already used the internet with their own datacenters. The shift is that capacity is available on demand, you can grow or shrink it without a hardware purchase cycle, and you typically pay for what you consume.",
        "A useful mental model is a utility. You do not build a power station to light a workshop. You connect, use what you need, and pay the bill. Cloud computing applies that idea to IT resources, with the provider running the physical plant.",
    ],
    why="Every later topic — shared responsibility, pricing, availability, and Azure services — assumes you know that the cloud is rented, on-demand computing, not a magic place with no computers.",
    terms=[
        ("Cloud computing", "Delivery of computing services over the internet, usually with pay-as-you-go pricing."),
        ("On-premises", "Hardware and software that an organisation owns and runs in its own facilities."),
        ("On demand", "Resources can be created or released when needed, without waiting for a hardware order."),
        ("Provider", "The company that owns and operates the cloud datacenters, such as Microsoft, Google, or Amazon."),
    ],
    relate=[
        "Cloud models (public, private, hybrid) describe who can use the cloud and where it sits.",
        "Service types (IaaS, PaaS, SaaS) describe how much of the stack the provider runs for you.",
        "The consumption-based model describes how the bill is calculated.",
    ],
    example="A shop's website is quiet most of the year and extremely busy for two weeks in December. On-premises, the shop must buy servers sized for December and leave them idle in March. In the cloud, it can add capacity for those two weeks and release it afterwards.",
    compare=table(
        "On-premises and cloud, side by side",
        ["Question", "On-premises", "Cloud"],
        [
            ["Who buys the servers?", "You", "The provider"],
            ["How fast can you add capacity?", "Weeks or months", "Minutes, within service limits"],
            ["What do you pay for?", "Hardware, power, space, staff, even when idle", "The resources you use, under the pricing model you chose"],
            ["Who replaces a failed disk in the rack?", "You", "The provider"],
        ],
    ),
    traps=[
        "Cloud computing is not 'someone else's computer' as a joke that ends the discussion. You still design, secure, and pay for the solution.",
        "Moving to the cloud does not automatically make a system highly available. You still choose regions, redundancy, and architecture.",
        "The cloud is not only for large companies. The same model is used by a student lab and a global retailer.",
    ],
    remember=[
        "Cloud computing delivers IT services over the internet, on demand.",
        "You rent capacity instead of owning the whole datacenter.",
        "The later lessons explain who is responsible, how you pay, and what you gain.",
    ],
    sources=[U_WHATCLOUD, CLOUD_COMPUTE],
))

A(L(
    "define-cloud-models", "Define cloud models", "Public, private, hybrid, and multicloud", "basics",
    explain=[
        "A cloud model describes where the cloud runs and who is allowed to use it. The three models named on the AZ-900 study guide are public, private, and hybrid. Learn also discusses multicloud, which is using more than one public provider.",
        "A public cloud is owned and operated by a provider and offered to anyone who wants to buy services. You share the underlying platform with other customers, while your data and configuration stay isolated. You do not buy the hardware.",
        "A private cloud is used by a single organisation. It can sit in that organisation's own datacenter or in a dedicated offsite facility. You get more control, and you also take on more of the cost and operational work.",
        "A hybrid cloud connects public and private clouds so that data and applications can move or work together. A common pattern is to keep a regulated system in a private environment and burst extra capacity to the public cloud.",
        "Multicloud means using two or more public cloud providers at the same time, for example during a migration or because each provider has a service you need.",
    ],
    why="Exam questions often describe a constraint — regulation, existing hardware, a sudden spike — and ask which model fits. The model is about placement and tenancy, not about a product name.",
    terms=[
        ("Public cloud", "Provider-owned cloud available to the public or to any paying customer."),
        ("Private cloud", "Cloud used by one organisation, with more control and more responsibility."),
        ("Hybrid cloud", "Public and private clouds connected so they can work together."),
        ("Multicloud", "Two or more public providers used together."),
    ],
    relate=[
        "Hybrid is not the same as multicloud. Hybrid joins private and public. Multicloud joins two public providers.",
        "A private cloud still uses cloud ideas: pooled resources, self-service, and measured use. Owning a few servers is not automatically a private cloud.",
    ],
    example="A hospital keeps patient records in a private environment because of residency rules, and uses a public cloud for the public appointment website that must scale on Monday mornings. That combination is hybrid.",
    compare=table(
        "Cloud models compared",
        ["Model", "Who uses it", "Typical reason to choose it", "Trade-off"],
        [
            ["Public", "Any customer of the provider", "No hardware to buy; fast scale", "Less control over the underlying platform"],
            ["Private", "One organisation", "Control, legacy systems, strict isolation", "Higher cost and more operations work"],
            ["Hybrid", "The organisation, across both", "Keep some systems private and burst or extend to public", "You must connect and govern two environments"],
            ["Multicloud", "The organisation, across providers", "Best-of-breed services or a staged migration", "More skills, contracts, and operational variety"],
        ],
    ),
    traps=[
        "Hybrid does not mean 'some servers in the office and some laptops at home'. It means connected public and private cloud environments.",
        "Public cloud does not mean your data is public. Tenancy is shared; your resources are not published to other customers.",
        "Private cloud is not always cheaper or more secure. It depends on how well it is run.",
    ],
    remember=[
        "Public: provider-owned, open to customers.",
        "Private: one organisation.",
        "Hybrid: public and private joined.",
        "Multicloud: more than one public provider.",
    ],
    sources=[U_MODELS, CLOUD_COMPUTE],
))

A(L(
    "cloud-model-use-cases", "Identify appropriate use cases for each cloud model", "Choosing a cloud model for a real constraint", "basics",
    explain=[
        "Choosing a model starts from the constraint, not from a favourite product. Ask: must the data stay under our direct control, do we already own hardware we must keep, do we need sudden extra capacity, and are we required to use a specific provider?",
        "Public cloud fits when you want to start quickly, avoid buying hardware, and scale with demand. Start-ups, public websites, and development environments are typical.",
        "Private cloud fits when an organisation needs maximum control, has specialised hardware, or must keep systems isolated. It is also used when a workload cannot leave a facility.",
        "Hybrid fits when some workloads must stay private and others can run in public, or when you need to extend a private estate without replacing it. Disaster recovery to a public cloud is another hybrid pattern.",
        "Multicloud fits when you are migrating between providers, or when different teams have already standardised on different providers and you must operate both.",
    ],
    why="The study skill is not only naming the models. It is matching a scenario to a model and explaining the trade-off.",
    terms=[
        ("Bursting", "Sending extra load to another environment, often from private to public, when demand spikes."),
        ("Data residency", "A requirement that data stays in a named country, region, or facility."),
        ("Lift and shift", "Moving an existing workload with little redesign. The destination can still be public, private, or hybrid."),
    ],
    relate=[
        "Service type is a separate choice. You can run IaaS in a public cloud or in a private cloud.",
        "Azure Arc is a management tool that can govern resources across these models. It does not itself choose the model for you.",
    ],
    example="A game studio has a steady internal build farm and a public launch that may be ten times busier. Keeping the farm private and sending launch traffic to a public cloud is a hybrid use case, not a reason to rebuild everything as SaaS.",
    compare=table(
        "Scenario to model",
        ["Scenario", "Likely model", "Why"],
        [
            ["New public website, no datacenter", "Public", "No hardware to buy; scale with traffic"],
            ["Defence workload that must stay in a dedicated facility", "Private", "Isolation and control"],
            ["Keep the ledger on-site; run the marketing site in Azure", "Hybrid", "Split by constraint, connect the two"],
            ["Company A uses Azure; acquired company B uses another public cloud", "Multicloud", "Two public providers during integration"],
        ],
    ),
    traps=[
        "A sudden traffic spike does not by itself require hybrid. A public-only design can scale if nothing must stay private.",
        "Regulation does not always force private cloud. Some rules allow public cloud in a named region. Read the actual constraint.",
        "Multicloud is not automatically more reliable. Two providers also mean two sets of skills and failure modes.",
    ],
    remember=[
        "Start from the constraint: control, existing estate, scale, or provider mix.",
        "Public for speed and elasticity; private for isolation; hybrid to join them; multicloud for more than one public provider.",
    ],
    sources=[U_MODELS, CLOUD_COMPUTE],
))

A(L(
    "consumption-based-model", "Describe the consumption-based model", "Paying for what you use", "basics",
    explain=[
        "The consumption-based model means you pay for the IT resources you use, when you use them. There is no need to buy a rack of servers before the first user arrives.",
        "This is often described as a shift from capital expenditure (CapEx) to operating expenditure (OpEx). CapEx is money spent up front on assets such as buildings and servers. OpEx is money spent on services as you consume them, such as a monthly cloud bill.",
        "Consumption pricing also changes planning. If you overestimate on-premises, you pay for idle hardware. If you underestimate, users wait until new hardware arrives. In the cloud you can add or release resources as demand changes, then pay for the new level of use.",
        "Consumption does not mean the bill is always small. An unused virtual machine that you forget to stop still consumes. Cost control is part of using the model well.",
    ],
    why="Pricing questions on fundamentals exams almost always start here: no up-front hardware, pay for use, and watch for idle resources.",
    terms=[
        ("Consumption-based model", "Pay for resources as you use them."),
        ("CapEx", "Up-front spending on physical assets."),
        ("OpEx", "Ongoing spending on services as they are consumed."),
        ("Idle resource", "Something you are still being charged for even though nobody is using it."),
    ],
    relate=[
        "Pricing models such as pay-as-you-go, reservations, and Spot are different ways to buy consumption.",
        "Serverless is an extreme form of consumption: you pay when code runs, not for a server that waits.",
    ],
    example="A training company runs labs only on weekday evenings. With consumption pricing it can start the lab machines at 18:00 and stop them at 21:00, instead of owning machines that sit unused all day.",
    compare=table(
        "CapEx and OpEx",
        ["", "CapEx", "OpEx"],
        [
            ["When you pay", "Up front", "As you consume"],
            ["Typical cloud example", "Rare; sometimes a reserved commitment still feels like a commitment", "Monthly bill for compute, storage, and network"],
            ["Risk if demand falls", "You still own the hardware", "You can usually reduce usage and the bill"],
            ["Risk if demand rises", "Wait for procurement", "Add resources, then pay more"],
        ],
    ),
    traps=[
        "Consumption-based does not mean 'free when idle' for every service. A provisioned virtual machine is billed while it is allocated, even if the CPU is quiet.",
        "OpEx is not always cheaper than CapEx. A steady 24/7 workload can cost less with a commitment, or even on-premises in some cases. Compare, do not assume.",
        "The consumption model is about billing. It is not the same thing as serverless.",
    ],
    remember=[
        "Pay for what you use, when you use it.",
        "CapEx is up front; OpEx is ongoing.",
        "Stop or right-size idle resources, or the bill continues.",
    ],
    sources=[U_CONSUMPTION, CLOUD_COMPUTE],
))

A(L(
    "compare-pricing-models", "Compare cloud pricing models", "Pay-as-you-go, commitments, and interruptible capacity", "basics",
    explain=[
        "Cloud providers sell the same kinds of resources under more than one pricing model. The right model depends on how steady the workload is and whether it can be interrupted.",
        "Pay-as-you-go is the flexible default. You pay the standard rate for what you use, with no long commitment. It suits new, short, or unpredictable work.",
        "A reservation or savings plan is a commitment. You agree to use a certain amount of compute for a period, and the rate is lower than pay-as-you-go. It suits steady workloads that will still be running next year. Learn's cost-optimisation unit describes reservations and savings plans as ways to reduce cost for predictable use.",
        "Spot or other interruptible capacity uses spare provider capacity at a lower price. The provider can take it back when it needs the capacity. It suits work that can stop and restart, such as batch processing or some test jobs.",
        "Prices themselves change and differ by region, size, and service. Fundamentals study asks you to compare the models, not to memorise a price list. Always check the current pricing calculator for a real estimate.",
    ],
    why="A question that says 'the workload runs every night and can restart' is pointing at interruptible capacity. A question that says 'the database will run for three years' is pointing at a commitment.",
    terms=[
        ("Pay-as-you-go", "Standard rate, no long commitment."),
        ("Reservation / savings plan", "Commit to usage for a lower rate."),
        ("Spot", "Cheaper spare capacity that can be reclaimed."),
        ("Total cost of ownership", "The full cost of a solution, not only the hourly rate."),
    ],
    relate=[
        "The consumption-based model is the umbrella. These pricing models are ways to buy under that umbrella.",
        "The Azure pricing calculator estimates a bill. Cost Management tracks the real bill after you deploy.",
    ],
    example="A rendering farm processes frames overnight and can resume if a machine disappears. Spot capacity can cut cost. The studio's customer-facing website, which must stay up, should not run only on Spot.",
    compare=table(
        "Pricing models",
        ["Model", "Best when", "Main risk"],
        [
            ["Pay-as-you-go", "Use is short or unpredictable", "Highest unit rate"],
            ["Reservation or savings plan", "Use is steady for the commitment term", "You pay for the commitment even if the workload shrinks"],
            ["Spot / interruptible", "Work can stop and restart", "The provider can reclaim the capacity"],
        ],
    ),
    traps=[
        "A reservation is not a different kind of virtual machine. It is a billing commitment on eligible compute.",
        "Spot is not a backup region. It is cheaper capacity that can vanish.",
        "Do not memorise prices. They change. Learn the model, then use the calculator.",
    ],
    remember=[
        "Pay-as-you-go: flexible, higher rate.",
        "Commitment: cheaper if the workload is steady.",
        "Spot: cheapest, interruptible.",
    ],
    sources=[U_COSTOPT, U_CONSUMPTION],
))

A(L(
    "describe-serverless", "Describe serverless", "Servers still exist; you do not manage them", "basics",
    explain=[
        "Serverless computing is a model in which the provider runs the servers, and you run code or consume a managed service without managing the underlying machines. The name is slightly misleading: servers still exist. You simply do not provision, patch, or scale them yourself.",
        "A common serverless pattern is event-driven functions. An event — an HTTP request, a file landing in storage, a message on a queue — wakes the code. The platform allocates resources, runs the function, and releases them afterwards. You are billed for the execution, according to that service's meters.",
        "Serverless is not only functions. Managed databases, some integration services, and some container offerings also hide server management. On Azure, Azure Functions is the service most often used to teach this idea at fundamentals level.",
        "Serverless fits short, spiky, event-driven work. It is a weaker fit for a process that must run all day at a steady high load, or that needs a custom operating system. Those cases may suit a container, an app service plan, or a virtual machine.",
    ],
    why="Learners mix up serverless with 'no servers', with PaaS in general, and with 'always cheaper'. The exam skill is to describe what serverless is and when it fits.",
    terms=[
        ("Serverless", "Provider manages the servers; you focus on code or configuration."),
        ("Event-driven", "Work starts because something happened, not because a server was waiting."),
        ("Azure Functions", "Azure's function service, used as the usual serverless example on AZ-900."),
        ("Cold start", "A delay when a function must be started before it can run. Mentioned so you know the idea; do not invent timings."),
    ],
    relate=[
        "Serverless sits toward the PaaS / functions end of the compute comparison: virtual machines, containers, then functions.",
        "You still own the code, the data, and who may invoke the function.",
    ],
    example="A photo site creates a thumbnail whenever a file is uploaded. A function can run on that upload event and then stop. Nobody keeps a thumbnail server running overnight.",
    compare=table(
        "Functions compared with a always-on VM",
        ["", "Virtual machine", "Event-driven function"],
        [
            ["Who patches the OS?", "You", "The provider"],
            ["When it runs", "While the VM is allocated", "When an event triggers it"],
            ["Scaling", "You or an autoscale rule adds VMs", "The platform runs more instances as events arrive"],
            ["Best fit", "Long-running or custom OS needs", "Short, spiky, event-driven work"],
        ],
    ),
    traps=[
        "Serverless does not mean there are no servers, and it does not mean you have no security duties.",
        "Serverless is not automatically the cheapest option for a busy 24/7 API. Compare the meters.",
        "PaaS web apps and serverless functions both hide the OS. Functions are the more event-driven, consumption-oriented of the two.",
    ],
    remember=[
        "Servers exist; you do not manage them.",
        "Events wake the code; you pay for execution.",
        "Great for spikes; not the answer to every compute question.",
    ],
    sources=[U_FUNCTIONS, CLOUD_COMPUTE],
    diagram=None,
))

A(L(
    "shared-responsibility", "Describe the shared responsibility model", "Who looks after which layer", "types",
    explain=[
        "In an on-premises datacenter you are responsible for everything: the building, power, cooling, physical network, hosts, operating systems, applications, identities, and data.",
        "In the cloud those duties are shared. The provider always looks after the physical datacenter, the physical network, and the physical hosts. You always look after your data, the devices that connect, and the accounts and identities in your environment.",
        "Everything in between depends on the service type. With IaaS you still manage the operating system, patches, and much of the network configuration. With PaaS the provider manages the OS and runtime, and you manage the application and data. With SaaS the provider runs the finished application, and you still manage access and the data you put in it.",
        "Learn notes a useful distinction: you always decide who can access your resources. Depending on the service type, the provider may operate the underlying identity platform. That is why identity appears as shared in some diagrams.",
    ],
    why="Almost every fundamentals exam has a 'who is responsible' question. The method is: name the service type, then apply the always-yours and always-provider lists.",
    terms=[
        ("Shared responsibility", "Cloud duties split between provider and customer."),
        ("Physical hosts", "The real servers in the datacenter, always the provider's job in public cloud."),
        ("Identity and access", "Who can sign in and what they may do. You always decide access; the platform may be operated by the provider."),
    ],
    relate=[
        "IaaS, PaaS, and SaaS are the three places the responsibility line moves.",
        "Zero Trust and defense-in-depth, later in AZ-900, are about how you carry out the duties that remain yours.",
    ],
    example="A team runs SQL Server on an Azure virtual machine. Microsoft looks after the datacenter and the physical host. The team patches Windows and SQL Server, configures the firewall, and protects the data. If they moved to a managed Azure SQL database, Microsoft would patch the database engine, and the team would still own the data and access.",
    compare=table(
        "Responsibility by service type",
        ["Layer", "On-premises", "IaaS", "PaaS", "SaaS"],
        [
            ["Physical datacenter, network, hosts", "You", "Provider", "Provider", "Provider"],
            ["Operating system", "You", "You", "Provider", "Provider"],
            ["Application", "You", "You", "You", "Provider"],
            ["Data, devices, accounts", "You", "You", "You", "You"],
        ],
    ),
    traps=[
        "The provider never takes ownership of your data. Encryption and access control remain your concern.",
        "SaaS does not mean 'the provider handles our user leavers'. You still disable accounts.",
        "IaaS does not mean the provider patches your guest operating system.",
    ],
    remember=[
        "Provider always: physical datacenter, physical network, physical hosts.",
        "You always: data, devices, accounts and identities.",
        "OS, network controls, apps, and identity platform move with IaaS → PaaS → SaaS.",
    ],
    sources=[U_SHARED, CLOUD_COMPUTE],
    diagram="shared-responsibility",
))

A(L(
    "iaas", "Describe infrastructure as a service (IaaS)", "Renting the machines, running the rest", "types",
    explain=[
        "Infrastructure as a service means you rent computing infrastructure: virtual machines, storage, and networks. The provider runs the physical plant and the virtualisation layer. You install and manage the operating system and everything above it.",
        "IaaS gives the most control of the three service types. You can choose the OS, install unusual software, and configure the network in detail. That control is also the work: patching, hardening, backups of the guest, and capacity planning stay with you.",
        "Typical IaaS uses are lift-and-shift migrations, where an existing server is moved with little change, and development or test environments that must look like production machines.",
        "On Azure, a virtual machine is the usual IaaS example. You still choose the VM size, disks, and virtual network. Microsoft looks after the host.",
    ],
    why="If a scenario needs a custom OS or software that a platform will not host, IaaS is usually the fit. If the scenario wants to stop patching servers, IaaS is usually the wrong fit.",
    terms=[
        ("IaaS", "Rented infrastructure; you manage the OS and above."),
        ("Virtual machine", "A software computer running on a provider host."),
        ("Lift and shift", "Move a workload with little redesign, often onto IaaS."),
    ],
    relate=[
        "IaaS leaves the most responsibility with you on the shared-responsibility diagram.",
        "Virtual machine scale sets, availability sets, and disks are IaaS details covered in the AZ-900 architecture domain.",
    ],
    example="A company has a line-of-business app that only the vendor's installer supports on a specific Windows Server version. Rebuilding it as SaaS is not possible this year. An Azure VM is an IaaS home for that server.",
    compare=table(
        "IaaS at a glance",
        ["You manage", "Provider manages", "Good fit", "Poor fit"],
        [
            ["OS, patches, apps, guest firewall, data", "Physical hosts, datacenter, virtualisation", "Custom software, lift and shift, full control", "Teams that want to stop managing servers"],
        ],
    ),
    traps=[
        "IaaS is not 'the provider manages the VM completely'. You manage the guest.",
        "A managed disk is still part of an IaaS VM. It does not turn the VM into PaaS.",
        "IaaS can be highly available, but only if you design for it. A single VM is a single point of failure.",
    ],
    remember=[
        "IaaS: you manage the OS and above.",
        "Most control, most operational work.",
        "Classic uses: lift and shift, custom software, realistic test machines.",
    ],
    sources=[U_IAAS, CLOUD_TYPES],
))

A(L(
    "paas", "Describe platform as a service (PaaS)", "Bring the code; the platform runs the OS", "types",
    explain=[
        "Platform as a service gives you a managed platform for building and running applications. The provider manages the operating system, middleware, and runtime. You bring the code and the data, and you manage who can use them.",
        "PaaS sits between IaaS and SaaS. You have less control than with a virtual machine, and much less patching. You cannot usually install arbitrary drivers or change the OS. In return, scaling, patching of the platform, and much of the availability design are handled for you.",
        "Typical PaaS uses are web apps, managed databases, and analytics platforms. On Azure, App Service and Azure SQL Database are common fundamentals examples.",
        "PaaS is still your application. A bug in your code, a leaked connection string, or an overly broad permission is still your problem.",
    ],
    why="When a scenario says 'the developers want to deploy code and not manage servers', PaaS is the usual answer. When it says 'we must install a custom kernel module', PaaS is the wrong answer.",
    terms=[
        ("PaaS", "Managed platform; you manage apps and data, not the OS."),
        ("Runtime", "The environment that executes your code, such as a language stack."),
        ("Managed database", "A database where the provider patches the engine; you manage the data."),
    ],
    relate=[
        "Serverless functions are often taught next to PaaS. Both hide servers; functions are more event-driven and consumption-billed.",
        "Shared responsibility: PaaS moves OS and platform patching to the provider.",
    ],
    example="A small team builds an internal booking site. They do not want to patch Linux every month. They deploy the site to a PaaS web app and a managed database, and spend their time on the booking rules.",
    compare=table(
        "PaaS compared with IaaS",
        ["", "IaaS", "PaaS"],
        [
            ["OS patching", "You", "Provider"],
            ["Custom OS software", "Usually possible", "Usually not"],
            ["Speed to deploy an app", "Slower; you build the machine", "Faster; you deploy the app"],
            ["Control", "Highest", "Medium"],
        ],
    ),
    traps=[
        "PaaS does not mean the provider writes your application.",
        "A managed database is PaaS for the engine. You still design schema, access, and backups of your data according to the service.",
        "PaaS is not the same as SaaS. You are still building or deploying an application, not renting a finished product such as email.",
    ],
    remember=[
        "PaaS: provider runs the platform; you run the app and data.",
        "Less control than IaaS, less patching.",
        "Fit: developers shipping code without managing servers.",
    ],
    sources=[U_PAAS, CLOUD_TYPES],
))

A(L(
    "saas", "Describe software as a service (SaaS)", "Renting a finished application", "types",
    explain=[
        "Software as a service is a finished application that you use over the internet. Email, collaboration suites, and many finance or HR systems are SaaS. The provider runs the application, the platform, and the infrastructure.",
        "SaaS is the least flexible of the three service types and usually the quickest to start. You configure users, permissions, and settings. You do not patch the application servers.",
        "You still have duties. You onboard and remove users, decide who can see which data, and follow your organisation's rules for the information stored in the service. A SaaS product does not replace your identity and data governance.",
        "Microsoft 365 is the SaaS example most often used when teaching Azure fundamentals, because learners already recognise hosted email and documents.",
    ],
    why="If a scenario wants a ready-made capability — mail, meetings, a standard CRM — and does not need custom server control, SaaS is the fit.",
    terms=[
        ("SaaS", "A finished application delivered as a service."),
        ("Tenant", "Your organisation's isolated space inside a SaaS product."),
        ("Configuration", "Settings you change; not the same as rewriting the product."),
    ],
    relate=[
        "SaaS places the most operational responsibility on the provider, and still leaves data and access with you.",
        "External identities and Conditional Access, later in AZ-900, often protect SaaS apps as well as Azure resources.",
    ],
    example="A charity needs email and shared documents next week. Building a mail server on IaaS would take months of patching. A SaaS productivity suite is the proportionate choice.",
    compare=table(
        "IaaS, PaaS, and SaaS",
        ["", "IaaS", "PaaS", "SaaS"],
        [
            ["What you get", "Machines and networks", "A platform for your app", "A finished app"],
            ["Flexibility", "Highest", "Medium", "Lowest"],
            ["Time to start", "Slowest", "Medium", "Fastest"],
            ["You still own", "Almost everything above the host", "App, data, access", "Data, users, access"],
        ],
    ),
    traps=[
        "SaaS is not 'no security work'. Stolen passwords still open your tenant.",
        "Customising a SaaS product with settings is not the same as owning the source code.",
        "A website you wrote and hosted on PaaS is not SaaS. SaaS is a product you consume.",
    ],
    remember=[
        "SaaS: rent a finished application.",
        "Fastest start, least flexibility.",
        "You still manage users, access, and data.",
    ],
    sources=[U_SAAS, CLOUD_TYPES],
))

A(L(
    "service-type-use-cases", "Identify appropriate use cases for each cloud service type", "Matching IaaS, PaaS, and SaaS to a need", "types",
    explain=[
        "The use-case skill is a matching exercise. Read what the organisation must control, how quickly it must start, and whether a finished product already exists.",
        "Choose IaaS when you need control of the operating system, must run software that a platform will not host, or are lifting an existing server with little change.",
        "Choose PaaS when developers need to deploy an application or use a managed database, and nobody wants to patch the OS. Analytics platforms delivered as a service are also a Learn example of PaaS.",
        "Choose SaaS when a finished application already does the job: email, collaboration, or a standard business system. Speed and low operations matter more than deep customisation.",
        "Real systems mix types. A company can use SaaS email, a PaaS website, and one IaaS VM for a legacy tool. The exam usually asks about the workload in the question, not the whole estate.",
    ],
    why="This objective is where shared responsibility becomes a decision. The wrong service type creates either unnecessary operations work or a platform that cannot run the software.",
    terms=[
        ("Workload", "The application or job you are placing."),
        ("Constraint", "A requirement such as custom OS, speed, or 'do not manage servers'."),
    ],
    relate=[
        "Cloud model (public/private/hybrid) is a separate axis from service type.",
        "Compute choices inside Azure — VM, container, function, web app — refine the same idea.",
    ],
    example="A retailer needs: (1) Microsoft 365 for staff mail, (2) a customer website the developers will write, (3) a vendor appliance that must run on a specific Linux kernel. Those are SaaS, PaaS, and IaaS respectively.",
    compare=table(
        "Need to service type",
        ["Need", "Service type", "Reason"],
        [
            ["Custom OS and vendor drivers", "IaaS", "Only IaaS gives that control"],
            ["Deploy our web code; do not patch servers", "PaaS", "Platform hosts the app"],
            ["Staff email next week", "SaaS", "Finished product"],
            ["Managed SQL without OS access", "PaaS", "Provider runs the engine"],
        ],
    ),
    traps=[
        "Do not pick IaaS just because it feels safer. More control also means more unpatched surface if the team is small.",
        "Do not pick SaaS if the scenario requires changing the application internals.",
        "Containers can be hosted as IaaS-like VMs or as managed platforms. Read whether the scenario wants OS control.",
    ],
    remember=[
        "IaaS: control and lift-and-shift.",
        "PaaS: your app, their platform.",
        "SaaS: finished product.",
    ],
    sources=[U_IAAS, U_PAAS, U_SAAS, CLOUD_TYPES],
))

A(L(
    "ha-scalability", "Describe the benefits of high availability and scalability", "Staying up, and changing size", "benefits",
    explain=[
        "High availability means a service stays usable even when something fails. Cloud providers design regions, zones, and redundant hardware so that a single fault need not take the whole service down. Each Azure service publishes a service-level agreement (SLA) that states the availability Microsoft commits to for that service. Fundamentals study asks you to know that SLAs exist and that architecture choices affect the availability you actually get. Do not invent SLA percentages.",
        "Scalability is the ability to change capacity as demand changes. Vertical scaling (scale up or down) makes a resource bigger or smaller, for example a larger virtual machine. Horizontal scaling (scale out or in) adds or removes instances, for example more web servers behind a load balancer.",
        "Autoscaling can add or remove capacity from rules or metrics, so you do not pay for peak size all day. Scaling is a benefit only if the application can use the extra instances. A single-threaded design will not become faster just because you added servers.",
        "Availability and scalability support each other. Extra instances help both a traffic spike and the loss of one instance. They are still different ideas: availability is about surviving failure; scalability is about matching capacity to demand.",
    ],
    why="Questions often swap the words. 'The site must survive a datacenter fault' is availability. 'The site must handle Monday's traffic' is scalability.",
    terms=[
        ("High availability", "The system stays usable through expected failures."),
        ("SLA", "The provider's published availability commitment for a service."),
        ("Vertical scaling", "Change the size of a resource."),
        ("Horizontal scaling", "Change the number of instances."),
        ("Autoscaling", "Capacity changes automatically from rules or metrics."),
    ],
    relate=[
        "Availability zones and region pairs are Azure tools for availability.",
        "Reliability, in the next lesson, is about recovering and continuing after disruption, including disasters.",
    ],
    example="A ticket office sells seats at 10:00. Horizontal scaling adds web instances at 09:55 and removes them at noon. Separately, those instances sit in two availability zones so one datacenter fault does not close the sale.",
    compare=table(
        "Availability and scalability",
        ["Idea", "Question it answers", "Typical tactic"],
        [
            ["High availability", "Will it stay up if a part fails?", "Redundant instances, zones, load balancing"],
            ["Vertical scale", "Is this one machine too small?", "Resize the VM or database"],
            ["Horizontal scale", "Do we need more copies?", "Add instances behind a balancer"],
        ],
    ),
    traps=[
        "A high SLA does not mean zero downtime, and it does not cover your own application bugs.",
        "Scaling up has a ceiling. The largest VM is still one VM.",
        "Availability is not the same as backup. A backup helps you restore; availability keeps the service running.",
    ],
    remember=[
        "Availability: survive failure. Scalability: match demand.",
        "Scale up/down = size. Scale out/in = count.",
        "SLAs are published per service; architecture still matters.",
    ],
    sources=[U_HA, CLOUD_BENEFITS],
))

A(L(
    "reliability-predictability", "Describe the benefits of reliability and predictability", "Recovering, and knowing what to expect", "benefits",
    explain=[
        "Reliability is the ability of a system to recover from failures and continue to function. Cloud design uses decentralised resources: if one region has a disaster, a well-designed solution can continue from another region.",
        "Reliability is broader than high availability. Availability is about staying up through component faults. Reliability includes disaster recovery, data durability, and the operational practices that restore service.",
        "Predictability has two sides on Learn. Performance predictability comes from autoscaling, load balancing, and high availability, so users see steadier response as load changes. Cost predictability comes from tracking spend in real time, forecasting, and choosing pricing models that match the workload.",
        "Neither benefit is automatic. A single-region, single-instance design is neither reliable against a regional disaster nor predictable under a traffic spike.",
    ],
    why="Exam wording often uses 'reliable' for disaster recovery across regions, and 'predictable' for performance or cost that you can plan.",
    terms=[
        ("Reliability", "Recover from failure and continue."),
        ("Disaster recovery", "Restore service after a large disruption."),
        ("Performance predictability", "Response stays within an expected range as load changes."),
        ("Cost predictability", "Spend can be tracked and forecast."),
    ],
    relate=[
        "Region pairs and geo-redundant storage are Azure reliability tools.",
        "Cost Management and the pricing calculator support cost predictability.",
    ],
    example="A payroll system runs in one region with a tested recovery plan to a second region. If the first region is lost, the team fails over. During normal months, autoscaling and a budget alert keep both response time and spend predictable.",
    compare=table(
        "Reliability and predictability",
        ["Benefit", "Failure it addresses", "What you still must do"],
        [
            ["Reliability", "Outage, disaster, data loss", "Design recovery; not every service fails over alone"],
            ["Performance predictability", "Slow responses under load", "Scale, balance, and test"],
            ["Cost predictability", "Surprise bills", "Budgets, tags, and the right pricing model"],
        ],
    ),
    traps=[
        "Deploying to one region with availability zones is not the same as regional disaster recovery.",
        "Not every Azure service automatically replicates to the paired region. Learn states that some recovery must be configured by the customer.",
        "Predictable cost is not the same as low cost.",
    ],
    remember=[
        "Reliability: recover and continue, including across regions.",
        "Predictability: performance and cost you can plan.",
        "Design and configuration still belong to you.",
    ],
    sources=[U_RELIABLE, CLOUD_BENEFITS],
))

A(L(
    "security-governance", "Describe the benefits of security and governance", "Guardrails that scale with the estate", "benefits",
    explain=[
        "Cloud providers invest heavily in physical security and in protecting the platform from large attacks such as distributed denial of service. That is a benefit you would otherwise have to build yourself.",
        "Security in the cloud is still shared. You choose identity, network controls, encryption, and monitoring for your workloads. A well-run cloud can be more secure than a neglected datacenter; a poorly configured cloud can be worse.",
        "Governance is how you keep resources in line with policy: naming, regions, allowed SKUs, required tags, and audit. Cloud platforms offer templates, policy engines, and logs so that rules can be applied consistently as the estate grows.",
        "Learn also notes that you can choose IaaS when you need maximum control of security configuration, or PaaS and SaaS when you want the provider to handle more of the patching.",
    ],
    why="Fundamentals questions treat security and governance as cloud benefits, then later ask which Azure tool — Policy, RBAC, Defender — does which job.",
    terms=[
        ("Governance", "Rules and oversight that keep resources compliant with standards."),
        ("DDoS", "A flood of traffic meant to overwhelm a service."),
        ("Audit", "A record of who did what, used to check compliance."),
        ("Template", "A repeatable definition of resources, used to deploy the same safe pattern."),
    ],
    relate=[
        "Azure Policy, resource locks, and Purview are governance tools in the AZ-900 management domain.",
        "Zero Trust, defense-in-depth, and Defender for Cloud are security topics in the architecture domain.",
    ],
    example="A university lets each faculty create resources. Without governance, one faculty deploys a public database. With policy and audit, the university can require private endpoints and review who created what.",
    compare=table(
        "Security and governance",
        ["Benefit", "Provider contribution", "Your contribution"],
        [
            ["Physical and platform security", "Datacenter controls, platform DDoS protection", "Do not assume this covers your app"],
            ["Workload security", "Identity platform, encryption options, Defender signals", "Configure access, network, and monitoring"],
            ["Governance", "Policy, templates, logs", "Write the rules and act on the findings"],
        ],
    ),
    traps=[
        "Moving to the cloud does not automatically make you compliant.",
        "Governance is not the same as security monitoring. Policy can deny a public IP; Defender looks for threats.",
        "SaaS still needs your access reviews.",
    ],
    remember=[
        "The provider secures the platform; you secure your use of it.",
        "Governance keeps a growing estate consistent.",
        "Choose the service type that matches how much security control you need.",
    ],
    sources=[U_SECGOV, CLOUD_BENEFITS],
))

A(L(
    "manageability", "Describe the benefits of manageability", "Managing the cloud, and managing in the cloud", "benefits",
    explain=[
        "Learn splits manageability into two ideas. Management of the cloud is how you control the resources themselves: automatic scaling, templates that deploy a known pattern, health monitoring, and alerts when something drifts.",
        "Management in the cloud is how you reach those controls: a web portal, a command-line interface, APIs, and PowerShell. You can manage from a browser, from a script, or from an automation pipeline.",
        "Manageability matters because cloud estates change quickly. Without templates and APIs, every environment becomes a unique snowflake. Without monitoring, you learn about failure from users.",
        "Good manageability is also a cost and reliability tool. A template that always includes backup and tags is easier to govern than a handwritten portal click-path.",
    ],
    why="AZ-900 later names the portal, Cloud Shell, CLI, PowerShell, ARM, and Monitor. This lesson is the general benefit those tools deliver.",
    terms=[
        ("Management of the cloud", "Scaling, templates, monitoring, and alerts on resources."),
        ("Management in the cloud", "Portal, CLI, APIs, and PowerShell used to operate resources."),
        ("API", "A programmatic interface a script or tool can call."),
    ],
    relate=[
        "Infrastructure as code is manageability applied to deployment.",
        "Azure Monitor and Advisor are manageability tools for health and recommendations.",
    ],
    example="A team deploys the same three-tier app to test and production from one template, then watches both with alerts. That is management of the cloud. They run the deployment from Cloud Shell with the CLI. That is management in the cloud.",
    compare=table(
        "Two sides of manageability",
        ["Side", "Examples", "Benefit"],
        [
            ["Of the cloud", "Autoscale, templates, monitoring, alerts", "Resources stay healthy and consistent"],
            ["In the cloud", "Portal, CLI, PowerShell, APIs", "People and pipelines can operate the estate"],
        ],
    ),
    traps=[
        "The portal is not the only management path. Automation uses APIs, CLI, or PowerShell.",
        "A template does not monitor the running system. You still need monitoring.",
        "Manageability is not the same as governance. Manageability is about operating; governance is about rules and compliance.",
    ],
    remember=[
        "Of the cloud: scale, template, monitor, alert.",
        "In the cloud: portal, CLI, API, PowerShell.",
        "Both are needed as the estate grows.",
    ],
    sources=[U_MANAGE, CLOUD_BENEFITS],
))

A(L(
    "sustainability", "Describe sustainability considerations in the cloud", "Using shared infrastructure more carefully", "benefits",
    explain=[
        "Large cloud providers run datacenters at a scale and efficiency that most organisations cannot match alone. Shared hardware, modern cooling, and high utilisation can reduce the energy used per unit of computing compared with many small, half-empty server rooms.",
        "The cloud is not automatically sustainable. An oversized virtual machine that runs all night still consumes energy. Learn's sustainability unit puts part of the duty on the customer: right-size resources, shut down what is idle, scale with demand, monitor usage, and keep optimising.",
        "Those actions also reduce cost. Sustainability and cost management often point at the same waste.",
        "This topic is taught on the current Microsoft Learn cloud-benefits path. It is not a separate bullet on the AZ-900 study guide as of 20 July 2026, so treat it as background for Azure fundamentals and as a Cloud Commons objective.",
    ],
    why="Learners should be able to explain both the provider's efficiency advantage and the customer's duty not to waste capacity.",
    terms=[
        ("Utilisation", "How much of a resource's capacity is actually used."),
        ("Right-size", "Choose a size that matches the workload, not the largest available."),
        ("Idle shutdown", "Turning resources off when nobody needs them."),
    ],
    relate=[
        "Consumption pricing makes waste visible on the bill.",
        "Autoscaling and serverless reduce idle capacity when the workload allows it.",
    ],
    example="A university leaves 40 lab VMs running through the weekend. Scheduling them to stop on Friday evening cuts both the bill and the energy those VMs would have used.",
    compare=table(
        "Who does what for sustainability",
        ["Actor", "Contribution"],
        [
            ["Provider", "Efficient datacenters, hardware utilisation, public sustainability reporting"],
            ["Customer", "Right-size, schedule shutdowns, scale, monitor, and remove unused resources"],
        ],
    ),
    traps=[
        "Do not claim a specific percentage saving. Those figures change and must come from a current official report if used at all.",
        "A region choice can affect latency and residency; do not invent carbon numbers for a region.",
        "Sustainability is not a reason to ignore availability. Turn off labs, not the hospital system.",
    ],
    remember=[
        "Shared datacenters can be more efficient than many small rooms.",
        "Customers still right-size, shut down, scale, and monitor.",
        "Waste shows up as both energy and cost.",
    ],
    sources=[U_SUSTAIN, CLOUD_BENEFITS],
))
