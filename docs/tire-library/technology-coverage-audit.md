# LOSTPROJECT — Tire technology and specification coverage audit

**Audit date:** 29 December 2026  
**Source:** Live R2 v2 metadata object assets/data/lostproject-tire-library-v2.json.gz in lostproject-assets.  
**Working branch:** feat/tire-specs-manufacturing-knowledge  
**Status:** Research snapshot for PR #39; not yet deployed.

## 1. Coverage snapshot

| Measure | Result |
|---|---:|
| R2 product records | 924 |
| Brands | 7 |
| Image references | 6,235 |
| Source-backed model/family profiles | 95 |
| Profiles with deep engineering breakdown | 41 |
| Product records matched to a safe model profile | 882 / 924 (95.3%) |
| Matched product records using a deep engineering dossier | 265 |
| Matched product records with a test-evidence record | 120 |
| Product records without a safe model-profile match | 42 |
| Product records missing Load Index or Speed Symbol in source data | 54 |
| Product records flagged for manual review | 80 |
| Missing SKU records | 10 |
| SKU-collision product records | 16 |
| Ambiguous brand records | 8 |

The counts overlap. For example, a SKU collision may also have an uncertain technology identity; do not add the rows together as independent products.

### Exact matcher coverage by R2 brand assignment

| R2 brand | Products | Matched | Coverage |
|---|---:|---:|---:|
| BFGoodrich | 7 | 7 | 100.0% |
| Bridgestone | 127 | 113 | 89.0% |
| Goodyear | 2 | 2 | 100.0% |
| Kumho | 253 | 251 | 99.2% |
| Michelin | 345 | 339 | 98.3% |
| Marshal | 40 | 40 | 100.0% |
| Yokohama | 150 | 130 | 86.7% |
| **Total** | **924** | **882** | **95.3%** |

A model profile is not an independent test report for every SKU. A profile can match multiple products only when the brand, model token, required identity markers and exact-size gate (where defined) permit it. A basic model identity/source profile is not a deep engineering dossier. A product with no matching profile is shown as unverified; it is not assigned a generic technology based on brand alone.

## 2. Product records left unverified

These 42 product records remain outside the model-technology matching layer. The reasons below are specific to the current R2 record and the evidence reviewed, not a conclusion that the products lack technology.

### Bridgestone — 14 records

| SKU | R2 identity | Reason not assigned a technology profile |
|---|---|---|
| BST000010 | Firestone FS10 · 165/65 R14 79T | Source folder contains both Bridgestone and Firestone; brand assignment is flagged for review. Do not publish Bridgestone technology against a likely Firestone pattern. |
| BST000050 | Turanza T05B · 195/55 R16 87V | T05B is not T005A/T05A. No source reviewed established that the T005A engineering dossier applies. |
| BST000089 | Turanza T01A · 205/50 R17 89V | The official Vietnam price list identifies T01 for the same nominal size/service, while R2 says T01A. Pattern suffix conflict remains unresolved. |
| BST000088 | Ecopia EP4A · 205/50 R17 93H | Product code and size appear in the official catalogue, but a model-specific technical dossier was not found. EP4A must not inherit EP850/EP150/EHL1 features. |
| BST000056 | Turanza T05B · 205/55 R16 91V | T05B is a distinct R2 pattern label; no verified transfer from T005A or T05. |
| BST000160 | Turanza T01A · 225/45 R19 92W | The official Vietnam list confirms the T01A product code/size/service, but the exact pattern's technical mechanisms remain undocumented in the reviewed sources. |
| BST000040 | Firestone CV40 · 225/70 R15C 112R | Bridgestone/Firestone mixed-name source folder; brand assignment requires review. |
| BST000223 | Turanza T05 · 235/55 R19 105Y | T05 is not T005A. Similar spelling is not evidence of the same compound, tread or construction. |
| BST000174 | Dueler D400 · 245/55 R19 103S | Current manufacturer evidence describes D400 Run-Flat, not this standard D400 record. Run-flat limits and reinforced-sidewall claims are not transferred. |
| BST000177 | Dueler DHPA · 255/50 R19 107W | A product page surfaced on a QA subdomain, but no production-domain source was confirmed. Do not treat a QA page as final public technical documentation. |
| BST000237 | Ecopia EHL1 · 255/70 R16 111H | The existing EHL1/H/L001 dossier is size-gated to 235/55R19. The cross-source name/pattern relationship is not proven for this larger size. |
| BST000124 | Dueler 693B · 265/65 R17 112S | Pattern identity exists in the R2 folder, but no sufficiently specific manufacturer technical dossier was found. |
| BST000158 | Dueler 693B · 285/60 R18 116V | The official price list confirms the size/pattern/service code, but not the detailed technology mechanisms. |
| BST000238 | Ecopia EHL1 · 215/60 R17 96H | EHL1/H/L001 cross-reference remains restricted to 235/55R19; same pattern token alone is not enough to broaden the evidence. |

