# LOSTPROJECT — Editorial standard for technical knowledge

Version 1.0 · 23 December 2026

## Editorial purpose

Publish only material that helps a vehicle owner or enthusiast make a better maintenance, safety, modification or purchase decision. The objective is not to maximise article count, keyword coverage or time on page.

An article should answer a real question, prevent a plausible mistake, reduce uncertainty or explain when a job needs competent inspection. If it does none of these, do not publish it.

## Minimum value test

Before drafting, answer all five:

1. What real decision or problem does this article help with?
2. What can the reader verify on their own vehicle or in its documentation?
3. What action should the reader take, and what observation would change that action?
4. What cannot safely or reliably be concluded from the available evidence?
5. Is this information already covered by an existing article?

If the topic is duplicate, low-impact, purely definitional or has no useful action, reject or combine it with a stronger article.

## Source hierarchy

Use sources in this order:

1. Vehicle maker's owner manual, service information, technical bulletins and official specifications for the exact model/engine/market.
2. Laws, regulations and recognised technical standards (for example, SAE, ISO, FMVSS, API, ACEA) in their applicable scope.
3. Independent technical bodies and reproducible testing organisations.
4. Component and fluid manufacturers for product-specific properties, compatibility and installation guidance.
5. Forums, owner reports and social posts only as leads or clearly labelled individual experiences—not proof of a general technical claim.

Prefer the original document over an article that paraphrases it. Do not call a manufacturer's marketing claim an independent test. Do not describe ACEA or another industry body's sequence as a product approval if its own documents describe a different status.

## Claim and evidence discipline

- Every material technical claim must be traceable to a listed source.
- Each source entry must say exactly which claim it supports.
- Use at least three credible, claim-scoped sources for safety-critical or maintenance claims when available; include the vehicle maker's instruction where specifications vary by model.
- Distinguish universal mechanisms from model-specific instructions.
- Never generalise one model, tyre size, engine, market, test year or operating condition to an entire product family.
- Do not invent measurements, service intervals, torque values, failure rates, rankings, customer outcomes, prices, stock, warranties or workshop procedures.
- If sources disagree, explain the scope of the disagreement and defer vehicle-specific service decisions to the vehicle maker's documentation.
- State uncertainty directly. "Chưa đủ dữ liệu để kết luận" is preferable to a confident guess.

## Useful article structure

Use only sections that add value:

1. **The practical answer:** what matters and what does not.
2. **How to verify:** label, manual, warning, measurement or physical check the reader can actually use.
3. **When to act:** clear triggers, limits or symptoms, with the source and scope.
4. **What not to do:** common actions that could damage the vehicle or create risk.
5. **When to stop and seek inspection:** especially where brakes, steering, tyres, fuel, high voltage, pressurised systems or structural parts are involved.
6. **Limitations:** exact model, engine, year, market or conditions to which the guidance applies.

Do not add headings just to lengthen an article. Prefer a short, complete answer over a long list of generic tips.

## What to leave out

Do not publish:
- Generic "10 things every car owner must know" filler.
- Glossaries that do not help a real decision.
- Repeated statements of the same point in the introduction, body and conclusion.
- Unsupported "best", "worst", "always", "never" or "must change every X km" claims.
- Upgrade advice that ignores fitment, homologation, vehicle system compatibility or manufacturer limits.
- Modifications presented as universally beneficial.
- SEO paragraphs, keyword stuffing, fake urgency, scare tactics or disguised sales copy.
- Workshop service descriptions that imply LOSTPROJECT performed or guarantees work when this has not been verified.

## Safety rules

- Never ask a reader to open a hot pressurised cooling system.
- Do not provide universal fluid, lubricant, tyre pressure, torque or maintenance intervals.
- For brakes, steering, suspension, tyres, fuel and high-voltage systems, distinguish safe visual checks from repair work.
- When symptoms suggest an immediate safety risk, advise stopping in a safe location and arranging professional inspection rather than continuing to drive.
- A generic article is not a substitute for the service manual, VIN-specific data or a competent inspection.

## Publication gate

