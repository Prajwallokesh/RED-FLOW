# RedFlow: 20-Week Engineering & Deployment Diary (1 Day / Week)

This official project diary records the 20-week lifecycle of **RedFlow** (Blockchain-Verified Blood Supply Chain & Donor Ecosystem), tracking weekly progress from inception and smart contract architecture to full-stack engineering, security auditing, and cloud production deployment.

---

## 20-Week Phase & Milestone Structure

| Phase | Weeks | Strategic Focus | Primary Deliverables |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Weeks 1 – 3 | Research, Architecture & Crypto Blueprint | Problem discovery, technical stack, Solidity contract architecture |
| **Phase 2** | Weeks 4 – 6 | Backend Services & Blockchain Testnet | Express.js APIs, MongoDB schemas, Hardhat/Ganache EVM deployment |
| **Phase 3** | Weeks 7 – 9 | Frontend Core & Donor Experience | React/Vite layout, MoHFW 9-question pre-screener, 90-day recovery engine |
| **Phase 4** | Weeks 10 – 12 | Camps, Admin Console & Geo-Intelligence | Youth Camp portal, SMPS admin analytics, Leaflet radial donor map |
| **Phase 5** | Weeks 13 – 15 | Traceability & Blockchain Verification | Ethers.js integration, 4-stage lifecycle audit, `/verify/:unitId` portal |
| **Phase 6** | Weeks 16 – 17 | Dynamic Certification & Security Hardening | HTML5 canvas cursive certificates, scannable QR codes, CORS/audit |
| **Phase 7** | Weeks 18 – 20 | E2E Testing, CI/CD & Production Launch | Integration testing, Dockerization, cloud deployment, final UAT |

---

## Weekly Project Diary (Strictly 70–80 Words Per Entry)

### Week 1 — Problem Discovery, Requirements & Project Scoping
> **Schedule:** Week 1, Day 1 (Friday)  
> **Word Count:** 76 words

During this initial session, our team initiated the RedFlow project by investigating blood supply chain deficits and critical distribution bottlenecks across regional healthcare networks. We analyzed core challenges, including delayed emergency matching, voluntary donor retention issues, and inventory opacity. We gathered system requirements, defined functional specifications, and established our comprehensive twenty-week development roadmap. We concluded the day by provisioning the GitHub version control repository, configuring collaboration standards, and assigning engineering ownership across full-stack and blockchain domains.

---

### Week 2 — System Architecture & Data Schema Blueprint
> **Schedule:** Week 2, Day 1 (Friday)  
> **Word Count:** 76 words

This week focused on designing the architectural blueprint and foundational schema for the RedFlow platform. We decided on a unified technology stack consisting of React, Node.js, Express, MongoDB, and Ethereum smart contracts. We mapped out detailed entity relationship diagrams covering blood units, verified donors, hospital requests, and camp events. Additionally, we designed wireframes for key user journeys and established security protocols regarding medical data privacy. We finished the session by setting up local Dockerized database instances.

---

### Week 3 — Cryptographic Modeling & Smart Contract Design
> **Schedule:** Week 3, Day 1 (Friday)  
> **Word Count:** 79 words

During this session, we formalized the cryptographic specifications and decentralized verification model for blood authenticity. We researched deterministic state hashing using Keccak-256 to bind physical blood bag identifiers to immutable ledger records. We drafted the smart contract architecture, defining state transitions for pouch intake, serological testing, cold storage preservation, and patient transfusion. Our team established gas optimization parameters and unit verification logic. We concluded the day by formulating mathematical proofs to prevent duplicate serial generation and unauthorized record alteration.

---

### Week 4 — Server Setup, Authentication & Security Middleware
> **Schedule:** Week 4, Day 1 (Friday)  
> **Word Count:** 78 words

We commenced backend development by configuring the Express.js runtime environment and establishing robust connections to MongoDB Atlas. We implemented dual-strategy authentication incorporating secure JSON Web Tokens alongside Google OAuth 2.0 social sign-in. Mongoose data models were created for Users, Donors, and Clinical Centers with strict schema-level validation rules. Password hashing via bcrypt and role-based access middleware were constructed to isolate donor, administrator, and hospital permissions. We successfully tested token issuance and refresh mechanisms using Postman collection test suites.

