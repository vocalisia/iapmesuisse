# Mobile Device Management for Swiss SMEs: A Practical Guide

> MDM, BYOD and the FADP for Swiss SMEs: baseline policies, lost-device and offboarding steps, employee privacy limits and a rollout checklist.

Source: https://iapmesuisse.ch/en/blog/gestion-securisee-appareils-mobiles-pme-suisse

---

## Mobile Device Management for Swiss SMEs: A Practical Guide

Smartphones, tablets and laptops have become the main workplace for many employees of Swiss SMEs. Email, calendars, customer files, accounting apps and messaging all sit on devices that leave the office every evening, travel on trains and are occasionally left in a restaurant. Mobile device management is the discipline of keeping those devices, and the company data on them, under control without turning the employer into a supervisor of private lives.

This guide is written for owners and managers of small and medium-sized businesses in Switzerland. It explains the terms you will meet (MDM, MAM, UEM), the main ownership models, the policies that form a sensible baseline, and the legal frame set by the revised Federal Act on Data Protection, the Code of Obligations and employment law. It does not rank products and makes no promises about results. It describes what has to be decided, who should decide it and in which order.

> For the wider context of digitalisation and automation in small businesses, see our [practical guide to AI automation for Swiss SMEs](https://iapmesuisse.ch/en/automatisation-ia-pme-suisse).

## Short answer

- **What it is:** Mobile device management (MDM) lets a company enrol devices, apply security settings, distribute apps and lock or wipe a device remotely. Mobile application management (MAM) protects company data inside specific apps without managing the whole device. Unified endpoint management (UEM) covers phones, tablets and computers from one console.

- **Why it matters:** A lost phone with an open mailbox is a data protection incident. The FADP requires data security appropriate to the risk, and mobile devices are part of that risk.

- **Baseline policies:** screen lock, encryption, current operating system, controlled apps, separation of work and private data, remote lock and wipe, multi-factor authentication and conditional access.

- **BYOD is possible, with limits:** On private devices the employer manages only the work part. No access to private photos, messages or browsing, selective wipe only, a written usage policy and full transparency towards employees.

- **What it does not replace:** backups, training, a clear incident procedure and someone in the company who is responsible for the topic.

## MDM, MAM and UEM: what the terms mean

The vocabulary in this market is used loosely. The distinctions below are the ones that matter for decisions.

### Mobile device management (MDM)

MDM manages the device as a whole. Once a device is enrolled, an administrator can enforce settings such as a passcode, require encryption, configure Wi-Fi and VPN profiles, install or remove company apps, check the operating system version and, if necessary, lock or erase the device remotely. Full MDM is the natural choice for devices the company owns.

### Mobile application management (MAM)

MAM works at the level of individual apps. The company does not take control of the device but applies rules to the apps that handle company data: for example, requiring a PIN to open the work email app, preventing copying from a business app into a private app, or blocking the saving of attachments to personal storage. If the employee leaves, the company data within those apps can be removed while the rest of the phone is untouched. MAM is often the better fit for private devices or for external staff.

### Unified endpoint management (UEM)

UEM is the umbrella term for products that manage mobile devices and computers together, frequently combined with identity management and app protection. For an SME, the practical advantage is a single place to see which devices access company data and whether they meet the rules. Microsoft Intune is one example of such a product; other UEM and MDM products are available from various vendors, some focused on Apple devices, others on mixed fleets. Which one suits you depends mainly on the email and identity platform you already use, the operating systems in your fleet and who will administer it.

| Approach | What is managed | Typical use | Privacy impact on the user |
| --- | --- | --- | --- |
| MDM (full device) | Entire device: settings, apps, wipe | Company-owned phones, tablets, laptops | High, acceptable on company property with transparency |
| MDM with work profile or user enrolment | Separate work area on the device | Private devices used for work | Limited to the work area |
| MAM (app protection) | Company data within selected apps | Private devices, freelancers, occasional access | Low |
| UEM | Phones, tablets and computers from one console | Mixed fleets, growing companies | Depends on the mode used per device |

## Ownership models: company-owned, BYOD and COPE

Before choosing any tool, decide who owns the devices and what private use is allowed. Technical settings and legal obligations follow from this decision.

### Company-owned, business only

The company buys the device, enrols it before handing it over and allows only business use. Control is at its highest and the rules are simplest to explain. In practice, a strict "business only" rule is hard to enforce on a smartphone that the employee carries around all day, and many companies tolerate some private use anyway. If you do, say so in writing, because tolerated private use creates private data on company property.

### BYOD (bring your own device)

Employees use their own phones for work email, calendars and business apps. The company saves on hardware and employees carry a single phone. In return, the company has far fewer rights over the device. It may protect its own data but must leave everything else alone. BYOD should be based on app protection or a separated work area, never on full device control.

### COPE (corporately owned, personally enabled)

The company owns and manages the device but explicitly allows private use, usually within a separated personal area. COPE combines the control of company ownership with a clear space for private life. It requires the most careful policy, because the device belongs to the employer while part of its content belongs to the employee.

| Criterion | Company-owned, business only | BYOD | COPE |
| --- | --- | --- | --- |
| Who owns the device | Company | Employee | Company |
| Management scope | Full device | Work area or apps only | Full device, with separated private area |
| Remote wipe | Full wipe possible | Selective wipe of company data only | Full wipe possible, with prior notice and a chance to save private data where feasible |
| Private data on the device | Should not exist, but often does | Majority of the content | Expected and permitted |
| Policy effort | Low to medium | High | High |
| Suitable for | Field staff, shared devices, sensitive roles | Office staff with occasional mobile access | Managers and staff who need one phone for everything |

## Baseline policies every SME should apply

The following settings form a reasonable minimum. They correspond to the basic protective measures that the Federal Office for Cybersecurity recommends to businesses, applied to mobile devices.

### Screen lock

Require a passcode, PIN or biometric unlock, with an automatic lock after a short period of inactivity. Set a minimum length and block trivial codes. A screen lock is the single most effective protection when a device is lost, because modern operating systems tie encryption to the unlock code.

### Encryption

Current iOS, iPadOS and Android devices encrypt storage by default once a screen lock is set. For laptops, enable full-disk encryption and make sure that recovery keys are stored centrally and not only on a note in the drawer. Your management console should report devices that are not encrypted.

### Operating system updates

Define a minimum operating system version and a period within which updates must be installed. Devices that no longer receive security updates from their manufacturer should be removed from service. This is a common weak spot in small companies, where old phones are passed on to new employees.

### App control

On company devices, distribute business apps from the management console and decide whether employees may install other apps. On all devices, allow installation only from the official app stores and block sideloading where the platform allows it. Keep a short list of approved apps for business data, including messaging and file sharing.

### Separation of work and private data

Business data should stay in business apps and business storage. Use the platform's separation mechanisms (described below) and app protection rules that prevent copying company data into private apps or personal cloud storage. Separation protects the company and, just as importantly, protects the employee's private sphere.

### Remote lock and wipe

Every managed device must be lockable and erasable remotely. On company devices, a full wipe should be possible. On private devices, only the work area or the company data within managed apps may be removed. Test both before you rely on them.

### Multi-factor authentication

Protect email, file storage and every business application accessible from mobile devices with multi-factor authentication. An authenticator app or a hardware key is preferable to codes sent by text message. Multi-factor authentication protects accounts even when a password has been phished.

### Conditional access

Conditional access links the security state of the device to access rights. A device that is not enrolled, not encrypted or running an outdated operating system is denied access to company email and files until the problem is fixed. This turns policies from recommendations into rules and is one of the main reasons to combine device management with your identity platform.

## Platform mechanisms in brief

The two dominant mobile platforms offer built-in mechanisms for business use. Product consoles build on them. Always check the vendor's current documentation, because names and details change between operating system versions.

### Android Enterprise and the work profile

Android Enterprise is Google's framework for business use of Android devices. On personally owned devices, it creates a work profile: a separate container for work apps and data, usually marked with a briefcase icon. According to Google's documentation, the organisation manages the work profile while the personal side remains outside its control. Removing the work profile deletes the work apps and data and leaves personal content in place. For company-owned devices, Android Enterprise also supports fully managed modes, including dedicated devices for a single purpose such as a warehouse scanner.

### Apple Business Manager and User Enrolment

Apple Business Manager is Apple's web portal for organisations. It connects company-owned devices to your management service so that they are enrolled automatically when first switched on, and it is also used to distribute apps and to manage business accounts. For personally owned devices, Apple offers User Enrolment. Apple describes it as intended for BYOD: managed data is kept separate from personal data and the organisation's view and control of the device are limited compared with full management. Apple publishes the details in its platform deployment documentation.

### What this means in practice

For company devices, use automated enrolment (Apple Business Manager, or Android zero-touch or comparable enrolment) so that devices are managed from the first start and cannot simply be reset and removed from management. For private devices, use the work profile on Android and User Enrolment or app protection on Apple devices. Avoid full device management of private phones.

## Lost or stolen device: the procedure

When a device disappears, speed matters more than perfection. Write the procedure down, make sure every employee knows whom to call and test it at least once.

- **Report immediately.** The employee informs the designated contact, by phone if possible, also outside office hours. Keep the number on a card or in the employee's private phone, not only on the lost device.

- **Lock and locate.** The administrator locks the device remotely and displays a contact message on the lock screen. Location features may be used to recover the device, within the limits of the usage policy.

- **Revoke access.** Sign the user out of all sessions, reset the password and revoke tokens for email and business applications. This step protects accounts even if the device is offline and cannot receive a wipe command.

- **Wipe.** If the device is not recovered quickly, erase it remotely: a full wipe for company devices, a selective wipe for private devices.

- **Assess the data.** Determine which personal data was accessible: customer lists, health data, salary information, files stored offline. Encryption and a strong screen lock considerably reduce the risk.

- **Decide on notification.** If the breach is likely to result in a high risk to the personality or fundamental rights of the people concerned, notify the Federal Data Protection and Information Commissioner (FDPIC) as soon as possible (Art. 24 FADP). Record the decision and its reasons in either case.

- **Report theft to the police** where appropriate, and document the incident: time, device, data concerned, measures taken.

- **Replace and re-enrol.** Provide a replacement device and restore data from backups or cloud services.

## Offboarding: when an employee leaves

Offboarding is where many companies lose track of their data. Former employees keep email on their private phones for months simply because nobody removed it.

- **Plan the date.** HR informs IT of the last working day in advance so that access can end at the right moment.

- **Company devices:** collect the device, check its condition, remove it from the user's account, wipe it and re-enrol it for the next person. Agree beforehand how the employee can save private data if private use was allowed.

- **Private devices:** remove the work profile or apply a selective wipe of company data. Confirm with the employee that business apps and data have been removed. Never wipe the whole device.

- **Accounts:** deactivate the user account, revoke sessions and tokens, transfer mailbox and files according to your retention rules and change shared passwords the person knew.

- **Second-factor devices:** remove the employee's authenticator registrations and recover any hardware keys.

- **Document:** record what was done and when. The record is useful if questions arise later.

## The Swiss legal frame

No Swiss law prescribes a particular MDM product. Several laws, however, determine what you must protect and what you may not do.

### Data security under the FADP (Art. 8)

The revised Federal Act on Data Protection (FADP) has been in force since 1 September 2023. Article 8 requires controllers and processors to ensure, by appropriate technical and organisational measures, a level of data security appropriate to the risk. The Data Protection Ordinance specifies the requirements in more detail. For a company whose employees read customer emails or open personnel files on smartphones, measures such as screen locks, encryption, remote wipe and controlled access are the obvious way to meet this obligation. The law does not say "use MDM", but it requires you to be able to explain why your measures fit your risk.

### Processors (Art. 9)

A cloud-based device management service processes data on your behalf: device identifiers, user names, app inventories, sometimes location data. Under Article 9 FADP, the processing may be assigned to a processor by contract if the processor only processes the data as the controller itself would be permitted to do, and the controller must ensure that the processor is able to guarantee data security. In practice, this means a data processing agreement with the provider and a look at its security measures and sub-processors.

### Cross-border disclosure (Art. 16)

Many management services are operated from data centres outside Switzerland. Article 16 FADP permits disclosure abroad if the Federal Council has determined that the country provides adequate protection, or if other appropriate safeguards exist, typically standard contractual clauses. Check where the provider processes and stores data and which safeguards it offers in its contract documentation.

### Data security breaches (Art. 24)

A lost or compromised device can be a breach of data security. Under Article 24 FADP, the controller must report to the FDPIC as soon as possible any breach that is likely to result in a high risk to the personality or fundamental rights of the data subjects. A remotely wiped, encrypted device with a strong passcode will often not reach that threshold. An unprotected phone with an open mailbox full of customer data may well do so. The assessment must be made case by case and documented.

### Employee privacy: Code of Obligations Art. 328b

Article 328b of the Code of Obligations allows the employer to process data about employees only in so far as it concerns their suitability for the job or is necessary for the performance of the employment contract. The FDPIC points out that this rule cannot be waived to the employee's detriment. For device management, this means that the employer may collect what it needs to secure company data (device model, operating system version, compliance status, installed business apps) but has no business with private photos, private messages, private browsing or the contents of private apps.

### No behavioural monitoring: Ordinance 3 to the Employment Act Art. 26

Article 26 of Ordinance 3 to the Employment Act prohibits monitoring and control systems intended to monitor the behaviour of employees at the workplace. Where such systems are needed for other reasons, for example security, they must be designed so that they do not impair the health and freedom of movement of employees. The FDPIC states that employment law allows checks on work performance but prohibits the monitoring of behaviour. Device management configured for security is permitted. Using it to track where an employee goes during the day, or to log which private apps they use, is not.

### Consequences for BYOD

Taken together, these rules lead to clear principles for private devices:

- **No access to private data.** Use a work profile, user enrolment or app protection so that the company cannot see personal content.

- **Selective wipe only.** The company removes its own data and nothing else, also when the employee leaves.

- **A written usage policy.** It explains what the company can see and do, what it cannot, what happens if the device is lost and what happens at the end of employment.

- **Transparency.** Employees must know before enrolment which data is collected and for what purpose. Information obligations under the FADP apply.

- **Proportionate settings.** Location tracking, for instance, should be disabled on private devices or used only on request after loss.

### Reporting duty for critical infrastructure

Since 1 April 2025, operators of critical infrastructure must report cyberattacks to the Federal Office for Cybersecurity within 24 hours of discovery. The legal basis is the Information Security Act. The duty concerns sectors such as energy, drinking water, transport and public administration. Most SMEs are not directly covered. Suppliers to such organisations are, however, increasingly asked by contract to demonstrate security measures and to report incidents quickly, and a managed device fleet makes such evidence easier to provide.

## What the Federal Office for Cybersecurity recommends

The Federal Office for Cybersecurity (BACS, the former National Cyber Security Centre, which became a federal office on 1 January 2024 and still uses the name NCSC in English) publishes basic protection recommendations for businesses. Applied to mobile devices, the core points are:

- **Install updates promptly,** for operating systems and apps.

- **Back up data** and keep backups separate, so that a lost or encrypted device does not mean lost data.

- **Use multi-factor authentication,** starting with email and remote access.

- **Limit permissions.** Nobody works with administrator rights in daily use.

- **Train employees** to recognise phishing by email, text message and messaging apps.

- **Prepare for incidents,** with contacts and steps that are available even when systems are down.

- **Report incidents.** For companies outside critical infrastructure, reporting to the federal office is voluntary but helps warn others.

The KMU portal of the Swiss Confederation also provides guidance on cybersecurity for small businesses and is a good starting point for managers without an IT background.

## Rollout in seven steps

Introduce device management as a controlled project, not as a weekend switch.

### Step 1: Inventory

List every device that accesses company data: phones, tablets, laptops, shared devices. Note the owner, operating system, version, user and the data accessed. Include private devices that already receive work email. Many companies are surprised by the length of this list.

### Step 2: Decide the ownership model

Choose per group of employees: company-owned for field staff and sensitive roles, BYOD with app protection for occasional users, COPE where one device must serve both purposes. Write down the reasons.

### Step 3: Write the policy

Draft the usage policy before configuring anything. It covers permitted use, what the company can see, lost-device procedure, offboarding, and contacts. Have it reviewed for compliance with the FADP, Art. 328b CO and Art. 26 of Ordinance 3. Involve employees or their representatives early and explain clearly what the company can and cannot see.

### Step 4: Choose and contract the service

Select a product that fits your identity platform and device mix. Conclude a data processing agreement, check where data is stored and which safeguards apply to disclosure abroad. Decide who administers the service: an internal person or an external IT provider, with a deputy in both cases.

### Step 5: Pilot

Enrol a small group of volunteers across different device types. Test enrolment, policies, conditional access, a remote lock, a selective wipe and a full wipe on a test device. Collect feedback on usability, because overly strict rules lead to workarounds.

### Step 6: Roll out in waves

Extend enrolment department by department. Provide short written instructions in the languages your employees use, and a contact for questions. Activate conditional access only once most devices are enrolled, with a deadline announced in advance.

### Step 7: Operate and review

Check the compliance reports regularly, follow up on non-compliant devices, update the minimum operating system version, rehearse the lost-device procedure and review the policy once a year or when the law or your organisation changes.

## Typical mistakes

- **Full device management on private phones.** It exceeds what the employer needs and conflicts with employee privacy. Use separation mechanisms instead.

- **No written policy.** Without one, employees cannot know what the company sees, and disputes after a wipe become difficult.

- **Wiping a private device completely.** Erasing an employee's photos and private data is a serious intrusion and can lead to claims.

- **Location tracking as a default.** Constant location data on employees is behaviour monitoring in all but name.

- **Old devices kept in service.** Phones without security updates undermine every other measure.

- **Forgetting offboarding.** Former employees keep access to mailboxes and files on private devices.

- **No deputy administrator.** If the only person with console access is on holiday when a phone is stolen, the wipe waits.

- **Policies without enforcement.** Rules that are not linked to conditional access remain recommendations.

- **Ignoring laptops.** Mobile security is not only about phones. Laptops hold more data and are lost too.

## What to measure

Avoid general promises and measure your own situation. Useful indicators include:

| Indicator | What it shows |
| --- | --- |
| Share of devices with company data that are enrolled or protected | Coverage of your fleet |
| Share of devices meeting the compliance rules | Effectiveness of your policies |
| Devices below the minimum operating system version | Patch discipline and hardware renewal needs |
| Time from loss report to lock and wipe | Whether the incident procedure works |
| Open accounts and devices of former employees | Quality of offboarding |
| Accounts protected by multi-factor authentication | Protection against stolen passwords |

Compare the values with your starting point from the inventory. Even a simple, documented improvement is useful evidence for customers, auditors and insurers.

## Checklist before go-live

- An inventory lists every device that accesses company data, with owner and user.

- An ownership model is defined for each group of employees.

- A written usage policy exists and has been communicated before enrolment.

- The policy explains what the company can and cannot see on each type of device.

- Private devices use a work profile, user enrolment or app protection, never full management.

- Screen lock, encryption and a minimum operating system version are enforced.

- Apps for business data are approved and installed from official stores.

- Multi-factor authentication protects email and business applications.

- Conditional access blocks non-compliant devices.

- Remote lock, selective wipe and full wipe have been tested.

- A lost-device procedure with an out-of-hours contact is known to all employees.

- An offboarding procedure covers devices, accounts and second factors.

- A data processing agreement with the provider is signed and cross-border safeguards are checked.

- A person and a deputy are responsible for administration.

- A date for the first review is set.

## FAQ: mobile device management for Swiss SMEs

### Does the FADP require us to use MDM?

No. The FADP requires data security appropriate to the risk (Art. 8 FADP) but does not prescribe any tool. If employees access personal data on mobile devices, however, you need measures that protect that data when a device is lost or compromised. Device management is a practical way to apply and demonstrate such measures.

### Can we see what employees do on their private phones?

No, and you should not try. Article 328b of the Code of Obligations limits the processing of employee data to what concerns the job or the employment contract, and Article 26 of Ordinance 3 to the Employment Act prohibits systems intended to monitor behaviour. Configure private devices so that the company sees only what it needs to secure its own data.

### May we wipe an employee's private phone?

Only the company data. Use a selective wipe or remove the work profile. A full wipe of a private device would destroy personal data the company has no right to touch.

### What is the difference between MDM and MAM?

MDM manages the whole device, MAM protects company data inside selected apps. MDM suits company-owned devices; MAM suits private devices and external staff who need limited access.

### Is BYOD a good idea for a small business?

It can be, if access is limited to business apps with app protection and the rules are written down. For roles that handle sensitive data or need specialised apps, company-owned devices are usually easier to secure and to explain.

### Do we have to report a lost phone to the FDPIC?

Only if the breach is likely to result in a high risk to the personality or fundamental rights of the people concerned (Art. 24 FADP). An encrypted, locked and remotely wiped device often does not meet that threshold. Assess each case, document your reasoning and notify as soon as possible when the threshold is met.

### Can the management service be hosted outside Switzerland?

Yes, provided the requirements for disclosure abroad are met (Art. 16 FADP): a country with adequate protection according to the Federal Council, or appropriate safeguards such as standard contractual clauses. Check the provider's contract and data location documentation.

### Are we subject to the 24-hour reporting duty for cyberattacks?

Probably not. Since 1 April 2025, the duty under the Information Security Act applies to operators of critical infrastructure. Most SMEs are not directly covered, but customers in those sectors may impose similar obligations by contract.

### Who should run device management in a company of twenty people?

A designated person, internal or at your IT provider, with a deputy. Management decides the policy and the ownership model; the administrator applies it. The responsibility for data security remains with the company.

## Sources

- Federal Act on Data Protection (FADP), [Fedlex](https://www.fedlex.admin.ch/eli/cc/2022/491/en), in particular Art. 8, 9, 16 and 24

- Swiss Code of Obligations, Art. 328b (Fedlex)

- Ordinance 3 to the Employment Act (Health Protection), Art. 26 (Fedlex), and the related commentary of the State Secretariat for Economic Affairs (SECO)

- Federal Office for Cybersecurity / National Cyber Security Centre: [basic protection recommendations and reporting obligation](https://www.ncsc.admin.ch/ncsc/en/home.html)

- Federal Data Protection and Information Commissioner (FDPIC): [edoeb.admin.ch](https://www.edoeb.admin.ch/), guidance on data processing by employers and monitoring in the workplace

- KMU portal of the Swiss Confederation: [kmu.admin.ch](https://www.kmu.admin.ch/), information on cybersecurity and the reporting obligation for critical infrastructure

- Google: Android Enterprise documentation (work profile and company-owned device modes)

- Apple: Platform Deployment documentation (Apple Business Manager and User Enrolment)

- Documentation of the respective UEM or MDM provider (check the current version before deployment)

## Conclusion

Mobile device management is less a question of software than of decisions: who owns the devices, which data may be on them, what the company may see and what it must leave alone. Once these questions are answered in a written policy, the technical part follows from them: screen locks, encryption, current operating systems, controlled apps, separated work data, multi-factor authentication and conditional access, backed by tested procedures for lost devices and departing employees. A Swiss SME that works through these steps meets a large part of what the FADP means by appropriate data security, while respecting the limits that the Code of Obligations and employment law place on the employer.

Further reading:

- [AI agency in Switzerland](https://iapmesuisse.ch/en/agence-ia-suisse)

- [AI tools for Swiss SMEs](https://iapmesuisse.ch/en/blog/outils-ia-pme-suisses)

- [Request a free audit](https://iapmesuisse.ch/en/contact)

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

- [NCSC - National Cyber Security Centre](https://www.ncsc.admin.ch/ncsc/en/home.html)Swiss federal reference for cybersecurity, phishing, fraud and digital resilience.

Federal source

- [Google Search Central - helpful, reliable content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)Official reference for useful, sourced, people-first content.

Official source

- [Google Search Central - generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)Official Google guidance for visibility in Search and generative experiences.

Official source

- [Google Search Central - Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article)Official reference for helping Google understand article titles, images and dates.

Official source

- [Schema.org - BlogPosting](https://schema.org/BlogPosting)Standard vocabulary for describing a blog article and its citations.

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
