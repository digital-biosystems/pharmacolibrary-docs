<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B03A&quot;,&quot;href&quot;:&quot;atc/B03A.md&quot;},{&quot;label&quot;:&quot;ferric maltol&quot;}]"></div>

# ferric maltol

- **generic name:** ferric maltol
- **ATC codes:** `B03AB10`
- **DrugBank:** [DB15598](https://go.drugbank.com/drugs/DB15598) · **PubChem:** none
- **molar mass:** 431.154 g/mol (C18H15FeO9) — DrugBank
- **groups:** approved, investigational

## About

Ferric maltol is an oral iron preparation used to treat iron-deficiency anemia. It is given by mouth in capsule or chewable tablet forms. It is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27283748](https://www.wikidata.org/wiki/Q27283748), [Wikipedia](https://en.wikipedia.org/wiki/Ferric_maltol?oldid=1357954400) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ferric_maltol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `UGT1A6` substrate | DrugBank actor |
| metabolism | small intestine | `UGT1A6` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: ITGB3 (substrate), SLC11A2 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-05 19:59 | 0:42 | 0/0/0 | 0/0/0 | 0/0/0 | 25,710/866 | ollama / qwen3.8:27b-mtp-q8_0 | 3 | 1/2 | 2/1 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 3  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cai_2023.pdf` | Cai Z et al., Simultaneous determination of maltol an…, Journal of chromatography.… (2023) | popPK | 8 | [10.1016/j.jchromb.2023.123760](https://doi.org/10.1016/j.jchromb.2023.123760) | [37270862](https://pubmed.ncbi.nlm.nih.gov/37270862) | The study reports half-lives and urinary excretion percentages for maltol (the ligand of ferric maltol) in humans, but lacks full compartmental parameters like CL and V. |

<sub>queue written 2026-10-05 19:59 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Allen_2021 | relevant | 8 | 2 | The study reports population pharmacokinetic modeling of maltol glucuronide (the metabolite of ferric maltol) in children, but specific numeric parameter values (CL, V, etc.) are not present in the provided text or supplementary tables, only qualitative descriptions and references to figures. |
| popPK | Barrand_1991 | relevant | 8 | 4 | The study reports quantitative PK parameters (half-lives of ~70 min for iron and ~12 min for maltol) for ferric maltol in rats, but lacks a full compartmental model or clearance/volume values. |
| popPK | Gass_2026 | irrelevant | 2 | 0 | The study mentions PK assessment but the provided evidence contains no quantitative pharmacokinetic parameters (CL, V, ka, etc.) for ferric maltol. |
| popPK | Kang_2026 | irrelevant | 0 | 0 | The paper describes a computational model for predicting drug-food interactions and does not report pharmacokinetic parameters for ferric_maltol. |
| PD | Kang_2026 | not_relevant | 0 | 0 | The paper describes a machine learning model for predicting drug-food interactions and does not report any pharmacodynamic or exposure-response data for ferric maltol. |
| popPK | Khoury_2021 | irrelevant | 2 | 0 | This is a narrative review of ferric maltol that discusses pharmacology and efficacy but does not report original quantitative pharmacokinetic parameter values (CL, V, etc.) in the provided text. |
| popPK | Singh_2022 | irrelevant | 0 | 0 | The paper is a review/overview of nano-formulations for iron deficiency anaemia and does not report original quantitative pharmacokinetic parameters for ferric maltol. |
| popPK | unknown_2019 | irrelevant | 0 | 0 | no_text gate: only 32 chars of text extracted (&lt; 400) |
| PD | unknown_2019 | not_relevant | 0 | 0 | The provided text is only a title/header for conference oral presentations and contains no data, analysis, or parameters regarding ferric maltol or any pharmacodynamic relationship. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bferric_maltol%5D&amp;body=Drug%3A%20ferric_maltol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ferric_maltol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
