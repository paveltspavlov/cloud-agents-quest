"""Original AZ-900 architecture and services lessons."""
from lesson_lib import L, table
from learn import (
    U_PHYS, U_MGMT, U_VM, U_AVD, U_CONTAINERS, U_FUNCTIONS, U_HOSTING, U_VNET,
    U_VPN, U_ER, U_DNS, U_ACCOUNTS, U_REDUNDANCY, U_STORSVC, U_MIGRATE, U_FILEMOVE,
    U_ENTRA, U_AUTHN, U_EXTID, U_CA, U_RBAC, U_ZT, U_DID, U_DEFENDER,
    AZ_CORE, AZ_COMPUTE, AZ_NET, AZ_STORAGE, AZ_IDENTITY,
)

PHYS = {"title": "Azure reliability: availability zones", "url": "https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview"}
NSG = {"title": "Network security groups overview", "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"}
VNETDOC = {"title": "Azure Virtual Network overview", "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview"}
FW = {"title": "Azure Firewall overview", "url": "https://learn.microsoft.com/en-us/azure/firewall/overview"}
REDUN = {"title": "Azure Storage redundancy", "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"}
TIERS = {"title": "Access tiers for blob data", "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"}
MGDOC = {"title": "Management groups overview", "url": "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview"}
ENTRADOC = {"title": "What is Microsoft Entra ID?", "url": "https://learn.microsoft.com/en-us/entra/fundamentals/whatis"}
RBACDOC = {"title": "Azure RBAC overview", "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview"}
ZTDOC = {"title": "Zero Trust security", "url": "https://learn.microsoft.com/en-us/azure/security/fundamentals/zero-trust"}
DEFDOC = {"title": "Microsoft Defender for Cloud introduction", "url": "https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction"}

LESSONS = []
A = LESSONS.append

A(L(
    "regions-pairs-sovereign", "Describe Azure regions, region pairs, and sovereign regions",
    "Where Azure runs: regions, pairs, and sovereign clouds", "architecture",
    explain=[
        "An Azure region is a geographical area that contains one or more datacenters, close together and connected with a low-latency network. When you create most resources, you choose a region. Some services and VM sizes are not available in every region. A few services, such as Microsoft Entra ID, Azure Traffic Manager, and Azure DNS, are global and do not ask you to pick a region.",
        "Most regions are paired with another region in the same geography, typically at least 300 miles apart. Pairing supports disaster recovery and data residency. Planned platform updates are rolled out to paired regions one region at a time. If a large Azure outage occurs, one region in each pair is prioritised for recovery.",
        "Pairing is not automatic failover for every service. Learn states that some services do not automatically replicate or fall back, and the customer must configure recovery. Most pairs are bidirectional. Brazil South is paired with South Central US, outside its geography, and that pairing is one-directional. Some newer regions, such as Italy North, Poland Central, and Israel Central, rely on availability zones and geo-redundant storage instead of a traditional pair.",
        "Sovereign regions are isolated instances of Azure for legal or compliance needs. Examples include US government regions operated by screened US personnel, and Azure China regions operated through a partnership with 21Vianet.",
    ],
    why="Region choice affects latency, residency, available services, and disaster recovery. Pair and sovereign questions test whether you know what pairing does and does not guarantee.",
    terms=[
        ("Region", "A geographic area with one or more nearby Azure datacenters."),
        ("Region pair", "Two regions, usually in the same geography, used for recovery and staggered updates."),
        ("Geography", "A market such as United States or Europe that usually contains a pair."),
        ("Sovereign region", "An isolated Azure instance for government or national compliance."),
    ],
    relate=[
        "Availability zones sit inside a region. Pairs sit across regions.",
        "Geo-redundant storage copies data to a secondary region, often the pair.",
    ],
    example="A European public service must keep data in Europe and survive the loss of one region. It deploys in a European region, uses the paired European region for recovery, and does not place the data in a US region.",
    compare=table(
        "Region, zone, pair, sovereign",
        ["Term", "Scope", "Protects against", "Does not by itself"],
        [
            ["Availability zone", "Inside one region", "A datacenter or zone failure", "A whole-region disaster"],
            ["Region pair", "Two regions", "A regional disaster; staggered updates", "Guarantee every service fails over alone"],
            ["Sovereign region", "Isolated Azure", "Legal isolation requirements", "Replace ordinary region design"],
        ],
    ),
    traps=[
        "A region is not a single building. It is a geographic area of one or more datacenters.",
        "Region pairs are usually hundreds of miles apart, not next door.",
        "Sovereign regions are not ordinary regions with a different name. They are isolated instances.",
    ],
    remember=[
        "You usually pick a region when you deploy.",
        "Pairs help recovery and staggered updates; you may still configure failover.",
        "Sovereign regions exist for compliance isolation.",
    ],
    sources=[U_PHYS, AZ_CORE, PHYS],
    diagram="azure-hierarchy",
))

A(L(
    "availability-zones", "Describe availability zones", "Separate datacenters inside one region", "architecture",
    explain=[
        "Availability zones are physically separate datacenters, or groups of datacenters, inside an Azure region. Each zone has independent power, cooling, and networking, and zones are connected by high-speed private fibre. A zone is an isolation boundary: if one zone fails, the others can continue.",
        "Learn states that availability-zone-enabled regions have a minimum of three separate zones. Not every Azure region supports availability zones.",
        "Services use zones in different ways. Zonal services are pinned to a zone you choose, such as many virtual machines and managed disks. Zone-redundant services are replicated by the platform across zones, such as zone-redundant storage. Some non-regional services are resilient to zone and even region failures.",
        "Spreading a workload across zones costs more than a single copy, because you run more resources and may pay for data transfer between zones. Zones also do not replace region pairs: a large event can still affect a whole region.",
    ],
    why="Zone questions test whether you know zones are inside a region, physically separate, and used for high availability rather than for choosing a country.",
    terms=[
        ("Availability zone", "A physically separate location inside a region, with independent power, cooling, and network."),
        ("Zonal service", "You pin the resource to one zone."),
        ("Zone-redundant service", "The platform replicates across zones."),
    ],
    relate=[
        "Availability sets are a different, older VM isolation tool inside a datacenter. Zones are stronger isolation.",
        "Zone-redundant storage (ZRS) is the storage form of this idea.",
    ],
    example="A payment API runs virtual machines in zone 1 and zone 2 of the same region, behind a load balancer. A cooling failure in zone 1 does not take both copies down.",
    compare=table(
        "Availability set and availability zone",
        ["", "Availability set", "Availability zone"],
        [
            ["Isolation", "Fault and update domains inside a datacenter", "Physically separate locations in a region"],
            ["Typical use", "Protect VMs from rack or host maintenance", "Protect from a datacenter-level failure"],
            ["Region requirement", "Available with VMs", "Only in zone-enabled regions"],
        ],
    ),
    traps=[
        "Zones are not regions. Two zones share a region and a low-latency network.",
        "Not every region has zones.",
        "Putting one VM in one zone does not make that VM zone-redundant.",
    ],
    remember=[
        "Zones: physically separate datacenters in one region.",
        "Zone-enabled regions have at least three zones.",
        "Use zones for HA; use pairs for regional disaster recovery.",
    ],
    sources=[U_PHYS, PHYS],
))

