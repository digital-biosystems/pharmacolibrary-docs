<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;selpercatinib&quot;}]"></div>

# selpercatinib

- **generic name:** selpercatinib
- **ATC codes:** `L01EX22`
- **DrugBank:** [DB15685](https://go.drugbank.com/drugs/DB15685) · **PubChem:** none
- **molar mass:** 525.613 g/mol (C29H31N7O3) — DrugBank
- **groups:** approved, investigational

## About

Selpercatinib is a protein kinase inhibitor used to treat non-small-cell lung carcinoma and thyroid medullary carcinoma. It is given by mouth as capsules or tablets. It is authorised in the European Union and is the first therapy approved specifically for cancers with RET gene alterations.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q96405266](https://www.wikidata.org/wiki/Q96405266), [Wikipedia](https://en.wikipedia.org/wiki/Selpercatinib?oldid=1329368775) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| selpercatinib | parent | 525.613 | C29H31N7O3 | DrugBank | — | Liu_2025 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [Liu_2025_nlmixr2lib](drugs/drug_selpercatinib/Selpercatinib_Liu2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Liu D et al., Population Pharmacokinetics Modeling of…, CPT: pharmacometrics & syst… (2025) | [10.1002/psp4.70042](https://doi.org/10.1002/psp4.70042) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [↳ reference](drugs/drug_selpercatinib/Selpercatinib_Liu2025_reference.md) | — | 1-compartment (no model) | 2 |  |  |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=selpercatinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `CYP2C8` inhibitor, `CYP3A4` inhibitor/substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor/substrate, `SLC47A1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate, `SLC47A1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: FGFR1 (inhibitor), FGFR2 (inhibitor), FGFR3 (inhibitor), FLT1 (inhibitor), FLT4 (inhibitor), RET (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 11:08 | 0:01 | 2/0/0 | 0/0/0 | 0/0/0 | 1,581/79 | einfracz / qwen3.8-27b | 5 | 2/3 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 8 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Liu_2022_PAGE.pdf` | Dan Liu et al., Population pharmacokinetics of selperca…, PAGE (2022) | popPK | 10 |  |  | The paper describes a population PK study for selpercatinib, but the specific numeric parameter values (CL, V, etc.) are not present in the provided text, which only describes the model structure and qualitative findings. |

<sub>queue written 2026-12-07 11:08 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barsouk_2024 | irrelevant | 0 | 0 | This is a clinical case report describing a treatment response and does not report any pharmacokinetic parameters or models. |
| PGx | Barsouk_2024 | not_relevant | 0 | 0 | The paper is a single patient case report describing a clinical response to a targeted therapy, not a study of how genetic variants affect pharmacokinetics or pharmacodynamics. |
| popPK | Cognigni_2024 | irrelevant | 0 | 0 | This is a clinical case report focusing on therapeutic efficacy and toxicity management, not a pharmacokinetic study, and contains no quantitative PK parameters (CL, V, etc.). |
| PGx | Cognigni_2024 | not_relevant | 0 | 0 | The paper is a clinical case report regarding treatment efficacy and toxicity, containing no data on genetic variants or pharmacogenomics. |
| popPK | De_2024 | irrelevant | 0 | 0 | This is a clinical case report regarding the efficacy and adverse events of selpercatinib, containing no pharmacokinetic parameter values (CL, V, t1/2, etc.). |
| PGx | De_2024 | not_relevant | 0 | 0 | The paper reports a clinical case of selpercatinib efficacy in a patient with a specific tumor driver mutation (ANK3-RET fusion), which is a biomarker for disease response (predictive pharmacogenomics), not a germline or somatic variant affecting the pharmacokinetics (absorption, distribution, metabolism, excretion) or pharmacodynamic mechanisms of the drug itself. |
| popPK | Kollu_2026 | irrelevant | 0 | 0 | The paper describes a stability and forced degradation study of selpercatinib using LC-MS and NMR, reporting no pharmacokinetic parameters. |
| PGx | Kollu_2026 | not_relevant | 0 | 0 | The paper reports on the chemical stability and degradation products of selpercatinib, not pharmacogenomic effects on PK or PD parameters. |
| popPK | Liu_2022_PAGE | irrelevant | 10 | 0 | The paper describes a population PK study for selpercatinib, but the specific numeric parameter values (CL, V, etc.) are not present in the provided text, which only describes the model structure and qualitative findings. |
| popPK | Liu_2024_PAGE_3 | relevant | 9 | 0 | The paper reports a population pharmacokinetic model for selpercatinib in humans, but the specific numeric parameter estimates (CL, V, etc.) are not provided in the abstract or text evidence, likely residing in the full poster or supplementary materials. |
| popPK | Nanjo_2026 | irrelevant | 0 | 0 | This is a clinical case report focusing on QTc prolongation adverse events and treatment management, containing no original pharmacokinetic data, models, or quantitative disposition parameters for selpercatinib. |
| PGx | Nanjo_2026 | not_relevant | 0 | 0 | The paper reports adverse effects (QTc prolongation) in two cases but does not investigate or report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Raez_2024 | irrelevant | 0 | 0 | The paper is a safety analysis of the LIBRETTO-001 trial focusing on adverse events and does not report quantitative pharmacokinetic parameters such as clearance, volume of distribution, or population PK model estimates. |
| PGx | Raez_2024 | not_relevant | 0 | 0 | The study is a clinical safety analysis and does not report genetic variants or pharmacokinetic/pharmacodynamic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bselpercatinib%5D&amp;body=Drug%3A%20selpercatinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_selpercatinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 06:47 UTC</sub>
