# AI Consulting for Swiss SMEs: The Complete Guide to Choosing Your Partner in 2026

> A practical pillar guide to AI consulting for Swiss SMEs: what a consultant delivers, how to pick a first use case, which legal checks come first, how to compare providers and how to accept the result.

Source: https://iapmesuisse.ch/en/blog/ai-consulting-sme-switzerland-guide-2026

---

AI consulting for a Swiss SME is useful when it ends with a decision you can defend: one process chosen for a reason, a legal position written down, a pilot with an acceptance test, and a named owner inside the company. It is not useful when it ends with a slide deck about "opportunities". This guide explains how to scope an engagement, which questions to put to a provider, what the Swiss and European rules change in practice, and how to check that the work did what it was meant to do.

The text is a method, not a market survey. It contains no performance figures from named clients, no custom project scope list and no ranking of vendors. Where a number appears in a worked example, it is an invented illustration and is labelled as such. For a side-by-side look at provider categories, the [comparison of AI agencies for Swiss SMEs](https://iapmesuisse.ch/en/blog/agence-ia-pme-suisse-comparatif) goes through the market; this page explains how to decide before you compare.

## The short answer

A Swiss SME should buy AI consulting when three conditions are met. First, a concrete process hurts: it takes too long, produces too many corrections or depends on one person. Second, someone in the company can own the result after the consultant leaves. Third, the data involved can lawfully be processed by the tools being considered. If one of those is missing, the first purchase should be a short diagnostic, not a build.

Expect a good engagement to deliver five things in writing: a ranked list of candidate processes with the reason for each rank, a data and legal assessment for the chosen one, a pilot plan with success and stop criteria, the pilot itself or a specification precise enough for another party to build it, and a handover file that a non-specialist employee can follow. Anything beyond that, such as a roadmap for several years, is optional and should be justified by what the diagnostic found.

## What an AI consultant actually does

The word "consulting" covers different jobs. Naming the job you want avoids paying for another one.

| Job | What you receive | Typical owner on your side | Evidence it was done well |
| --- | --- | --- | --- |
| Diagnostic | Map of processes, candidate use cases, constraints | Managing director or operations lead | Each candidate has a stated baseline and a reason it was kept or dropped |
| Legal and data review | Record of data categories, tool locations, retention, risk notes | Person in charge of data protection, or an external adviser | Every data flow is traced to a purpose and a legal basis |
| Pilot design | Scope, test set, acceptance criteria, stop rule | Process owner | A colleague could run the acceptance test without the consultant |
| Build or configuration | Working automation, assistant or integration | Process owner and IT | Documented inputs, outputs, exceptions and rollback |
| Training | Sessions and exercises tied to your own documents | Team lead | Participants complete a real task afterwards |
| Governance support | Usage policy, approval rules, review calendar | Management | The policy names who can approve a new tool |

Many engagements bundle several of these. That is fine, but ask for each to be described separately so you can see which part you are paying for and which deliverable proves it exists.

### What a consultant should not do on your behalf

A consultant can recommend, prepare and test. Three decisions stay with you. The first is whether a process may be handled by a system at all, which involves your professional duties and your contracts with clients. The second is which personal data may leave your environment. The third is who is accountable when the output is wrong. If a provider presents these as technical details to be settled on their side, treat that as a warning sign.

## When you do not need a consultant

Consulting has a cost in time even before any invoice. Several situations are better served by a simpler route.

If you want to try a general assistant for drafting and summarising, a small internal trial with a written rule on what may be pasted into it is enough. The [guide to free AI tools for Swiss SMEs](https://iapmesuisse.ch/en/blog/outils-ia-gratuits) covers that starting point. If your problem is that nobody has time to learn the tools, training is the better purchase, and the [executive AI training guide](https://iapmesuisse.ch/en/blog/formation-ia-dirigeants) describes what to ask for. If your question is purely legal, such as whether a tool complies with the revised Federal Act on Data Protection, a lawyer or a data protection adviser answers it more reliably than a technical consultant.

Consulting becomes worth the effort when a process crosses several systems or several people, when the data is sensitive, or when the cost of a wrong output is high enough that you need an acceptance method and not just a demonstration.

## Choosing the first use case

Most failed projects pick the use case because it is fashionable or because a vendor demonstrated it well. A better method starts from the work.

### Step 1: list candidate processes

Ask each team to name the tasks that generate rework, delays or complaints. Keep tasks that repeat at least weekly, because a rare task gives you too few examples to test. Write each as a verb phrase with an input and an output, for example "turn a supplier email with an attachment into a filed record with the right reference".

### Step 2: score with criteria you can verify

Use a short matrix and fill it with observed facts, not opinions. The following criteria work for most SMEs.

| Criterion | Question to answer | How to check it |
| --- | --- | --- |
| Frequency | How often does the task occur? | Count occurrences in the last four weeks |
| Time per occurrence | How long does a competent person spend? | Time five real cases |
| Error cost | What happens when the output is wrong? | Name the last two errors and their consequence |
| Data sensitivity | Does it involve personal, client or confidential data? | List the fields actually present |
| Input quality | Are inputs consistent enough to test? | Collect twenty real examples |
| Ownership | Who will maintain and review it? | Name a person, not a department |

Score each criterion on a three-level scale and write one sentence of evidence beside it. A candidate with high frequency, moderate error cost, low data sensitivity and a named owner is a better first pilot than a spectacular case with ambiguous ownership.

### Step 3: define the baseline before touching a tool

A baseline is the current performance measured the same way you will measure the pilot. For a document task, record the time per document, the proportion needing correction and the number of exceptions. Without it, any improvement is a feeling. This step is where a consultant adds value cheaply, because it forces precision about a process that everyone believes they understand.

### An illustrative calculation

The following arithmetic is an invented example to show the method, not a result from a client. Suppose a team handles forty incoming documents a week, each taking twelve minutes, so about eight hours weekly. A pilot is accepted only if a reviewer needs on average no more than five minutes per document including corrections, and if fewer than one document in ten is returned for rework. If the measured result is seven minutes with one document in five returned, the pilot fails its own test and the right outcome is to adjust the scope or stop. The point of writing the thresholds down first is that the decision no longer depends on enthusiasm.

## The Swiss legal and governance gate

Before a pilot touches real data, the company needs a written position on a few legal questions. This does not require a long document. It requires that each question has an answer and a date.

### The revised Federal Act on Data Protection

The revised Federal Act on Data Protection (FADP, in French nLPD, in German nDSG) has applied since 1 September 2023. For an AI project the practical consequences are these. You must know which personal data the system processes and for what purpose. You must inform the people concerned in a way that matches the processing. If a processor outside Switzerland receives personal data, the transfer needs a recognised basis, and the contract with the provider must cover security and the use of the data. Automated individual decisions with significant effects on a person carry specific duties. The Federal Data Protection and Information Commissioner publishes guidance on the Act, and it is the reference to read before relying on a vendor's marketing statement. Our [overview of nLPD obligations for AI projects](https://iapmesuisse.ch/en/blog/nlpd-ia-obligations-pme) goes deeper into the checklist.

### The European AI Act and Swiss companies

Switzerland is not an EU member, but Regulation (EU) 2024/1689, the AI Act, can still matter to a Swiss SME. It applies to providers placing AI systems on the EU market and to certain uses where the output is used in the Union. A Swiss company serving customers in Germany, France or Italy should check whether its product or service falls within that scope. The Regulation entered into force on 1 August 2024, with obligations applying in stages; the ban on certain practices applied first, and further obligations follow on later dates that the institutions have been adjusting. Verify the current timetable on custom project scope-Lex or with an adviser before relying on a date from any article, including this one. The [AI Act guide for Swiss SMEs](https://iapmesuisse.ch/en/blog/ai-act-eu-pme-suisse-conformite-2026) explains the classification logic.

Switzerland has also chosen to align with the Council of Europe's framework convention on artificial intelligence and to prefer sector-specific adjustments over a single horizontal law. The details continue to evolve, so a consultant should tell you the date on which they checked the status.

### Professional secrecy and sector rules

Some activities carry duties that exceed data protection. Lawyers, physicians, fiduciaries and some financial intermediaries handle information under professional secrecy or supervisory rules. For them, the question is not only whether a tool is secure but whether sending a case file to it is consistent with the duty owed to the client. In regulated finance, the supervisor's expectations on outsourcing and risk apply. A consultant who has not asked which profession you practise has skipped the most important question.

### Employees and monitoring

Tools that observe employees, score their productivity or analyse their communications raise labour-law and data protection issues. A pilot that uses staff emails to train or tune a system needs a clear internal communication and a legal check. Keep staff-facing tools in the diagnostic, not in the first pilot.

### A one-page legal record

For the chosen use case, ask the consultant to produce a record with these fields: purpose; categories of data and whether special categories are involved; data subjects; tool and hosting location; provider and sub-processors; retention; who can access outputs; transfer basis if data leaves Switzerland; human review step; date and author. This record is also what you hand to an auditor, an insurer or a large client who asks how you use AI.

## Provider types and what each is good at

No category is better in general. The fit depends on the size of your problem and the people available to you.

| Provider type | Strengths | Weaknesses to probe | Good fit |
| --- | --- | --- | --- |
| Independent consultant | Direct access, flexible scope | Capacity, continuity if unavailable | Diagnostic, small pilot |
| Boutique AI agency | Hands-on build, tool knowledge | Dependence on a few people, tool bias | Pilot and integration |
| Large consultancy | Governance, programme management | Distance from SME reality, team rotation | Regulated or multi-site organisations |
| Software vendor services | Deep knowledge of their own product | Neutrality, lock-in | When the tool is already chosen |
| Fiduciary or IT service provider already serving you | Knows your systems and people | May lack AI-specific experience | Extending an existing relationship |
| Universities and innovation agencies | Research depth, access to funding schemes | Slower pace, different incentives | Projects with a research component |

Ask any provider to name a case in which they advised against building something. A consultant who has never recommended stopping is selling a service, not giving advice.

### Language and region

Swiss SMEs operate in several languages. A consultant serving a Zurich company needs to handle Swiss German context and standard German documents; one serving Romandie needs French legal and administrative vocabulary; Ticino adds Italian. If your documents are multilingual, the test set must be too, and acceptance must be run by someone who reads each language. Region-specific resources on this site include the [guide for AI consultants in Lugano and Ticino](https://iapmesuisse.ch/en/blog/ai-consultant-lugano-ticino-guide-2026) and the Swiss SME consulting guide.

## Questions to put to a provider

Use the same questions with every candidate, and write down the answers so you can compare them later.

- Which part of the work will be done by whom, and who will be the contact if that person leaves?

- Which tools will you recommend, and do you have a commercial relationship with any of them?

- Where will our data be processed, and which sub-processors are involved?

- How do you test a pilot, and who writes the acceptance criteria?

- What would make you recommend that we stop?

- What do we own at the end: documents, prompts, configurations, test sets, scripts?

- What happens when the underlying model or tool changes its behaviour?

- How do you document the human review step?

- Can you show an example of a handover document, with client details removed?

- How do you handle a case where the output is wrong and the client has acted on it?

The answers matter less than their precision. A vague answer to question three is a reason to ask again in writing.

### Warning signs

Be cautious when a provider guarantees a percentage improvement before seeing your process, refuses to name the tools involved, treats the legal gate as a later step, proposes to start with your most sensitive data, cannot say what happens at the end of the contract, or presents a demonstration built on invented data as proof of fit. None of these proves bad faith, but each indicates that the scoping work has not been done.

## Scoping the engagement in writing

A written scope protects both sides. Here is what it should contain.

**Objective.** One sentence naming the process and the intended change, for example "reduce the manual preparation of supplier documents to a review task".

**Inputs and outputs.** What goes in, what comes out, in which format and into which system.

**Out of scope.** Explicit exclusions. These are often more useful than the inclusions, because they stop scope growth.

**Data.** The categories involved, where they are processed, and what is forbidden, such as client files under professional secrecy.

**Acceptance.** The test set, how it is built, who runs it, the thresholds and the stop rule.

**Roles.** The process owner, the reviewer, the technical contact, the data protection contact and the decision-maker.

**Deliverables and dates.** Each deliverable named, with the evidence of completion.

**Handover.** What documentation is delivered, and a session in which your team runs the process without the consultant.

**Change control.** How a change in scope is requested and approved.

**Exit.** What happens to data, accounts and configurations at the end.

## Running the pilot

A pilot is a limited, supervised use of a system on real work. It differs from a demonstration because it can fail.

### Build the test set first

Collect real examples before building anything. Include ordinary cases, difficult cases and cases that should be refused or escalated. Keep a portion aside that nobody uses while tuning, so the final test is honest. If real documents contain personal data, decide before collection how they are anonymised or protected.

### Keep a person in the loop

During the pilot, a named reviewer checks every output. Record what the reviewer changed and why. The categories of change are more informative than the totals: wrong extraction, wrong classification, missing context, wrong tone, a case that should have been escalated. These categories tell you whether the fix is configuration, better inputs, a narrower scope or an unsuitable process.

### Log exceptions

An exception is a case the system could not handle or handled incorrectly. Count them, describe them and decide for each whether to handle it by a rule, by training, or by leaving it to a person permanently. Leaving a category to a person is a legitimate design decision, not a failure.

### Decide with the stop rule

At the end of the planned period, compare the measured result with the thresholds. There are three honest outcomes: accept and extend, adjust and retest, or stop. Stopping is a successful outcome of a pilot when it prevents a larger mistake.

## Measuring results without inflating them

Measure the same things as in the baseline: time per case, proportion corrected, exceptions, and where relevant the delay between receipt and completion. Add the time spent on review and maintenance, because a system that saves ten minutes of typing and costs ten minutes of checking has saved nothing. Report results as ranges with the number of cases they are based on. A result computed on twenty cases is a signal, not a proof.

Separate effects you can attribute from effects you cannot. A faster turnaround may come from the automation or from a quieter month. If seasonality matters, compare like periods. Do not publish or tell clients a figure you cannot reproduce from your own records.

## Governance after the pilot

A first success creates the next problem: staff start using other tools without telling anyone. A light governance layer prevents that.

Write a usage policy of one or two pages. It says which tools are approved, what data may be entered, what must never be entered, who may approve a new tool and how to report a problem. Keep a register of tools and processes using AI, with the owner and the review date. Schedule a review each quarter to check whether the tools, the terms of service or the regulation have changed. Train people on the policy with examples from their own work, not abstract rules.

The [guide to the data protection officer role for AI](https://iapmesuisse.ch/en/blog/dpo-nlpd-ia-obligations-pratiques-pme-suisse) describes how to allocate these responsibilities in a small company, and the [free AI audit checklist](https://iapmesuisse.ch/en/blog/audit-ia-gratuit-pme-suisse-checklist-nlpd) gives a self-assessment you can run before involving any provider.

## Funding and support

Several public schemes can reduce the cost of a project that involves research or innovation, and a consultant familiar with them can save you weeks. Innosuisse, the Swiss innovation agency, offers instruments for SMEs that cooperate with research institutions, and cantons run their own programmes with different conditions. Eligibility rules, deadlines and the nature of the support change, so confirm them on the official pages before planning around them. The [guide to AI subsidies and digitalisation aid](https://iapmesuisse.ch/en/blog/ia-subventions-aides-digitalisation-pme-suisse-2026) summarises where to look, without quoting amounts that would soon be out of date.

## A 90-day plan

The plan below is a template to adapt, not a promise.

**Days 1 to 15: diagnosis.** Interview each team, list candidate processes, collect examples, time five cases of each shortlisted process and write the baseline. Deliverable: a ranked list with evidence.

**Days 16 to 30: gate.** Choose one process. Complete the legal record, define the test set, agree roles and write the acceptance criteria. Deliverable: signed scope and legal record.

**Days 31 to 60: pilot.** Build or configure the minimum system, run it on the test set, then on live cases with a reviewer. Log exceptions weekly. Deliverable: pilot log.

**Days 61 to 75: decision.** Compare results with thresholds, decide to accept, adjust or stop, and write the decision with its reasons.

**Days 76 to 90: handover and policy.** Document the process, train the owner, publish the usage policy, set the quarterly review date and choose the next candidate from the ranked list.

If the first fifteen days show that no candidate has a clear owner or usable inputs, stop there. The diagnostic will have been worth its cost.

## Typical mistakes and how to avoid them

**Starting with the tool.** A tool chosen before the process is understood tends to shape the process around itself. Choose the process first and the tool second.

**Testing on perfect examples.** Clean samples produce impressive results that do not survive real mail. Use messy, real cases.

**No owner.** A system without an owner decays. Name a person with time allocated.

**Ignoring the exceptions.** The cases the system cannot handle often carry the highest risk. Design what happens to them.

**Confusing a draft with a decision.** An assistant can prepare a letter or a classification. A person signs it, and your documentation should show that.

**Letting data drift into free tools.** Employees under time pressure paste what they have. Give them an approved alternative and a clear rule.

**Reporting uncontrolled gains.** An unverifiable improvement figure becomes a liability when a client or auditor asks for its basis.

## Frequently asked questions

**How long should an AI consulting engagement last for a small company?** A diagnostic usually fits in a few weeks, and a first pilot in one to two months after that. If a provider proposes a long programme before any pilot has run, ask what the first checkpoint is and what decision it informs.

**Do we need to hire an AI specialist first?** Not necessarily. You need a process owner and someone who can answer for data protection. Technical depth can be supplied by the provider, provided that the handover leaves your team able to run and review the system.

**Can a consultant guarantee compliance?** No honest provider can guarantee it in general. A consultant can document the analysis, point out the applicable rules and propose measures. The responsibility for the decision stays with the company, and complex questions belong to a lawyer.

**Is it safe to use public AI assistants with client data?** It depends on the contract and settings of the service, the nature of the data and your professional duties. As a default, do not enter client personal data or secrets into a service you have not reviewed. Prefer an approved tool with documented data handling.

**What if our documents are in several languages?** Build the test set in every language you use and have someone who reads each one accept the results. Performance often differs between languages and between standard and dialect-influenced writing.

**How do we compare two proposals?** Put them in the scope structure above and compare the deliverables, the acceptance criteria, the data handling and the exit conditions. A proposal that cannot be mapped to that structure is incomplete.

**When should we stop?** When the pilot misses the thresholds you set and the exception analysis shows no cheap fix, when the legal review finds a blocker, or when no one can own the result. Document the reasons so that the next attempt starts from them.

## Limits of this guide

This guide describes a method. It does not replace legal advice, and the rules it mentions are changing; check the official sources named below on the day you decide. It does not evaluate individual providers, and it does not promise any particular result. Examples are illustrative. If your activity is regulated, involve the relevant adviser before the pilot and not after.

## Cities and regions

The method above applies in every region, but the practical setting differs. Zurich, Basel and Bern concentrate German-speaking finance, insurance, industry and public bodies; Geneva and Lausanne bring French-language administration, international organisations and a strong research base; Ticino adds Italian and cross-border business with Lombardy. Choose a provider who can work in the languages of your documents and who knows the regulators your sector answers to. Regional detail is on the [cantons pages](https://iapmesuisse.ch/en/cantons) and in the [guide for Lugano and Ticino](https://iapmesuisse.ch/en/blog/ai-consultant-lugano-ticino-guide-2026).

## Where to continue

This page is the hub of a group of guides. Go to the one that matches your next question.

- Choosing between providers: [AI agencies for Swiss SMEs compared](https://iapmesuisse.ch/en/blog/agence-ia-pme-suisse-comparatif)

- Regional context: AI consulting in Switzerland for SMEs and [Lugano and Ticino](https://iapmesuisse.ch/en/blog/ai-consultant-lugano-ticino-guide-2026)

- Legal framework: [nLPD obligations](https://iapmesuisse.ch/en/blog/nlpd-ia-obligations-pme) and [the EU AI Act for Swiss SMEs](https://iapmesuisse.ch/en/blog/ai-act-eu-pme-suisse-conformite-2026)

- Self-assessment: [free AI audit checklist](https://iapmesuisse.ch/en/blog/audit-ia-gratuit-pme-suisse-checklist-nlpd)

- Value and measurement: [return on AI and digital transformation](https://iapmesuisse.ch/en/blog/roi-ai-digital-transformation-swiss-sme-2026)

- Funding: [subsidies and digitalisation aid](https://iapmesuisse.ch/en/blog/ia-subventions-aides-digitalisation-pme-suisse-2026)

- Service page: [AI consulting](https://iapmesuisse.ch/en/consulting)

To discuss a specific process, [request a short exchange](https://iapmesuisse.ch/en/contact). The first step is a conversation about your process and your constraints, not a proposal.

## Official sources to check

- Federal Act on Data Protection and ordinance, on the Swiss federal legislation portal (fedlex.admin.ch)

- Federal Data Protection and Information Commissioner, guidance on artificial intelligence and data protection (edoeb.admin.ch)

- Regulation (EU) 2024/1689 on artificial intelligence, on custom project scope-Lex (custom project scope-lex.europa.eu)

- Council of Europe Framework Convention on Artificial Intelligence and human rights, democracy and the rule of law (coe.int)

- Innosuisse, the Swiss Innovation Agency, funding instruments for SMEs (innosuisse.ch)

- Federal Council publications on the Swiss approach to AI regulation (admin.ch)

Reviewed on 9 December 2026. Regulatory dates and funding conditions can change; verify them at the source before acting.

## Method and reliability

This guide is connected to IAPME Suisse pillar pages and the most useful references for Swiss SMEs.

- Swiss federal sources for regulation, data, innovation and cybersecurity.

- Recognized consulting firms for AI adoption, agents and governance.

- Internal links to business guides so the reading path stays focused on SME use cases.

## Reference sources

- [Swiss SME Portal - artificial intelligence](https://www.kmu.admin.ch/en/opportunities-of-artificial-intelligence)Swiss federal source on AI opportunities for SMEs.

Federal source

- [Swiss SME Portal - SME digitalization](https://www.kmu.admin.ch/en/support-to-the-digitization-of-smes)Federal reference on digital transformation and Swiss SME competitiveness.

Federal source

- [FDPIC - current data protection law applies to AI](https://www.edoeb.admin.ch/en/update-current-legislation-directly-applicable-ai)Swiss federal authority confirming that data protection law applies to AI processing.

Federal source

- [Innosuisse - Swiss Innovation Agency](https://www.innosuisse.admin.ch/en)Federal source for innovation, R&D and knowledge transfer in Switzerland.

Federal source

- [NCSC - National Cyber Security Centre](https://www.ncsc.admin.ch/ncsc/en/home.html)Swiss federal reference for cybersecurity, phishing, fraud and digital resilience.

Federal source

- [Google Search Central - helpful, reliable content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)Official reference for useful, sourced, people-first content.

Official source

- [Google Search Central - generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)Official Google guidance for visibility in Search and generative experiences.

Official source

- [Google Search Central - Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article)Official reference for helping Google understand article titles, images and dates.

Official source

## Find our AI agency in your city

Valais

Sion

See services →

[ValaisSionSee services →](https://iapmesuisse.ch/en/villes/sion)

Geneva

Geneva

See services →

[GenevaGenevaSee services →](https://iapmesuisse.ch/en/villes/geneve)

Vaud

Lausanne

See services →

[VaudLausanneSee services →](https://iapmesuisse.ch/en/villes/lausanne)

Neuchâtel

Neuchâtel

See services →

[NeuchâtelNeuchâtelSee services →](https://iapmesuisse.ch/en/villes/neuchatel)

Contact

## Tell us about your AI project

Share your goal, company context and the workflows you want to automate. We will answer with a clear next step.

- 1Votre contexte

- 2Le besoin à traiter

- 3Une prochaine étape claire

[Back to blog](https://iapmesuisse.ch/en/blog)

<!-- geo-md-snapshot -->