An article may be marked `published` only after:
- factual claims have been checked against the listed sources;
- source URLs are live and point to the relevant original material;
- vehicle-specific scope and limitations are explicit;
- the advice contains a meaningful decision or action;
- no invented figures, procedures or claims remain;
- a second editorial pass has removed repetition and irrelevant detail;
- build, route, image and internal-link checks pass.

If a claim cannot be verified, remove it, narrow it, or leave the article as a draft.

## Visual evidence and image integrity

- Every published article requires a distinct cover and at least one relevant in-body figure. The cover is not a substitute for an illustration beside the explanation.
- Prefer a real, accurately sourced photograph when the subject is a physical component, inspection or workshop operation. Use original diagrams when they explain an invisible mechanism, fitment rule, comparison or diagnostic sequence more clearly than a stock photo.
- Keep body-image assets unique across published articles and separate from their covers. Provide descriptive alt text and a caption that states what the figure does and does not establish.
- Record photographer/creator, source page and license for external photographs. Store optimized copies in the repository and never hotlink remote image URLs at runtime.
- Never present stock photographs as a record of LOSTPROJECT work or present a schematic as measured test data. Label illustrative images accordingly.
---

## Editorial standard v2.0 — depth, verification and information architecture
Revision 25 December 2026

This revision addresses a recurring failure mode: a technically correct article can still be too shallow to help a reader make a decision. Defining terms and listing generic checks is not sufficient. A published technical article must explain how to distinguish causes, what evidence is required, how to interpret that evidence and where the conclusion stops.

### 1. Select the article class before drafting

Every article must have one primary editorial class:

- **Selection/comparison:** helps select a product, specification or service. Must define the decision criteria, confirm compatibility first, compare like-for-like products and disclose test/source limits.
- **Concept/engineering:** explains how a system works or why a design behaves in a certain way. Must explain the mechanism, relevant variables, interactions, engineering trade-offs and how a design or claim is validated.
- **Diagnosis:** starts from a symptom and helps distinguish competing causes. Must state what the symptom can and cannot prove, give a safe inspection order, identify measurements/data and show what the result means.
- **Maintenance/procedure:** explains an owner check or a service workflow. Must distinguish safe observations from work requiring trained personnel, identify vehicle-specific references, and set out verification/acceptance checks.
- **Regulation/compliance:** explains a current rule or standard. Must identify jurisdiction, issuing authority, in-force date, affected vehicles/products, relevant test and any transitional provision. Do not merge a legal threshold with a manufacturer recommendation or an international engineering standard.

Do not mix several intents into one article merely to add keywords. Split an article only when each intent has enough independent value and evidence.

### 2. Minimum technical depth test

Before marking a technical or maintenance article as published, an editor must be able to answer all of the following from the article itself:

1. **What is the real question or decision?** State it in the opening and give a precise answer in scope.
2. **What is the mechanism?** Explain why the symptom, property or design occurs. Define the relevant physical, chemical, acoustic, electrical or mechanical terms the first time they matter.
3. **Which variables change the result?** Identify the important vehicle, engine, size, load, temperature, speed, surface, market or operating-condition dependencies.
4. **How is it verified?** Name the evidence needed: label, VIN-specific manual, diagnostic code and freeze-frame, live data, measuring instrument, test protocol, visual finding or controlled comparison.
5. **How is the evidence interpreted?** Explain what a finding supports, what it does not prove, and which next check separates the leading competing explanations.
6. **What is the decision boundary?** State when to continue checking, stop using the vehicle/product, replace a component, seek professional inspection or defer a conclusion.
7. **What remains unknown?** Explicitly state where evidence is insufficient or where only an OEM-specific procedure can settle the matter.

If two or more of these are absent, the article is not ready to publish. Add the missing technical substance, narrow the scope or retain draft status. Do not pad the article with repeated generic advice to reach a word count.

### 3. Structure that makes technical content usable

Use the following sequence when relevant; omit sections that do not add value:

- Direct answer and scope.
- Mechanism or system architecture.
- Variables and failure modes.
- Verification method: tool, measurement point, operating condition, data to record and relevant control/baseline.
- Interpretation matrix: observation → possible implication → next check → decision.
- Practical workflow or acceptance criteria.
- Limits, safety boundary and source list.

