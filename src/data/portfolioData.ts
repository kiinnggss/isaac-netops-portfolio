export type CapabilityIconKey =
  | "switch"
  | "router"
  | "radio"
  | "cable"
  | "cpu"
  | "ups"
  | "printer"
  | "shield";

export interface CapabilityItem {
  id: string;
  title: string;
  actionLabel: string;
  icon: CapabilityIconKey;
  accent: string;
  summary: string;
  specs: string[];
  fieldProof: string;
  cliOrChecklist: string;
}

export interface InfraNode {
  id: string;
  name: string;
  role: string;
  layer: "WAN" | "Core" | "Access" | "Wireless" | "Power";
  ip: string;
  status: "online" | "standby" | "degraded";
  uptime: string;
  hardware: string;
  ports: string;
  vlan?: string;
  summary: string;
  configTitle: string;
  configLines: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  dates: string;
  role: string;
  organization: string;
  location: string;
  focus: "Infrastructure" | "Instruction" | "Systems" | "Education";
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  codeUrl: string;
  demoUrl?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROFILE = {
  name: "Gbodimowo Isaac",
  shortName: "Isaac",
  role: "Hardware & Network Infrastructure Engineer",
  location: "Lagos / Ogun State, Nigeria",
  email: "isaacgbodimowo@gmail.com",
  phone: "09054839629",
  github: "https://github.com/kiinnggss",
  softwarePortfolio: "https://kiinnggss.github.io/isaac-portfolio/",
  resumePath: "./Gbodimowo_Isaac_Resume.pdf",
  endpoint: "ssh isaac@netops.gbodimowo.dev",
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "cisco-switching",
    title: "Cisco Switching & IOS",
    actionLabel: "Inspect switch spec",
    icon: "switch",
    accent: "#38BDF8",
    summary:
      "Commissioning Catalyst access switches, configuring 802.1Q VLAN trunks, and locking down edge ports with sticky MAC security.",
    specs: [
      "Cisco Catalyst 2960 & IOS CLI administration",
      "IEEE 802.1Q VLAN trunking and access port isolation",
      "Switch port security with dynamic sticky MAC enforcement",
      "VTP transparent mode and broadcast domain segmentation",
    ],
    fieldProof:
      "Installed and commissioned Cisco switches and network hubs across operational workstations at Tosett Agro Allied Industry.",
    cliOrChecklist: `! Catalyst 2960 Access Port Hardening
interface range FastEthernet0/1 - 24
 switchport mode access
 switchport access vlan 20
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation restrict
 spanning-tree portfast`,
  },
  {
    id: "routing-hsrp",
    title: "Routing & HSRP v2",
    actionLabel: "View failover config",
    icon: "router",
    accent: "#818CF8",
    summary:
      "Designing redundant L3 gateway fabrics with Router-on-a-Stick sub-interfaces, VLSM subnetting, and sub-3-second HSRP v2 failover.",
    specs: [
      "Dual Cisco 2911 ISR active/standby gateway redundancy",
      "HSRP v2 preempt with MD5 authentication (<3.0s failover)",
      "Inter-VLAN routing across Management, Engineering, and Server subnets",
      "VLSM IPv4 addressing and DHCP relay (ip helper-address)",
    ],
    fieldProof:
      "Architected multi-VLAN enterprise topologies in Cisco Packet Tracer aligned with CCNA 200-301 standards.",
    cliOrChecklist: `! Core-R1 HSRP v2 Gateway Redundancy
interface GigabitEthernet0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.2 255.255.255.0
 standby version 2
 standby 10 ip 192.168.10.1
 standby 10 priority 110
 standby 10 preempt
 standby 10 authentication md5 key-string NetOps2026`,
  },
  {
    id: "wireless-radios",
    title: "Wireless Radios & Links",
    actionLabel: "Inspect RF setup",
    icon: "radio",
    accent: "#34D399",
    summary:
      "Deploying and commissioning wireless radios and access points to bridge industrial buildings and eliminate dead zones.",
    specs: [
      "Point-to-point wireless radio mounting and commissioning",
      "Site coverage validation and link stability testing",
      "VLAN-mapped SSIDs separating staff and management traffic",
      "PoE injector and outdoor Ethernet surge verification",
    ],
    fieldProof:
      "Commissioned wireless radios and access links to expand site-wide connectivity at Tosett Agro Allied Industry.",
    cliOrChecklist: `# Wireless Radio Commissioning Checklist
[OK] Verify PoE voltage & shielded Cat6 drop
[OK] Confirm static management IP & gateway reachability
[OK] Align link & validate signal floor / SNR margin
[OK] Run sustained ICMP ping check (<5ms, 0% loss)
[OK] Document MAC, SSID, and mounting location`,
  },
  {
    id: "structured-cabling",
    title: "Structured Cabling",
    actionLabel: "View Layer-1 spec",
    icon: "cable",
    accent: "#FB923C",
    summary:
      "Hands-on physical-layer engineering: RJ45 termination, straight-through and patch runs, rack dressing, and link continuity testing.",
    specs: [
      "Precision RJ45 crimping (TIA/EIA-568B standard)",
      "Workstation drops, wall jacks, and switch rack patching",
      "Physical-layer pair continuity and link-speed verification",
      "Cable labeling and fault isolation for intermittent drops",
    ],
    fieldProof:
      "Crimped and terminated RJ45 connectors, pulled structured cabling runs, and verified physical links across office racks.",
    cliOrChecklist: `# TIA/EIA-568B Pinout Verification
Pin 1: White/Orange (TX+)   Pin 5: White/Blue
Pin 2: Orange       (TX-)   Pin 6: Green       (RX-)
Pin 3: White/Green  (RX+)   Pin 7: White/Brown
Pin 4: Blue                 Pin 8: Brown
Status: 8/8 pairs pass continuity · 1000BASE-T full duplex`,
  },
  {
    id: "desktop-diagnostics",
    title: "Desktop & Endpoint Repair",
    actionLabel: "Inspect workbench",
    icon: "cpu",
    accent: "#F472B6",
    summary:
      "CompTIA A+ grounded hardware fault isolation across motherboards, PSUs, RAM, storage drives, and OS recovery.",
    specs: [
      "CompTIA A+ certified systematic hardware fault isolation",
      "Desktop PC tear-down, component replacement, and thermal servicing",
      "BIOS/UEFI configuration, boot repair, and Linux/Windows imaging",
      "Workstation performance tuning and preventive maintenance",
    ],
    fieldProof:
      "Diagnosed and repaired production desktop computers at Tosett Agro Allied Industry and mentored students on hardware assembly at Edkints.",
    cliOrChecklist: `# CompTIA A+ Fault Isolation Flow
1. Verify AC input, PSU rail voltage, and POST beep codes
2. Isolate RAM DIMMs and test storage SMART health
3. Inspect thermal paste, fan RPM, and motherboard capacitors
4. Re-image / verify NIC link, drivers, and domain connectivity`,
  },
  {
    id: "ups-power",
    title: "UPS & Power Continuity",
    actionLabel: "View power spec",
    icon: "ups",
    accent: "#FACC15",
    summary:
      "Keeping workstations and network racks alive through power fluctuations by diagnosing and servicing office UPS units.",
    specs: [
      "UPS battery load testing and replacement",
      "Inverter failover and surge protection diagnostics",
      "Rack power budgeting for switches, routers, and modems",
      "Graceful shutdown and outage resilience planning",
    ],
    fieldProof:
      "Repaired and maintained UPS power backup units protecting office workstations and network hardware.",
    cliOrChecklist: `# UPS Health & Failover Verification
[OK] Input mains voltage within nominal window
[OK] Battery pack DC charge & load hold test (>12 min)
[OK] Simulated mains pull -> clean transfer to inverter
[OK] Connected load below 70% rated VA capacity`,
  },
  {
    id: "printers-peripherals",
    title: "Printers & Peripherals",
    actionLabel: "View service flow",
    icon: "printer",
    accent: "#A78BFA",
    summary:
      "Servicing networked office printers, resolving paper-path and fuser faults, and stabilizing shared print queues.",
    specs: [
      "Laser and multifunction office printer hardware repair",
      "Static IP reservation and network print queue provisioning",
      "Spooler, driver, and SMB/IPP scan-to-folder troubleshooting",
      "Preventive roller, toner, and feed-tray maintenance",
    ],
    fieldProof:
      "Diagnosed and repaired office printers and peripheral links to eliminate team print bottlenecks.",
    cliOrChecklist: `# Network Printer Provisioning
1. Assign static DHCP lease outside dynamic pool
2. Verify TCP/9100 & IPP reachability from client VLAN
3. Clear mechanical feed faults & run calibration page
4. Deploy standardized driver profile across workstations`,
  },
  {
    id: "acl-security",
    title: "ACL & Perimeter Defense",
    actionLabel: "Inspect ACL rules",
    icon: "shield",
    accent: "#2DD4BF",
    summary:
      "Segmenting server farms from general workstations using Extended IPv4 ACLs, NAT/PAT overload, and logged deny policies.",
    specs: [
      "Standard and Extended IPv4 Access Control Lists (100-199)",
      "Inside Source NAT Overload (PAT) for WAN edge egress",
      "Least-privilege SSH/HTTPS server farm rules with logging",
      "Rogue device mitigation via switch port security",
    ],
    fieldProof:
      "Engineered defense-in-depth ACL and NAT/PAT policies across multi-tier Cisco lab architectures.",
    cliOrChecklist: `! Extended ACL Guarding Internal Server Farm
ip access-list extended RESTRICT_SERVER_FARM
 permit tcp 192.168.20.0 0.0.0.255 host 192.168.30.10 eq 443
 permit tcp 192.168.10.0 0.0.0.255 host 192.168.30.10 eq 22
 deny   ip any 192.168.30.0 0.0.0.255 log
 permit ip any any`,
  },
];

