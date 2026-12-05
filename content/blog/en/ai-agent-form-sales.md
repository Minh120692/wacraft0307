---
title: "AI Agents for Contact-Form Outreach: 5 Workflow Stages and Human Decisions"
description: "AI agent form outreach can increase volume but repeat costly errors. Learn how to divide five workflow stages between AI and human review."
excerpt: "See how to divide contact-form outreach into five stages, assign suitable tasks to AI, and retain human control over targeting, approval, and opt-outs."
publishedDate: 2026-12-05
updatedDate: 2026-12-05
category: ai-katsuyo
subcategory: "lead generation"
image: /img/blog/ai-agent-form-sales/thumbnail.jpg
imageAlt: "Thumbnail showing how contact-form outreach is split between AI and people across five workflow stages"
---

AI agents can increase the volume of contact-form outreach—often called “form sales” in Japan. However, overlooking a “no sales inquiries” notice, contacting the same company twice, or failing to apply an opt-out request can undermine trust in your sales operations. When a workflow prioritizes throughput alone, one error may be repeated across many submissions.

AI is generally suited to preparation and recordkeeping, such as collecting company information, drafting messages, and maintaining submission histories. By contrast, people need to decide whom to contact, what to send, and when to stop. Automating the entire workflow from the outset is not recommended.

This article divides AI-assisted contact-form outreach into five stages and explains how far each stage should be entrusted to an AI agent.

## Table of contents

1. How is AI agent contact-form outreach different from an automated submission tool?
2. Five stages for dividing responsibilities between AI agents and people
   1. 2.1 List building: Let AI collect information and identify possible duplicates
   2. 2.2 Submission eligibility: Exclude sales refusals, unsuitable forms, and existing customers
   3. 2.3 Message creation: Make every fact in an AI draft traceable to its source
   4. 2.4 Submission: Approve samples before allowing conditional execution
   5. 2.5 Replies and opt-out requests: Update the exclusion list instead of leaving requests in an inbox
3. Design CAPTCHA and “no sales inquiries” notices as stop conditions
4. Introduce AI into contact-form outreach in four stages
5. Five questions to ask when outsourcing contact-form outreach
6. Frequently asked questions
   1. 6.1 How can AI be used for contact-form outreach?
   2. 6.2 Which tasks should be entrusted to AI?
   3. 6.3 What response rate can contact-form outreach achieve?
7. Start small when designing prospect research and the division of work between AI and people

## How is AI agent contact-form outreach different from an automated submission tool?

An automated form-submission tool follows a predefined sequence and set of conditions. An AI agent differs in that it can read pages and data, then select its next action based on what it finds.