### Kumho — 2 records

| SKU | R2 identity | Reason not assigned |
|---|---|---|
| KUH2157163 | RS02 · 7.00 R16 117/116M | Commercial pattern identity was not matched to a sufficiently specific manufacturer technical sheet for this exact application. |
| KUH2285693 | SOLUS · 235/60 R18 103H | SKU collision: another source folder with the same SKU is labelled TA51a. The model identity must be resolved before showing a Solus/TA51a dossier. |

### Michelin — 6 records

| SKU | R2 identity | Reason not assigned |
|---|---|---|
| MCL002384 | Agilis+ · 185/75 R16C 104/102R | Exact older Agilis+ variant is not covered by the newer Agilis 3 profile. No transfer from Agilis 3. |
| MCL172962 | Primacy 3 · 225/55 R18 102V | SKU collision with a separate Primacy 3 ST source folder. The ST and ZP requirements must not be applied to the plain Primacy 3 record. |
| MCL669466 | Primacy 4 SUV Acoustic GOE · 235/55 R19 105W | Duplicate/colliding source folders contain the same SKU and a secondary code. Acoustic/GOE exact variant evidence is insufficient. |
| MCL669466 | Primacy 4 SUV Acoustic GOE · duplicate folder variant | Same SKU collision plus multiple SKU-like codes; preserve both source folders for review rather than silently merging or selecting a technology. |
| MCL293744 | Primacy 4 MO · 235/60 R18 103V | The current Primacy 4 MO profile is restricted to 245/40R18 97Y. Exact MO validation for 235/60R18 remains outstanding. |
| MCL330264 | Primacy A/S · 255/55 R20 110V | Michelin Vietnam's local listing classifies this entry as summer, while Michelin's US Primacy All Season page describes an all-season product. Market/variant discrepancy needs resolution before transferring seasonal or SelfSeal claims. |

### Yokohama — 20 records

