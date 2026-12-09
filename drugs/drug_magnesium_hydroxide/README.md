<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A02A&quot;,&quot;href&quot;:&quot;atc/A02A.md&quot;},{&quot;label&quot;:&quot;magnesium hydroxide&quot;}]"></div>

# magnesium hydroxide

- **generic name:** magnesium hydroxide
- **ATC codes:** `A02AA04`, `G04BX01`
- **DrugBank:** [DB09104](https://go.drugbank.com/drugs/DB09104) · **PubChem:** [CID 73981](https://pubchem.ncbi.nlm.nih.gov/compound/73981)
- **molar mass:** 58.32 g/mol (H2MgO2) — DrugBank
- **groups:** approved, investigational

## About

Magnesium hydroxide is an antacid used to treat conditions such as heartburn, indigestion, constipation, and peptic ulcer disease. It is given by mouth in various forms, including tablets, liquids, and powders for suspension. It is widely used as a common component in antacids, such as milk of magnesia.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q407548](https://www.wikidata.org/wiki/Q407548), [Wikipedia](https://en.wikipedia.org/wiki/Magnesium_hydroxide?oldid=1382024926) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=magnesium_hydroxide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-04 08:28 | 0:52 | 0/0/0 | 0/0/0 | 0/0/0 | 31,348/898 | ollama / qwen3.8:27b-mtp-q8_0 | 2 | 5/8 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 33 matched, 30 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Waaijers_2013.pdf` | Waaijers SL et al., Toxicity of new generation flame retard…, The Science of the total en… (2013) | pd | 5 | [10.1016/j.scitotenv.2013.06.110](https://doi.org/10.1016/j.scitotenv.2013.06.110) | [23886749](https://www.ncbi.nlm.nih.gov/pubmed/23886749) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-10-04 08:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abiri_2024 | irrelevant | 0 | 0 | The study is a cross-sectional survey on self-medication practices in pregnant women and does not report any pharmacokinetic parameters for magnesium hydroxide. |
| PD | Abiri_2024 | not_relevant | 0 | 0 | The paper is a cross-sectional survey on self-medication practices and safety profiles in pregnant women, containing no pharmacokinetic or pharmacodynamic data, exposure-response analysis, or numeric PD parameters for magnesium hydroxide. |
| popPK | Deppermann_1989 | irrelevant | 0 | 0 | The study investigates the effect of an antacid containing magnesium hydroxide on the pharmacokinetics of antibiotics (amoxicillin, cephalexin, doxycycline), not the pharmacokinetics of magnesium hydroxide itself. |
| popPK | Donowitz_1992 | irrelevant | 0 | 0 | The study investigates the mechanism of the laxative effect (stool output and prostaglandin levels) rather than pharmacokinetic disposition parameters like clearance or volume. |
| popPK | Hirt_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of didanosine, not magnesium_hydroxide. |
| PD | Hirt_2009 | not_relevant | 0 | 0 | The paper reports pharmacokinetic and exposure-response data for didanosine, not magnesium hydroxide. |
| popPK | Höpfner_1997 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic interaction of an antacid (containing magnesium hydroxide) with acarbose, focusing on blood glucose levels rather than the pharmacokinetic disposition parameters of magnesium hydroxide. |
| PD | Höpfner_1997 | not_relevant | 0 | 0 | The study assesses a drug-drug interaction on glucose/insulin levels but does not report a concentration-effect or dose-response relationship for magnesium hydroxide itself. |
| popPK | Kamaraj_2013 | irrelevant | 0 | 0 | The paper is an environmental engineering study on copper removal via electrocoagulation using magnesium hydroxide as a coagulant, not a pharmacokinetic study of magnesium hydroxide as a drug. |
| PD | Kamaraj_2013 | not_relevant | 0 | 0 | The paper describes a physicochemical water treatment process (electrocoagulation/adsorption) and does not report any pharmacodynamic or exposure-response relationship for magnesium hydroxide as a drug. |
| popPK | Kim_2024 | irrelevant | 2 | 0 | The study focuses on esomeprazole as the subject drug, with magnesium hydroxide acting as an antacid component in a fixed-dose combination, and no specific quantitative PK parameters (CL, V, etc.) for magnesium hydroxide are reported in the evidence. |
| PD | Kim_2024 | not_relevant | 3 | 2 | The study reports comparative PK and PD endpoints (gastric pH, time to pH &gt;= 4) but does not provide a concentration-effect or dose-response model with numeric PD parameters (e.g., EC50, Emax) for magnesium hydroxide. |
| popPK | Kivistö_1991 | irrelevant | 0 | 0 | The study investigates the effect of magnesium hydroxide on the pharmacokinetics of glipizide, not the pharmacokinetic parameters of magnesium hydroxide itself. |
| popPK | Kubitza_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rivaroxaban, with magnesium hydroxide serving only as a co-administered antacid comparator, not the subject drug. |
| popPK | Kumar_2022 | irrelevant | 0 | 0 | The paper is a review of resveratrol and its nano-formulations for cancer treatment and does not contain any pharmacokinetic data for magnesium hydroxide. |
| PD | Kumar_2022 | not_relevant | 0 | 0 | The paper is a review of resveratrol and its nano-formulations for cancer treatment and does not contain any pharmacodynamic or exposure-response data for magnesium hydroxide. |
| popPK | La_2020 | irrelevant | 0 | 0 | The paper describes a chemical engineering process for recovering magnesium hydroxide from brines, not a pharmacokinetic study. |
| popPK | Liu_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of azithromycin, not magnesium_hydroxide. |
| PD | Liu_2007 | not_relevant | 0 | 0 | The paper reports pharmacokinetic parameters (AUC, Cmax) for azithromycin, not magnesium hydroxide, and contains no pharmacodynamic or exposure-response analysis. |
| popPK | Läer_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sotalol, with magnesium hydroxide serving only as a co-administered antacid to test for drug interactions, not as the subject drug. |
| PD | Läer_1997 | not_relevant | 2 | 1 | The study reports a qualitative reduction in heart rate (PD) associated with decreased sotalol exposure, but it does not provide numeric PD parameters (e.g., Emax, EC50) or a quantitative concentration-effect model for magnesium hydroxide. |
| popPK | Miah_2026 | irrelevant | 0 | 0 | The paper is a scoping review on dietary interactions with antihypertensive drugs and does not report pharmacokinetic parameters for magnesium hydroxide. |
| PD | Miah_2026 | not_relevant | 1 | 0 | The paper is a scoping review of dietary interactions with antihypertensive drugs and does not report a pharmacodynamic model or numeric exposure-response parameters for magnesium hydroxide. |
| popPK | Mignat_1997 | irrelevant | 0 | 0 | The paper is a review of drug interactions with immunosuppressants where magnesium hydroxide is only mentioned as a co-administered antacid affecting mycophenolic acid, not as the subject drug for PK parameter estimation. |
| PD | Mignat_1997 | not_relevant | 0 | 0 | The paper is a review of drug interactions for immunosuppressants and only qualitatively mentions that magnesium hydroxide reduces mycophenolic acid bioavailability (a PK effect), without reporting any PD or exposure-response parameters for magnesium hydroxide. |
| popPK | Olivarez_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for pantoprazole in calves, not magnesium_hydroxide. |
| PD | Olivarez_2020 | not_relevant | 0 | 0 | The paper reports pharmacokinetic parameters for pantoprazole, not magnesium hydroxide, and explicitly states that pharmacodynamic studies are necessary in the future, indicating no PD data is present. |
| popPK | Patel_2023 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of tebipenem (TBP), with magnesium hydroxide serving only as a co-administered antacid comparator, not as the subject drug. |
| PD | Patel_2023 | not_relevant | 0 | 0 | The study evaluates the effect of magnesium hydroxide on the pharmacokinetics of tebipenem, not the pharmacodynamic or exposure-response relationship of magnesium hydroxide itself. |
| popPK | Ranade_2001 | irrelevant | 2 | 0 | The paper is explicitly identified as a review that examines bioavailability and pharmacokinetics, but the provided evidence contains no original quantitative disposition parameters or numeric values for magnesium hydroxide. |
| PD | Ranade_2001 | not_relevant | 2 | 0 | The text is a review abstract that qualitatively discusses the correlation between magnesium salt structure and pharmacodynamic effects but does not report specific numeric PD parameters or exposure-response data for magnesium hydroxide. |
| popPK | Rudiman_2023 | irrelevant | 0 | 0 | The paper is a systematic review of topical sucralfate for wound healing and does not involve magnesium hydroxide or pharmacokinetic parameters. |
| PD | Rudiman_2023 | not_relevant | 0 | 0 | The paper is a systematic review and meta-analysis of topical sucralfate, not magnesium hydroxide, and does not report any pharmacodynamic or exposure-response parameters. |
| popPK | Sharma_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of insulin delivered via nanoparticles, with magnesium hydroxide serving only as an excipient/antacid component rather than the subject drug. |
| PD | Sharma_2013 | not_relevant | 2 | 1 | The paper reports qualitative dose-response comparisons (oral vs. subcutaneous insulin) and biodistribution, but does not provide numeric PD parameters (Emax, EC50) or a formal exposure-response model for magnesium hydroxide. |
| popPK | Shen_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lesinurad, with magnesium hydroxide serving only as a co-administered antacid comparator, not the subject drug. |
| PD | Shen_2019 | not_relevant | 2 | 1 | The paper reports qualitative changes in PD (serum urate lowering) due to antacid co-administration but does not provide numeric PD parameters (e.g., Emax, EC50) or a concentration-effect curve for magnesium hydroxide. |
| popPK | Sherwin_2012 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for mycophenolic acid (MPA), not magnesium hydroxide. |
| PD | Sherwin_2012 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (PK) model for mycophenolic acid, not magnesium hydroxide, and contains no pharmacodynamic (PD) or exposure-response analysis. |
| popPK | Vasudevan_2011 | irrelevant | 0 | 0 | The paper is an environmental engineering study on the adsorption of heavy metals onto magnesium hydroxide coagulants, not a pharmacokinetic study of magnesium hydroxide as a drug. |
| PD | Vasudevan_2011 | not_relevant | 0 | 0 | The paper describes the adsorption of heavy metals onto magnesium hydroxide flocs in a water treatment context, not the pharmacodynamic response of a biological system to magnesium hydroxide as a drug. |
| popPK | Vergin_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pirenzepine, with magnesium hydroxide serving only as a component of the antacid co-administered to test for drug interactions. |
| popPK | Waaijers_2013 | irrelevant | 0 | 0 | no_text gate: only 60 chars of text extracted (&lt; 400) |
| PD | Waaijers_2013 | not_relevant | 0 | 0 | The paper studies the toxicity of flame retardants to Daphnia magna and does not mention magnesium hydroxide or report any pharmacodynamic parameters for it. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper describes an electrochemical process for lithium recovery and magnesium hydroxide coproduction from brine, not a pharmacokinetic study. |
| popPK | unknown_2017 | irrelevant | 0 | 0 | no_text gate: only 20 chars of text extracted (&lt; 400) |
| PD | unknown_2017 | not_relevant | 0 | 0 | The provided text is a header for conference proceedings and contains no scientific content, data, or analysis regarding magnesium hydroxide or any pharmacodynamic relationship. |
| popPK | unknown_2018 | irrelevant | 0 | 0 | no_text gate: only 49 chars of text extracted (&lt; 400) |
| PD | unknown_2018 | not_relevant | 0 | 0 | The provided text is only a conference header and contains no data, analysis, or mention of magnesium hydroxide pharmacodynamics. |
| popPK | van_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ciprofloxacin, not magnesium_hydroxide. |
| PD | van_2022 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (PK) model for ciprofloxacin, not magnesium hydroxide, and does not report any pharmacodynamic (PD) or exposure-response parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmagnesium_hydroxide%5D&amp;body=Drug%3A%20magnesium_hydroxide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_magnesium_hydroxide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