Because an AI agent has greater decision-making flexibility, the organization must define in advance which data it may use, which cases must always be escalated to a person, which conditions permit submission, applicable frequency and volume limits, and the conditions that stop the workflow. The basic approach to role design is also covered in [Tasks to Entrust to AI Agents and Tasks Requiring Human Judgment](https://wacraft-jp.com/en/blog/ai-agent-task-split/).

If permissions remain ambiguous, a single mistake may be carried into subsequent processing. Considering the issues described in [Common Failures When Small and Midsize Businesses Introduce AI Agents](https://wacraft-jp.com/en/blog/ai-agent-failure-smb/), it is important to separate submission authority from stop authority.

## Five stages for dividing responsibilities between AI agents and people

First, map your current sales workflow to the following table. Avoid retaining more personal information than necessary in logs, and define both access permissions and retention periods.

| Stage | Entrust to AI | Decided by people | Records to retain |
|---|---|---|---|
| 1. List building | Collect company information and form URLs; identify possible duplicates | Targeting criteria, approved information sources, and exclusion criteria | Source URL, retrieval date, reasons for inclusion or exclusion, and verification results |
| 2. Submission eligibility | Identify possible refusal notices, unsuitable forms, and existing customers | Submission and exclusion rules; handling of ambiguous cases | Reason for decision, location of refusal notice, CAPTCHA presence, and approver |
| 3. Message creation | Draft messages using approved information | Facts to use, wording, and final message | Sources for facts, message version, and revisions |
| 4. Submission | Complete and submit forms for targets that meet the conditions | Frequency, volume limits, time windows, and stop conditions | Recipient, URL, message, date and time, and processing status |
| 5. Replies and opt-outs | Classify replies and update the CRM and exclusion list | Responses to complaints and ambiguous opt-out requests | Reply content, update time, person responsible, and scope of exclusion |

![Table showing the tasks entrusted to AI, matters decided by people, and records retained for each of the five contact-form outreach stages](/img/blog/ai-agent-form-sales/2.jpg)

### List building: Let AI collect information and identify possible duplicates

AI can collect company names, websites, form URLs, and information sources, while flagging similar records as possible duplicates. However, similar names alone are not enough to conclude that two records represent the same company. Domains, locations, and corporate information should also be checked.

People should define target industries, excluded industries, and how group companies and branches will be treated. The objective is not to create the largest possible list, but to build one in which the reason for including each company can be traced.

### Submission eligibility: Exclude sales refusals, unsuitable forms, and existing customers

AI may miss refusal notices contained in images, PDFs, or terms linked from a form. The workflow should also anticipate submissions to recruitment-only forms, support-only forms, and forms intended for existing customers. People must establish exclusion rules for each intended use.

The Japanese Ministry of Internal Affairs and Communications and Consumer Affairs Agency’s [Guidelines on the Transmission of Specified Electronic Mail, August 2011](https://www.soumu.go.jp/main_content/000127185.pdf) explain that when a publicly displayed email address appears alongside a notice refusing advertising or promotional email, that address is not treated as “publicly disclosed.” However, the document does not provide a uniform position on its application to inquiry forms, so it is not possible to state categorically that such forms are either inside or outside its scope.

As a safe operating practice, respect a “no sales inquiries” notice and exclude that recipient from submissions. For legal considerations, see [Legal Boundaries and Safe Operating Practices for Contact-Form Outreach](https://wacraft-jp.com/en/blog/form-sales-legal-rules/).

### Message creation: Make every fact in an AI draft traceable to its source

AI can prepare a draft based on a specified industry or proposal. However, it may generate wording such as “We saw your company’s…” even when there is no factual basis for that statement. Before submission, the person responsible should open the source, verify the company name, service, and cited facts, and remove unsupported claims.

Any wording that says information was “seen” or “reviewed” should be linked to the referenced URL and relevant passage. Retaining the source of each fact and the reason for revisions—not only the final message—makes it possible to investigate the cause when an error occurs.

![Staff member pointing to a line in printed company materials while comparing it with a draft message on screen](/img/blog/ai-agent-form-sales/3.jpg)

### Submission: Approve samples before allowing conditional execution

Do not allow AI to submit a message immediately after generating it. A person should review samples for each condition or batch. People must also set the submission frequency, volume limit, time window, excluded form types, and conditions that stop processing.

Approving an entire list at once may create automation bias, in which people accept the AI’s recommendations without adequate scrutiny. The [AI Guidelines for Business, Version 1.2, issued by the Ministry of Internal Affairs and Communications and the Ministry of Economy, Trade and Industry on March 31, 2026](https://www.soumu.go.jp/main_content/001064279.pdf) also discuss automation bias. Although the guidelines do not set out regulations specific to contact-form outreach, practical safeguards include sampling each batch, defining acceptance and rejection criteria in advance, and recording the reasons behind decisions.

### Replies and opt-out requests: Update the exclusion list instead of leaving requests in an inbox

AI can classify replies and update a CRM, but complaints and opt-out requests with an ambiguous scope should be escalated to a person. If an opt-out request remains only in one employee’s inbox, another employee or a later campaign may contact the same recipient again.

Add the relevant recipient to a shared exclusion list and prevent further submissions from other accounts or newly created lists. If it is unclear whether the exclusion covers one address, a department, or the entire company, a person—not AI—should decide.

## Design CAPTCHA and “no sales inquiries” notices as stop conditions

If a CAPTCHA appears, the AI agent should stop processing and skip that recipient. CAPTCHA can reasonably be understood as a control introduced by the form operator to restrict automated processing, so respecting that intent is recommended as an operating practice. This does not mean that passing a CAPTCHA is necessarily illegal.

A recipient should also be excluded when a “no sales inquiries” notice is present or when the form’s purpose cannot be identified. A design that stops and escalates uncertain cases to a person, rather than submitting whenever there is doubt, helps prevent repeated misdirected messages.

## Introduce AI into contact-form outreach in four stages

The highest level of automation is not always the right goal. Choose the appropriate state from the following four stages based on your current management and control capabilities.

1. **Drafting only:** AI creates lists and messages, while a person performs the submission.
2. **Human approval for every submission:** AI prepares and enters the information, and a person approves each case.
3. **Automatic submission only when conditions are met:** The system submits only to targets that satisfy every predefined condition.
4. **Stop:** Processing stops if the exclusion function fails or an opt-out request has not been applied.

![Diagram showing the four stages of drafting only, human approval for every submission, conditional automatic submission, and stopping, with the process for each stage](/img/blog/ai-agent-form-sales/4.jpg)

The conditions for moving to a higher stage should not be based on submission volume. Instead, decision criteria must be documented, decisions must be traceable through logs, the exclusion list must apply to every campaign, and the person responsible must be able to stop processing immediately. Continue measuring exclusions caused by refusal notices, duplicate records, opt-out implementation, unsuitable form use, and missing sources in messages.

If errors recur or their causes cannot be traced, return to the previous stage or stop processing. When submission volume is the only operating metric, the organization may mistake contacting recipients who should have been excluded for success.

## Five questions to ask when outsourcing contact-form outreach

Ask a provider about its decision procedures and recordkeeping practices, not only its processing capacity. At a minimum, clarify the following five points.

1. **How do you identify refusal notices?**  
   Ask whether the procedure covers images, PDFs, terms, and the form’s intended use—not only the text displayed on the form.
2. **How do you share opt-out requests and apply them to the exclusion list?**  
   Confirm the update timing, scope of exclusion, and method used to prevent resubmission through other campaigns.
3. **How is the sender identified?**  
   Clarify the sender name and the relationship between the commissioning party—the party commissioning the transmission—and the service provider.
4. **If AI is used, at which stages do people make decisions?**  
   Define the scope assigned to AI, the points requiring human approval, and the stop conditions.
5. **Can you disclose submission, exclusion, and stop logs?**  
   Ask whether sources, message content, timestamps, and reasons for decisions can be traced.

Outsourcing does not eliminate the commissioning party’s management responsibility. The commissioning party must define targeting criteria and stop conditions, receive the necessary logs, and maintain a system for supervising operations.

## Frequently asked questions

### How can AI be used for contact-form outreach?

AI can support company research, list building, identification of possible duplicates, detection of possible refusal notices, message drafting, submission-history recording, and CRM updates. People should set the target recipients, final message, submission authority, and stop conditions.

### Which tasks should be entrusted to AI?

AI is suited to tasks with clear criteria and traceable results. These include data collection, list normalization, identification of possible duplicates, drafting from specified sources, log storage, and CRM updates.

Do not entrust AI with decisions about ambiguous recipients, passing CAPTCHAs, unsupported personalization, or independent handling of opt-out requests and complaints. Define in advance the conditions under which exceptions must be handed to a person.

### What response rate can contact-form outreach achieve?

Published figures vary by industry, list quality, message content, definition of a response, and measurement method, so they cannot be treated as a common benchmark. Your organization must keep its submission conditions and measurement definitions consistent, then evaluate results using its own data.

In addition to responses, track exclusions caused by refusal notices, duplicate records, opt-out implementation, submissions to unsuitable forms, and other misdirected messages. This allows performance outcomes and operational quality to be evaluated separately.

## Start small when designing prospect research and the division of work between AI and people

WA+CRAFT can discuss [support covering prospect research, list building, and CRM updates](https://wacraft-jp.com/en/solutions/), as well as how responsibilities should be divided between AI and people at each stage. Our Vietnamese team in Da Nang, which can provide support in Japanese, can begin with one part of the workflow.

Rather than assuming that every stage should be automated, we first organize your current submission criteria, exclusion methods, and recordkeeping structure before considering the appropriate scope of work. If you want to start small with the operational design of contact-form outreach, please [contact WA+CRAFT](https://wacraft-jp.com/en/contact/).