---

### Week 5 — Core RESTful API & Inventory Data Pipeline
> **Schedule:** Week 5, Day 1 (Friday)  
> **Word Count:** 78 words

This week was dedicated to engineering core RESTful API endpoints managing blood units, inventory status, and donor operations. We implemented modular route controllers handling unit registration, serology screening inputs, inventory transfers, and emergency hospital requisitions. Custom validation layers were built to prevent duplicate blood unit IDs and enforce valid ABO and Rh blood group classifications. We also wrote seed scripts populating realistic clinical inventory data. By day's end, comprehensive endpoint tests confirmed reliable data persistence and transactional integrity.

---

### Week 6 — Solidity Smart Contracts & Ganache EVM Deployment
> **Schedule:** Week 6, Day 1 (Friday)  
> **Word Count:** 75 words

Our team implemented the decentralized ledger layer by authoring Solidity smart contracts in Hardhat. We developed `BloodSupplyChain.sol`, codifying cryptographic functions to anchor unit hashes, record provenance events, and verify batch screening on-chain. We spun up a local Ganache EVM testnet, deployed the compiled bytecode, and executed smart contract test suites validating access control restrictions. We closed the session by building automated bridge services using ethers.js to seamlessly synchronize MongoDB database operations with corresponding on-chain transactions.

---

### Week 7 — Frontend Scaffolding, Routing & Design System
> **Schedule:** Week 7, Day 1 (Friday)  
> **Word Count:** 76 words

We initiated frontend development by initializing a modern React project powered by Vite, React Router 6, and custom design variables. We crafted our brand aesthetics with crimson accents, high-contrast typography, and accessible interactive components using Lucide icons. A global authentication context provider was implemented to preserve user tokens and enforce role-based route protection across donor and admin layouts. The day ended with an interactive landing page featuring mission statistics, volunteer highlights, and intuitive guest navigation bars.

---

### Week 8 — MoHFW Pre-Screening & 90-Day Eligibility Engine
> **Schedule:** Week 8, Day 1 (Friday)  
> **Word Count:** 76 words

During this session, we engineered the clinical eligibility pre-screening module aligned with national blood transfusion standards and Ministry guidelines. We designed an interactive nine-question clinical pre-screener coupled with a dynamic SVG human silhouette highlighting anatomical donation parameters. A mandatory ninety-day recovery interval calculator was introduced to safeguard donor health between donation events. We tested questionnaire validation logic against edge-case health conditions, ensuring deferred donors receive supportive clinical guidance while eligible donors immediately unlock appointment booking capabilities.

---

### Week 9 — Donor Dashboard, History & Emergency Alerts
> **Schedule:** Week 9, Day 1 (Friday)  
> **Word Count:** 77 words

We developed the dedicated Donor Dashboard, centralizing personal donation histories, badge achievements, and live emergency notifications. We implemented responsive widgets displaying countdown timers to the donor's next eligible donation date alongside life-saved counters. Direct API hooks were integrated to display emergency blood requests broadcast by accredited hospitals in the donor's district. We concluded the day by optimizing the mobile layout, ensuring donors can conveniently check eligibility, update contact details, and trigger SOS alerts from any smartphone screen.

---

### Week 10 — Youth Camp Movement & Donor RSVP Workflow
> **Schedule:** Week 10, Day 1 (Friday)  
> **Word Count:** 76 words

This week focused on building the Youth Blood Donor Movement and Camp Management portal. We created backend database models and endpoints enabling administrators to publish upcoming drives with venue, schedule, and blood bank partners. On the frontend, we designed clean camp registration cards allowing authenticated donors to reserve slots with one click. We implemented real-time goal trackers displaying registered participant counts against unit targets. The session concluded with automated WhatsApp notification deep-links for instant donor confirmation.

---

### Week 11 — SMPS Admin Console & Cold Chain Telemetry
> **Schedule:** Week 11, Day 1 (Friday)  
> **Word Count:** 75 words

