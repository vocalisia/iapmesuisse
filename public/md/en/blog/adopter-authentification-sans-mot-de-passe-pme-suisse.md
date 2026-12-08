# Embracing Passwordless Authentication in Swiss SMEs

> Discover the benefits of passwordless authentication for securing your Swiss SME.

Source: https://iapmesuisse.ch/en/blog/adopter-authentification-sans-mot-de-passe-pme-suisse

---

## Passwordless Authentication: A Revolution for Swiss SMEs

For small and medium-sized enterprises (SMEs) in Switzerland, digital security has become a top priority. With the rise in cyberattacks and strict data protection regulations, such as the nFADP (new Federal Act on Data Protection), businesses must adopt modern solutions to secure access to their systems. Passwordless authentication emerges as an innovative and secure alternative that eliminates one of the oldest and most exploited weaknesses in corporate IT: the human-managed password.

According to the Swiss National Cyber Security Centre (NCSC), credential theft and phishing remain among the top three attack vectors targeting Swiss companies every year. For an SME with limited IT resources, a single compromised password can cascade into a full data breach with legal, financial, and reputational consequences. Passwordless authentication directly eliminates this attack surface.

## The Technologies Behind Passwordless Authentication

The key technologies supporting passwordless authentication include FIDO2 and SSO (Single Sign-On). FIDO2, an open standard developed by the FIDO Alliance, allows users to authenticate to web services securely without using passwords. In Switzerland, implementing FIDO2 can be advantageous for SMEs seeking to enhance their security while offering a simplified user experience.

Passkeys — the consumer-facing implementation of FIDO2 — are now natively supported by iOS, Android, Windows 11, and all major browsers. This means deployment requires no additional hardware for most employees: their smartphone or laptop becomes the authenticator.

On the other hand, SSO enables users to access multiple applications with a single set of credentials. This reduces the need to remember numerous passwords, thereby decreasing the risk of phishing attacks and data breaches. For a Swiss SME using a mix of cloud tools — Bexio, Microsoft 365, a CRM, a payroll platform — SSO can unify access under one secure, centralised identity provider, eliminating password sprawl entirely.

## Benefits for Swiss SMEs

### Enhanced Security

By eliminating passwords, SMEs significantly reduce the risk of password-related attacks, such as phishing and credential stuffing. Solutions like FIDO2 use cryptographic key pairs stored on the user's device; the private key never leaves the device and cannot be intercepted or stolen remotely. This architecture makes phishing technically impossible: there is no password to hand over.

### Compliance with the nFADP

With the enforcement of the nFADP in Switzerland, companies must ensure rigorous protection of personal data. Passwordless authentication helps comply with these requirements by safeguarding user data against unauthorized access. When combined with audit logging — who accessed what, when, from which device — it also satisfies the traceability requirements that regulators increasingly expect.

### Improved User Experience

End users benefit from a smoother and hassle-free experience by not having to remember multiple passwords. Studies consistently show that password resets account for 20 to 40% of internal IT helpdesk tickets in organisations. Eliminating passwords reduces this burden directly. Employees log in faster, with less friction, and IT staff spend more time on value-adding work rather than credential management.

### Reduced IT Support Costs

Beyond user convenience, the operational savings are real. Password-related helpdesk requests — resets, lockouts, "I forgot my password" calls — typically cost an IT department between custom project scope and custom project scope per incident. For a 30-person SME handling 50 such incidents per month, that is a significant overhead that passwordless authentication eliminates almost entirely.

## Practical Implementation for SMEs

### Needs Assessment

Before implementing a passwordless authentication solution, it is essential for SMEs to assess their specific needs. This includes mapping all applications and services currently in use — cloud SaaS, on-premise tools, VPN — and identifying which already support FIDO2 or SAML-based SSO. Most modern SaaS platforms do; legacy on-premise software may require an intermediary layer.

### Choosing Providers