A(L(
    "datacenters", "Describe Azure datacenters", "The buildings you never log into", "architecture",
    explain=[
        "Azure datacenters are facilities with racks of servers, dedicated power, cooling, and networking. They look like a large on-premises datacenter, but you do not interact with a named building. Azure groups datacenters into regions and availability zones and places your resources for you.",
        "Physical security, power, cooling, and host hardware are Microsoft's responsibility in the shared responsibility model. Your responsibility starts at the service you consume: the guest OS on a VM, or only the data and access on a SaaS product.",
        "Because you do not choose a datacenter ID, design conversations use region, zone, and redundancy instead. Asking 'which rack?' is an on-premises question.",
    ],
    why="The study guide lists datacenters separately so you can place them under regions and zones, and so you remember that physical facilities stay with the provider.",
    terms=[
        ("Datacenter", "A physical facility of servers, power, cooling, and network."),
        ("Host", "A physical server that runs customer virtual machines."),
    ],
    relate=[
        "Many datacenters make a region. Separate datacenters make zones.",
        "Shared responsibility: physical hosts stay with Microsoft.",
    ],
    example="After a disk fails in an Azure host, the customer does not open a ticket to replace that disk. Microsoft operates the host. The customer still restores application data if their own design did not keep a redundant copy.",
    traps=[
        "You cannot pick 'Datacenter 7' in the portal for a normal deployment.",
        "A datacenter failure is what availability zones are designed to isolate.",
    ],
    remember=[
        "Datacenters are the physical plant.",
        "You design with regions and zones, not building names.",
        "Physical facilities are Microsoft's responsibility.",
    ],
    sources=[U_PHYS, AZ_CORE],
))

A(L(
    "resources-rgs", "Describe Azure resources and resource groups", "The things you create, and the folders that hold them", "architecture",
    explain=[
        "A resource is a manageable item in Azure: a virtual machine, a storage account, a virtual network, a database, and so on. You create, configure, and delete resources.",
        "A resource group is a logical container for resources. It is a convenience and a management boundary: you can apply access, policy, locks, and tags at the group, and you can delete a group to delete the resources inside it. A resource group has a region for its metadata, but the resources inside can live in different regions.",
        "Every resource belongs to exactly one resource group. You can move many resource types between groups. Group by lifecycle: resources that are deployed, updated, and deleted together belong together. A shared network used by many apps may deserve its own group.",
        "Deleting a resource group is destructive. Locks exist to make accidental deletion harder.",
    ],
    why="Almost every Azure task starts with 'create a resource in a resource group'. Later tools — RBAC, Policy, locks, tags — often target the group.",
    terms=[
        ("Resource", "A manageable Azure item, such as a VM or storage account."),
        ("Resource group", "A logical container and management boundary for resources."),
        ("Lifecycle", "The period during which resources are created, used, and retired together."),
    ],
    relate=[
        "Resource groups sit inside subscriptions. Subscriptions sit inside management groups.",
        "ARM is the management layer that receives every create or delete request.",
    ],
    example="A project team puts the web app, its database, and its storage in rg-booking-prod. When the project ends, they delete that group. The shared hub virtual network lives in rg-network-shared so it is not deleted with the project.",
    compare=table(
        "Resource and resource group",
        ["", "Resource", "Resource group"],
        [
            ["What it is", "The actual service instance", "A container"],
            ["Example", "A storage account", "rg-booking-prod"],
            ["Delete effect", "That item is gone", "Resources in the group are deleted"],
        ],
    ),
    traps=[
        "A resource group is not a virtual network and not a subscription.",
        "Resources in one group can be in different regions.",
        "A resource cannot live in two groups at once.",
    ],
    remember=[
        "Resources are the things; groups hold them.",
        "Group by lifecycle.",
        "Deleting a group deletes its resources.",
    ],
    sources=[U_MGMT, AZ_CORE],
    diagram="azure-hierarchy",
))

A(L(
    "subscriptions", "Describe subscriptions", "The billing and access boundary", "architecture",
    explain=[
        "An Azure subscription is a billing and access boundary. It holds resource groups and resources, and it is associated with an Azure account and a Microsoft Entra tenant.",
        "Organisations use more than one subscription to separate environments, departments, or billing. For example, production and development can sit in different subscriptions so a spending limit or a permission mistake in development does not automatically apply to production.",
        "Subscriptions have limits and quotas. Those numbers change; do not memorise them. If you hit a quota, you request an increase or redesign.",
        "A subscription trusts one Entra tenant for identity. Access to the subscription is granted with Azure RBAC.",
    ],
    why="Questions distinguish subscription (billing and access) from resource group (lifecycle container) and management group (governance across subscriptions).",
    terms=[
        ("Subscription", "Billing, quota, and access boundary that contains resource groups."),
        ("Quota", "A limit on how many resources of a type you can create."),
        ("Tenant", "The Entra ID directory that identities belong to."),
    ],
    relate=[
        "Management groups sit above subscriptions.",
        "Cost Management can scope a budget to a subscription.",
    ],
    example="A company gives the data team its own subscription with a monthly budget. The web team has another subscription. Both trust the same Entra tenant, so staff sign in with the same work accounts.",
    traps=[
        "A subscription is not a resource group.",
        "Creating a second subscription does not create a second Entra tenant.",
        "Quotas are not SLAs.",
    ],
    remember=[
        "Subscription: billing, quota, and a major access boundary.",
        "Use separate subscriptions to isolate environments or teams.",
        "Identity comes from the Entra tenant.",
    ],
    sources=[U_MGMT, AZ_CORE],
    diagram="azure-hierarchy",
))

A(L(
    "management-groups", "Describe management groups", "Governance above subscriptions", "architecture",
    explain=[
        "Management groups sit above subscriptions. You use them to apply governance — Azure Policy and access — to many subscriptions at once.",
        "A directory can have a hierarchy of management groups. A subscription belongs to one management group. Policy assigned at a management group is inherited by the subscriptions and resources below it.",
        "Management groups are for organisation-wide rules: allowed regions, required tags, or a ban on public IP addresses. They are not a place to deploy a virtual machine.",
        "The root of the hierarchy is the tenant root management group. Learn's management-groups documentation describes this tree.",
    ],
    why="If a scenario says 'apply the same policy to 30 subscriptions', the answer is a management group, not 30 copies of the policy on each resource group.",
    terms=[
        ("Management group", "A governance container above subscriptions."),
        ("Inheritance", "A setting applied at a parent scope that applies to children."),
        ("Scope", "The level a policy or role is assigned: management group, subscription, resource group, or resource."),
    ],
    relate=[
        "Hierarchy lesson: management group → subscription → resource group → resource.",
        "Azure Policy is the usual tool assigned at this scope.",
    ],
    example="A bank creates management groups for Production and Sandbox. A policy that denies public storage is assigned to Production only. Sandbox subscriptions stay flexible.",
    traps=[
        "Management groups do not replace subscriptions for billing.",
        "A VM is not created 'in' a management group.",
        "Inheritance means a child cannot ignore a parent deny without a proper exemption design.",
    ],
    remember=[
        "Management groups govern many subscriptions.",
        "Policy and access inherit downward.",
        "They are not deployment containers for VMs.",
    ],
    sources=[U_MGMT, MGDOC],
    diagram="azure-hierarchy",
))

A(L(
    "hierarchy", "Describe the hierarchy of resource groups, subscriptions, and management groups",
    "The Azure management tree", "architecture",
    explain=[
        "Azure management is a tree. From the top: management groups, then subscriptions, then resource groups, then resources. Settings applied at a higher scope can inherit to everything below.",
        "Each level has a job. Management groups organise governance. Subscriptions organise billing, quotas, and broad access. Resource groups organise lifecycle. Resources are the services themselves.",
        "When you assign RBAC or Policy, you choose a scope. A reader role on a resource group can see the resources in that group. The same role on a management group can see much more. Least privilege means choosing the smallest scope that still lets the person work.",
        "Microsoft Entra ID sits beside this tree. It is the identity system. The management tree is about Azure resources. You need both: Entra says who you are; RBAC on a scope says what you may do.",
    ],
    why="Hierarchy questions are solved by drawing the tree and asking which level matches the scenario's blast radius.",
    terms=[
        ("Scope", "Where a permission or policy is applied."),
        ("Inheritance", "Child scopes receive parent assignments."),
        ("Least privilege", "Grant only the access needed, at the smallest useful scope."),
    ],
    relate=[
        "Entra ID vs RBAC vs Policy: identity, permission, and resource rules.",
        "Locks can be applied at subscription, group, or resource scope.",
    ],
    example="An auditor needs to read every production resource. Assign Reader at the Production management group, not on 400 individual VMs. A developer who only deploys one app gets Contributor on that app's resource group.",
    compare=table(
        "Levels of the tree",
        ["Level", "Main job", "Typical assignment"],
        [
            ["Management group", "Govern many subscriptions", "Organisation Policy"],
            ["Subscription", "Billing, quota, environment boundary", "Budget, broad RBAC"],
            ["Resource group", "Lifecycle of one solution", "Team Contributor"],
            ["Resource", "The service instance", "A single-resource role"],
        ],
    ),
    traps=[
        "Resource groups do not contain subscriptions. The order is the other way around.",
        "Entra ID is not a fifth level under resource groups.",
        "Inheritance is powerful; a wide assignment is a wide blast radius.",
    ],
    remember=[
        "Management group → subscription → resource group → resource.",
        "Each level has a different job.",
        "Assign roles and policies at the smallest sensible scope.",
    ],
    sources=[U_MGMT, AZ_CORE, MGDOC],
    diagram="azure-hierarchy",
))