We engineered the comprehensive Smart Management & Processing System (SMPS) Admin Console. We developed real-time analytics cards tracking available inventory across eight blood groups, pending laboratory screenings, and emergency allocations. An interactive camp management panel was built, displaying participant rosters with status filters for registered, attended, and donated individuals. We also integrated temperature monitoring telemetry for cold storage vaults (2-6°C). By day's end, administrators could review registrations, update donor statuses, and audit blood supplies seamlessly.

---

### Week 12 — Geospatial Radial Mapping & Emergency Dispatch
> **Schedule:** Week 12, Day 1 (Friday)  
> **Word Count:** 74 words

During this session, we integrated geospatial mapping capabilities into RedFlow using Leaflet and OpenStreetMap. We engineered interactive map components plotting registered blood donors, accredited hospital facilities, and scheduled mobile donation drives across regional coordinates. A custom haversine distance filtering algorithm was implemented, enabling administrators to search for compatible, eligible donors within specific radial distances during critical shortages. We completed the day with custom marker clusters, smooth map bounds auto-fitting, and emergency route calculation tools.

---

### Week 13 — Ethers.js Blockchain Bridge & On-Chain Minting
> **Schedule:** Week 13, Day 1 (Friday)  
> **Word Count:** 75 words

We unified our backend services with the Ethereum blockchain testnet to automate immutable transaction recording. Using the ethers.js library, we constructed an event listener and transaction worker that hashes blood unit states and registers genesis collection proofs on Ganache. We built error-handling routines with transaction receipt validation and automatic nonce management to prevent dropped transactions. The session concluded with successful end-to-end testing where blood unit intake automatically triggered on-chain minting and generated verifiable transaction hashes.

---

### Week 14 — 4-Stage Blood Traceability & Serology Pipeline
> **Schedule:** Week 14, Day 1 (Friday)  
> **Word Count:** 73 words

This week was dedicated to engineering the full four-stage blood unit traceability pipeline. We structured lifecycle stages encompassing Collection, 5-Panel Serological Screening (HIV, Hep B/C, Syphilis, Malaria), Cold Storage Vault Preservation, and Emergency Transfusion. Each milestone was tied to dedicated `TraceEvent` logs recording timestamps, clinical officer signatures, and cryptographic ledger proofs. We simulated lab rejections and expiration flows, ensuring only certified pathogen-free units progress to active hospital availability while recording immutable audit trails.

---

### Week 15 — Public Blockchain Verification Portal
> **Schedule:** Week 15, Day 1 (Friday)  
> **Word Count:** 73 words

We built the public Blockchain Verification Portal (`/verify/:unitId`), enabling instantaneous smartphone validation of any blood unit. The frontend interface fetches real-time ledger data, displays the authentic cryptographic match status, and visualizes the four-stage lifecycle journey. We added visual security badges showing the smart contract address, latest mined block number, and deterministic Keccak-256 state hashes. We also implemented resilient backend ID normalization, ensuring scans from raw serials, certificate numbers, or donor tokens resolve instantly.

---

### Week 16 — Dynamic Canvas Certificate & Scannable QR Engine
> **Schedule:** Week 16, Day 1 (Friday)  
> **Word Count:** 78 words

During this session, we engineered the dynamic voluntary blood donation certificate system. We incorporated the official RedFlow certificate artwork and built an HTML5 canvas rasterizer rendering donor names in calligraphy cursive script alongside dynamic serial numbers and issue dates. We embedded real-time scannable QR codes linking directly to the blockchain verification portal. Both in-modal interactive previews and high-resolution PNG downloads were calibrated to prevent graphic overlapping. Verification tests confirmed physical phone camera scans route directly to ledger proofs.

---

### Week 17 — Security Auditing, Rate-Limiting & Atlas Tuning
> **Schedule:** Week 17, Day 1 (Friday)  
> **Word Count:** 75 words

We conducted comprehensive security audits and performance hardening across our full technology stack. We implemented API rate-limiting via Express middleware, configured strict Cross-Origin Resource Sharing (CORS) rules, and sanitized user inputs against SQL/NoSQL injection vulnerabilities. On the smart contract side, we ran static analysis via Slither and verified that contract functions are impervious to reentrancy attacks. Finally, we solved DNS SRV connectivity bottlenecks on MongoDB Atlas, ensuring uninterrupted cloud database communication under peak network loads.

