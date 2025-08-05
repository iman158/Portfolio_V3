"use client"

import { useEffect, useState, useRef } from "react"
import BlogPostViewer from "./blog-post-viewer"
import CustomCursor from "./custom-cursor"

interface BlogPost {
  id: number
  title: string
  category: string
  date: string
  readTime: string
  excerpt: string
  content: string
  tags: string[]
  status: "published" | "classified" | "draft"
  priority: "high" | "medium" | "low"
  author: string
}

export default function BlogPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [selectedPost, setSelectedPost] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)
  const [viewingPost, setViewingPost] = useState<BlogPost | null>(null)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "ARPANET RESEARCH DATABASE TERMINAL",
    "Connection established to RESEARCH.ARPA.MIL",
    "Security clearance: ALPHA LEVEL",
    "Database status: OPERATIONAL",
    "",
    'Type "help" for available commands',
  ])
  const [terminalInput, setTerminalInput] = useState("")
  const terminalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Enhanced device detection
  useEffect(() => {
    const checkDeviceType = () => {
      const width = window.innerWidth
      setIsMobile(width < 768)
      setIsTablet(width >= 768 && width < 1024)
    }

    checkDeviceType()
    window.addEventListener("resize", checkDeviceType)
    return () => window.removeEventListener("resize", checkDeviceType)
  }, [])

  // Auto-scroll terminal to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [terminalHistory])

  // Focus terminal input on component mount
  useEffect(() => {
    if (!isMobile && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isMobile])

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "Advanced Persistent Threats: Detection and Mitigation",
      category: "Threat Intelligence",
      date: "2024-01-15",
      readTime: "8 min",
      excerpt:
        "Deep dive into APT tactics, techniques, and procedures. Learn how to identify sophisticated attack patterns and implement effective countermeasures in enterprise environments.",
      content: `CLASSIFICATION: CONFIDENTIAL
THREAT ASSESSMENT REPORT - APT ANALYSIS
========================================

EXECUTIVE SUMMARY
-----------------
Advanced Persistent Threats (APTs) represent one of the most sophisticated and dangerous categories of cyber attacks facing modern organizations. These state-sponsored or highly organized criminal groups employ advanced techniques to maintain long-term access to target networks while remaining undetected.

THREAT LANDSCAPE ANALYSIS
-------------------------
Current APT groups demonstrate increasing sophistication in their attack methodologies:

1. INITIAL ACCESS VECTORS
   • Spear-phishing campaigns with zero-day exploits
   • Supply chain compromises targeting software vendors
   • Watering hole attacks on industry-specific websites
   • Exploitation of public-facing applications

2. PERSISTENCE MECHANISMS
   • Registry modifications and scheduled tasks
   • Service installations and DLL hijacking
   • Bootkit and rootkit deployment
   • Living-off-the-land techniques using legitimate tools

3. LATERAL MOVEMENT TECHNIQUES
   • Credential harvesting and pass-the-hash attacks
   • Exploitation of trust relationships
   • Remote desktop protocol abuse
   • PowerShell and WMI-based movement

DETECTION STRATEGIES
--------------------
Effective APT detection requires a multi-layered approach:

BEHAVIORAL ANALYSIS
• Monitor for unusual network traffic patterns
• Detect anomalous user behavior and access patterns
• Identify suspicious process execution chains
• Track file system and registry modifications

THREAT HUNTING METHODOLOGIES
• Hypothesis-driven investigations
• IOC-based hunting using threat intelligence
• Statistical analysis of network flows
• Timeline analysis of security events

MITIGATION FRAMEWORKS
---------------------
Implementation of comprehensive defense strategies:

1. PREVENTIVE CONTROLS
   • Network segmentation and micro-segmentation
   • Application whitelisting and code signing
   • Privileged access management (PAM)
   • Regular security awareness training

2. DETECTIVE CONTROLS
   • Security Information and Event Management (SIEM)
   • Endpoint Detection and Response (EDR)
   • Network Traffic Analysis (NTA)
   • User and Entity Behavior Analytics (UEBA)

3. RESPONSIVE CONTROLS
   • Incident response procedures
   • Threat containment strategies
   • Forensic analysis capabilities
   • Recovery and business continuity plans

CASE STUDY: APT29 (COZY BEAR)
-----------------------------
Analysis of recent APT29 campaigns reveals:

ATTACK VECTOR: COVID-19 themed phishing emails
PAYLOAD: Custom backdoor with C2 communication
PERSISTENCE: WMI event subscriptions
LATERAL MOVEMENT: Kerberoasting and DCSync attacks
EXFILTRATION: Encrypted channels to legitimate cloud services

RECOMMENDATIONS
---------------
Organizations should implement the following measures:

1. Deploy advanced threat detection platforms
2. Establish threat hunting capabilities
3. Implement zero-trust architecture principles
4. Conduct regular penetration testing
5. Maintain updated threat intelligence feeds
6. Develop incident response playbooks
7. Provide continuous security training

CONCLUSION
----------
APT threats continue to evolve in sophistication and scale. Organizations must adopt a proactive security posture combining advanced technology, skilled personnel, and comprehensive processes to effectively defend against these persistent adversaries.

The key to successful APT defense lies in understanding that these are not traditional attacks but sustained campaigns requiring sustained defense efforts.

REFERENCES
----------
• MITRE ATT&CK Framework
• NIST Cybersecurity Framework
• SANS Threat Hunting Methodology
• FireEye APT Intelligence Reports`,
      tags: ["APT", "Threat Hunting", "MITRE ATT&CK", "SOC"],
      status: "published",
      priority: "high",
      author: "Iman",
    },
    {
      id: 2,
      title: "Reverse Engineering Malware: A Practical Approach",
      category: "Malware Analysis",
      date: "2024-01-10",
      readTime: "12 min",
      excerpt:
        "Step-by-step guide to analyzing malicious software using static and dynamic analysis techniques. Includes hands-on examples with real malware samples.",
      content: `CLASSIFICATION: RESTRICTED
MALWARE ANALYSIS METHODOLOGY
============================

INTRODUCTION
------------
Malware reverse engineering is a critical skill in cybersecurity, enabling analysts to understand malicious software behavior, develop detection signatures, and create effective countermeasures.

ANALYSIS ENVIRONMENT SETUP
---------------------------
Proper isolation is crucial for safe malware analysis:

VIRTUAL MACHINE CONFIGURATION
• Isolated network segments
• Snapshot capabilities for quick restoration
• Multiple OS versions for compatibility testing
• Monitoring tools and analysis software

ESSENTIAL TOOLS
• Disassemblers: IDA Pro, Ghidra, Radare2
• Debuggers: x64dbg, OllyDbg, WinDbg
• Hex Editors: HxD, 010 Editor
• Network Analysis: Wireshark, TCPView
• System Monitoring: Process Monitor, Process Hacker

STATIC ANALYSIS TECHNIQUES
--------------------------
Analysis without executing the malware:

FILE ANALYSIS
• File type identification and entropy analysis
• String extraction and analysis
• Import/export table examination
• Resource section analysis
• Digital signature verification

DISASSEMBLY ANALYSIS
• Control flow graph construction
• Function identification and analysis
• API call analysis
• Encryption/obfuscation detection
• Vulnerability identification

DYNAMIC ANALYSIS METHODS
------------------------
Runtime behavior analysis:

BEHAVIORAL MONITORING
• File system modifications
• Registry changes
• Network communications
• Process creation and injection
• Memory allocation patterns

DEBUGGING TECHNIQUES
• Breakpoint placement strategies
• Memory dump analysis
• API hooking and monitoring
• Anti-analysis evasion bypass
• Unpacking encrypted payloads

PRACTICAL EXAMPLE: BANKING TROJAN ANALYSIS
------------------------------------------
Sample: Zeus Banking Trojan Variant

INITIAL TRIAGE
• File hash: SHA256: a1b2c3d4e5f6...
• File size: 245,760 bytes
• Compilation timestamp: 2023-12-15
• Packer detected: UPX with custom modifications

STATIC ANALYSIS FINDINGS
• Encrypted string table containing banking URLs
• Anti-VM detection routines
• Process injection capabilities
• Keylogger functionality
• Web injection mechanisms

DYNAMIC ANALYSIS RESULTS
• Creates mutex: "ZeusMutex_2023"
• Injects into explorer.exe and browser processes
• Establishes C2 communication on port 443
• Monitors for banking website access
• Captures form data and screenshots

OBFUSCATION TECHNIQUES
----------------------
Common evasion methods encountered:

PACKING AND ENCRYPTION
• Runtime packers (UPX, ASPack, Themida)
• Custom encryption algorithms
• Polymorphic code generation
• Metamorphic transformations

ANTI-ANALYSIS MEASURES
• Virtual machine detection
• Debugger detection
• Sandbox evasion
• Time-based delays
• Environment fingerprinting

COUNTERMEASURES AND BYPASSES
----------------------------
Techniques to overcome analysis obstacles:

UNPACKING STRATEGIES
• Manual unpacking using debuggers
• Automated unpacking tools
• Memory dumping at runtime
• API monitoring during unpacking

ANTI-ANALYSIS BYPASS
• VM detection bypass techniques
• Debugger hiding methods
• Timing attack mitigation
• Environment simulation

REPORTING AND DOCUMENTATION
---------------------------
Comprehensive analysis documentation:

TECHNICAL REPORT STRUCTURE
1. Executive Summary
2. Malware Classification
3. Technical Analysis
4. Indicators of Compromise (IOCs)
5. Detection Signatures
6. Mitigation Recommendations

IOC EXTRACTION
• File hashes (MD5, SHA1, SHA256)
• Network indicators (IPs, domains, URLs)
• Registry keys and values
• File paths and names
• Mutex names and handles

YARA RULE DEVELOPMENT
---------------------
Creating detection signatures:

rule Zeus_Banking_Trojan {
    meta:
        description = "Zeus Banking Trojan Variant"
        author = "Security Analyst"
        date = "2024-01-10"
        
    strings:
        $mutex = "ZeusMutex_2023"
        $config = { 5A 65 75 73 43 6F 6E 66 69 67 }
        $inject = "explorer.exe"
        
    condition:
        2 of them
}

ADVANCED TECHNIQUES
-------------------
Specialized analysis methods:

KERNEL-MODE ANALYSIS
• Rootkit detection and analysis
• Driver reverse engineering
• System call hooking analysis
• Boot sector malware examination

MOBILE MALWARE ANALYSIS
• Android APK analysis
• iOS malware examination
• Cross-platform threats
• Mobile-specific evasion techniques

CONCLUSION
----------
Effective malware analysis requires a combination of technical skills, proper tools, and systematic methodology. Continuous learning and adaptation to new threats is essential for success in this field.

The key to successful analysis lies in understanding both the technical aspects of malware and the broader threat landscape in which it operates.`,
      tags: ["Reverse Engineering", "Malware", "IDA Pro", "Ghidra"],
      status: "published",
      priority: "high",
      author: "Iman",
    },
    {
      id: 3,
      title: "Building a Home Security Lab with Raspberry Pi",
      category: "Hardware Security",
      date: "2024-01-05",
      readTime: "15 min",
      excerpt:
        "Create your own cybersecurity testing environment using affordable hardware. Perfect for students and professionals looking to practice penetration testing.",
      content: `CLASSIFICATION: UNCLASSIFIED
HOME SECURITY LAB CONSTRUCTION GUIDE
====================================

PROJECT OVERVIEW
----------------
Building a comprehensive cybersecurity testing laboratory using Raspberry Pi devices provides an affordable and flexible platform for learning and practicing security techniques.

HARDWARE REQUIREMENTS
---------------------
Essential components for the lab setup:

RASPBERRY PI DEVICES
• 4x Raspberry Pi 4 Model B (4GB RAM minimum)
• 2x Raspberry Pi Zero W (for IoT simulation)
• High-speed microSD cards (64GB Class 10)
• USB-C power supplies and cables
• Ethernet cables and USB-to-Ethernet adapters

NETWORKING EQUIPMENT
• Managed switch (8-port minimum)
• Wireless access point
• USB Wi-Fi adapters
• Network cables (Cat6)

ADDITIONAL HARDWARE
• HDMI cables and monitors
• USB keyboards and mice
• Breadboards and jumper wires
• GPIO expansion boards
• Camera modules

SOFTWARE CONFIGURATION
----------------------
Operating system and tool installation:

BASE OPERATING SYSTEMS
• Kali Linux ARM for penetration testing
• Raspbian for general-purpose computing
• Ubuntu Server for network services
• OpenWrt for router simulation

SECURITY TOOLS INSTALLATION
• Nmap for network discovery
• Metasploit Framework
• Wireshark for packet analysis
• Aircrack-ng for wireless testing
• John the Ripper for password cracking
• Burp Suite for web application testing

NETWORK ARCHITECTURE
--------------------
Designing the lab network topology:

NETWORK SEGMENTATION
• DMZ segment for vulnerable services
• Internal network for client systems
• Management network for administration
• Isolated segment for malware analysis

VLAN CONFIGURATION
• VLAN 10: Management network
• VLAN 20: Vulnerable services
• VLAN 30: Attacking systems
• VLAN 40: Monitoring and logging

SERVICE DEPLOYMENT
------------------
Setting up vulnerable services and applications:

WEB APPLICATIONS
• DVWA (Damn Vulnerable Web Application)
• WebGoat security training platform
• Mutillidae II vulnerable web app
• Custom PHP applications with known vulnerabilities

NETWORK SERVICES
• FTP server with weak authentication
• SSH server with default credentials
• SMB shares with misconfigurations
• DNS server for testing attacks

DATABASE SERVICES
• MySQL with weak passwords
• PostgreSQL with default settings
• MongoDB without authentication
• Redis with exposed interfaces

PENETRATION TESTING SCENARIOS
-----------------------------
Practical exercises and attack simulations:

NETWORK RECONNAISSANCE
• Port scanning and service enumeration
• Network mapping and topology discovery
• Vulnerability scanning and assessment
• Banner grabbing and fingerprinting

WEB APPLICATION ATTACKS
• SQL injection testing
• Cross-site scripting (XSS)
• Cross-site request forgery (CSRF)
• Authentication bypass techniques

WIRELESS SECURITY TESTING
• WPA/WPA2 password cracking
• Evil twin access point creation
• Wireless packet capture and analysis
• Bluetooth security assessment

MONITORING AND LOGGING
----------------------
Implementing comprehensive security monitoring:

LOG AGGREGATION
• Centralized syslog server
• ELK Stack (Elasticsearch, Logstash, Kibana)
• Security event correlation
• Real-time alerting systems

NETWORK MONITORING
• Network traffic analysis
• Intrusion detection systems (Suricata)
• Network behavior analysis
• Packet capture and storage

SECURITY INFORMATION AND EVENT MANAGEMENT
• OSSIM (Open Source SIEM)
• Splunk Free edition
• Custom dashboard creation
• Incident response workflows

ADVANCED CONFIGURATIONS
-----------------------
Enhanced lab capabilities:

MALWARE ANALYSIS SANDBOX
• Isolated analysis environment
• Automated malware execution
• Behavioral analysis tools
• Network traffic capture

INDUSTRIAL CONTROL SYSTEM SIMULATION
• Modbus protocol simulation
• SCADA system emulation
• PLC programming interfaces
• Industrial network protocols

IOT DEVICE SIMULATION
• MQTT broker setup
• CoAP protocol testing
• Zigbee and Z-Wave simulation
• Firmware analysis environment

PRACTICAL EXERCISES
-------------------
Hands-on learning scenarios:

BEGINNER LEVEL
1. Network discovery and port scanning
2. Web application vulnerability assessment
3. Password cracking exercises
4. Basic wireless security testing

INTERMEDIATE LEVEL
1. Buffer overflow exploitation
2. Privilege escalation techniques
3. Post-exploitation activities
4. Digital forensics investigations

ADVANCED LEVEL
1. Custom exploit development
2. Advanced persistent threat simulation
3. Red team exercises
4. Incident response scenarios

MAINTENANCE AND UPDATES
-----------------------
Keeping the lab current and functional:

REGULAR MAINTENANCE TASKS
• Operating system updates
• Security tool updates
• Configuration backups
• Hardware health monitoring

EXPANSION POSSIBILITIES
• Additional Raspberry Pi devices
• Cloud integration
• Container orchestration
• Automation frameworks

COST ANALYSIS
-------------
Budget breakdown for complete lab setup:

HARDWARE COSTS
• Raspberry Pi devices: $400-600
• Networking equipment: $200-300
• Accessories and cables: $100-150
• Total hardware cost: $700-1050

SOFTWARE COSTS
• Most tools are open source (free)
• Optional commercial licenses: $200-500
• Training materials: $100-200

CONCLUSION
----------
A Raspberry Pi-based security lab provides an excellent platform for learning cybersecurity concepts and practicing penetration testing techniques. The low cost and high flexibility make it ideal for students and professionals alike.

The key to success is starting with basic configurations and gradually adding complexity as skills develop. Regular practice and experimentation will maximize the learning value of the lab environment.`,
      tags: ["Raspberry Pi", "Home Lab", "Penetration Testing", "Hardware"],
      status: "published",
      priority: "medium",
      author: "Iman",
    },
    {
      id: 4,
      title: "Zero-Day Vulnerability Research Methodology",
      category: "Vulnerability Research",
      date: "2024-01-01",
      readTime: "20 min",
      excerpt:
        "Comprehensive guide to discovering and responsibly disclosing security vulnerabilities. Covers fuzzing, code review, and exploitation techniques.",
      content: `CLASSIFICATION: TOP SECRET
ZERO-DAY RESEARCH METHODOLOGY
=============================

WARNING: This document contains sensitive information regarding vulnerability research techniques. Access is restricted to authorized personnel only.

INTRODUCTION
------------
Zero-day vulnerability research involves the systematic discovery of previously unknown security flaws in software systems. This document outlines methodologies for ethical vulnerability research and responsible disclosure.

RESEARCH METHODOLOGY
--------------------
Systematic approach to vulnerability discovery:

TARGET SELECTION
• High-value software applications
• Network protocols and services
• Operating system components
• Hardware firmware interfaces

RECONNAISSANCE PHASE
• Software architecture analysis
• Attack surface enumeration
• Previous vulnerability research
• Patch analysis and regression testing

STATIC ANALYSIS TECHNIQUES
--------------------------
Code review and analysis methods:

SOURCE CODE ANALYSIS
• Manual code review processes
• Automated static analysis tools
• Pattern matching for common vulnerabilities
• Data flow analysis techniques

BINARY ANALYSIS
• Disassembly and reverse engineering
• Control flow graph analysis
• Symbolic execution techniques
• Taint analysis methodologies

DYNAMIC ANALYSIS METHODS
------------------------
Runtime vulnerability discovery:

FUZZING TECHNIQUES
• Black-box fuzzing strategies
• White-box fuzzing with code coverage
• Grammar-based fuzzing approaches
• Mutation-based fuzzing methods

INSTRUMENTATION
• Code coverage measurement
• Memory error detection
• Control flow integrity monitoring
• Address sanitization techniques

[CONTENT REDACTED - CLASSIFIED INFORMATION]

This document contains additional classified sections covering:
- Advanced exploitation techniques
- Zero-day weaponization methods
- Nation-state research capabilities
- Undisclosed vulnerability databases

Access to complete document requires COSMIC clearance level.

RESPONSIBLE DISCLOSURE
----------------------
Ethical guidelines for vulnerability reporting:

DISCLOSURE TIMELINE
• Initial vendor notification: Day 0
• Vendor acknowledgment: Day 7
• Patch development: Day 30-90
• Public disclosure: Day 90-180

COORDINATION PROCESS
• Vendor communication protocols
• CVE assignment procedures
• Patch verification testing
• Public advisory preparation

LEGAL CONSIDERATIONS
--------------------
Compliance with applicable laws and regulations:

RESEARCH AUTHORIZATION
• Proper legal authorization
• Scope limitation agreements
• Non-disclosure agreements
• Liability protection measures

INTERNATIONAL REGULATIONS
• Export control compliance
• Dual-use technology restrictions
• Cross-border research limitations
• Government notification requirements

[ADDITIONAL SECTIONS CLASSIFIED]`,
      tags: ["Zero-Day", "Vulnerability Research", "Fuzzing", "Bug Bounty"],
      status: "classified",
      priority: "high",
      author: "Iman",
    },
    {
      id: 5,
      title: "Cryptographic Attacks and Modern Defenses",
      category: "Cryptography",
      date: "2023-12-28",
      readTime: "10 min",
      excerpt:
        "Analysis of common cryptographic vulnerabilities and how to implement secure cryptographic practices in modern applications.",
      content: `CLASSIFICATION: CONFIDENTIAL
CRYPTOGRAPHIC SECURITY ANALYSIS
===============================

EXECUTIVE SUMMARY
-----------------
Modern cryptographic implementations face numerous attack vectors ranging from mathematical weaknesses to implementation flaws. This report analyzes current threats and provides guidance for secure cryptographic practices.

CRYPTOGRAPHIC ATTACK VECTORS
-----------------------------
Common vulnerabilities in cryptographic systems:

MATHEMATICAL ATTACKS
• Brute force attacks on weak keys
• Birthday attacks on hash functions
• Differential cryptanalysis
• Linear cryptanalysis techniques

IMPLEMENTATION ATTACKS
• Side-channel attacks (timing, power, EM)
• Fault injection attacks
• Cache-based attacks
• Padding oracle attacks

PROTOCOL ATTACKS
• Man-in-the-middle attacks
• Replay attacks
• Downgrade attacks
• Protocol confusion attacks

SYMMETRIC CRYPTOGRAPHY
----------------------
Analysis of symmetric encryption systems:

BLOCK CIPHERS
• AES implementation best practices
• Mode of operation selection
• Key management strategies
• Initialization vector handling

STREAM CIPHERS
• ChaCha20 implementation
• Nonce reuse vulnerabilities
• Key stream attacks
• Authentication requirements

HASH FUNCTIONS
• SHA-3 adoption strategies
• Collision resistance requirements
• HMAC implementation
• Password hashing best practices

ASYMMETRIC CRYPTOGRAPHY
-----------------------
Public key cryptography considerations:

RSA IMPLEMENTATION
• Key generation requirements
• Padding scheme selection (OAEP)
• Side-channel attack mitigation
• Quantum resistance considerations

ELLIPTIC CURVE CRYPTOGRAPHY
• Curve selection criteria
• Point validation requirements
• Scalar multiplication security
• Twist attacks prevention

POST-QUANTUM CRYPTOGRAPHY
• NIST standardization process
• Migration planning strategies
• Hybrid implementation approaches
• Performance considerations

SECURE IMPLEMENTATION PRACTICES
-------------------------------
Guidelines for secure cryptographic coding:

KEY MANAGEMENT
• Secure key generation
• Key storage and protection
• Key rotation procedures
• Key escrow considerations

RANDOM NUMBER GENERATION
• Entropy source requirements
• PRNG seeding strategies
• Randomness testing procedures
• Hardware RNG utilization

SECURE CODING PRACTICES
• Constant-time implementations
• Memory protection techniques
• Error handling procedures
• Input validation requirements

CASE STUDIES
------------
Analysis of real-world cryptographic failures:

HEARTBLEED VULNERABILITY
• OpenSSL implementation flaw
• Memory disclosure attack
• Impact assessment
• Remediation strategies

WEP PROTOCOL WEAKNESSES
• RC4 key stream vulnerabilities
• IV collision attacks
• Authentication bypass
• Migration to WPA3

DUAL_EC_DRBG BACKDOOR
• NSA backdoor allegations
• Random number generation compromise
• Detection methodologies
• Alternative PRNG selection

MODERN CRYPTOGRAPHIC PROTOCOLS
-------------------------------
Analysis of current protocol implementations:

TLS 1.3 SECURITY FEATURES
• Perfect forward secrecy
• Encrypted handshake
• Simplified cipher suites
• 0-RTT security considerations

SIGNAL PROTOCOL
• Double ratchet algorithm
• Forward secrecy properties
• Deniable authentication
• Group messaging security

NOISE PROTOCOL FRAMEWORK
• Handshake pattern flexibility
• Post-quantum extensions
• Implementation simplicity
• Security analysis tools

QUANTUM CRYPTOGRAPHY
--------------------
Emerging quantum-resistant technologies:

QUANTUM KEY DISTRIBUTION
• BB84 protocol implementation
• Practical security considerations
• Distance limitations
• Commercial deployment

QUANTUM-RESISTANT ALGORITHMS
• Lattice-based cryptography
• Code-based cryptography
• Multivariate cryptography
• Hash-based signatures

RECOMMENDATIONS
---------------
Strategic guidance for cryptographic security:

IMMEDIATE ACTIONS
1. Audit existing cryptographic implementations
2. Update to current algorithm standards
3. Implement proper key management
4. Deploy side-channel attack protections

LONG-TERM PLANNING
1. Develop post-quantum migration strategy
2. Establish cryptographic governance
3. Implement crypto-agility frameworks
4. Maintain threat intelligence monitoring

CONCLUSION
----------
Cryptographic security requires continuous vigilance and adaptation to emerging threats. Organizations must balance security requirements with performance considerations while preparing for the post-quantum era.

The key to successful cryptographic implementation lies in understanding both the mathematical foundations and practical implementation challenges.`,
      tags: ["Cryptography", "Encryption", "Security", "Implementation"],
      status: "published",
      priority: "medium",
      author: "Iman",
    },
    {
      id: 6,
      title: "Social Engineering in the Digital Age",
      category: "Social Engineering",
      date: "2023-12-20",
      readTime: "6 min",
      excerpt:
        "Understanding psychological manipulation techniques used by attackers and how to build human-centered security awareness programs.",
      content: `CLASSIFICATION: UNCLASSIFIED
SOCIAL ENGINEERING THREAT ANALYSIS
==================================

INTRODUCTION
------------
Social engineering attacks exploit human psychology rather than technical vulnerabilities, making them one of the most effective attack vectors in modern cybersecurity threats.

PSYCHOLOGICAL PRINCIPLES
------------------------
Understanding the human factors in security:

COGNITIVE BIASES
• Authority bias and compliance
• Social proof and conformity
• Scarcity and urgency manipulation
• Reciprocity and obligation

EMOTIONAL MANIPULATION
• Fear-based decision making
• Trust exploitation
• Curiosity and greed exploitation
• Stress and time pressure tactics

ATTACK METHODOLOGIES
--------------------
Common social engineering techniques:

PHISHING ATTACKS
• Email-based deception
• Spear phishing targeting
• Whaling executive attacks
• Smishing and vishing variants

PRETEXTING SCENARIOS
• Identity impersonation
• Authority figure deception
• Technical support scams
• Emergency situation exploitation

PHYSICAL SOCIAL ENGINEERING
• Tailgating and piggybacking
• Dumpster diving
• Shoulder surfing
• Badge cloning and impersonation

DIGITAL AGE ADAPTATIONS
-----------------------
Modern social engineering evolution:

SOCIAL MEDIA EXPLOITATION
• Information gathering (OSINT)
• Relationship mapping
• Trust building campaigns
• Fake profile creation

DEEPFAKE TECHNOLOGY
• Voice synthesis attacks
• Video manipulation
• Identity theft enhancement
• Authentication bypass

AI-POWERED ATTACKS
• Automated phishing generation
• Personalized attack campaigns
• Behavioral pattern analysis
• Scale and sophistication increase

DEFENSE STRATEGIES
------------------
Building human-centered security:

SECURITY AWARENESS TRAINING
• Regular training programs
• Simulated phishing exercises
• Incident reporting procedures
• Continuous education updates

ORGANIZATIONAL POLICIES
• Verification procedures
• Information sharing guidelines
• Incident response protocols
• Vendor communication standards

TECHNICAL CONTROLS
• Email filtering systems
• Multi-factor authentication
• Access control mechanisms
• Monitoring and detection systems

CASE STUDIES
------------
Real-world social engineering incidents:

TARGET CORPORATION BREACH
• Initial phishing attack
• HVAC vendor compromise
• Lateral movement techniques
• Data exfiltration methods

TWITTER BITCOIN SCAM
• Employee social engineering
• Administrative access compromise
• High-profile account takeover
• Financial fraud execution

CONCLUSION
----------
Social engineering remains a persistent threat requiring both technical and human-centered defenses. Organizations must invest in comprehensive security awareness programs while implementing robust verification procedures.

The human element will always be a critical factor in cybersecurity, making education and awareness essential components of any security strategy.`,
      tags: ["Social Engineering", "Phishing", "Security Awareness", "Psychology"],
      status: "draft",
      priority: "low",
      author: "Iman",
    },
    {
      id: 7,
      title: "Industrial Control Systems Security Assessment",
      category: "ICS Security",
      date: "2023-12-15",
      readTime: "14 min",
      excerpt:
        "Comprehensive analysis of SCADA and ICS vulnerabilities in critical infrastructure. Covers assessment methodologies and security hardening techniques for industrial environments.",
      content: `CLASSIFICATION: RESTRICTED
INDUSTRIAL CONTROL SYSTEMS SECURITY ASSESSMENT
==============================================

EXECUTIVE SUMMARY
-----------------
Industrial Control Systems (ICS) and Supervisory Control and Data Acquisition (SCADA) systems form the backbone of critical infrastructure. These systems face increasing cyber threats as they become more connected to corporate networks and the internet.

ICS ARCHITECTURE OVERVIEW
--------------------------
Understanding the components and communication protocols:

SYSTEM COMPONENTS
• Human Machine Interface (HMI)
• Programmable Logic Controllers (PLCs)
• Remote Terminal Units (RTUs)
• Engineering Workstations
• Historians and Data Servers

COMMUNICATION PROTOCOLS
• Modbus TCP/RTU
• DNP3 (Distributed Network Protocol)
• EtherNet/IP
• PROFINET
• OPC UA (Open Platform Communications)

NETWORK ARCHITECTURE
• Control Network (Level 0-2)
• Supervisory Network (Level 3)
• Enterprise Network (Level 4-5)
• DMZ and Firewall Configurations

THREAT LANDSCAPE
----------------
Current threats targeting industrial systems:

NATION-STATE ACTORS
• Stuxnet - Iranian nuclear facilities
• TRITON/TRISIS - Safety Instrumented Systems
• Industroyer/CrashOverride - Ukrainian power grid
• Havex - Energy sector reconnaissance

CYBERCRIMINAL GROUPS
• Ransomware targeting industrial facilities
• Data theft from engineering systems
• Cryptocurrency mining on HMI systems
• Supply chain compromises

INSIDER THREATS
• Disgruntled employees
• Unintentional misconfigurations
• Social engineering attacks
• Physical access exploitation

VULNERABILITY ASSESSMENT METHODOLOGY
------------------------------------
Systematic approach to ICS security evaluation:

PASSIVE RECONNAISSANCE
• Network traffic analysis
• Protocol identification
• Device fingerprinting
• Topology mapping

ACTIVE SCANNING
• Port scanning with ICS-specific tools
• Protocol-specific enumeration
• Service version identification
• Vulnerability scanning with Nessus/OpenVAS

PROTOCOL ANALYSIS
• Modbus function code analysis
• DNP3 data link layer examination
• OPC UA security policy evaluation
• Custom protocol reverse engineering

PENETRATION TESTING
• Authentication bypass attempts
• Command injection testing
• Memory corruption exploits
• Privilege escalation techniques

COMMON VULNERABILITIES
----------------------
Frequently identified security weaknesses:

AUTHENTICATION WEAKNESSES
• Default credentials on HMI systems
• Weak password policies
• Lack of multi-factor authentication
• Shared service accounts

NETWORK SECURITY ISSUES
• Unencrypted communications
• Lack of network segmentation
• Inadequate firewall rules
• Missing intrusion detection

CONFIGURATION PROBLEMS
• Unnecessary services enabled
• Outdated firmware versions
• Insecure protocol configurations
• Missing security patches

PHYSICAL SECURITY GAPS
• Unsecured control panels
• Accessible network ports
• Unmonitored facility access
• Removable media usage

SECURITY HARDENING STRATEGIES
-----------------------------
Comprehensive defense implementation:

NETWORK SEGMENTATION
• Air-gapped control networks
• VLAN implementation
• Firewall deployment
• Network access control (NAC)

ACCESS CONTROL
• Role-based access control (RBAC)
• Privileged access management
• Multi-factor authentication
• Regular access reviews

MONITORING AND DETECTION
• ICS-specific SIEM solutions
• Network behavior analysis
• Protocol anomaly detection
• Asset inventory management

INCIDENT RESPONSE
• ICS-specific response procedures
• Coordination with IT teams
• Regulatory notification requirements
• Recovery and continuity planning

COMPLIANCE FRAMEWORKS
---------------------
Regulatory requirements and standards:

NERC CIP (North American Electric Reliability Corporation)
• Critical Infrastructure Protection standards
• Cyber security controls for bulk electric systems
• Regular compliance audits
• Incident reporting requirements

IEC 62443 (Industrial Communication Networks)
• Security for industrial automation systems
• Zone and conduit model
• Security lifecycle processes
• Risk assessment methodologies

NIST CYBERSECURITY FRAMEWORK
• Identify, Protect, Detect, Respond, Recover
• Critical infrastructure focus
• Risk management approach
• Continuous improvement model

ASSESSMENT TOOLS AND TECHNIQUES
-------------------------------
Specialized tools for ICS security testing:

NETWORK SCANNERS
• Nmap with ICS scripts
• Redpoint (Digital Bond)
• PLCScan
• Modscan (Modbus scanner)

PROTOCOL ANALYZERS
• Wireshark with ICS dissectors
• ICS protocol-specific tools
• Custom packet crafting
• Traffic replay capabilities

VULNERABILITY SCANNERS
• Nessus Industrial Security
• Claroty Platform
• Dragos WorldView
• Tenable.ot

PENETRATION TESTING FRAMEWORKS
• Metasploit ICS modules
• ICS exploitation frameworks
• Custom exploit development
• Social engineering toolkits

CASE STUDY: POWER GRID ASSESSMENT
----------------------------------
Real-world ICS security assessment:

SCOPE AND OBJECTIVES
• Generation facility assessment
• Transmission substation evaluation
• Control center security review
• Compliance gap analysis

METHODOLOGY
• Passive network monitoring
• Active vulnerability scanning
• Social engineering testing
• Physical security assessment

KEY FINDINGS
• Default credentials on 40% of HMIs
• Unencrypted Modbus communications
• Direct internet connectivity to SCADA
• Inadequate network segmentation

REMEDIATION PRIORITIES
1. Immediate: Change default passwords
2. Short-term: Implement network segmentation
3. Medium-term: Deploy monitoring solutions
4. Long-term: Comprehensive security program

RECOMMENDATIONS
---------------
Strategic guidance for ICS security:

IMMEDIATE ACTIONS
1. Inventory all ICS assets
2. Change default credentials
3. Implement basic network segmentation
4. Deploy passive monitoring

STRATEGIC INITIATIVES
1. Develop ICS security policies
2. Establish incident response procedures
3. Implement security awareness training
4. Regular security assessments

CONCLUSION
----------
Industrial Control Systems security requires specialized knowledge and approaches different from traditional IT security. Organizations must balance operational requirements with security needs while maintaining system availability and safety.

The increasing connectivity of ICS environments demands proactive security measures and continuous monitoring to protect critical infrastructure from evolving cyber threats.`,
      tags: ["ICS", "SCADA", "Critical Infrastructure", "Industrial Security"],
      status: "published",
      priority: "high",
      author: "Iman",
    },
    {
      id: 8,
      title: "Mobile Application Security Testing Framework",
      category: "Mobile Security",
      date: "2023-12-10",
      readTime: "11 min",
      excerpt:
        "Complete methodology for testing mobile application security across iOS and Android platforms. Includes static analysis, dynamic testing, and runtime manipulation techniques.",
      content: `CLASSIFICATION: UNCLASSIFIED
MOBILE APPLICATION SECURITY TESTING FRAMEWORK
=============================================

INTRODUCTION
------------
Mobile applications have become critical components of modern business operations and personal communications. This framework provides comprehensive methodologies for assessing the security posture of mobile applications across iOS and Android platforms.

MOBILE THREAT LANDSCAPE
-----------------------
Understanding current mobile security challenges:

OWASP MOBILE TOP 10 (2023)
1. Improper Credential Usage
2. Inadequate Supply Chain Security
3. Insecure Authentication/Authorization
4. Insufficient Input/Output Validation
5. Insecure Communication
6. Inadequate Privacy Controls
7. Insufficient Binary Protections
8. Security Misconfiguration
9. Insecure Data Storage
10. Insufficient Cryptography

PLATFORM-SPECIFIC THREATS
• Android: Malicious apps, rooting, custom ROMs
• iOS: Jailbreaking, enterprise certificate abuse
• Cross-platform: Man-in-the-middle attacks, social engineering

TESTING METHODOLOGY
-------------------
Systematic approach to mobile app security assessment:

PHASE 1: RECONNAISSANCE
• Application store analysis
• Developer background research
• Version history examination
• Permission analysis
• Third-party library identification

PHASE 2: STATIC ANALYSIS
• Source code review (if available)
• Binary analysis and reverse engineering
• Configuration file examination
• Hardcoded secrets detection
• API endpoint discovery

PHASE 3: DYNAMIC ANALYSIS
• Runtime behavior monitoring
• Network traffic interception
• File system monitoring
• Database analysis
• Inter-process communication testing

PHASE 4: RUNTIME MANIPULATION
• Code injection techniques
• Method hooking and swizzling
• Memory manipulation
• Bypass security controls
• Privilege escalation testing

ANDROID SECURITY TESTING
-------------------------
Platform-specific testing techniques:

STATIC ANALYSIS TOOLS
• APKTool - APK decompilation
• JADX - Java decompiler
• MobSF - Mobile Security Framework
• QARK - Quick Android Review Kit
• Semgrep - Static analysis rules

DYNAMIC ANALYSIS SETUP
• Android emulator configuration
• Rooted device preparation
• Proxy setup (Burp Suite, OWASP ZAP)
• SSL pinning bypass
• Frida instrumentation framework

KEY TESTING AREAS
• AndroidManifest.xml analysis
• Intent filter security
• Content provider vulnerabilities
• Broadcast receiver exploitation
• Service component testing

COMMON ANDROID VULNERABILITIES
• Exported components without protection
• SQL injection in content providers
• Path traversal in file operations
• Insecure inter-app communication
• Weak cryptographic implementations

iOS SECURITY TESTING
--------------------
Apple platform assessment techniques:

STATIC ANALYSIS TOOLS
• class-dump - Objective-C headers
• Hopper Disassembler - Binary analysis
• MobSF - iOS application analysis
• iMazing - iOS app extraction
• Clutch - Decryption tool

DYNAMIC ANALYSIS SETUP
• Jailbroken device preparation
• SSH access configuration
• Cycript installation
• Frida iOS setup
• Network proxy configuration

KEY TESTING AREAS
• Info.plist configuration
• Keychain security
• URL scheme vulnerabilities
• App Transport Security (ATS)
• Code signing verification

COMMON iOS VULNERABILITIES
• Insecure keychain usage
• URL scheme hijacking
• Insufficient transport security
• Binary protection bypass
• Runtime manipulation vulnerabilities

NETWORK SECURITY TESTING
-------------------------
Communication channel assessment:

TRAFFIC INTERCEPTION
• HTTP/HTTPS proxy setup
• Certificate pinning bypass
• WebSocket traffic analysis
• API endpoint enumeration
• Authentication token analysis

SSL/TLS SECURITY
• Certificate validation testing
• Cipher suite analysis
• Protocol version verification
• Certificate pinning implementation
• Man-in-the-middle attack simulation

API SECURITY TESTING
• Authentication bypass attempts
• Authorization flaw identification
• Input validation testing
• Rate limiting evaluation
• Business logic vulnerability assessment

DATA STORAGE ANALYSIS
---------------------
Local data protection evaluation:

ANDROID STORAGE LOCATIONS
• Internal storage (/data/data/)
• External storage (SD card)
• Shared preferences
• SQLite databases
• Temporary files

iOS STORAGE LOCATIONS
• Application sandbox
• Keychain services
• Core Data storage
• NSUserDefaults
• Temporary directories

ENCRYPTION ASSESSMENT
• Data-at-rest encryption
• Key management practices
• Cryptographic algorithm strength
• Random number generation
• Secure deletion verification

RUNTIME SECURITY TESTING
-------------------------
Dynamic manipulation techniques:

FRIDA FRAMEWORK
• JavaScript-based instrumentation
• Method hooking and replacement
• Memory manipulation
• Runtime code modification
• Security control bypass

COMMON BYPASS TECHNIQUES
• Root/jailbreak detection bypass
• SSL pinning circumvention
• Anti-debugging evasion
• Obfuscation removal
• License verification bypass

INSTRUMENTATION EXAMPLES
• Function parameter modification
• Return value manipulation
• Encryption key extraction
• Authentication bypass
• Premium feature unlocking

AUTOMATED TESTING TOOLS
-----------------------
Comprehensive security scanning platforms:

COMMERCIAL SOLUTIONS
• Veracode Mobile Security
• Checkmarx Mobile
• Synopsys Black Duck
• NowSecure Platform
• Pradeo Security

OPEN SOURCE TOOLS
• MobSF (Mobile Security Framework)
• QARK (Quick Android Review Kit)
• AndroBugs Framework
• iOSSecAudit
• Needle (iOS testing framework)

CLOUD-BASED PLATFORMS
• AWS Device Farm
• Firebase Test Lab
• Sauce Labs
• BrowserStack App Live
• Perfecto Mobile Cloud

REPORTING AND REMEDIATION
-------------------------
Comprehensive vulnerability documentation:

VULNERABILITY CLASSIFICATION
• OWASP Mobile Top 10 mapping
• CVSS scoring methodology
• Business impact assessment
• Exploitability analysis
• Remediation complexity evaluation

REPORT STRUCTURE
1. Executive Summary
2. Methodology Overview
3. Vulnerability Findings
4. Risk Assessment
5. Remediation Recommendations
6. Testing Evidence
7. Appendices

REMEDIATION GUIDANCE
• Secure coding practices
• Architecture improvements
• Third-party library updates
• Configuration hardening
• Monitoring implementation

COMPLIANCE CONSIDERATIONS
-------------------------
Regulatory and standard requirements:

PRIVACY REGULATIONS
• GDPR (General Data Protection Regulation)
• CCPA (California Consumer Privacy Act)
• COPPA (Children's Online Privacy Protection)
• HIPAA (Health Insurance Portability)
• PCI DSS (Payment Card Industry)

SECURITY STANDARDS
• ISO 27001/27002
• NIST Cybersecurity Framework
• OWASP Application Security Verification Standard
• Common Criteria Evaluation
• FIDO Alliance Standards

CONCLUSION
----------
Mobile application security testing requires a comprehensive approach combining static analysis, dynamic testing, and runtime manipulation techniques. Organizations must implement continuous security testing throughout the development lifecycle to address evolving mobile threats.

The key to effective mobile security lies in understanding platform-specific vulnerabilities while maintaining a holistic view of the application's security posture across all components and communication channels.`,
      tags: ["Mobile Security", "Android", "iOS", "Penetration Testing"],
      status: "published",
      priority: "medium",
      author: "Iman",
    },
  ]

  const categories = [
    "all",
    "Threat Intelligence",
    "Malware Analysis",
    "Hardware Security",
    "Vulnerability Research",
    "Cryptography",
    "Social Engineering",
    "ICS Security",
    "Mobile Security",
  ]

  // Loading animation effect
  useEffect(() => {
    const timer = setInterval(
      () => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            setIsLoading(false)
            clearInterval(timer)
            return 100
          }
          return prev + (isMobile ? 4 : 2)
        })
      },
      isMobile ? 25 : 50,
    )

    return () => clearInterval(timer)
  }, [isMobile])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "text-green-400 bg-green-400"
      case "classified":
        return "text-red-400 bg-red-400"
      case "draft":
        return "text-yellow-400 bg-yellow-400"
      default:
        return "text-gray-400 bg-gray-400"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-400 bg-red-400"
      case "medium":
        return "text-yellow-400 bg-yellow-400"
      case "low":
        return "text-blue-400 bg-blue-400"
      default:
        return "text-gray-400 bg-gray-400"
    }
  }

  const filteredPosts =
    selectedCategory === "all" ? blogPosts : blogPosts.filter((post) => post.category === selectedCategory)

  const handleReadPost = (post: BlogPost) => {
    setViewingPost(post)
  }

  const handleClosePost = () => {
    setViewingPost(null)
  }

  const handleReturnToPortfolio = () => {
    window.close()
  }

  // Terminal functionality for blog page
  const handleTerminalCommand = (command: string) => {
    const cmd = command.toLowerCase().trim()

    // Add command to history first
    const newHistory = [...terminalHistory, "> " + command]

    const commandMap: Record<string, string[]> = {
      help: [
        "",
        "ARPANET RESEARCH DATABASE COMMANDS",
        "═══════════════════════════════════════",
        "  help        - Display this help menu",
        "  list        - List all available documents",
        "  search      - Search documents by keyword",
        "  filter      - Filter by category",
        "  stats      - Show database statistics",
        "  status      - System status information",
        "  clear      - Clear terminal output",
        "  exit        - Return to main portfolio",
        "",
        "Database contains " + blogPosts.length + " classified documents",
        "Current filter: " + selectedCategory.toUpperCase(),
        "",
      ],

      list: (() => {
        const posts = selectedCategory === "all" ? blogPosts : blogPosts.filter((p) => p.category === selectedCategory)
        return [
          "",
          "DOCUMENT LISTING - " + selectedCategory.toUpperCase(),
          "═══════════════════════════════════════",
          ...posts.map(
            (post, index) => `${(index + 1).toString().padStart(2, "0")}. [${post.status.toUpperCase()}] ${post.title}`,
          ),
          "",
          `Total: ${posts.length} documents | Filter: ${selectedCategory}`,
          "",
        ]
      })(),

      search: [
        "",
        "SEARCH FUNCTIONALITY",
        "Usage: search <keyword>",
        "Example: search malware",
        "Available keywords: APT, malware, crypto, mobile, ICS",
        "",
      ],

      filter: [
        "",
        "CATEGORY FILTERS AVAILABLE:",
        "═══════════════════════════",
        ...categories.map((cat) => `  ${cat === selectedCategory ? "→" : " "} ${cat}`),
        "",
        "Usage: filter <category>",
        "Current: " + selectedCategory,
        "",
      ],

      stats: [
        "",
        "DATABASE STATISTICS",
        "═══════════════════",
        `Total Documents: ${blogPosts.length}`,
        `Published: ${blogPosts.filter((p) => p.status === "published").length}`,
        `Classified: ${blogPosts.filter((p) => p.status === "classified").length}`,
        `Draft: ${blogPosts.filter((p) => p.status === "draft").length}`,
        `Categories: ${categories.length - 1}`,
        `High Priority: ${blogPosts.filter((p) => p.priority === "high").length}`,
        `Medium Priority: ${blogPosts.filter((p) => p.priority === "medium").length}`,
        `Low Priority: ${blogPosts.filter((p) => p.priority === "low").length}`,
        "",
      ],

      status: [
        "",
        "SYSTEM STATUS REPORT",
        "═══════════════════",
        "Database: OPERATIONAL",
        "Security: ALPHA CLEARANCE",
        "Connection: ENCRYPTED",
        "Node: RESEARCH-DB-" + Math.floor(Math.random() * 999 + 100),
        "Uptime: " + Math.floor(Math.random() * 24) + "h " + Math.floor(Math.random() * 60) + "m",
        "Load: " + (Math.random() * 2).toFixed(2),
        "Memory: " + Math.floor(Math.random() * 40 + 60) + "% used",
        "",
      ],

      clear: ["Terminal cleared.", 'Type "help" for available commands', ""],

      exit: ["Closing connection to research database...", "Returning to main portfolio...", ""],
    }

    // Handle filter commands
    if (cmd.startsWith("filter ")) {
      const category = cmd.substring(7)
      const validCategory = categories.find((c) => c.toLowerCase() === category.toLowerCase())
      if (validCategory) {
        setSelectedCategory(validCategory)
        setTerminalHistory([
          ...newHistory,
          `Filter set to: ${validCategory}`,
          `Showing ${validCategory === "all" ? blogPosts.length : blogPosts.filter((p) => p.category === validCategory).length} documents`,
          "",
        ])
      } else {
        setTerminalHistory([
          ...newHistory,
          `Error: Category '${category}' not found`,
          'Type "filter" to see available categories',
          "",
        ])
      }
      return
    }

    // Handle search commands
    if (cmd.startsWith("search ")) {
      const keyword = cmd.substring(7)
      const results = blogPosts.filter(
        (post) =>
          post.title.toLowerCase().includes(keyword) ||
          post.content.toLowerCase().includes(keyword) ||
          post.tags.some((tag) => tag.toLowerCase().includes(keyword)),
      )
      setTerminalHistory([
        ...newHistory,
        "",
        `SEARCH RESULTS FOR: "${keyword}"`,
        "═══════════════════════════════",
        ...results.map(
          (post, index) => `${(index + 1).toString().padStart(2, "0")}. [${post.status.toUpperCase()}] ${post.title}`,
        ),
        "",
        `Found ${results.length} matching documents`,
        "",
      ])
      return
    }

    const response = commandMap[cmd]
    if (response) {
      if (cmd === "clear") {
        setTerminalHistory(response)
      } else if (cmd === "exit") {
        setTerminalHistory([...newHistory, ...response])
        setTimeout(() => {
          handleReturnToPortfolio()
        }, 1500)
      } else {
        setTerminalHistory([...newHistory, ...response])
      }
    } else {
      setTerminalHistory([...newHistory, `Command not found: ${command}`, 'Type "help" for available commands', ""])
    }
  }

  // Show full-screen post viewer
  if (viewingPost) {
    return <BlogPostViewer post={viewingPost} onClose={handleClosePost} />
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-amber-primary font-mono flex items-center justify-center p-4">
        <CustomCursor />
        <div className="tv-static"></div>

        {/* ARPANET Terminal Loading Interface */}
        <div className="w-full max-w-2xl space-y-6 border border-amber-secondary rounded bg-terminal-bg bg-opacity-80 p-6">
          {/* Terminal Header */}
          <div className="border-b border-amber-secondary pb-3 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-warning-red rounded-full"></div>
              <div className="w-3 h-3 bg-amber-bright rounded-full"></div>
              <div className="w-3 h-3 bg-phosphor-green rounded-full"></div>
              <span className="ml-2 text-amber-primary text-sm font-bold">ARPANET@research-db:~$</span>
            </div>
            <div className="text-amber-secondary text-xs">
              Connection established to RESEARCH.ARPA.MIL | Port 443 | Encrypted Channel
            </div>
          </div>

          {/* Terminal Output */}
          <div className="space-y-2 text-sm font-mono">
            <div className="text-amber-primary">{">"} Initializing secure connection to research database...</div>
            <div className="text-amber-secondary">{"[INFO]"} Establishing encrypted tunnel via ARPANET backbone</div>
            <div className="text-amber-secondary">
              {"[INFO]"} Authenticating user credentials against central authority
            </div>
            <div className={`${loadingProgress > 20 ? "text-green-400" : "text-amber-secondary"}`}>
              {"[OK]"} Security protocols verified - ALPHA clearance confirmed
            </div>
            <div className={`${loadingProgress > 40 ? "text-green-400" : "text-amber-secondary"}`}>
              {"[OK]"} Database index loaded - {blogPosts.length} classified documents found
            </div>
            <div className={`${loadingProgress > 60 ? "text-green-400" : "text-amber-secondary"}`}>
              {"[OK]"} Category taxonomy organized - 8 threat vectors identified
            </div>
            <div className={`${loadingProgress > 80 ? "text-green-400" : "text-amber-secondary"}`}>
              {"[OK]"} Content decryption complete - documents ready for access
            </div>
            <div className={`${loadingProgress > 95 ? "text-green-400" : "text-amber-secondary"}`}>
              {"[OK]"} Terminal interface initialized - system operational
            </div>

            <div className="text-amber-primary mt-4">
              {">"} Loading progress: {loadingProgress}% complete
            </div>
          </div>

          {/* Progress Bar - Terminal Style */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-amber-secondary">
              <span>TRANSFER:</span>
              <span className="font-mono">[</span>
              <div className="flex-1 flex">
                {Array.from({ length: 40 }, (_, i) => (
                  <span
                    key={i}
                    className={`${
                      i < (loadingProgress / 100) * 40
                        ? "text-green-400"
                        : i === Math.floor((loadingProgress / 100) * 40)
                          ? "text-amber-primary animate-pulse"
                          : "text-amber-secondary opacity-30"
                    }`}
                  >
                    ═
                  </span>
                ))}
              </div>
              <span className="font-mono">]</span>
              <span className="w-12 text-right">{loadingProgress}%</span>
            </div>

            <div className="text-xs text-amber-secondary">
              Data Rate: {Math.floor(Math.random() * 500 + 1200)} KB/s | ETA:{" "}
              {Math.max(0, Math.floor((100 - loadingProgress) / 10))}s | Packets:{" "}
              {Math.floor((loadingProgress / 100) * 2847)}/2847
            </div>
          </div>

          {/* System Status */}
          <div className="border-t border-amber-secondary pt-3 space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-amber-secondary">System Status:</span>
              <span className="text-green-400">OPERATIONAL</span>
            </div>
            <div className="flex justify-between">
              <span className="text-amber-secondary">Security Level:</span>
              <span className="text-amber-primary">ALPHA CLEARANCE</span>
            </div>
            <div className="flex justify-between">
              <span className="text-amber-secondary">Connection:</span>
              <span className="text-green-400 flex items-center gap-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                SECURE
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-amber-secondary">Node:</span>
              <span className="text-amber-primary">RESEARCH-DB-{Math.floor(Math.random() * 999 + 100)}</span>
            </div>
          </div>

          {/* Loading Animation - Matrix Style */}
          <div className="flex justify-center items-center pt-4">
            <div className="relative">
              <div className="w-16 h-16 border-2 border-amber-secondary border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-0 w-16 h-16 border-2 border-green-400 border-opacity-30 rounded-full"></div>
              <div
                className="absolute inset-2 w-12 h-12 border border-amber-primary border-b-transparent rounded-full animate-spin"
                style={{ animationDirection: "reverse" }}
              ></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2 h-2 bg-amber-primary rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Terminal Prompt */}
          <div className="border-t border-amber-secondary pt-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-amber-primary">research-db@arpanet:~$</span>
              <span className="text-amber-secondary">Establishing connection</span>
              <span className="text-amber-primary animate-pulse">█</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-amber-primary font-mono">
      {/* Add Custom Cursor to main blog page */}
      <CustomCursor />

      {/* Enhanced Header Bar - Mobile Optimized */}
      <div className="bg-terminal-bg bg-opacity-95 border-b border-amber-secondary sticky top-0 z-50">
        <div className="px-3 sm:px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Left Section - Mobile Optimized */}
            <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
              <button
                onClick={handleReturnToPortfolio}
                className="text-amber-primary hover:text-amber-secondary transition-colors flex items-center gap-1 sm:gap-2 text-xs sm:text-sm flex-shrink-0"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="sm:w-4 sm:h-4">
                  <path d="M19 7l-.867.5L12 11.5 5.867 7.5 5 7l7-4 7 4zM5 10l7 4 7-4v6l-7 4-7-4v-6z" />
                </svg>
                <span className="hidden xs:inline">{"[RETURN_TO_PORTFOLIO]"}</span>
                <span className="xs:hidden">{"[BACK]"}</span>
              </button>

              <div className="text-amber-primary font-bold text-xs sm:text-sm truncate">
                {isMobile ? "BLOG" : "ARPANET RESEARCH DATABASE"}
              </div>

              {!isMobile && (
                <div className="text-amber-secondary text-xs hidden lg:block">
                  {new Date().toLocaleString()} | CLEARANCE: ALPHA | STATUS: OPERATIONAL
                </div>
              )}
            </div>

            {/* Right Section - Mobile Optimized */}
            <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
              <div className="text-amber-secondary text-xs hidden sm:block">{"ENTRIES: " + blogPosts.length}</div>

              {/* Mobile Menu Toggle */}
              {isMobile && (
                <button
                  onClick={() => setShowMobileMenu(!showMobileMenu)}
                  className="text-amber-primary hover:text-amber-secondary transition-colors p-1"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
                  </svg>
                </button>
              )}

              <div className="flex items-center gap-1 sm:gap-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-amber-primary text-xs sm:text-sm">SECURE</span>
              </div>
            </div>
          </div>

          {/* Mobile Status Bar */}
          {isMobile && (
            <div className="mt-2 text-amber-secondary text-xs text-center">
              {"ENTRIES: " + blogPosts.length + " | STATUS: OPERATIONAL"}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobile && showMobileMenu && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-40 flex items-center justify-center">
          <div className="bg-terminal-bg border border-amber-secondary rounded p-4 m-4 w-full max-w-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-amber-primary font-bold">MENU</h3>
              <button
                onClick={() => setShowMobileMenu(false)}
                className="text-amber-primary hover:text-amber-secondary"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setShowMobileMenu(false)
                  handleReturnToPortfolio()
                }}
                className="w-full text-left text-amber-primary hover:text-amber-secondary py-2 px-3 border border-amber-secondary rounded"
              >
                Return to Portfolio
              </button>
              <div className="text-amber-secondary text-xs py-2 px-3">Total Entries: {blogPosts.length}</div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content - Enhanced Mobile Layout */}
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 max-w-7xl">
        <div className="space-y-4 sm:space-y-6">
          {/* Header - Mobile Optimized */}
          <div className="text-amber-secondary text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
            {"[DATABASE CONNECTION ESTABLISHED]"}
            <br />
            {"[SECURITY CLEARANCE: ALPHA LEVEL]"}
            <br />
            {"[TOTAL ENTRIES: " + blogPosts.length + "]"}
            <br />
            {"[STATUS: OPERATIONAL]"}
          </div>

          {/* Category Filter - Enhanced Mobile */}
          <div className="border border-amber-secondary rounded p-3 sm:p-4 mb-4 sm:mb-6">
            <h3 className="text-amber-primary font-bold text-sm mb-3">{"CATEGORY FILTER"}</h3>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`text-xs px-2 sm:px-3 py-2 rounded border transition-all duration-200 text-center ${
                    selectedCategory === category
                      ? "bg-amber-secondary text-black border-amber-secondary"
                      : "border-amber-secondary text-amber-primary hover:bg-amber-secondary hover:text-black"
                  }`}
                >
                  {isMobile && category.length > 12 ? category.substring(0, 10) + "..." : category.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Blog Posts Grid - Responsive Layout */}
          <div className="space-y-4">
            <h3 className="text-amber-primary font-bold text-base sm:text-lg border-b border-amber-secondary pb-2">
              {"THREAT INTELLIGENCE REPORTS"}
            </h3>

            <div
              className={`grid gap-4 ${
                isMobile
                  ? "grid-cols-1"
                  : isTablet
                    ? "grid-cols-1 xl:grid-cols-2"
                    : "grid-cols-1 lg:grid-cols-2 xl:grid-cols-3"
              }`}
            >
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className={`border border-amber-secondary rounded p-3 sm:p-4 cursor-pointer transition-all duration-300 ${
                    selectedPost === post.id
                      ? "bg-amber-secondary bg-opacity-10 border-green-300 shadow-amber-secondary/20"
                      : "hover:bg-amber-secondary hover:bg-opacity-5 hover:border-amber-primary"
                  }`}
                  onClick={() => {
                    setSelectedPost(post.id)
                    handleReadPost(post)
                  }}
                >
                  {/* Post Header - Mobile Optimized */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className={`w-2 h-2 rounded-full ${getStatusColor(post.status).split(" ")[1]}`}></div>
                      <span className="text-amber-secondary text-xs font-mono">
                        {"[" + post.status.toUpperCase() + "]"}
                      </span>
                      <div className={`w-2 h-2 rounded-full ${getPriorityColor(post.priority).split(" ")[1]}`}></div>
                      <span className="text-amber-secondary text-xs font-mono">
                        {"[" + post.priority.toUpperCase() + "]"}
                      </span>
                    </div>
                    <div className="text-amber-secondary text-xs font-mono">{post.date}</div>
                  </div>

                  {/* Post Title - Mobile Responsive */}
                  <h4 className="text-amber-primary font-bold text-sm sm:text-base mb-2 leading-tight">{post.title}</h4>

                  {/* Post Meta - Mobile Layout */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3 text-xs text-amber-secondary">
                    <span>{"CATEGORY: " + post.category.toUpperCase()}</span>
                    <span>{"READ TIME: " + post.readTime}</span>
                    <span>{"AUTHOR: " + post.author}</span>
                  </div>

                  {/* Post Excerpt - Mobile Optimized */}
                  <p className="text-amber-secondary text-xs sm:text-sm mb-3 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Tags - Mobile Responsive */}
                  <div className="flex flex-wrap gap-1 sm:gap-2 mb-3">
                    {post.tags.slice(0, isMobile ? 3 : 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 border border-amber-secondary rounded text-amber-primary"
                      >
                        {tag}
                      </span>
                    ))}
                    {post.tags.length > (isMobile ? 3 : 4) && (
                      <span className="text-xs px-2 py-1 text-amber-secondary">
                        +{post.tags.length - (isMobile ? 3 : 4)}
                      </span>
                    )}
                  </div>

                  {/* Action Button */}
                  <div className="flex justify-between items-center">
                    <button className="text-amber-primary hover:text-amber-secondary transition-colors text-xs sm:text-sm font-mono">
                      {"[ACCESS_DOCUMENT]"}
                    </button>
                    <div className="text-amber-secondary text-xs">{"ID: " + post.id.toString().padStart(3, "0")}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Terminal Interface - Enhanced Mobile */}
          <div className="border border-amber-secondary rounded bg-black mt-6 sm:mt-8">
            {/* Terminal Header - Mobile Optimized */}
            <div className="border-b border-amber-secondary p-3 sm:p-4 bg-terminal-bg bg-opacity-50">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-warning-red rounded-full"></div>
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-amber-bright rounded-full"></div>
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-phosphor-green rounded-full"></div>
                <span className="ml-2 text-amber-primary text-xs sm:text-sm font-bold">
                  {isMobile ? "ARPANET@research" : "ARPANET@research-db:~$"}
                </span>
              </div>
              <div className="text-amber-secondary text-xs">
                {isMobile ? "Secure connection established" : "Connection established to RESEARCH.ARPA.MIL | Encrypted"}
              </div>
            </div>

            {/* Terminal Output - Mobile Responsive */}
            <div
              ref={terminalRef}
              className={`p-3 sm:p-4 font-mono text-xs sm:text-sm space-y-1 overflow-y-auto bg-black ${
                isMobile ? "max-h-48" : "max-h-64"
              }`}
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "#ff8c00 #000000",
              }}
            >
              {terminalHistory.map((line, index) => (
                <div
                  key={index}
                  className={`whitespace-pre-wrap break-words ${
                    line.startsWith(">")
                      ? "text-amber-primary font-bold"
                      : line.includes("[OK]") || line.includes("OPERATIONAL")
                        ? "text-green-400"
                        : line.includes("[ERROR]") || line.includes("not found")
                          ? "text-red-400"
                          : line.includes("═══") || line.includes("ARPANET")
                            ? "text-amber-primary"
                            : "text-amber-secondary"
                  }`}
                >
                  {line}
                </div>
              ))}
            </div>

            {/* Terminal Input - Mobile Optimized */}
            <div className="border-t border-amber-secondary p-3 sm:p-4 bg-black">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (terminalInput.trim()) {
                    handleTerminalCommand(terminalInput)
                    setTerminalInput("")
                  }
                }}
                className="flex items-center gap-2"
              >
                <span className="text-amber-primary text-xs sm:text-sm flex-shrink-0 font-mono">
                  {isMobile ? ">" : "research-db@arpanet:~$"}
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      if (terminalInput.trim()) {
                        handleTerminalCommand(terminalInput)
                        setTerminalInput("")
                      }
                    }
                  }}
                  className="flex-1 bg-transparent text-amber-primary text-xs sm:text-sm outline-none font-mono border-none focus:ring-0"
                  placeholder={isMobile ? "Type command..." : 'Type "help" for commands'}
                  autoComplete="off"
                  spellCheck="false"
                />
                <span className="text-amber-primary animate-pulse text-xs sm:text-sm font-mono">█</span>
              </form>

              {/* Command Hints - Mobile Only */}
              {isMobile && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {["help", "list", "stats", "clear"].map((cmd) => (
                    <button
                      key={cmd}
                      onClick={() => {
                        setTerminalInput(cmd)
                        inputRef.current?.focus()
                      }}
                      className="px-2 py-1 text-xs bg-amber-secondary bg-opacity-20 text-amber-primary rounded border border-amber-secondary hover:bg-opacity-40 transition-colors"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer - Mobile Optimized */}
          <div className="text-center text-amber-secondary text-xs mt-6 sm:mt-8 border-t border-amber-secondary pt-4">
            <div className="space-y-1">
              <div>{"[END OF TRANSMISSION]"}</div>
              <div>{"ARPANET RESEARCH DATABASE © 2024 | CLASSIFICATION: ALPHA"}</div>
              {!isMobile && <div>{"CONNECTION SECURED VIA 256-BIT ENCRYPTION | NODE: RESEARCH-DB-847"}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