| SKU | R2 identity | Reason not assigned |
|---|---|---|
| YOKR3084 | Alliance AL30 · 215/45 R17 91W | R2 parent folder says Yokohama, but the manufacturer size list brands AL30 as Alliance. Brand taxonomy/ownership attribution needs review. |
| YOKQ1379 | Industrial 18x7-8 4.25 ME-LL AESX | Industrial tyre record with no LI/SI parsed and no exact application sheet in the reviewed source set. |
| YOKR6436 | Alliance AL30 · 165/65 R14 79T | Same Alliance-vs-Yokohama brand attribution issue. |
| YOKR3503 | Alliance AL30 · 175/70 R13 | Same brand attribution issue; LI/SI missing in R2. |
| YOKR6437 | Alliance AL30 · 175/70 R14 | Same brand attribution issue; LI/SI missing in R2. |
| YOKR6435 | Alliance AL30 · 185/55 R15 | Same brand attribution issue; LI/SI missing in R2. |
| YOKR9827 | BluEarth AE50 · 185/55 R16 87H | The official OE sheet lists this size/service with XL, while the R2 flag is XL=false. Do not show an XL-specific profile until the actual tyre marking is checked. |
| YOKR3067 | Alliance AL30 · 185/60 R15 | Alliance brand attribution issue; LI/SI missing in R2. |
| YOKR3504 | Alliance AL30 · 185/65 R14 86T | Alliance brand attribution issue; pattern-specific product dossier is not available. |
| YOKR3070 | Alliance AL30 · 205/55 R16 | Alliance brand attribution issue; LI/SI missing in R2. |
| YOKR3085 | Alliance AL30 · 215/50 R17 | Alliance brand attribution issue; LI/SI missing in R2. |
| YOKR0377 | E70/E70B · 215/55 R17 | R2 has no LI/SI. E70B suffix and market-specific variant are not covered by the exact E70D dossier. |
| YOKR2102 | GEOLANDAR G94B · 225/65 R17 102V | The G94 dossier is gated to 265/60R18 110H. No matching official technical/size source was verified for this different size. |
| YOKF6291 | AC02A/F6291 · 235/50 R18 | The OE list shows AC02A in both normal C.drive2 and Z.P.S./MOE run-flat forms at this size. R2 flags are incomplete and do not distinguish the exact OE run-flat configuration; resolve sidewall/marking before assigning it. |
| YOKR6740 | ADVAN Sport V107E · 255/45 R20 105Y | The official V107 catalogue marks this family configuration XL in the relevant OE tables; R2 XL=false conflicts. No silent XL overwrite. |
| YOKR6155 | ADVAN Sport V103B · 275/40 R20 106Y | Official V103 catalogue identifies 275/40R20 106Y as XL; R2 XL=false. Variant conflict remains. |
| YOKR4107 | ADVAN S35A · 285/40 R21 109V | Yokohama's official source uses AVID S35A for the relevant pattern family; R2 labels it ADVAN S35A. The commercial family name differs and must be resolved. |
| YOKR8142 | ADVAN V35A · 285/40 R22 | LI/SI missing and exact product identity/specification not confirmed. |
| YOKR4106 | ADVAN S35A · 305/40 R20 | LI/SI missing; same AVID-vs-ADVAN pattern naming conflict. |
| YOKR8143 | ADVAN V35A · 315/35 R22 | LI/SI missing and exact product identity/specification not confirmed. |

## 3. Load Index / Speed Symbol completeness

The source R2 inventory still contains **54 product records where Load Index or Speed Symbol is not parsed**. These are not filled by arithmetic from nominal size, and they are not inferred from the name of a related product. Each affected detail page now:
- keeps the missing field visibly marked as unverified;
- explains that LI/SI cannot be derived from nominal dimensions;
- asks the reader to verify the physical sidewall marking and the exact manufacturer's product sheet.

This is deliberate. A size can be sold with different load and speed variants; one must not fill 91V, 94H, XL, Run-flat or load capacity merely because a similar tyre size exists elsewhere.

## 4. Known source conflicts held back

- **XL conflict:** Yokohama BluEarth AE50 185/55R16 87H and ADVAN Sport V107E/V103B records have R2 XL=false, while manufacturer OE material indicates XL for the compared configurations.
- **Pattern suffix conflict:** Yokohama G94B shortened record vs manufacturer G94AV/G94BV; current G94 profile is size-gated to 265/60R18 110H and describes family-level design only.
- **Brand conflict:** Several R2 Yokohama-parent folders are named Alliance AL30, while Yokohama's official size list labels the product brand Alliance. No mass reclassification is made in this PR.
- **OE acoustic/run-flat conflict:** Michelin Primacy 4 SUV Acoustic GOE and Yokohama C.drive2 Z.P.S./AC02A entries require exact variant confirmation before transferring Acoustic, foam or run-flat repair claims.
- **Firestone mixed folders:** BST000010 and BST000040 remain flagged as Bridgestone/Firestone ambiguous.

## 5. Exit criteria for moving to the Autocare route

The tyre implementation in PR #39 is considered implementation-complete when:
1. all 924 detail pages generate and include the technical block plus structured Product properties;
2. all 95 model/family profiles load from the shared technical reference and the exact matcher has no false positive on the known variant-gated profiles;
3. the generated build verifies 882/924 matches, 265 deep dossier matches, 120 product matches with test evidence and the per-brand totals above;
4. the 42 unmatched products are documented and remain unverified;
5. the 54 LI/SI-incomplete records are visible as unverified rather than inferred;
6. manufacturing Knowledge, its unique cover/collage/social preview and the two-way internal-link graph validate;
7. CI, SEO/search index, sitemap, canonical and internal-link checks pass on the PR head.

This is not a claim that all 924 products have their own independent test report or a complete bill of materials. Additional source-backed research can be added later without weakening the matching/evidence policy.