export const INFRA_NODES: InfraNode[] = [
  {
    id: "core-r1",
    name: "Core-R1",
    role: "Primary Gateway Router",
    layer: "Core",
    ip: "192.168.10.2 /24",
    status: "online",
    uptime: "42d 11h",
    hardware: "Cisco 2911 ISR",
    ports: "Gi0/0.10 · Gi0/0.20 · Gi0/0.30 · Se0/0/0",
    vlan: "VIP 192.168.10.1 (Pri 110)",
    summary:
      "Active HSRP v2 gateway handling Router-on-a-Stick inter-VLAN routing and PAT edge translation.",
    configTitle: "Core-R1 · running-config",
    configLines: [
      "hostname Core-R1",
      "interface GigabitEthernet0/0.10",
      " description Management_VLAN10",
      " encapsulation dot1Q 10",
      " ip address 192.168.10.2 255.255.255.0",
      " standby version 2",
      " standby 10 ip 192.168.10.1",
      " standby 10 priority 110",
      " standby 10 preempt",
      "ip nat inside source list 1 interface Serial0/0/0 overload",
    ],
  },
  {
    id: "core-r2",
    name: "Core-R2",
    role: "Standby Failover Router",
    layer: "Core",
    ip: "192.168.10.3 /24",
    status: "standby",
    uptime: "42d 11h",
    hardware: "Cisco 2911 ISR",
    ports: "Gi0/0.10 · Gi0/0.20 · Gi0/0.30",
    vlan: "HSRP Standby (Pri 100)",
    summary:
      "Hot-standby gateway ready to assume virtual IP 192.168.10.1 in under 3 seconds if Core-R1 drops.",
    configTitle: "Core-R2 · standby-config",
    configLines: [
      "hostname Core-R2",
      "interface GigabitEthernet0/0.10",
      " description Management_VLAN10_Backup",
      " encapsulation dot1Q 10",
      " ip address 192.168.10.3 255.255.255.0",
      " standby version 2",
      " standby 10 ip 192.168.10.1",
      " standby 10 priority 100",
      " standby 10 preempt",
      "! Failover convergence verified < 3.0s",
    ],
  },
  {
    id: "cat2960-sw1",
    name: "Cat2960-SW1",
    role: "Access Layer Switch",
    layer: "Access",
    ip: "192.168.10.11 /24",
    status: "online",
    uptime: "68d 04h",
    hardware: "Cisco Catalyst 2960-24TT",
    ports: "Gi0/1 Trunk · Fa0/1-24 Access",
    vlan: "VLAN 10, 20, 30",
    summary:
      "802.1Q trunked access switch isolating workstations, management consoles, and server ports with sticky MAC limits.",
    configTitle: "Cat2960-SW1 · switchport-policy",
    configLines: [
      "interface GigabitEthernet0/1",
      " switchport mode trunk",
      " switchport trunk allowed vlan 10,20,30",
      "interface range FastEthernet0/1 - 16",
      " switchport mode access",
      " switchport access vlan 20",
      " switchport port-security",
      " switchport port-security mac-address sticky",
      " spanning-tree portfast",
    ],
  },
  {
    id: "radio-ap01",
    name: "Radio-AP01",
    role: "Site Wireless Bridge",
    layer: "Wireless",
    ip: "192.168.10.24 /24",
    status: "online",
    uptime: "29d 18h",
    hardware: "5GHz Outdoor Wireless Radio",
    ports: "PoE Eth0 · 1000BASE-T",
    vlan: "VLAN 10 Mgmt / VLAN 20 Staff",
    summary:
      "Commissioned wireless radio extending LAN connectivity between site facilities over shielded T568B cabling.",
    configTitle: "Radio-AP01 · rf-telemetry",
    configLines: [
      "link_state:      UP (1000Mbps-FD)",
      "channel_width:   40 MHz · 5.8 GHz",
      "signal_strength: -54 dBm",
      "noise_floor:     -92 dBm (SNR 38 dB)",
      "cabling:         Shielded Cat6 · T568B verified",
      "ping_gateway:    1.4 ms avg · 0% loss",
    ],
  },
  {
    id: "ups-rack01",
    name: "UPS-Rack01",
    role: "Rack Power Backup",
    layer: "Power",
    ip: "Local / Serial Monitor",
    status: "online",
    uptime: "99.9% Mains/Batt",
    hardware: "Line-Interactive Office UPS",
    ports: "6x Protected Outlets · Surge Guard",
    summary:
      "Serviced UPS backup unit protecting core switches, wireless PoE injectors, and front-office endpoints.",
    configTitle: "UPS-Rack01 · hardware-diag",
    configLines: [
      "input_ac:        228V · 50.0 Hz",
      "output_ac:       230V · AVR Active",
      "battery_charge:  100% (24.8V DC)",
      "load_percent:    44% rated VA",
      "runtime_est:     19 min under full rack load",
      "last_inspection: Passed transfer & load test",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "tosett",
    period: "NYSC · Infrastructure",
    dates: "2026 - Present",
    role: "IT & Network Infrastructure Support",
    organization: "Tosett Agro Allied Industry",
    location: "Ogun State, Nigeria",
    focus: "Infrastructure",
    highlights: [
      "Diagnosed and repaired desktop computers, office printers, and UPS power backup units to keep workplace endpoints online.",
      "Installed and commissioned Cisco switches, network hubs, and wireless radios to expand and maintain site connectivity.",
      "Crimped and terminated RJ45 connectors, ran structured cabling, and verified physical-layer links across workstations and racks.",
    ],
    tags: [
      "Cisco Switching",
      "Wireless Radios",
      "RJ45 Crimping",
      "Structured Cabling",
      "UPS & Printers",
      "Desktop Repair",
    ],
  },
  {
    id: "edkints",
    period: "Academic Instruction",
    dates: "2025",
    role: "Computer Science & Programming Instructor",
    organization: "Edkints International School",
    location: "Lagos, Nigeria",
    focus: "Instruction",
    highlights: [
      "Guided students through hands-on computer hardware assembly, peripheral setup, and systematic fault troubleshooting.",
      "Taught foundational programming, Python algorithmic thinking, and structured debugging.",
    ],
    tags: ["Hardware Fundamentals", "Troubleshooting", "Python", "Curriculum Design"],
  },
  {
    id: "hoffenheim",
    period: "Industry Experience",
    dates: "2023",
    role: "Web Developer Intern",
    organization: "Hoffenheim Tech",
    location: "Lagos, Nigeria",
    focus: "Systems",
    highlights: [
      "Collaborated on system maintenance, hardware servicing, and technical handover documentation for client teams.",
      "Built production client web portals and REST API integrations with input sanitization.",
    ],
    tags: ["System Maintenance", "Hardware Servicing", "REST APIs", "Documentation"],
  },
  {
    id: "babcock",
    period: "Higher Education",
    dates: "2021 - 2025",
    role: "B.Sc. in Computer Science",
    organization: "Babcock University",
    location: "Ogun / Lagos, Nigeria",
    focus: "Education",
    highlights: [
      "Configured routers, VLAN subnets, and packet routing topologies in practical networking laboratories.",
      "Combined operating systems and systems architecture coursework with CompTIA A+ physical hardware fault isolation.",
    ],
    tags: ["Computer Networks", "Operating Systems", "Systems Architecture", "CompTIA A+"],
  },
];

export const CERTIFICATIONS = [
  {
    name: "CompTIA A+ Certified",
    scope: "Hardware diagnostics, PC/peripheral repair, and physical fault isolation",
    badge: "VERIFIED",
  },
  {
    name: "Cisco CCNA 200-301 Candidate",
    scope: "Enterprise switching, VLANs, HSRP, NAT/PAT, ACLs, and IPv4 subnetting",
    badge: "200-301",
  },
  {
    name: "New Horizons Technical Certification",
    scope: "Practical network infrastructure administration and LAN/WAN operations",
    badge: "CERTIFIED",
  },
];

export const NETWORK_PROJECTS: ProjectItem[] = [
  {
    id: "ccna-workbench",
    title: "CCNA Workbench — Cisco Packet Tracer & 200-301 v1.1 Academy",
    category: "Browser Packet Tracer · CCNA 200-301 v1.1 PWA",
    summary:
      "Offline-first CCNA 200-301 v1.1 academic platform fused with a full browser-native Cisco Packet Tracer simulator: 31 Cisco routers, switches, wireless APs, firewalls, PCs, printers, and servers, 10 cable types, Desktop/CLI/Services windows, and 7-layer OSI Simulation Mode.",
    metrics: [
      { label: "Hardware Catalog", value: "31 Devices" },
      { label: "Cable Media", value: "10 Types" },
      { label: "Guided Labs", value: "9 + Sandbox" },
    ],
    tags: ["Cisco Packet Tracer", "IOS CLI", "OSI Simulation", "VLAN / STP v1.1", "OSPF", "Offline PWA"],
    codeUrl: "https://github.com/kiinnggss/ccna-workbench",
    demoUrl: "https://kiinnggss.github.io/ccna-workbench/",
  },
  {
    id: "cisco-topology",
    title: "Enterprise Cisco Network & Defense Topology",
    category: "Cisco Packet Tracer · CCNA 200-301",
    summary:
      "Three-tier Core-Distribution-Access enterprise topology with Router-on-a-Stick inter-VLAN routing, HSRP v2 active/standby redundancy, NAT/PAT overload, port security, and extended ACLs.",
    metrics: [
      { label: "Failover", value: "<3.0s" },
      { label: "Segmentation", value: "3 VLANs" },
      { label: "Edge Policy", value: "Sticky MAC" },
    ],
    tags: ["Cisco IOS", "HSRP v2", "802.1Q", "Extended ACLs", "NAT/PAT"],
    codeUrl: "https://github.com/kiinnggss/ccna-interactive-hub",
  },
  {
    id: "ccna-interactive-hub",
    title: "CCNA Interactive Hub",
    category: "Study Portal · Packet Tracer Launcher",
    summary:
      "Web-based CCNA 200-301 lab portal serving the Novice-to-Pro study guide with a local API endpoint that launches Cisco Packet Tracer topologies directly from the browser.",
    metrics: [
      { label: "Runtime", value: "Node.js" },
      { label: "Integration", value: "Packet Tracer API" },
    ],
    tags: ["CCNA 200-301", "Node.js", "Packet Tracer", "Lab Automation"],
    codeUrl: "https://github.com/kiinnggss/ccna-interactive-hub",
  },
  {
    id: "ccna-curriculum-builder",
    title: "CCNA 200-301 Master Curriculum Compiler",
    category: "Documentation Engine · Modules 0-6",
    summary:
      "Modular JavaScript assembly engine compiling Modules 0 through 6 plus Appendices A and B into a unified CCNA 200-301 study blueprint for HTML and PDF review.",
    metrics: [
      { label: "Coverage", value: "7 Modules" },
      { label: "Appendices", value: "A & B" },
    ],
    tags: ["Curriculum Compiler", "CCNA Blueprint", "Node.js", "HTML/PDF"],
    codeUrl: "https://github.com/kiinnggss/ccna-curriculum-builder",
  },
  {
    id: "ccna-studio",
    title: "CCNA Studio",
    category: "Interactive React Networking Workbench",
    summary:
      "React and TypeScript guided networking lab workspace built to practice subnetting, routing concepts, and Cisco CLI workflows interactively.",
    metrics: [
      { label: "Stack", value: "React + TS" },
      { label: "Focus", value: "Guided Labs" },
    ],
    tags: ["React", "TypeScript", "Vite", "Networking Labs"],
    codeUrl: "https://github.com/kiinnggss/ccna-studio",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What hardware and network environments do you work on?",
    answer:
      "I support on-site LAN infrastructure (Cisco Catalyst switches, hubs, wireless radios, RJ45 structured cabling) alongside desktop PCs, networked office printers, and UPS backup power systems.",
  },
  {
    question: "Can you handle both Layer-1 cabling and Layer-2/3 Cisco configuration?",
    answer:
      "Yes. My work spans physical-layer termination and link testing (T568B RJ45 crimping, patch runs, radio commissioning) up through VLAN trunking, HSRP gateway failover, NAT/PAT, and extended ACLs in Cisco IOS.",
  },
  {
    question: "Are you available for on-site roles or contract infrastructure work?",
    answer:
      "I am based in Lagos and Ogun State, Nigeria, available for IT infrastructure support, network operations, hardware diagnostics, and remote network lab engineering.",
  },
  {
    question: "What is the agentic build animation on this page?",
    answer:
      "Inspired by Framer MCP's agent-driven canvas workflow, tiny simulated agents assemble the layout blocks on load. You can replay the sequence anytime or toggle the tiny cursors off in the top bar.",
  },
];