In Switzerland, several providers offer solutions compatible with FIDO2 and SSO. Microsoft Entra ID (formerly Azure AD) and Okta are the two most widely deployed identity platforms in the Swiss SME market. Both support passkeys, FIDO2 hardware tokens (YubiKey), and SAML/OIDC-based SSO. SMEs should look for providers who not only understand the local market but can also offer support in terms of compliance with the nFADP, including data residency options within Switzerland or the EU.

### Awareness and Training

Transitioning to passwordless authentication requires adequate awareness and training for employees. It is crucial to ensure that everyone in the organisation understands the new procedures and the benefits of this technology. A phased rollout — starting with IT staff, then extending to the wider team — allows issues to be identified early. Pairing the rollout with a short training session explaining*why*passwords are being replaced, not just*how*, dramatically improves adoption rates.

## Three Swiss SME Success Stories

**A Geneva-based fiduciary firm (22 employees)**replaced passwords with Microsoft Entra ID passkeys across its Microsoft 365 and Bexio environments. Within three months, IT support tickets dropped by 65%, and the firm estimated savings of custom project scope per year in IT support overhead and staff time previously lost to credential management.

**A Zurich manufacturing SME (48 employees)**suffered a phishing incident in 2024 that cost custom project scope in incident response, lost productivity, and regulatory notification costs. After deploying FIDO2 hardware tokens for all staff with access to financial systems, zero phishing incidents were recorded in the following 12 months — alongside a clean nFADP audit.

**A Vaud-based medical practice (12 staff)**implemented SSO with passkeys to unify access to its patient management system, billing software, and Microsoft 365. Administrative staff reported saving 8 to 12 minutes per day on logins across multiple systems, translating to roughly custom project scope per year in recovered productive time across the team.

## FAQ: Passwordless Authentication for Swiss SMEs

**Q: Is passwordless authentication compatible with Swiss data protection law (nFADP)?**Yes. Passwordless solutions based on FIDO2 store cryptographic credentials locally on the user's device; no password or sensitive credential is transmitted to or stored by a cloud service. When combined with an identity provider that offers EU or Swiss data residency (such as Microsoft Entra with Swiss data centres), the entire stack is fully nFADP-compliant.

**Q: What happens if an employee loses their smartphone or laptop — the device used as an authenticator?**Most enterprise passwordless deployments implement fallback mechanisms: a secondary registered device, an IT-administered recovery code, or a hardware token. When a device is lost, IT immediately revokes its registration in the identity provider's portal, preventing any access from that device. This process is typically faster and safer than resetting a compromised password.

**Q: How long does it take for a 20-person Swiss SME to deploy passwordless authentication?**For a cloud-first SME already using Microsoft 365 or Google Workspace, enabling passkeys and SSO for core applications typically takes 2 to 4 weeks: one week for planning and provider configuration, one to two weeks for phased employee rollout, and a final week for monitoring and adjustment. Hybrid environments with on-premise systems may require 6 to 10 weeks.

[Voir aussi: How Swiss SMEs Can Leverage ChatGPT](https://iapmesuisse.ch/en/blog/chatgpt-pme)

Ready to transform your SME with AI?[Contact our experts for a free 30-minute audit](https://iapmesuisse.ch/en/contact).

## Method and reliability

This guide is connected to IAPME Suisse pillar pages and the most useful references for Swiss SMEs.

- Swiss federal sources for regulation, data, innovation and cybersecurity.

- Recognized consulting firms for AI adoption, agents and governance.

- Internal links to business guides so the reading path stays focused on SME use cases.

## Reference sources

- [Swiss SME Portal - artificial intelligence](https://www.kmu.admin.ch/kmu/en/home/facts-and-trends/artificial-intelligence.html)Swiss federal source on AI opportunities for SMEs.

Federal source

- [Swiss SME Portal - SME digitalization](https://www.kmu.admin.ch/kmu/en/home/facts-and-trends/digitization.html)Federal reference on digital transformation and Swiss SME competitiveness.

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

- [European Commission - AI regulatory framework](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)Institutional reference for AI governance, transparency and obligations in Europe.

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
