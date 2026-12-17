<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;eribulin&quot;}]"></div>

# eribulin

- **generic name:** eribulin
- **ATC codes:** `L01XX41`
- **DrugBank:** [DB08871](https://go.drugbank.com/drugs/DB08871) · **PubChem:** [CID 73425383](https://pubchem.ncbi.nlm.nih.gov/compound/73425383)
- **molar mass:** 729.908 g/mol (C40H59NO11) — DrugBank

## About

Eribulin is an anti-cancer medication indicated for breast cancer and liposarcoma. The drug is authorised in the European Union and used in the United States, Japan, and Canada.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q408717](https://www.wikidata.org/wiki/Q408717), [Wikipedia](https://en.wikipedia.org/wiki/Eribulin?oldid=1382840957) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| eribulin | parent | 729.908 | C40H59NO11 | DrugBank | [73425383](https://pubchem.ncbi.nlm.nih.gov/compound/73425383) | Ideno_2026, Kawamura_2018, vanHasselt_2015, van_2013 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect, precursor1, precursor2, precur…</sub> | [Ideno_2026_nlmixr2lib](drugs/drug_eribulin/Eribulin_Ideno2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Ideno Y et al., SCOUT: An Exploratory Approach to Scout…, CPT: pharmacometrics & syst… (2026) | [10.1002/psp4.70235](https://doi.org/10.1002/psp4.70235) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states precursor1, precursor2, precursor3, pr…</sub> | [Kawamura_2018_nlmixr2lib](drugs/drug_eribulin/Eribulin_Kawamura2018_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Kawamura (2018) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_kpd, PSA</sub> | [vanHasselt_2015_nlmixr2lib](drugs/drug_eribulin/Eribulin_vanHasselt2015_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | vanHasselt (2015) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states precursor1, precursor2, precursor3, pr…</sub> | [van_2013_nlmixr2lib](drugs/drug_eribulin/Eribulin_van2013_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | van Hasselt JG et al., Population pharmacokinetic-pharmacodyna…, British journal of clinical… (2013) | [10.1111/bcp.12143](https://doi.org/10.1111/bcp.12143) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--blue">Simulated</span> | [van_2013_ANC](drugs/drug_eribulin/pd_van_2013_ANC.md) | absolute neutrophil counts ← eribulin · disease-progression model | — | van Hasselt JG et al., Population pharmacokinetic-pharmacodyna…, British journal of clinical… (2013) | [10.1111/bcp.12143](https://doi.org/10.1111/bcp.12143) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=eribulin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate | not captured |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate | not captured |
| distribution | placenta | `ABCB1` inhibitor/substrate | not captured |
| distribution | testis | `ABCB1` inhibitor/substrate | not captured |
| metabolism | liver | `CYP3A4` inhibitor | not captured |
| metabolism | small intestine | `CYP3A4` inhibitor | not captured |
| excretion | kidney | `ABCB1` inhibitor/substrate | not captured |
| excretion | liver | `ABCB1` inhibitor/substrate | not captured |

<sub>Actors without a tissue in the table: TUBA1A (inhibitor), TUBA1B (inhibitor), TUBA1C (inhibitor), TUBA3C (inhibitor), TUBA3E (inhibitor), TUBA4A (inhibitor), TUBB (inhibitor), TUBB1 (inhibitor), TUBB2A (inhibitor), TUBB2B (inhibitor), TUBB3 (inhibitor), TUBB4A (inhibitor), TUBB4B (inhibitor), TUBB6 (inhibitor), TUBB8 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:13 | 0:02 | 4/0/0 | 1/0/0 | 0/0/0 | 3,831/101 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 4  ·  extracted 0  ·  needs review 4  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ideno_2026 | irrelevant | 4 | 1 | This is a methodological paper on a covariate screening tool (SCOUT) using eribulin PK/PD data, but it does not report the original population PK parameter estimates (CL, V, Q) in the main text or evidence provided. |
| popPK | Kasai_2023 | irrelevant | 1 | 0 | The study focuses on a pharmacodynamic model for eribulin-induced myelosuppression (neutropenia) and does not report pharmacokinetic parameters (CL, V, ka). |
| popPK | Majid_2014 | relevant | 10 | 2 | The paper describes a population PK model for eribulin and reports specific variability percentages, but the primary numeric disposition parameters (CL, V, Q) are not explicitly listed in the provided evidence. |
| popPK | Reda_2022 | irrelevant | 2 | 0 | The study focuses on the pharmacodynamics of eribulin (neutropenia) and the optimization of G-CSF dosing, not on the quantitative pharmacokinetic parameters (CL, V, Q) of eribulin itself. |
| popPK | VanHasselt_2014_PAGE | irrelevant | 0 | 0 | The paper describes an integrated disease and cost-effectiveness modeling framework for eribulin in prostate cancer but does not report quantitative pharmacokinetic disposition parameters (CL, V, etc.) for the drug. |
| popPK | van_2013 | relevant | 8 | 3 | The paper describes a population PK model for eribulin but explicitly states the PK parameters were from a "previously developed model" and only reports numeric values for the PD (neutropenia) parameters in the provided text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Beribulin%5D&amp;body=Drug%3A%20eribulin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_eribulin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
