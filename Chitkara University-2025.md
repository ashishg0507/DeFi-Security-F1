# **Problem Statement: Full-Cycle Security & Mitigation for DeFi to be used in Formula-1**  

**The security of a Decentralized Finance (DeFi) transaction is a dual-layered process: it requires ensuring the underlying smart contract is secure against exploitation, and that the transaction itself is protected from malicious market behavior (Maximal Extractable Value or MEV).**

**Your team's challenge is to build a complete Full-Cycle MEV Defense Ecosystem for Formula-1 that integrates proactive smart contract security via SecureDApp's Audit Express with a real-time attack detection and mitigation system.**

###  **Phase I: Smart Contract Hardening (The SecureDApp's Audit Express Mandate)**

**Before any mitigation system is effective, the smart contract it interacts with must be robust and secure against known vulnerabilities that facilitate MEV extraction.**

1. **Vulnerability Identification & Tool Use: Take a provided (or self-created) vulnerable DeFi-related smart contract. The team must scan this contract using the SecureDApp's Audit Express tool to generate a baseline audit score and a detailed vulnerability report. Direct use of the SecureDApp's Audit Express tool is mandatory.**  
2. **MEV-Focused Remediation: Based directly on the SecureDApp's Audit Express report, the team must implement code fixes, prioritizing vulnerabilities (e.g., logic flaws, access control issues, inadequate slippage enforcement) that could be exploited by MEV bots to manipulate prices or extract value.**  
3. **Security Goal: The team must iteratively rescan and fix the code until they achieve a documented Target Security Score (e.g., A+ or 95%+) in the SecureDApp's Audit Express report, effectively eliminating Critical and High-severity findings.**

###   **Phase II: Front-Running Attack Detection & Mitigation System (The DApp Build)**

**Using the newly hardened smart contract from Phase I as the secure base layer, build a functional middleware DApp or dashboard that provides real-time protection to users interacting with that contract. The UI of the DApp/dashboard should be themed on Formula-1 and provide actionable advice on security improvements as well as where can you use this smart contract and DApp/dashboard in Formula-1.**

| Component | Functionality Required |
| :---- | :---- |
| **Real-Time Detection** | **Detect suspicious mempool behavior, including sandwich attacks, front-running, and other MEV patterns, specifically targeting transactions aimed at the hardened contract.** |
| **Mitigation Integration** | **Integrate a private transaction relayer (e.g., Flashbots) to allow users to safely submit transactions, bypassing the public mempool where MEV attacks originate.** |
| **User Interface** | **Shows flagged transactions, affected users, and potential slippage losses in real-time.** |
| **Bonus Feature** | **Includes a simulation mode where users can test transactions before submitting to predict front-running risks.** |

###     **Evaluation Criteria: Full-Cycle Security & Mitigation**

| Metric | Description | Evaluation Criteria |
| :---- | :---- | :---- |
| **SecureDApp's Audit Express Compliance & Fix Quality** | **Evidence that the team directly used SecureDApp's Audit Express to eliminate vulnerabilities.** | **MANDATORY: Submission of initial and final SecureDApp's Audit Express Reports/Screenshots showing the elimination of all Critical/High-severity findings, and adherence to the highest possible security score.** |
| **Detection Accuracy** | **How well the system identifies front-running / sandwich attacks in the mempool.** | **% of correctly flagged malicious transactions vs. total simulated attacks on the Phase I hardened contract.** |
| **Real-Time Performance** | **Speed at which transactions are analyzed and flagged.** | **Time from transaction broadcast till detection ( \< 1 second ideal).** |
| **User Impact Awareness** | **Clarity of information about affected users, potential losses, and mitigation paths.** | **Quality of dashboard visualization, ease of understanding, and actionable advice (e.g., "Contract is secure, but front-running risk detected, recommending Flashbots. Where can the smart contract be used in Formula-1, etc").** |