A(L(
    "compare-compute", "Compare compute types, including containers, virtual machines, and functions",
    "VMs, containers, and functions", "architecture",
    explain=[
        "Azure compute is the processing power that runs workloads. The study guide asks you to compare virtual machines, containers, and functions.",
        "A virtual machine is IaaS. You choose the OS and manage it. VMs fit custom software, lift-and-shift, and full control.",
        "A container packages an application with its dependencies so it runs the same way in different places. Containers start faster than VMs and share the host OS kernel. Azure offers several container hosts, including Azure Container Instances for simple runs, Azure Kubernetes Service for orchestrated clusters, and Azure Container Apps for managed container apps. Fundamentals study needs the idea of containers versus VMs, not every orchestrator setting.",
        "Azure Functions are event-driven serverless compute. You write a function, an event triggers it, and you do not manage the server. Functions fit short, spiky work.",
        "Choose by control, startup time, and operations. More control means more management.",
    ],
    why="Compute comparison questions describe a workload and expect the lightest service that still meets the control requirement.",
    terms=[
        ("Virtual machine", "A full guest computer you manage."),
        ("Container", "An isolated app package that shares the host kernel."),
        ("Function", "Event-driven code run by the platform."),
        ("Orchestrator", "A system such as Kubernetes that schedules many containers."),
    ],
    relate=[
        "This comparison sits on top of IaaS / PaaS / serverless.",
        "Application hosting options add web apps to the same decision.",
    ],
    example="A team must run a vendor agent that installs kernel drivers: VM. The same team packages its own API as a container so test and production match. Thumbnail creation on each upload becomes a function.",
    compare=table(
        "Compute types",
        ["Type", "You manage", "Starts", "Best fit"],
        [
            ["Virtual machine", "OS and above", "Slowest of the three", "Custom OS, lift and shift"],
            ["Container", "The image; host depends on the service", "Faster than a VM", "Portable apps, microservices"],
            ["Function", "The code", "On an event", "Short, spiky, event-driven work"],
        ],
    ),
    traps=[
        "Containers are not 'small VMs' in the exam sense. They share the host kernel and do not include a full guest OS.",
        "Functions are not the best home for a process that must run all day with a custom OS.",
        "Kubernetes is a way to run containers, not a fourth unrelated compute family on the study guide bullet.",
    ],
    remember=[
        "VM: most control.",
        "Container: portable app package.",
        "Function: event-driven serverless.",
    ],
    sources=[U_VM, U_CONTAINERS, U_FUNCTIONS, AZ_COMPUTE],
))

A(L(
    "vm-options", "Describe virtual machine options, including Azure virtual machines, Azure Virtual Machine Scale Sets, availability sets, and Azure Virtual Desktop",
    "VM building blocks and desktop options", "architecture",
    explain=[
        "An Azure virtual machine is a single guest computer. You choose an image, a size, disks, and a network. One VM is simple and is also a single point of failure.",
        "An availability set groups VMs across fault domains and update domains inside a datacenter. If a rack fails or a host is updated, not every VM in the set should go down together. Availability sets are about planned maintenance and local hardware faults.",
        "A virtual machine scale set creates and manages a group of identical VMs from one model. Scale sets support autoscaling and can spread instances across zones. They fit stateless web or batch tiers that need many copies.",
        "Azure Virtual Desktop delivers Windows desktops and apps from Azure. Users connect from many devices. It is a desktop service, not a way to host a public website.",
    ],
    why="The four names are easy to mix. Match the scenario: one server, many identical servers, survive rack maintenance, or give people a desktop.",
    terms=[
        ("Availability set", "VMs spread across fault and update domains in a datacenter."),
        ("Fault domain", "A group of hardware that shares a power or network failure risk."),
        ("Update domain", "A group that can be rebooted together during maintenance."),
        ("Scale set", "A managed group of identical VMs that can autoscale."),
        ("Azure Virtual Desktop", "Hosted Windows desktops and apps."),
    ],
    relate=[
        "Availability zones are stronger isolation than availability sets.",
        "VM resources — disks, NICs, networks — are the next objective.",
    ],
    example="A public API needs six identical web servers that grow at lunchtime: a scale set. A pair of domain controllers that must not reboot together: an availability set. Contractors who need a Windows desktop from home: Azure Virtual Desktop.",
    compare=table(
        "VM options",
        ["Option", "What it is", "Use when"],
        [
            ["Virtual machine", "One guest", "A single server role"],
            ["Availability set", "Spread VMs across fault/update domains", "Protect a few VMs from rack faults and host updates"],
            ["Scale set", "Many identical VMs, autoscale", "A tier that must grow and shrink"],
            ["Azure Virtual Desktop", "Hosted desktops", "Users need a Windows desktop, not a server"],
        ],
    ),
    traps=[
        "A scale set is not a backup of one VM. It is many instances of one model.",
        "An availability set is not a region pair.",
        "Azure Virtual Desktop is not Azure Virtual Machines with a different icon only; it is a desktop delivery service.",
    ],
    remember=[
        "VM: one machine. Scale set: many identical machines.",
        "Availability set: fault and update domains.",
        "Virtual Desktop: desktops for people.",
    ],
    sources=[U_VM, U_AVD, AZ_COMPUTE],
))

A(L(
    "vm-resources", "Describe the resources required for virtual machines", "What a VM needs before it can run", "architecture",
    explain=[
        "A virtual machine is not only a CPU size. Learn lists the supporting resources: a size (CPU and memory), disks, a virtual network and subnet, a network interface, and usually a public IP if the VM must be reachable from the internet. A network security group filters traffic.",
        "The OS disk holds the guest operating system. Data disks hold application data. Disks are durable storage resources; they can outlive a stopped VM depending on how you delete things.",
        "The network interface connects the VM to a subnet. Without a virtual network, the VM has nowhere to send packets. Private designs omit the public IP and use a bastion, VPN, or private path instead.",
        "You also choose an image, such as a Windows Server or Linux distribution, and authentication, such as an SSH key or a password. Fundamentals questions usually focus on network, disk, and size.",
    ],
    why="A 'what do you need to create a VM' question is answered by listing compute, storage, and network pieces, not by naming Azure Advisor.",
    terms=[
        ("VM size", "The CPU, memory, and related capacity of the VM."),
        ("OS disk", "The disk that holds the guest operating system."),
        ("Network interface", "The VM's connection to a subnet."),
        ("Network security group", "Allow and deny rules for traffic to a subnet or NIC."),
    ],
    relate=[
        "Virtual networks and NSGs are expanded in the networking objective.",
        "Managed disks are an Azure Storage service used by VMs.",
    ],
    example="To host a small internal wiki, a team creates a Linux VM, an OS disk, a NIC on a private subnet, and an NSG that allows SSH only from the admin jump host. They do not attach a public IP.",
    compare=table(
        "VM pieces",
        ["Piece", "Job"],
        [
            ["Size and image", "How big the guest is, and which OS it starts from"],
            ["Disks", "OS and data storage"],
            ["VNet, subnet, NIC", "Private network attachment"],
            ["Public IP (optional)", "Internet reachability"],
            ["NSG", "Traffic filter"],
        ],
    ),
    traps=[
        "A VM without a NIC and subnet is not a working networked server.",
        "A public IP is not required for every VM.",
        "Stopping a VM is not the same as deleting its disks.",
    ],
    remember=[
        "A VM needs size, disks, and a network attachment.",
        "NSGs filter traffic.",
        "Public IP only if the design needs internet reachability.",
    ],
    sources=[U_VM, AZ_COMPUTE, NSG],
))