---

### Week 18 — End-to-End Stress Testing & Responsive UI Polish
> **Schedule:** Week 18, Day 1 (Friday)  
> **Word Count:** 76 words

This week focused on comprehensive end-to-end integration testing and responsive UI refinement. We executed simulated stress tests covering donor registration, emergency hospital matching, and smart contract ledger state updates. We resolved cross-browser rendering inconsistencies, polished dark-mode accents, and optimized responsive mobile viewports for donor dashboards and admin tables. Clean styling was applied to the global footer and camp registration dialogues. By the end of the day, all automated Cypress workflows and frontend unit tests passed successfully.

---

### Week 19 — CI/CD Pipeline & Production Cloud Deployment
> **Schedule:** Week 19, Day 1 (Friday)  
> **Word Count:** 76 words

We orchestrated the production deployment of the entire RedFlow ecosystem. We configured automated GitHub Actions CI/CD pipelines to build optimized production bundles and run linting checks. The React frontend was deployed with global CDN distribution, while the Express API was containerized and hosted with SSL termination and automatic load balancing. Production MongoDB Atlas clusters were secured with IP allowlisting and encrypted backups. We verified that live QR scans routed accurately across public HTTPS production domain endpoints.

---

### Week 20 — User Acceptance Testing (UAT) & Project Handover
> **Schedule:** Week 20, Day 1 (Friday)  
> **Word Count:** 73 words

In our final week, we conducted comprehensive User Acceptance Testing (UAT) with medical practitioners, voluntary donors, and hospital administrative staff. We documented technical architecture manuals, API specifications, and administrative operating procedures. Our team presented the fully operational RedFlow platform to project evaluators, demonstrating live donor registration, emergency matching, and QR-based blockchain certificate verification. The project concluded with enthusiastic stakeholder sign-off, celebrating a robust, transparent, life-saving blood supply network ready for real-world healthcare deployment.

---

## Word Count Verification Summary

| Week | Title / Milestone | Exact Word Count | Status |
| :---: | :--- | :---: | :---: |
| **W1** | Problem Discovery & Scope | 76 words | Valid (70–80) |
| **W2** | Architectural Blueprint & DB Schema | 76 words | Valid (70–80) |
| **W3** | Cryptographic & Smart Contract Design | 79 words | Valid (70–80) |
| **W4** | Server Setup, Auth & JWT/OAuth | 78 words | Valid (70–80) |
| **W5** | Core RESTful API & Inventory | 78 words | Valid (70–80) |
| **W6** | Solidity Contracts & Ganache EVM | 75 words | Valid (70–80) |
| **W7** | Frontend Scaffolding & Design System | 76 words | Valid (70–80) |
| **W8** | MoHFW Pre-Screening & 90-Day Engine | 76 words | Valid (70–80) |
| **W9** | Donor Dashboard & SOS Alerts | 77 words | Valid (70–80) |
| **W10** | Youth Camp Portal & RSVP Flow | 76 words | Valid (70–80) |
| **W11** | SMPS Admin Console & Cold Chain | 75 words | Valid (70–80) |
| **W12** | Geospatial Leaflet Map & Matching | 74 words | Valid (70–80) |
| **W13** | Ethers.js Bridge & On-Chain Minting | 75 words | Valid (70–80) |
| **W14** | 4-Stage Traceability & Serology Panel | 73 words | Valid (70–80) |
| **W15** | Public Blockchain Verification Portal | 73 words | Valid (70–80) |
| **W16** | Dynamic Canvas Certificate & QR Engine | 78 words | Valid (70–80) |
| **W17** | Security Audit, Rate Limiting & Atlas | 75 words | Valid (70–80) |
| **W18** | End-to-End Stress Testing & UI Polish | 76 words | Valid (70–80) |
| **W19** | CI/CD Pipeline & Cloud Deployment | 76 words | Valid (70–80) |
| **W20** | UAT Testing & Final Project Handover | 73 words | Valid (70–80) |
