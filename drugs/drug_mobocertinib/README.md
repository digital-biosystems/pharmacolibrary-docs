<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;mobocertinib&quot;}]"></div>

# mobocertinib

- **generic name:** mobocertinib
- **ATC codes:** `L01EB10`
- **DrugBank:** [DB16390](https://go.drugbank.com/drugs/DB16390) · **PubChem:** none
- **molar mass:** 585.709 g/mol (C32H39N7O4) — DrugBank
- **groups:** approved, investigational, withdrawn

## About

Mobocertinib is an oral protein kinase inhibitor used to treat non-small-cell lung cancer. It is administered as a capsule by mouth. It was previously approved in the United States but was withdrawn after clinical trial failures.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q105338009](https://www.wikidata.org/wiki/Q105338009), [Wikipedia](https://en.wikipedia.org/wiki/Mobocertinib?oldid=1382372173) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| mobocertinib | parent | 585.709 | C32H39N7O4 | DrugBank | — | Gupta_2022, Pin_2026 |
| AP32914 | metabolite | — (mass units only) | — | — | — | — |
| AP32960 | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, central_…</sub> | [Gupta_2022_nlmixr2lib](drugs/drug_mobocertinib/Mobocertinib_Gupta2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Gupta N et al., Population pharmacokinetics of mobocert…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12785](https://doi.org/10.1002/psp4.12785) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [↳ reference](drugs/drug_mobocertinib/Mobocertinib_Gupta2022_reference.md) | — | general linear (no model) | 2 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states stem, prolif, nonprolif, villus, carr,…</sub> | [Pin_2026_nlmixr2lib_human](drugs/drug_mobocertinib/Mobocertinib_Pin2026_nlmixr2lib_human.md) | — | nonlinear / manual (no model) | 0 | Pin (2026) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states prolif, nonprolif, dead, waste</sub> | [↳ nlmixr2lib_organoid](drugs/drug_mobocertinib/Mobocertinib_Pin2026_nlmixr2lib_organoid.md) | — | nonlinear / manual (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gupta_2022_2_PR](drugs/drug_mobocertinib/pd_Gupta_2022_2_PR.md) | longitudinal clinical response of PR or better ← mobocertinib, AP32960, and AP32914 (molar sum) · categorical (graded) response model | — | Gupta N et al., Mobocertinib Dose Rationale in Patients…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2622](https://doi.org/10.1002/cpt.2622) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gupta_2022_2_SAEs](drugs/drug_mobocertinib/pd_Gupta_2022_2_SAEs.md) | treatment-emergent serious adverse events ← mobocertinib, AP32960, and AP32914 (molar sum) · categorical (graded) response model | — | Gupta N et al., Mobocertinib Dose Rationale in Patients…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2622](https://doi.org/10.1002/cpt.2622) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gupta_2022_2_confirmed_ORR](drugs/drug_mobocertinib/pd_Gupta_2022_2_confirmed_ORR.md) | best confirmed response of PR or better ← mobocertinib, AP32960, and AP32914 (molar sum) · categorical (graded) response model | — | Gupta N et al., Mobocertinib Dose Rationale in Patients…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2622](https://doi.org/10.1002/cpt.2622) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gupta_2022_2_diarrhea](drugs/drug_mobocertinib/pd_Gupta_2022_2_diarrhea.md) | diarrhea ← mobocertinib, AP32960, and AP32914 (molar sum) · categorical (graded) response model | — | Gupta N et al., Mobocertinib Dose Rationale in Patients…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2622](https://doi.org/10.1002/cpt.2622) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gupta_2022_2_grade_3_TEAEs](drugs/drug_mobocertinib/pd_Gupta_2022_2_grade_3_TEAEs.md) | grade ≥ 3 treatment-emergent adverse events ← mobocertinib, AP32960, and AP32914 (molar sum) · categorical (graded) response model | — | Gupta N et al., Mobocertinib Dose Rationale in Patients…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2622](https://doi.org/10.1002/cpt.2622) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gupta_2022_2_grade_3_treatment_related_TEAEs](drugs/drug_mobocertinib/pd_Gupta_2022_2_grade_3_treatment_related_TEAEs.md) | grade ≥ 3 treatment-related TEAEs ← mobocertinib, AP32960, and AP32914 (molar sum) · categorical (graded) response model | — | Gupta N et al., Mobocertinib Dose Rationale in Patients…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2622](https://doi.org/10.1002/cpt.2622) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gupta_2022_2_nausea](drugs/drug_mobocertinib/pd_Gupta_2022_2_nausea.md) | nausea ← mobocertinib, AP32960, and AP32914 (molar sum) · categorical (graded) response model | — | Gupta N et al., Mobocertinib Dose Rationale in Patients…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2622](https://doi.org/10.1002/cpt.2622) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gupta_2022_2_paronychia](drugs/drug_mobocertinib/pd_Gupta_2022_2_paronychia.md) | paronychia ← mobocertinib, AP32960, and AP32914 (molar sum) · categorical (graded) response model | — | Gupta N et al., Mobocertinib Dose Rationale in Patients…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2622](https://doi.org/10.1002/cpt.2622) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gupta_2022_2_rash](drugs/drug_mobocertinib/pd_Gupta_2022_2_rash.md) | rash ← mobocertinib, AP32960, and AP32914 (molar sum) · categorical (graded) response model | — | Gupta N et al., Mobocertinib Dose Rationale in Patients…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2622](https://doi.org/10.1002/cpt.2622) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gupta_2022_2_stomatitis](drugs/drug_mobocertinib/pd_Gupta_2022_2_stomatitis.md) | stomatitis ← mobocertinib, AP32960, and AP32914 (molar sum) · categorical (graded) response model | — | Gupta N et al., Mobocertinib Dose Rationale in Patients…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2622](https://doi.org/10.1002/cpt.2622) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gupta_2022_2_time_to_first_dose_reduction](drugs/drug_mobocertinib/pd_Gupta_2022_2_time_to_first_dose_reduction.md) | time to the first AE-related mobocertinib dose reduction ← mobocertinib, AP32960, and AP32914 (molar sum) · time-to-event model | — | Gupta N et al., Mobocertinib Dose Rationale in Patients…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2622](https://doi.org/10.1002/cpt.2622) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gupta_2022_2_vomiting](drugs/drug_mobocertinib/pd_Gupta_2022_2_vomiting.md) | vomiting ← mobocertinib, AP32960, and AP32914 (molar sum) · categorical (graded) response model | — | Gupta N et al., Mobocertinib Dose Rationale in Patients…, Clinical pharmacology and t… (2022) | [10.1002/cpt.2622](https://doi.org/10.1002/cpt.2622) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=mobocertinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |
| metabolism | kidney | `CYP3A5` substrate | DrugBank actor |
| metabolism | liver | `CYP3A4` substrate, `CYP3A5` substrate, `CYP3A7` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate, `CYP3A5` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: EGFR (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 09:10 | 0:01 | 4/0/0 | 12/0/0 | 0/0/0 | 3,002/28 | einfracz / qwen3.8-27b | 2 | 2/0 | 2/0 | 1 |

## Coverage

- **PubMed hits:** 2 matched, 2 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 4  ·  extracted 0  ·  needs review 4  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Gupta_2022_2 | irrelevant | 2 | 0 | This is an exposure-response analysis that only describes a previously developed population-PK model; no disposition parameter values are provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmobocertinib%5D&amp;body=Drug%3A%20mobocertinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mobocertinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 02:58 UTC</sub>