A(L(
    "app-hosting", "Describe application hosting options, including web apps, containers, and virtual machines",
    "Where an application can live", "architecture",
    explain=[
        "Azure can host an application on a virtual machine, in containers, or on a platform web app such as Azure App Service. The study guide groups these as application hosting options.",
        "A VM gives full control and full patching duty. Use it when the app needs a specific OS configuration.",
        "Containers package the app and its libraries. You can run them on Container Instances, Container Apps, AKS, or even on your own VMs. The hosting choice decides how much of the cluster you manage.",
        "A web app on App Service is PaaS. You deploy code or a container, and Azure runs the web host. It fits HTTP applications that do not need OS access.",
        "The decision is the same as IaaS versus PaaS, applied to hosting: control versus operational load.",
    ],
    why="Hosting questions describe an app and a team. Match control needs and operations capacity.",
    terms=[
        ("App Service / web app", "PaaS hosting for web applications and APIs."),
        ("Container host", "A service that runs container images."),
    ],
    relate=[
        "Compute types compare VM, container, and function. Hosting adds the web-app platform.",
        "Functions remain the event-driven option when the work is not a long-running site.",
    ],
    example="A marketing site written in a standard web framework goes to App Service. A vendor product that needs a custom Windows service goes to a VM. A set of independently deployed APIs goes to containers.",
    compare=table(
        "Hosting options",
        ["Option", "Control", "Operations", "Fit"],
        [
            ["Virtual machine", "Highest", "Highest", "Custom OS needs"],
            ["Containers", "High for the image", "Depends on the host service", "Portable services"],
            ["Web app", "App settings and code", "Lowest of the three", "Standard web apps and APIs"],
        ],
    ),
    traps=[
        "App Service is not a VM you log into to install drivers.",
        "Choosing containers does not by itself choose AKS. Several Azure services run containers.",
        "A web app still needs identity, networking, and deployment hygiene.",
    ],
    remember=[
        "VM for OS control.",
        "Containers for packaged apps.",
        "Web apps for PaaS HTTP hosting.",
    ],
    sources=[U_HOSTING, U_CONTAINERS, AZ_COMPUTE],
))

A(L(
    "virtual-networking", "Describe virtual networking, including the purpose of Azure virtual networks, subnets, peering, Azure DNS, Azure VPN Gateway, and ExpressRoute",
    "Private networks and how they connect", "architecture",
    explain=[
        "An Azure virtual network (VNet) is your private network in Azure. Resources such as VMs and some platform services attach to it and receive private IP addresses. A VNet is scoped to a region and a subscription.",
        "A subnet is a range of addresses inside a VNet. You split tiers — web, app, data — into subnets so you can apply different routes and network security groups.",
        "VNet peering connects two virtual networks so resources can talk over private addresses. Peered VNets can be in the same region or, with global peering, in different regions. Peering is not a VPN over the public internet.",
        "Azure DNS hosts DNS domains and answers name queries. You can host public DNS or use private DNS inside VNets so names resolve to private addresses.",
        "A VPN gateway connects an on-premises network to a VNet over an encrypted tunnel across the public internet. ExpressRoute is a private connection through a connectivity provider, and it does not travel over the public internet. ExpressRoute is chosen when you need a private, more predictable path. VPN is chosen when you need an encrypted tunnel and can use the internet.",
        "Network security groups filter traffic with allow and deny rules. Azure Firewall is a managed, stateful firewall service for central traffic control. An NSG is a distributed filter on a subnet or NIC; Azure Firewall is a shared firewall you route traffic through. They solve different jobs and are often used together.",
    ],
    why="Networking questions name one of these pieces and ask for its purpose. The VPN versus ExpressRoute contrast is especially common.",
    terms=[
        ("VNet", "A private network in Azure."),
        ("Subnet", "A slice of a VNet address space."),
        ("Peering", "Private connectivity between two VNets."),
        ("VPN gateway", "Encrypted tunnel, usually over the internet."),
        ("ExpressRoute", "Private circuit that does not use the public internet."),
        ("NSG", "Subnet or NIC traffic filter."),
        ("Azure Firewall", "Managed central firewall service."),
    ],
    relate=[
        "Public and private endpoints, the next objective, decide how a platform service is reached.",
        "Hybrid cloud often uses VPN or ExpressRoute as the join.",
    ],
    example="A factory connects to Azure with ExpressRoute because the control system must not depend on the public internet. Administrators still use a point-to-site VPN when they travel. Inside Azure, the app VNet is peered to a hub VNet that holds shared DNS and a firewall.",
    compare=table(
        "Ways to connect",
        ["Tool", "Path", "Typical use"],
        [
            ["VNet peering", "Azure private network", "Join two VNets"],
            ["VPN gateway", "Encrypted, usually over the internet", "Connect on-premises or a laptop"],
            ["ExpressRoute", "Private provider circuit", "Private, dedicated hybrid connection"],
            ["NSG", "Filter on subnet or NIC", "Allow or deny ports"],
            ["Azure Firewall", "Central routed firewall", "Organisation-wide traffic control"],
        ],
    ),
    traps=[
        "ExpressRoute is not encrypted by default just because it is private. Read the current ExpressRoute docs if a design needs encryption; do not invent a guarantee.",
        "Peering is not transitive by default: if A peers with B and B peers with C, A does not automatically reach C.",
        "An NSG is not Azure Firewall, and neither replaces identity controls.",
    ],
    remember=[
        "VNet and subnet: private address space.",
        "Peering joins VNets. VPN and ExpressRoute join on-premises.",
        "VPN uses an encrypted tunnel; ExpressRoute uses a private circuit.",
        "NSG filters; Azure Firewall centralises.",
    ],
    sources=[U_VNET, U_VPN, U_ER, U_DNS, AZ_NET, VNETDOC, NSG, FW],
))

A(L(
    "endpoints", "Define public and private endpoints", "How a service is reached", "architecture",
    explain=[
        "A public endpoint is reachable from the internet, using a public IP address or a public service hostname. Many Azure platform services offer a public endpoint by default, which you can restrict with firewalls or disable.",
        "A private endpoint gives a platform service a private IP address on your virtual network. Traffic from the VNet to that service stays on the Microsoft network and does not need a public path. Private Link is the technology behind private endpoints.",
        "Private endpoints are used when a database or storage account must not be exposed to the internet, even with a strong password. Public endpoints remain useful for services that must be reached by users on the internet.",
        "A service can have both, or you can disable public access after private access works. DNS must resolve the service name to the private address, or clients will still try the public path.",
    ],
    why="Endpoint questions test whether you know that 'private' means a VNet IP, not merely a password on a public URL.",
    terms=[
        ("Public endpoint", "An internet-reachable address or hostname."),
        ("Private endpoint", "A private IP on your VNet for a platform service."),
        ("Private Link", "The Azure capability that provides private endpoints."),
    ],
    relate=[
        "VNets and private DNS make private endpoints usable.",
        "Zero Trust designs prefer private paths for internal data services.",
    ],
    example="A payroll database uses a private endpoint on the app subnet. The public endpoint is disabled. The web app, on the same VNet, connects by name. A laptop on the internet cannot open the database port.",
    compare=table(
        "Public and private endpoints",
        ["", "Public endpoint", "Private endpoint"],
        [
            ["Address", "Public", "Private IP on your VNet"],
            ["Internet exposure", "Possible", "Not on the public internet"],
            ["Typical use", "Public websites and APIs", "Internal data services"],
        ],
    ),
    traps=[
        "A public endpoint with a firewall is still a public endpoint.",
        "A private endpoint does not replace authentication.",
        "Without correct DNS, clients may still resolve the public name.",
    ],
    remember=[
        "Public: internet-reachable.",
        "Private: a VNet IP for a platform service.",
        "Disable public access when the design requires it, and fix DNS.",
    ],
    sources=[U_VNET, AZ_NET, VNETDOC],
))

