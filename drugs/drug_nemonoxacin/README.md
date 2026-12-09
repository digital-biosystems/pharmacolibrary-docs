<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01M&quot;,&quot;href&quot;:&quot;atc/J01M.md&quot;},{&quot;label&quot;:&quot;nemonoxacin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nemonoxacin_Chen2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Chen_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nemonoxacin/Nemonoxacin_Chen2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# nemonoxacin

- **generic name:** nemonoxacin
- **ATC codes:** `J01MB08`
- **DrugBank:** [DB06600](https://go.drugbank.com/drugs/DB06600) · **PubChem:** none
- **molar mass:** 371.437 g/mol (C20H25N3O4) — DrugBank
- **groups:** investigational

## About

Nemonoxacin is a quinolone antibiotic used to fight infections such as pneumonia.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q15425793](https://www.wikidata.org/wiki/Q15425793), [Wikipedia](https://en.wikipedia.org/wiki/Nemonoxacin?oldid=1383469909) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| nemonoxacin | parent | 371.437 | C20H25N3O4 | DrugBank | — | Chen_2023, Li_2021, Qi_2026 |

## Start here

> **Chen_2023_nlmixr2lib** — <span class="pk-badge pk-badge--orange">Needs review</span> Pooled Chinese cohort of 125 adults with community-acquired pneumonia (CAP) and 36 healthy subjects. Among CAP patients 38 (30.4%) had an underlying disease (hypertension 6, COPD 3, chronic bronchitis 3, emphysema 3 of 49 total underlying-disease occurrences), 12 (9.6%) had a relevant disease histor, n = 161. [Run it in the simulator](drugs/drug_nemonoxacin/Nemonoxacin_Chen2023_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_nemonoxacin/Nemonoxacin_Chen2023_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: F, Vd left at base-class defaults</sub> | [Chen_2023_bias](drugs/drug_nemonoxacin/Nemonoxacin_Chen2023_bias.md) | held back | 2-compartment, oral | 6 | Chen Y et al., Integrative population pharmacokinetic/…, Frontiers in pharmacology (2023) | [10.3389/fphar.2023.912962](https://doi.org/10.3389/fphar.2023.912962) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q22, Q64, Q30, Q77, Q49, Q83 — no S…</sub> | [↳ estimate_based_on_original_dataset](drugs/drug_nemonoxacin/Nemonoxacin_Chen2023_estimate_based_on_original_dataset.md) | — | 1-compartment (no model) | 6 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: T1_cmax</sub> | [↳ nlmixr2lib](drugs/drug_nemonoxacin/Nemonoxacin_Chen2023_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 7 |  |  |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">mouse</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [Li_2021_nlmixr2lib_mouse_aucmic](drugs/drug_nemonoxacin/Nemonoxacin_Li2021_nlmixr2lib_mouse_aucmic.md) | — | nonlinear / manual (no model) | 0 | Li X et al., Pharmacokinetics and Pharmacodynamics o…, Frontiers in pharmacology (2021) | [10.3389/fphar.2021.658558](https://doi.org/10.3389/fphar.2021.658558) |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">mouse</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_mouse_aucmic_pooled](drugs/drug_nemonoxacin/Nemonoxacin_Li2021_nlmixr2lib_mouse_aucmic_pooled.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">mouse</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_mouse_cmaxmic](drugs/drug_nemonoxacin/Nemonoxacin_Li2021_nlmixr2lib_mouse_cmaxmic.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">mouse</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_mouse_tmic](drugs/drug_nemonoxacin/Nemonoxacin_Li2021_nlmixr2lib_mouse_tmic.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [Qi_2026_nlmixr2lib_camhb_aucmic_aubkc](drugs/drug_nemonoxacin/Nemonoxacin_Qi2026_nlmixr2lib_camhb_aucmic_aubkc.md) | — | nonlinear / manual (no model) | 0 | Qi C et al., Nemonoxacin pharmacokinetics/pharmacody…, Antimicrobial agents and ch… (2026) | [10.1128/aac.01368-25](https://doi.org/10.1128/aac.01368-25) |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_camhb_cmaxmic_aubkc](drugs/drug_nemonoxacin/Nemonoxacin_Qi2026_nlmixr2lib_camhb_cmaxmic_aubkc.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_camhb_tmic_aubkc](drugs/drug_nemonoxacin/Nemonoxacin_Qi2026_nlmixr2lib_camhb_tmic_aubkc.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_shu_aucmic_aubkc](drugs/drug_nemonoxacin/Nemonoxacin_Qi2026_nlmixr2lib_shu_aucmic_aubkc.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_shu_aucmicshu_aubkc](drugs/drug_nemonoxacin/Nemonoxacin_Qi2026_nlmixr2lib_shu_aucmicshu_aubkc.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_shu_cmaxmic_aubkc](drugs/drug_nemonoxacin/Nemonoxacin_Qi2026_nlmixr2lib_shu_cmaxmic_aubkc.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_shu_cmaxmicshu_aubkc](drugs/drug_nemonoxacin/Nemonoxacin_Qi2026_nlmixr2lib_shu_cmaxmicshu_aubkc.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_shu_tmic_aubkc](drugs/drug_nemonoxacin/Nemonoxacin_Qi2026_nlmixr2lib_shu_tmic_aubkc.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_shu_tmicshu_aubkc](drugs/drug_nemonoxacin/Nemonoxacin_Qi2026_nlmixr2lib_shu_tmicshu_aubkc.md) | — | nonlinear / manual (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span> | [Chen_2026_PAGE_2_bacterial_burden](drugs/drug_nemonoxacin/pd_Chen_2026_PAGE_2_bacterial_burden.md) | bacterial burden ← nemonoxacin · disease-progression model | — | Yinru Chen et al., Defining site-relevant PK/PD targets fo…, PAGE (2026) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">mouse</span> | [Li_2021_Log10CFU](drugs/drug_nemonoxacin/pd_Li_2021_Log10CFU.md) | log10 change in CFU per gram lung ← nemonoxacin · direct sigmoid Emax (Hill) effect | — | Li X et al., Pharmacokinetics and Pharmacodynamics o…, Frontiers in pharmacology (2021) | [10.3389/fphar.2021.658558](https://doi.org/10.3389/fphar.2021.658558) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=nemonoxacin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP1A2` inhibitor | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 00:35 | 2:23 | 16/0/0 | 2/0/0 | 0/0/0 | 7,801/1,200 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 4  ·  **relevant:** 2
- **records:** 16  ·  extracted 0  ·  needs review 16  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chen_2026_PAGE_2.pdf` | Yinru Chen et al., Defining site-relevant PK/PD targets fo…, PAGE (2026) | popPK | 5 |  |  | The paper describes a PBPK model for nemonoxacin in humans and mice, but the provided text only contains derived ratios (ELF/plasma AUC) and PK/PD targets, not the fundamental disposition parameters (CL, V, Q, ka) required for extraction. |

<sub>queue written 2026-12-07 00:32 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chen_2026_PAGE_2 | relevant | 5 | 2 | The paper describes a PBPK model for nemonoxacin in humans and mice, but the provided text only contains derived ratios (ELF/plasma AUC) and PK/PD targets, not the fundamental disposition parameters (CL, V, Q, ka) required for extraction. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | This is an in-vitro pharmacodynamic study focusing on antibacterial efficacy and resistance, not a pharmacokinetic study reporting disposition parameters for nemonoxacin. |
| popPK | Kang_2019 | relevant | 10 | 4 | The study reports a population PK model for nemonoxacin in humans, but the specific numeric values for CL, V, and Q are not explicitly listed in the provided text (only AUC is given), implying detailed parameters are in the full text or tables not included here. |
| popPK | Yuan_2022 | irrelevant | 0 | 0 | The paper is a safety systematic review that discusses pharmacokinetics only to support dose adjustment decisions, without reporting specific quantitative PK parameter values (CL, V, etc.). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnemonoxacin%5D&amp;body=Drug%3A%20nemonoxacin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nemonoxacin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-13 13:29 UTC</sub>
