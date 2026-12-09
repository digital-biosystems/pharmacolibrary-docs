<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;ocrelizumab&quot;}]"></div>

# ocrelizumab

- **generic name:** ocrelizumab
- **ATC codes:** `L04AG08`
- **DrugBank:** [DB11988](https://go.drugbank.com/drugs/DB11988) · **PubChem:** none
- **groups:** approved, investigational

## About

Ocrelizumab is a monoclonal antibody used to treat multiple sclerosis. It is given by intravenous infusion, while a fixed-dose combination is administered by subcutaneous injection. It is authorised in the European Union for this condition.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2013780](https://www.wikidata.org/wiki/Q2013780), [Wikipedia](https://en.wikipedia.org/wiki/Ocrelizumab?oldid=1385826455) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states bcell</sub> | [Serkland_2026_nlmixr2lib](drugs/drug_ocrelizumab/Ocrelizumab_Serkland2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Serkland (2026) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Gibiansky_2021_reference](drugs/drug_ocrelizumab/Ocrelizumab_Gibiansky2021_reference.md) | — | 3-compartment (no model) | 6 | Gibiansky E et al., Ocrelizumab in relapsing and primary pr…, British journal of clinical… (2021) | [10.1111/bcp.14658](https://doi.org/10.1111/bcp.14658) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ocrelizumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: MS4A1 (antibody), MS4A1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 00:06 | 2:33 | 1/1/0 | 0/0/0 | 0/0/0 | 142,579/5,446 | einfracz / qwen3.8-27b | 13 | 0/7 | 12/1 | 0 |

## Coverage

- **PubMed hits:** 112 matched, 20 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Block_2025 | irrelevant | 0 | 0 | The study analyzes daily step counts to assess physical function and symptom fluctuations, not the pharmacokinetic disposition parameters (clearance, volume, half-life) of ocrelizumab. |
| popPK | He_2020 | irrelevant | 0 | 0 | This is a retrospective observational clinical outcome study regarding disability progression in multiple sclerosis, reporting no pharmacokinetic parameters for ocrelizumab. |
| popPK | Hersh_2024 | irrelevant | 0 | 0 | This is a clinical study on brain atrophy outcomes in MS patients, not a pharmacokinetic study of ocrelizumab, and it reports no PK parameters. |
| popPK | Kolind_2022 | irrelevant | 0 | 0 | The paper is an MRI substudy analyzing myelin water fraction in multiple sclerosis patients and contains no pharmacokinetic parameters for ocrelizumab. |
| popPK | Pitzalis_2021 | irrelevant | 0 | 0 | The study evaluates the effect of ocrelizumab on vaccine-induced humoral immune response (antibody titers), not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug. |
| popPK | Siavoshi_2024 | irrelevant | 0 | 0 | The paper is a metabolomics study analyzing changes in circulating metabolites, not a pharmacokinetic study reporting disposition parameters for ocrelizumab. |
| popPK | Virupakshaiah_2026 | irrelevant | 0 | 0 | The study investigates the effect of ocrelizumab on anti-JCV antibody indices and immunoglobulin levels, not the pharmacokinetic disposition parameters (CL, V, half-life) of ocrelizumab itself. |
| popPK | You_2021 | irrelevant | 0 | 0 | The paper is an observational study measuring retinal nerve fiber layer thickness using OCT to compare neuroprotective effects of different MS therapies; it does not report any pharmacokinetic parameters for ocrelizumab. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a narrative review discussing the biological rationale and development roadmap for B-cell targeting therapies, without reporting original quantitative pharmacokinetic parameter values for ocrelizumab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bocrelizumab%5D&amp;body=Drug%3A%20ocrelizumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ocrelizumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 00:05 UTC</sub>