A(L(
    "storage-services", "Compare Azure Storage services", "Blobs, files, queues, tables, and disks", "architecture",
    explain=[
        "Azure Storage is a family of services for different data shapes. Fundamentals study expects you to compare them, not to configure every option.",
        "Blob storage holds unstructured objects: images, backups, logs, and documents. Block blobs are the usual choice for files. There are also append and page blob types for specialised patterns.",
        "Azure Files provides managed file shares that can be mounted with SMB or NFS, useful when several machines need a shared folder.",
        "Queue storage holds messages so one component can hand work to another asynchronously.",
        "Table storage holds schemaless key-attribute rows for simple NoSQL data. It is not a relational database.",
        "Managed disks are the durable disks attached to virtual machines. They are part of the storage family even though you rarely browse them like a file share.",
    ],
    why="Storage comparison questions describe the data: a photo, a shared folder, a work queue, a simple lookup table, or a VM disk.",
    terms=[
        ("Blob", "An unstructured object."),
        ("File share", "A managed folder mountable by machines."),
        ("Queue", "A message buffer between components."),
        ("Table", "Schemaless NoSQL rows."),
        ("Managed disk", "A VM disk managed by Azure."),
    ],
    relate=[
        "Storage accounts, tiers, and redundancy apply mainly to the account-based services.",
        "AzCopy and Storage Explorer move data into these services.",
    ],
    example="A media site stores videos as blobs, lets editors drop files on an Azure Files share, and puts 'transcode this video' messages on a queue. The transcode VMs boot from managed disks.",
    compare=table(
        "Storage services",
        ["Service", "Data shape", "Example"],
        [
            ["Blob", "Objects", "Images, backups, data-lake files"],
            ["Files", "Shared folders", "Lift-and-shift file share"],
            ["Queue", "Messages", "Work items between services"],
            ["Table", "Key-attribute rows", "Simple device metadata"],
            ["Disks", "VM disks", "OS and data disks"],
        ],
    ),
    traps=[
        "Table storage is not Azure SQL.",
        "A queue is not a file share.",
        "Blob storage is not a mounted drive unless you add a file service or a special mount tool.",
    ],
    remember=[
        "Blob: objects. Files: shares. Queue: messages. Table: simple NoSQL. Disks: VMs.",
    ],
    sources=[U_STORSVC, AZ_STORAGE],
))

A(L(
    "storage-tiers", "Describe storage tiers", "Hot, cool, cold, and archive", "architecture",
    explain=[
        "Blob storage offers access tiers that trade storage price against access price and retrieval time. Learn documents hot, cool, cold, and archive tiers. Exact prices change; learn the trade-off, then check the current pricing page.",
        "Hot is for data you read often. Storage costs more; access costs less.",
        "Cool and cold are for data you keep and read less often. Storage costs less; access costs more, and there are minimum retention periods. Cold is cooler than cool: cheaper to keep, more expensive to read.",
        "Archive is for rarely read data that can tolerate hours of retrieval. It is offline until you rehydrate the blob. Archive is not a backup product by itself; it is a tier.",
        "You can set a default tier on an account or change a blob's tier. Lifecycle rules can move blobs to cooler tiers as they age.",
    ],
    why="Tier questions describe access frequency and how quickly the data must be readable.",
    terms=[
        ("Hot", "Frequent access."),
        ("Cool / cold", "Infrequent access, with cooler meaning colder economics."),
        ("Archive", "Rare access; rehydrate before reading."),
        ("Rehydrate", "Move an archived blob back to an online tier."),
    ],
    relate=[
        "Tiers are about access pattern. Redundancy is about copies and failure.",
        "Lifecycle management automates tier changes.",
    ],
    example="A hospital keeps this month's images in hot, last year's images in cool, and decade-old images in archive for legal retention. A clinician who needs an archived image must wait for rehydration.",
    compare=table(
        "Access tiers",
        ["Tier", "Access pattern", "Read latency idea"],
        [
            ["Hot", "Often", "Immediate"],
            ["Cool", "Infrequent", "Immediate, higher access cost"],
            ["Cold", "Rare", "Immediate, higher access cost than cool"],
            ["Archive", "Very rare", "Hours, after rehydrate"],
        ],
    ),
    traps=[
        "Archive is not instantly readable.",
        "Cooler tiers are not always cheaper if you read the data constantly.",
        "Do not memorise prices or retention day counts unless you have just checked the current docs.",
    ],
    remember=[
        "Hot for frequent reads.",
        "Cool and cold for infrequent reads.",
        "Archive for rare reads that can wait.",
    ],
    sources=[U_ACCOUNTS, TIERS, AZ_STORAGE],
))

A(L(
    "redundancy", "Describe redundancy options", "How many copies, and how far apart", "architecture",
    explain=[
        "Azure Storage keeps multiple copies of your data. Redundancy options decide whether those copies stay in one datacenter, spread across zones, or also copy to a second region.",
        "Locally redundant storage (LRS) keeps copies inside one datacenter. It is the cheapest and protects against a drive or rack failure, not against a datacenter disaster.",
        "Zone-redundant storage (ZRS) copies across availability zones in one region. It protects against a zone failure.",
        "Geo-redundant storage (GRS) copies with LRS in the primary region and also replicates to a secondary region. Geo-zone-redundant storage (GZRS) uses ZRS in the primary region and replicates to a secondary region.",
        "Read-access geo options (RA-GRS and RA-GZRS) also let you read from the secondary region. Without read access, the secondary is for failover, not for everyday reads.",
        "Learn's redundancy page is the source of truth for which account types support which option. Do not invent support matrices from memory if a design depends on them.",
    ],
    why="Redundancy questions describe the failure you must survive: disk, datacenter, zone, or region.",
    terms=[
        ("LRS", "Copies in one datacenter."),
        ("ZRS", "Copies across zones in one region."),
        ("GRS", "LRS plus a copy in a second region."),
        ("GZRS", "ZRS plus a copy in a second region."),
        ("RA-", "Read access to the secondary region."),
    ],
    relate=[
        "Zones and region pairs are the physical ideas behind ZRS and GRS.",
        "Redundancy is not a backup history. It copies current data; it does not keep last Tuesday's version unless you also use backup or snapshots.",
    ],
    example="A public image store uses ZRS so a zone failure does not hide the images. A regulated archive uses GZRS so a regional disaster still leaves a copy in the paired region.",
    compare=table(
        "Redundancy options",
        ["Option", "Copies stay in", "Survives"],
        [
            ["LRS", "One datacenter", "Disk or rack failure"],
            ["ZRS", "Zones in one region", "A zone failure"],
            ["GRS", "Primary LRS + secondary region", "A regional disaster"],
            ["GZRS", "Primary ZRS + secondary region", "Zone failure and regional disaster"],
        ],
    ),
    traps=[
        "LRS does not protect against a datacenter fire.",
        "GRS is not the same as ZRS. GRS uses LRS in the primary region.",
        "Redundancy is not versioning or backup.",
    ],
    remember=[
        "LRS: one datacenter. ZRS: zones. GRS/GZRS: second region.",
        "RA- adds read access to the secondary.",
        "Redundancy copies current data; it is not a time machine.",
    ],
    sources=[U_REDUNDANCY, REDUN, AZ_STORAGE],
))