For a comparison article, use a like-for-like table and distinguish measured data, manufacturer claims and subjective assessment.

For a diagnostic article, do not present a symptom as a diagnosis. Include alternative causes and false positives. The reader should understand why one measurement is useful and why another measurement is not a substitute.

For a measurement article, describe the measured quantity, method, instrument, units, test conditions, calibration/controls, repeatability and uncertainty. Do not conflate values merely because they share a unit or appear on the same report.

For a fabrication/engineering article, include requirements, design inputs, trade-offs, material/fitment considerations, process controls and validation. Do not publish unverified dimensions, process settings or tolerances as universal values.

### 4. Evidence and source mapping

- Prefer the original OEM manual, service data, homologation documents, standards or regulations for claims within their scope.
- Use independent testing bodies for product-to-product performance comparisons. State exact size, vehicle, date, conditions and the test's scoring weights.
- Use a manufacturer source for its own technology, specifications or product instructions; do not present manufacturer marketing material as an independent comparative test.
- Explain which exact claim each source supports. A bibliography with no claim mapping is insufficient.
- For maintenance, safety, diagnostics or technical design, use at least three credible sources where available. One of them should be the relevant OEM or regulator when vehicle-specific or legal requirements are discussed.
- Separate evidence from inference. Label a manufacturer's assertion, an instrumented test, an engineering standard, a regulation and an individual report accurately.
- When sources disagree, explain why their scope differs; do not average conflicting figures or select the most convenient result.
- Confirm source links before publication. A standard, SAE paper or international regulation is not automatically binding Vietnamese law.

### 5. Taxonomy and tag discipline

The Knowledge information architecture has three levels, each with a different job:

1. **Category:** the broad domain (tires, autocare, maintenance, projects).
2. **Topic group:** the stable subject area within that domain, maintained in knowledge-taxonomy.ts.
3. **Tags:** a small number of concrete search descriptors for a particular article.

Tag rules:
- Use **3–5 tags per article** as the normal range. Use fewer when the topic is narrow; do not exceed five without an explicit editorial reason.
- Prefer Vietnamese terms readers actually search. Retain an English technical term only when it is the recognised label or materially improves retrieval.
- Do not attach near-duplicates, translation pairs, broad filler tags or tags that merely repeat the category/topic group.
- Reuse an existing tag when its meaning is the same; create a new tag only when it describes a genuinely distinct searchable concept.
- Do not create a tag to describe every entity name or every noun in the article.
- Review the tag list as a whole for synonyms, spelling variants and low-value one-off labels; merge duplicates before a taxonomy grows.
- Tags are secondary metadata, not the visual headline of a card. Cards show title, scope/topic and article status; tag lists stay collapsed until requested.

### 6. Publication state and editorial curation

- pubDate is the first public release date. Do not change it when making routine revisions.
- updatedAt changes only after a substantive content revision: corrected technical information, materially expanded method, a revised decision matrix or changed legal/standards context. Do not change it for punctuation or cosmetic edits.
- A newly published article and an updated article are not the same state. Show publication and substantive revision dates separately where available.
- featured=true is a deliberate editorial selection, not a substitute for freshness or an SEO flag. Keep the featured shelf short, with a written rationale in the audit/handoff record. Do not mark an entire batch as featured.
- Established reference material remains discoverable after it is no longer new. Its age should not be disguised by changing the original publication date.

### 7. Second-pass reviewer checklist

Before publication, the second reviewer should be able to locate in the draft:

- the decision being supported;
- the exact scope and excluded cases;
- the mechanism, not only the label;
- at least one concrete verification or measurement path;
- an interpretation matrix or equivalent diagnostic logic where competing causes exist;
- the data/conditions required to compare results;
- the limits of any product test or claimed result;
- a clear safety/stop condition where applicable;
- 3+ claim-scoped source records where available;
- 3–5 focused tags and the correct topic group.

The reviewer should remove unsupported certainty, generic filler, duplicated summaries and claims that exceed the evidence. A technically long article can still fail this gate; a shorter article can pass when it answers the question completely and precisely.
