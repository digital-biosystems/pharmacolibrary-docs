<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;tovorafenib&quot;}]"></div>

# tovorafenib

- **generic name:** tovorafenib
- **ATC codes:** `L01EC04`
- **DrugBank:** [DB15266](https://go.drugbank.com/drugs/DB15266) · **PubChem:** none
- **molar mass:** 506.29 g/mol (C17H12Cl2F3N7O2S) — DrugBank
- **groups:** approved, investigational

## About

Tovorafenib is a BRAF inhibitor used to treat glioma. It is given orally. It is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27295775](https://www.wikidata.org/wiki/Q27295775), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Hui_2022_PAGE_AST](drugs/drug_tovorafenib/pd_Hui_2022_PAGE_AST.md) | aspartate transaminase [AST] ← tovorafenib · stimulation effect | — | Katrina Hui et al., Utilizing model informed drug developme…, PAGE (2022) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Hui_2022_PAGE_CPK](drugs/drug_tovorafenib/pd_Hui_2022_PAGE_CPK.md) | creatine phosphokinase [CPK] ← tovorafenib · delayed effect through an effect compartment | — | Katrina Hui et al., Utilizing model informed drug developme…, PAGE (2022) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Hui_2022_PAGE_HGB](drugs/drug_tovorafenib/pd_Hui_2022_PAGE_HGB.md) | haemoglobin ← tovorafenib · inhibition effect | — | Katrina Hui et al., Utilizing model informed drug developme…, PAGE (2022) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=tovorafenib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCG2` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCG2` inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | testis | `ABCG2` inhibitor | DrugBank actor |
| metabolism | liver | `CYP1A2` inducer, `CYP2B6` inducer, `CYP2C19` inducer/inhibitor/substrate, `CYP2C8` inducer/inhibitor/substrate, `CYP2C9` inducer/inhibitor/substrate, `CYP3A4` inducer/inhibitor/substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inducer/inhibitor/substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | `ABCG2` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ARAF (inhibitor), BRAF (inhibitor), RAF1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 11:18 | 0:16 | 0/0/0 | 0/3/0 | 0/0/0 | 11,189/3,006 | einfracz / qwen3.8-27b | 3 | 3/0 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hui_2022_PAGE.pdf` | Katrina Hui et al., Utilizing model informed drug developme…, PAGE (2022) | popPK | 8 |  |  | Although the paper describes a population PK model for tovorafenib, no quantitative numeric parameter values (e.g., CL, V, Q, ka) are present in the provided text, which focuses on PK-safety modeling conclusions. |

<sub>queue written 2026-12-07 11:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Goud_2025 | irrelevant | 0 | 0 | The paper describes the development and validation of an analytical method (RP-UPLC) for tovorafenib quantification and contains no pharmacokinetic data. |
| PGx | Goud_2025 | not_relevant | 0 | 0 | The paper describes the development and validation of an analytical UPLC method for Tovorafenib, not a pharmacogenomic study. |
| popPK | Hui_2022_PAGE | irrelevant | 8 | 0 | Although the paper describes a population PK model for tovorafenib, no quantitative numeric parameter values (e.g., CL, V, Q, ka) are present in the provided text, which focuses on PK-safety modeling conclusions. |
| PGx | Maringwa_2022_PAGE | not_relevant | 0 | 0 | The paper discusses the association between *BRAF* mutation status (a disease driver) and treatment response/efficacy (PD), but does not report a pharmacogenomic effect on the PK/PD parameters of tovorafenib itself (i.e., it does not show how a gene variant alters tovorafenib's PK/PD profile). |
| popPK | Tran_2025_PAGE | relevant | 10 | 4 | The paper describes a population PK model for tovorafenib in humans and reports specific covariate effects (e.g., 21.5% higher CL/F in males) but does not provide the central numeric estimates for CL, V, or ka in the text. |
| popPK | Zhang_2025 | irrelevant | 2 | 2 | This human formulation study reports exposure metrics, but no quantitative disposition or population-PK parameters; the cited half-life is background information. |
| popPK | unknown_2024 | irrelevant | 0 | 0 | The provided text consists solely of general drug interaction tables for CYP and transporter enzymes and contains no specific pharmacokinetic data or values for tovorafenib. |
| PGx | unknown_2024 | not_relevant | 0 | 0 | The text lists CYP, P-gp, and transporter inhibitors/inducers but does not discuss tovorafenib or any pharmacogenomic variants. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btovorafenib%5D&amp;body=Drug%3A%20tovorafenib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tovorafenib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