A(L(
    "storage-accounts", "Describe storage account options and storage types", "The account that holds the data services", "architecture",
    explain=[
        "A storage account is the Azure resource that gives you a unique namespace for blobs, files, queues, and tables. The account name becomes part of the public endpoint hostname.",
        "Account options include the performance tier (standard or premium), the redundancy option, and the default access tier for blobs. Premium accounts use faster media and support a narrower set of services and redundancy choices. Check the current docs before designing; do not invent which combinations exist.",
        "General-purpose v2 accounts are the usual recommendation on Learn for blobs, files, queues, and tables. Other account kinds exist for specialised workloads, such as premium block blobs or premium file shares.",
        "The account is also a security boundary: access keys, Microsoft Entra authorisation, firewalls, and private endpoints are configured on the account.",
    ],
    why="Account questions ask you to recognise that services live in an account, and that performance, redundancy, and access are account-level choices.",
    terms=[
        ("Storage account", "The resource and namespace for Azure Storage data services."),
        ("Standard / premium", "Performance tiers for an account."),
        ("General-purpose v2", "The common account kind for the main data services."),
    ],
    relate=[
        "Tiers and redundancy are chosen with the account and the blobs.",
        "Public and private endpoints apply to the account hostname.",
    ],
    example="A team creates one general-purpose v2 account for application blobs and queues, with ZRS, and a separate premium file account for a latency-sensitive share. Mixing everything in one account would force one redundancy and performance choice on both workloads.",
    traps=[
        "The storage account name must be unique in the public cloud namespace. Do not invent naming length rules from memory; check the current docs if you need them.",
        "Premium is not automatically geo-redundant.",
        "An account is not a resource group.",
    ],
    remember=[
        "The account is the namespace and security boundary.",
        "Choose performance, redundancy, and services together.",
        "General-purpose v2 is the usual starting point.",
    ],
    sources=[U_ACCOUNTS, AZ_STORAGE],
))

A(L(
    "moving-files", "Identify options for moving files, including AzCopy, Azure Storage Explorer, and Azure File Sync",
    "Getting files into and around Azure Storage", "architecture",
    explain=[
        "AzCopy is a command-line tool for copying blobs and files to, from, and between storage accounts. It suits scripts and large transfers.",
        "Azure Storage Explorer is a graphical desktop tool for browsing and transferring storage data. It suits people who want to see containers and shares without writing a script.",
        "Azure File Sync turns Windows Server into a cache of an Azure file share. Frequently used files stay on the server; the share in Azure is the cloud copy. It is a synchronisation tool, not a one-time migration wizard.",
        "These tools move files. They do not replace Azure Migrate, which assesses and migrates servers and workloads.",
    ],
    why="The study guide names these three tools. Match command line, GUI, and ongoing file-share sync.",
    terms=[
        ("AzCopy", "CLI copy tool for Azure Storage."),
        ("Storage Explorer", "Desktop GUI for Azure Storage."),
        ("Azure File Sync", "Sync Windows file servers with Azure Files."),
    ],
    relate=[
        "Migration options cover servers and offline disk shipping.",
        "Azure Files is the share that File Sync uses.",
    ],
    example="A media company uses AzCopy in a nightly script to upload finished videos. An editor uses Storage Explorer to grab one file. A branch office file server uses File Sync so local users keep a familiar drive letter.",
    compare=table(
        "File movement tools",
        ["Tool", "Interface", "Best for"],
        [
            ["AzCopy", "Command line", "Scripted or large copies"],
            ["Storage Explorer", "Desktop GUI", "Interactive browse and transfer"],
            ["Azure File Sync", "Windows Server sync", "Keep on-premises shares in step with Azure Files"],
        ],
    ),
    traps=[
        "File Sync is not AzCopy with a scheduler only; it is a cache and sync service.",
        "Storage Explorer is not the Azure portal, though both can upload files.",
        "These tools do not migrate a running VM. That is Azure Migrate.",
    ],
    remember=[
        "AzCopy: CLI. Storage Explorer: GUI. File Sync: Windows share sync.",
    ],
    sources=[U_FILEMOVE, AZ_STORAGE],
))

A(L(
    "migration", "Describe migration options, including Azure Migrate and Azure Data Box",
    "Moving workloads and large data sets", "architecture",
    explain=[
        "Azure Migrate is a hub of tools that discover, assess, and migrate servers, databases, and web apps to Azure. Assessment estimates readiness and sizing. Migration moves the workload. It is the usual answer when the scenario is 'move our datacenter servers'.",
        "Azure Data Box is a family of physical devices Microsoft ships to you. You copy large amounts of data onto the device and ship it back. Data Box is used when the network cannot move the data in a reasonable time, or when the site is offline.",
        "Online copy tools such as AzCopy still fit when the network is fast enough. Data Box is the offline path.",
        "Migration is a project: assess, choose a landing zone, move, then decommission. Fundamentals study asks you to recognise the tools, not to run a full migration plan.",
    ],
    why="If the scenario is servers, think Azure Migrate. If it is a huge offline dataset, think Data Box. If it is files over a good network, think AzCopy.",
    terms=[
        ("Azure Migrate", "Discover, assess, and migrate workloads to Azure."),
        ("Azure Data Box", "Physical devices for offline bulk data transfer."),
        ("Assessment", "A readiness and sizing report before you move."),
    ],
    relate=[
        "File movement tools handle files, not whole servers.",
        "Hybrid connectivity may be needed during a staged migration.",
    ],
    example="A museum must move 800 TB of scans from a site with a weak network. Data Box ships the scans. Separately, Azure Migrate assesses the museum's 12 Windows servers and migrates the ones that are ready.",
    compare=table(
        "Migration tools",
        ["Tool", "Moves", "When"],
        [
            ["Azure Migrate", "Servers, databases, web apps", "Datacenter or app migration"],
            ["Data Box", "Bulk data on a device", "Huge or offline transfers"],
            ["AzCopy", "Files and blobs over the network", "Online storage copies"],
        ],
    ),
    traps=[
        "Data Box is not a compute migration tool.",
        "Azure Migrate assessment is not the migration itself.",
        "Do not invent Data Box capacity numbers; check the current product page if a design needs them.",
    ],
    remember=[
        "Azure Migrate: assess and move workloads.",
        "Data Box: ship bulk data offline.",
        "AzCopy: online file copy.",
    ],
    sources=[U_MIGRATE, AZ_STORAGE],
))

A(L(
    "directory-services", "Describe directory services in Azure, including Microsoft Entra ID and Microsoft Entra Domain Services",
    "Cloud identity and managed domain services", "architecture",
    explain=[
        "Microsoft Entra ID is Microsoft's cloud identity and access service. It stores users, groups, and application identities, and it handles sign-in to Azure, Microsoft 365, and many other apps. The older name Azure Active Directory still appears in some portals and scripts; the current product name is Microsoft Entra ID.",
        "Entra ID is not a full replacement for every Windows Server Active Directory feature. It is a cloud identity platform with modern authentication, not a domain controller you join every legacy server to.",
        "Microsoft Entra Domain Services provides managed domain services such as domain join, Group Policy, and LDAP, without you deploying domain controllers. It is useful when a lift-and-shift app still needs those older protocols.",
        "On-premises Active Directory can synchronise with Entra ID so people use one work identity in both places. That hybrid identity design is common.",
    ],
    why="Directory questions fail when learners treat Entra ID, Domain Services, and on-premises AD as the same product.",
    terms=[
        ("Microsoft Entra ID", "Cloud identity and access service."),
        ("Tenant", "A dedicated Entra ID directory instance."),
        ("Entra Domain Services", "Managed domain join, LDAP, and Group Policy."),
        ("Active Directory Domain Services", "Traditional Windows domain controllers, often on-premises."),
    ],
    relate=[
        "Authentication methods sign users into Entra ID.",
        "RBAC uses Entra identities to grant Azure resource access.",
    ],
    example="Staff sign in to Azure and Microsoft 365 with Entra ID. A legacy app on a VM still needs LDAP, so the team uses Entra Domain Services instead of building two domain controllers.",
    compare=table(
        "Directory options",
        ["Service", "What it is", "Use when"],
        [
            ["Entra ID", "Cloud identity and SSO", "Modern apps, Azure, Microsoft 365"],
            ["Entra Domain Services", "Managed legacy domain protocols", "Apps need domain join or LDAP without managing DCs"],
            ["On-premises AD DS", "Domain controllers you run", "Existing Windows domain estate"],
        ],
    ),
    traps=[
        "Entra ID is not 'Active Directory in a VM'.",
        "Domain Services does not replace Entra ID for Azure portal sign-in.",
        "Use the current name Entra ID; recognise Azure AD as the former name.",
    ],
    remember=[
        "Entra ID: cloud identity.",
        "Domain Services: managed legacy domain features.",
        "They solve different problems.",
    ],
    sources=[U_ENTRA, ENTRADOC, AZ_IDENTITY],
))

