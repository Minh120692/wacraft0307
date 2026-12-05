---
title: "AI Product Descriptions: Risks, AI Agent Scope, and Pre-Publish Checks"
description: "AI product descriptions require reliable source data, legal review, and human approval. Learn how to control risks and streamline operations."
excerpt: "Learn six key risks of AI-generated product descriptions, how to divide work between AI and people, and what to verify before publication."
publishedDate: 2026-12-05
updatedDate: 2026-12-05
category: ai-katsuyo
subcategory: "ecommerce operations"
image: /img/blog/ai-product-description-risks/thumbnail.jpg
imageAlt: "Featured image showing the cautions for writing product descriptions with generative AI, what AI agents can handle, and pre-publish checks"
---

When managing hundreds of SKUs, incomplete product descriptions can quickly accumulate. Generative AI can produce drafts in a short time, but the work that consumes operational resources is usually checking them against specifications, reviewing advertising claims, and managing revision histories.

The considerations involved in creating product descriptions with generative AI extend beyond writing quality. **Generative AI can prepare a draft, but the seller remains responsible for the published content.** Whether the text was written by AI or an external contractor, the business that decides to publish it must be able to explain and support the information shown on the sales page.

This article covers six risks and their countermeasures, how to prepare AI inputs, how to divide responsibilities between AI agents and people, and how to adjust reviews by product category. For a broader overview of role design, see [tasks to assign to AI agents and tasks that require human judgment](https://wacraft-jp.com/en/blog/ai-agent-task-split/).

## Table of contents

1. Six considerations when creating product descriptions with generative AI  
   1.1. Incorrect specifications, materials, or dimensions  
   1.2. Unsupported advertising claims under the Act against Unjustifiable Premiums and Misleading Representations  
   1.3. Excessive efficacy or safety claims under the Pharmaceuticals and Medical Devices Act  
   1.4. Copy resembling competitors’ content and copyright risks  
   1.5. Descriptions that sound the same across every store  
   1.6. Entering unreleased or confidential information  
2. AI may infer information that is not in the source data  
3. Sellers remain responsible for representations even when using AI or outsourcing  
   3.1. The party responsible for representations under the Act against Unjustifiable Premiums and Misleading Representations  
   3.2. Scope of Article 66 of the Pharmaceuticals and Medical Devices Act  
4. Google also expects pre-publication review and added value  
5. How to have AI create product descriptions  
6. How to divide product-description work between AI and people  
7. Adjusting review levels by product category  
8. Eight-point pre-publication checklist  
9. Consult WA+CRAFT about product-description operations  

## Six considerations when creating product descriptions with generative AI

There are six main areas to consider when using generative AI: incorrect product information, unsupported advertising claims, issues under the Pharmaceuticals and Medical Devices Act, similarities to other companies’ content, insufficient original information, and the disclosure of confidential data.

| Consideration | What can happen | Countermeasure |
|---|---|---|
| Incorrect specifications, materials, or dimensions | Nonexistent features or compatibility conditions are added | Compare important fields with the official source data |
| Act against Unjustifiable Premiums and Misleading Representations | Effects or advantages are stated without evidence | Link advertising claims to supporting materials |
| Pharmaceuticals and Medical Devices Act | Efficacy or safety is overstated | Define prohibited expressions and require review by a knowledgeable person |
| Competitor-like content and copyright | Distinctive wording resembles another company’s page | Do not input competitors’ text; write from approved source data |
| Lack of original information | The description could apply to almost any product | Add product-specific selection guidance and conditions of use |
| Confidential information entered into AI | Unreleased or personal information may leave the organization | Classify permitted input data in advance |

### Incorrect specifications, materials, or dimensions

Generative AI may fill gaps with plausible content instead of leaving information marked as unavailable. Common examples include confusing units, mixing up packaging and product dimensions, inferring materials from images, or adding compatibility with models that are not actually supported.

Establish one authoritative data source for each SKU and manage model numbers, materials, dimensions, weight, quantity, and compatibility conditions as separate fields. A useful design is to require the system to return “cannot be stated” or “review required” whenever information is absent from the source data.

### Unsupported advertising claims under the Act against Unjustifiable Premiums and Misleading Representations

Generative AI may add claims such as “guaranteed,” “the best,” “No. 1 in the industry,” “long-lasting results,” or “better than competitors.” However, natural-sounding language is not the same as a representation supported by evidence.

Statements about functionality, effectiveness, durability, or superiority should be linked to the relevant test results or specification documents. If evidence is unavailable, simply softening the exaggeration is not enough; the statement should be rewritten as a factual description that can be supported by the specifications.

### Excessive efficacy or safety claims under the Pharmaceuticals and Medical Devices Act

For cosmetics and health-related products, AI may turn product features into claims of therapeutic effects or guaranteed safety. For example, it may expand information about how a product feels during use into claims that it improves symptoms or guarantees results.

Registering prohibited terms can provide an initial filter, but it cannot determine whether the overall context is appropriate. For relevant products, a person who understands the field should read the full text. If the decision remains difficult, consult an appropriate specialist.

### Copy resembling competitors’ content and copyright risks

Avoid workflows that input a competitor’s product description and instruct AI to “rewrite it with the same meaning.” Even if individual words are replaced, distinctive structures or expressions may remain.

In its March 15, 2024 document, *General Understanding of AI and Copyright in Japan*, Japan’s Agency for Cultural Affairs identifies similarity and reliance as issues when assessing copyright infringement. Review long sentences and distinctive expressions with exact-match searches, and create descriptions from product data your company is authorized to use rather than from manufacturers’ or competitors’ copy.

### Descriptions that sound the same across every store

Even when specifications are correct, a description made up only of generic adjectives does not help customers make a purchase decision. Creating large numbers of pages that differ only by SKU name or color also weakens the distinctive value of each page.

Add structured data about suitable users, unsuitable applications, size selection, conditions of use, storage precautions, and differences among variations. The objective is not merely to produce “correct text,” but to provide the information customers need to select that specific product.

### Entering unreleased or confidential information

Do not enter information about products that have not yet launched, costs, purchasing terms, contract documents, or customers’ and employees’ personal information into AI without established controls. Data storage and permitted use can also vary depending on the environment and contract terms.

Classify inputs as “permitted,” “anonymization required,” or “prohibited,” and restrict the data sources that may be used. The risks of introducing AI while rules and permissions remain unclear are also discussed in [why AI agent implementation fails in small and medium-sized businesses](https://wacraft-jp.com/en/blog/ai-agent-failure-smb/).

## AI may infer information that is not in the source data

The risk in AI-generated product descriptions is not limited to simple factual errors. AI may also infer details from the available source data. An [October 16, 2024 article in Web Manager Forum](https://webtan.impress.co.jp/n/2024/10/16/47933) describes examples from Amazon’s system, including inferring that a table is round when a diameter is listed and identifying a shirt’s collar style from an image. It also notes that generated content can be published directly to a catalog, making it technically possible to skip the review stage.

An inference may be correct, but it must still be distinguished from the product information that directly supports it. Separate each description into facts stated in the source data and content interpreted or inferred by AI, then verify the latter against specifications or with the product manager.

Adding “source” and “supporting data” fields to each statement makes unsupported content easier to detect. As a general rule, an inference that cannot be substantiated should be removed even if it reads naturally.

![A staff member comparing a printed specification sheet with a draft product page line by line](/img/blog/ai-product-description-risks/2.jpg)

## Sellers remain responsible for representations even when using AI or outsourcing

### The party responsible for representations under the Act against Unjustifiable Premiums and Misleading Representations

The Consumer Affairs Agency’s [Q&A on the Act against Unjustifiable Premiums and Misleading Representations](https://www.caa.go.jp/policies/policy/representation/fair_labeling/faq/representation/) indicates that a business involved in determining a representation may remain responsible even when it entrusts that decision to another party. Having AI or an external contractor write the text does not remove the seller’s accountability.

Under Japan’s regulation of unsubstantiated advertising, a business asked to provide reasonable supporting evidence for a representation must submit it within 15 days. If it cannot do so, the representation may be treated as misleading. Evidence supporting claims about functions, effects, and performance should therefore be linked to the relevant wording and retained before publication.

This is a general operational approach, not a legal assessment of any individual product. If you are uncertain whether a representation is permissible, do not publish it based solely on an internal judgment; consult a lawyer or another appropriate specialist.

### Scope of Article 66 of the Pharmaceuticals and Medical Devices Act

Article 66 of Japan’s Pharmaceuticals and Medical Devices Act applies to “any person,” rather than limiting the prohibition of false or exaggerated advertising to manufacturers and sellers. Anyone involved in creating advertising copy, including internal staff and contractors, must handle such expressions carefully.

The Tokyo Metropolitan Government’s Bureau of Public Health materials on [appropriate advertising standards for pharmaceuticals and related products](https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/kijyun_2) state that cosmetic claims must remain within the scope of efficacy specified in the 2011 notice and must not guarantee efficacy, effects, or safety.

Rules should prevent AI from turning product features into therapeutic claims or guaranteed outcomes. Mechanical detection of prohibited wording is not sufficient, however, so someone familiar with the relevant field must review the full context.

## Google also expects pre-publication review and added value

Google’s [guidance on generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) advises publishers to evaluate accuracy, quality, and relevance before publication because generative AI output may contain errors. Producing many pages without adding value for users may also constitute “scaled content abuse” under Google’s spam policies.

This does not mean that AI-generated content is prohibited. Instead of mass-producing descriptions that change only the product name or color, add information customers need to decide, such as size-selection guidance, conditions of use, limitations, and differences among variations.

Google Merchant Center also provides instructions for using [structured_title and structured_description for AI-generated titles and descriptions](https://support.google.com/merchants/answer/14743464?hl=ja). Operational rules should therefore cover both product pages and the way information is recorded in product feeds.

## How to have AI create product descriptions

When asking AI to create product descriptions, the first step is not refining the prompt but organizing the product data. Prepare the following input fields:

- Product name, model number, material, dimensions, weight, color, ingredients, and quantity
- Accessories, compatible models, instructions for use, and precautions
- Target customers and specific use cases
- Prohibited expressions and unsupported promotional claims
- Publication channel, length, structure, and style rules

For easier review, divide the output into facts present in the source data, benefits that can be explained from those facts, content lacking sufficient support, and statements requiring human review. If information is missing, instruct the AI to return “cannot be stated” rather than making an assumption.

Exclude unreleased products, costs, purchasing terms, contract information, personal information, and unauthorized internal documents. Also avoid copying competitors’ descriptions and asking AI to rewrite them in similar language.

Before introducing AI, standardize the input format, authoritative data, and writing rules. Applying the principles of [business process standardization](https://wacraft-jp.com/en/blog/business-standardization/) before automation helps reduce rework caused by employees using different methods.

## How to divide product-description work between AI and people

Divide product-description production into five stages and assign responsibility for each one. The important point is not who operates which tool, but who prepares the evidence and who makes the final publication decision.

| Stage | Primary owner | Work performed |
|---|---|---|
| Product data preparation | Person | Prepare authoritative data, units, required fields, and supporting documents |
| Draft generation | AI | Produce copy according to the specified structure, length, and publication channel |
| Specification comparison | Initial AI check plus person | Use automation to identify differences, then have a person review critical fields and inferred content |
| Language and legal review | Person | Review advertising claims, applicable law, copyright, and marketplace rules |
| Publication and revision records | Human decision | Approve or reject publication and retain evidence, versions, and change histories |

![A responsibility chart assigning five stages to AI and people: product data preparation, draft generation, specification comparison, language and legal review, and publication and revision records](/img/blog/ai-product-description-risks/3.jpg)

An AI agent can connect the retrieval of approved data, draft generation, flagging of missing fields, and creation of a pending-approval list. It should not publish directly to the sales page. Use statuses such as “draft,” “revision required,” and “approved for publication,” and limit the authority to grant publication approval to designated people.

## Adjusting review levels by product category

Applying the same workflow to every product may leave high-risk items insufficiently reviewed while creating unnecessary work for lower-risk products. The following table is a practical operational proposal, not a legal standard.

| Product category | Why closer review is needed | Suggested review level |
|---|---|---|
| Food, health, and cosmetics | Efficacy and safety claims can readily raise legal issues | Have a person read every description in full, focusing on ingredients, efficacy, and safety statements |
| Electronics and products where size or compatibility is critical | Incorrect figures can lead to returns or accidents | Compare every model number, specification, dimension, and compatibility condition with source data |
| General merchandise and daily necessities | Wording usually presents comparatively lower risk | Use automated comparison to identify data differences, followed by human sampling |

![A comparison of review depth across food, health, and cosmetics; electronics and products with critical size or compatibility requirements; and general merchandise and daily necessities](/img/blog/ai-product-description-risks/4.jpg)

Increase the review level for products with unstable source data, newly launched products, items with many variations, and products promoted through functional claims. Operations should be adjusted based not only on category but also on data quality and the risks associated with the wording.

## Eight-point pre-publication checklist

For direct use by the person responsible for publication, the review can be reduced to eight questions:

1. Do the product name, model number, material, size, weight, and quantity match the source data?
2. Does the description contain anything inferred only by AI that is absent from the source data?
3. Is there supporting documentation for statements about effects, functions, durability, or superiority?
4. Does any wording require specialist review under the Act against Unjustifiable Premiums and Misleading Representations or the Pharmaceuticals and Medical Devices Act?
5. Is the text excessively similar to distinctive wording used by a manufacturer, competitor, or other website?
6. Does it contain information specific to the product, such as selection guidance or conditions of use?
7. Did the input data include unreleased information, personal information, or confidential business information?
8. Did the publication owner approve or reject the content and retain the data source, version, and revision history?

## Consult WA+CRAFT about product-description operations

WA+CRAFT provides [support tailored to ecommerce operations](https://wacraft-jp.com/en/solutions/), including product registration, description creation, and product-information updates for Rakuten, Amazon, and Yahoo! Shopping. Our Vietnamese team in Da Nang, which can provide support in Japanese, can assist with selected areas such as organizing product data, preparing drafts, and designing workflows for items awaiting review.

You do not need to migrate every product from the beginning. If you want to start with a specific product group or part of the workflow, we can review your current data formats and publication procedures before organizing an appropriate approach. [Contact WA+CRAFT about creating and updating product descriptions](https://wacraft-jp.com/en/contact/).