A(L(
    "auth-methods", "Describe authentication methods in Azure, including single sign-on (SSO), multifactor authentication (MFA), and passwordless",
    "How people prove who they are", "architecture",
    explain=[
        "Authentication is proving identity. Azure and Entra ID support several methods that fundamentals study names: single sign-on, multifactor authentication, and passwordless.",
        "Single sign-on lets a user sign in once and reach many applications without typing the password again. The identity provider issues tokens that the apps trust.",
        "Multifactor authentication requires two or more proofs from different categories: something you know (password), something you have (phone or key), and something you are (biometric). MFA reduces the damage of a stolen password.",
        "Passwordless methods replace the password with a stronger proof, such as Windows Hello for Business, the Microsoft Authenticator app, or a FIDO2 security key. Passwordless is not 'no authentication'.",
        "These methods work together. A user can use passwordless sign-in, MFA, and SSO in one organisation.",
    ],
    why="Authentication questions test definitions. Authorisation — what you may do after sign-in — is RBAC, a later objective.",
    terms=[
        ("Authentication", "Proving who you are."),
        ("SSO", "One sign-in for many apps."),
        ("MFA", "Two or more different kinds of proof."),
        ("Passwordless", "Sign-in without a password, using another strong method."),
    ],
    relate=[
        "Conditional Access can require MFA when risk is high.",
        "External identities let people outside the tenant authenticate.",
    ],
    example="A nurse signs in once with a FIDO2 key (passwordless), satisfies MFA, and then opens the roster app and the mail app without another password (SSO).",
    compare=table(
        "Authentication methods",
        ["Method", "What it improves", "What it is not"],
        [
            ["SSO", "Fewer password prompts", "Not a second factor by itself"],
            ["MFA", "Stolen passwords are less useful", "Not the same as SSO"],
            ["Passwordless", "Removes the password secret", "Not anonymous access"],
        ],
    ),
    traps=[
        "SSO is not MFA.",
        "Two passwords are not MFA; the factors must be different kinds of proof.",
        "Passwordless still authenticates the user.",
    ],
    remember=[
        "SSO: one sign-in, many apps.",
        "MFA: two or more factor types.",
        "Passwordless: no password, still a strong proof.",
    ],
    sources=[U_AUTHN, AZ_IDENTITY],
))

A(L(
    "external-identities", "Describe external identities in Azure", "Guests, partners, and customers", "architecture",
    explain=[
        "External identities let people outside your organisation sign in to your apps and collaborate, without you creating a full employee account for each person.",
        "Business-to-business (B2B) collaboration invites partners or guests. They use their own work, school, or other identity, and they appear as guest users in your tenant. You can grant them access to a Teams team or an app.",
        "Customer identity scenarios (sometimes called B2C in older material) let customers sign in to a public app with a social or local account. Microsoft's current product naming for customer identity has evolved; if a design depends on a specific product name, check the current Entra External ID documentation rather than memorising a retired label.",
        "External users still need least-privilege access and Conditional Access. An invitation is not a reason to grant Contributor on the subscription.",
    ],
    why="External identity questions describe a partner or a customer, not an employee. The answer is an external identity feature, not a second on-premises domain.",
    terms=[
        ("Guest user", "An external person invited into your tenant."),
        ("B2B collaboration", "Partner access using the partner's own identity."),
        ("External ID", "Microsoft's current umbrella for external identity scenarios."),
    ],
    relate=[
        "Entra ID is still the directory that records the guest.",
        "Conditional Access can apply different rules to guests.",
    ],
    example="A supplier's engineer is invited as a B2B guest to one resource group. The engineer signs in with the supplier's own work account. When the contract ends, the guest is removed.",
    traps=[
        "A guest is not an employee with a mailbox you must create, unless you choose to.",
        "External identity is not anonymous access.",
        "Check current product names before quoting B2C as if nothing changed.",
    ],
    remember=[
        "External identities bring partners and customers in without employee accounts.",
        "Guests use their own identity.",
        "Still apply least privilege.",
    ],
    sources=[U_EXTID, AZ_IDENTITY],
))

A(L(
    "conditional-access", "Describe Microsoft Entra Conditional Access", "If-then rules for sign-in", "architecture",
    explain=[
        "Conditional Access is a policy engine in Entra ID. It looks at signals — user, group, app, device, location, risk — and then allows access, blocks it, or requires a control such as MFA or a compliant device.",
        "A typical policy is: if a user is outside the corporate network and opens the finance app, require MFA. Another is: block legacy authentication that cannot do MFA.",
        "Conditional Access is not a firewall and not Azure Policy. It decides whether a sign-in may proceed. Azure Policy decides whether a resource configuration is allowed.",
        "Policies need careful rollout. A poorly tested block rule can lock administrators out. Learn recommends planning break-glass accounts; follow current Microsoft guidance rather than inventing a procedure.",
    ],
    why="Conditional Access is the 'when must this user use MFA' tool. MFA is the factor; Conditional Access is the rule that demands it.",
    terms=[
        ("Conditional Access", "If-then policies that control sign-in."),
        ("Signal", "A fact used by the policy, such as location or device state."),
        ("Grant control", "A requirement such as MFA or a compliant device."),
    ],
    relate=[
        "Zero Trust uses Conditional Access as a policy enforcement point.",
        "MFA is often the control a policy requires.",
    ],
    example="Contractors may read a SharePoint site only from a managed device. Conditional Access checks the device signal and blocks unmanaged laptops, even if the password is correct.",
    compare=table(
        "Look-alike controls",
        ["Tool", "Question it answers"],
        [
            ["Conditional Access", "May this sign-in proceed, and under what conditions?"],
            ["MFA", "Can the user provide a second factor?"],
            ["RBAC", "After sign-in, what Azure actions are allowed?"],
            ["Azure Policy", "Is this resource configuration allowed?"],
        ],
    ),
    traps=[
        "Conditional Access does not replace RBAC.",
        "It is not Azure Policy.",
        "Requiring MFA for everyone is a policy choice, not the definition of Conditional Access.",
    ],
    remember=[
        "Conditional Access: signals in, allow/block/require out.",
        "It controls sign-in, not resource SKUs.",
        "Test policies before you enforce them.",
    ],
    sources=[U_CA, AZ_IDENTITY],
))

A(L(
    "rbac", "Describe Azure role-based access control (RBAC)", "Who may do what on Azure resources", "architecture",
    explain=[
        "Azure RBAC authorises actions on Azure resources. After Entra ID authenticates a user, group, or service principal, RBAC checks whether that identity has a role at a scope.",
        "A role assignment has three parts: a security principal (who), a role definition (what actions), and a scope (where). Built-in roles include Reader, Contributor, and Owner. Owner can also grant access; Contributor can manage resources but not grant access.",
        "RBAC is deny-by-default. If no role grants an action, the action is refused. Assign roles at the smallest scope that works.",
        "RBAC is not Azure Policy. RBAC controls people and apps. Policy controls resource properties, such as 'storage accounts must disable public access'. A user can have Contributor and still be blocked by Policy from creating a non-compliant resource.",
        "Entra roles, such as User Administrator, manage the directory. Azure RBAC roles manage Azure resources. They are different role systems.",
    ],
    why="RBAC versus Policy versus Entra ID is one of the most common AZ-900 traps.",
    terms=[
        ("Role assignment", "Principal + role + scope."),
        ("Reader", "Can view resources, not change them."),
        ("Contributor", "Can manage resources, cannot grant access."),
        ("Owner", "Can manage resources and grant access."),
        ("Scope", "Management group, subscription, resource group, or resource."),
    ],
    relate=[
        "Entra ID authenticates; RBAC authorises Azure actions.",
        "Locks stop delete or change even for people who have permission, unless they remove the lock.",
    ],
    example="A developer needs to deploy one app. Contributor on that resource group is enough. Reader on the subscription lets an auditor see everything without changing it. Neither role should be Owner unless the person must grant access.",
    compare=table(
        "Entra ID, RBAC, and Policy",
        ["Tool", "Job", "Example"],
        [
            ["Microsoft Entra ID", "Identity and sign-in", "Who is this user?"],
            ["Azure RBAC", "Permission on Azure resources", "May they delete this VM?"],
            ["Azure Policy", "Rules for resource configuration", "Must this storage account deny public access?"],
        ],
    ),
    traps=[
        "Contributor cannot grant RBAC roles.",
        "RBAC does not encrypt data.",
        "An Entra admin role is not automatically Owner on every subscription.",
    ],
    remember=[
        "RBAC: who can do what, at which scope.",
        "Reader, Contributor, Owner are the usual built-in roles.",
        "Policy is about resources, not about people.",
    ],
    sources=[U_RBAC, RBACDOC, AZ_IDENTITY],
))

A(L(
    "zero-trust", "Describe the concept of Zero Trust", "Never trust, always verify", "architecture",
    explain=[
        "Zero Trust is a security model that assumes breach. It does not trust a request just because it came from inside the corporate network.",
        "Microsoft describes three principles: verify explicitly, use least privilege, and assume breach. Every request is authenticated and authorised. Access is limited and time-bound where possible. Defences assume an attacker may already be inside, so you segment, encrypt, and monitor.",
        "Zero Trust applies to identities, devices, applications, data, infrastructure, and networks. Conditional Access, MFA, device compliance, and private endpoints are practical tools that support the model.",
        "Zero Trust is not a single Azure product you switch on. It is a design approach.",
    ],
    why="Zero Trust questions test the principles, not a SKU name.",
    terms=[
        ("Zero Trust", "A model that verifies every request and assumes breach."),
        ("Verify explicitly", "Authenticate and authorise with all available signals."),
        ("Least privilege", "Grant the minimum access needed."),
        ("Assume breach", "Design as if an attacker may already be present."),
    ],
    relate=[
        "Defense-in-depth is the layered-controls idea that Zero Trust uses.",
        "Conditional Access is a common enforcement tool.",
    ],
    example="A laptop on the office Wi-Fi still must satisfy MFA and device compliance before it opens payroll. Being 'inside the building' is not enough.",
    compare=table(
        "Castle-and-moat and Zero Trust",
        ["", "Castle-and-moat", "Zero Trust"],
        [
            ["Trust", "Inside the network is trusted", "No implicit trust from location"],
            ["Focus", "Perimeter firewall", "Identity, device, app, and data on every request"],
        ],
    ),
    traps=[
        "Zero Trust does not mean 'trust nobody and block all work'. It means verify every request.",
        "A VPN alone is not Zero Trust.",
        "Zero Trust is not Microsoft Defender for Cloud.",
    ],
    remember=[
        "Verify explicitly, least privilege, assume breach.",
        "Location is not trust.",
        "Zero Trust is a model, not one product.",
    ],
    sources=[U_ZT, ZTDOC, AZ_IDENTITY],
))

A(L(
    "defense-in-depth", "Describe the purpose of the defense-in-depth model", "Layers, so one failure is not enough", "architecture",
    explain=[
        "Defense-in-depth uses layered controls so that if one layer fails, another still protects the asset. Learn describes layers such as physical security, identity and access, perimeter, network, compute, application, and data.",
        "The purpose is to slow an attacker and to avoid a single point of failure. A stolen password should still meet MFA. A request that passes MFA should still meet RBAC. Data should still be encrypted.",
        "Physical security is Microsoft's layer in Azure datacenters. The other layers are shared or yours, depending on the service type.",
        "Defense-in-depth and Zero Trust work together. Layers provide the controls; Zero Trust decides that every request must pass the relevant controls.",
    ],
    why="The purpose question is 'why layers?' The answer is resilience against a single failed control, not a product list.",
    terms=[
        ("Defense-in-depth", "Layered security controls around an asset."),
        ("Layer", "One class of control, such as identity or network."),
    ],
    relate=[
        "NSGs, firewalls, identity, and encryption are layers.",
        "Defender for Cloud watches several layers for threats and posture.",
    ],
    example="A storage account uses a private endpoint (network), Entra authorisation (identity), encryption (data), and Defender alerts (monitoring). An attacker who finds the hostname still faces the other layers.",
    compare=table(
        "Example layers",
        ["Layer", "Example control"],
        [
            ["Physical", "Datacenter access controls (provider)"],
            ["Identity", "MFA and Conditional Access"],
            ["Network", "NSG, firewall, private endpoint"],
            ["Application", "Secure coding, input checks"],
            ["Data", "Encryption, least-privilege access"],
        ],
    ),
    traps=[
        "Defense-in-depth is not 'buy more products'. Unused layers do not help.",
        "It is not the same as high availability, though both use redundancy of a kind.",
        "One strong firewall is not defense-in-depth.",
    ],
    remember=[
        "Layers so one failure is not enough.",
        "Identity, network, compute, app, and data all matter.",
        "Physical security of Azure datacenters is Microsoft's layer.",
    ],
    sources=[U_DID, AZ_IDENTITY],
    diagram="shared-responsibility",
))

A(L(
    "defender", "Describe the purpose of Microsoft Defender for Cloud", "Posture and threat protection for cloud workloads", "architecture",
    explain=[
        "Microsoft Defender for Cloud is a cloud security posture and threat protection service. It assesses Azure resources, and with the right plans also hybrid and multicloud resources, against security recommendations, and it detects threats on protected workloads.",
        "Posture management shows a secure score and a list of recommendations, such as enabling MFA or closing a management port. Threat protection raises alerts when a protected VM, database, or other resource shows suspicious activity.",
        "Defender for Cloud is not Azure Policy, though it can use policy to evaluate posture. It is not Microsoft Sentinel, which is a SIEM for collecting and investigating security events across sources. Fundamentals study asks for Defender's purpose, not a full SOC design.",
        "Some Defender plans are paid. Do not invent prices. The purpose is visibility and protection, not billing trivia.",
    ],
    why="Defender questions ask what the service is for: posture recommendations and threat protection, not identity sign-in and not cost alerts.",
    terms=[
        ("Secure score", "A posture score based on completed recommendations."),
        ("Recommendation", "A suggested hardening action."),
        ("Threat protection", "Detection of suspicious activity on workloads."),
        ("CSPM", "Cloud security posture management."),
    ],
    relate=[
        "Advisor recommends across cost, security, reliability, performance, and operations. Defender focuses on security posture and threats.",
        "Zero Trust and defense-in-depth are the models; Defender helps you see whether controls are in place.",
    ],
    example="After a subscription is created, Defender for Cloud recommends that management ports on VMs are not open to the internet. Later it alerts on unusual process activity on a protected VM.",
    compare=table(
        "Look-alike security tools",
        ["Tool", "Purpose"],
        [
            ["Defender for Cloud", "Posture recommendations and workload threat protection"],
            ["Azure Policy", "Allow or deny resource configurations"],
            ["Microsoft Sentinel", "SIEM: collect and investigate security events"],
            ["Conditional Access", "Control sign-in"],
        ],
    ),
    traps=[
        "Defender for Cloud is not antivirus on your laptop only; it is a cloud posture and workload protection service.",
        "A recommendation is not automatically enforced unless you configure enforcement.",
        "Defender does not replace RBAC.",
    ],
    remember=[
        "Defender for Cloud: posture plus threat protection.",
        "Secure score tracks recommendations.",
        "It is not Policy, Sentinel, or Conditional Access.",
    ],
    sources=[U_DEFENDER, DEFDOC, AZ_IDENTITY],
))
