<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N02B&quot;,&quot;href&quot;:&quot;atc/N02B.md&quot;},{&quot;label&quot;:&quot;tanezumab&quot;}]"></div>

# tanezumab

- **generic name:** tanezumab
- **ATC codes:** `N02BG12`
- **DrugBank:** [DB12335](https://go.drugbank.com/drugs/DB12335) · **PubChem:** none
- **groups:** investigational

## About

Tanezumab is a monoclonal antibody analgesic developed to treat pain associated with osteoarthritis. It is currently an investigational drug with no approved products in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q3980782](https://www.wikidata.org/wiki/Q3980782), [Wikipedia](https://en.wikipedia.org/wiki/Tanezumab?oldid=1364680874) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints pa…</sub> | [Cleton_2011_PAGE_reference](drugs/drug_tanezumab/Tanezumab_Cleton2011_reference.md) | — | 2-compartment (no model) | 4 | Adriaan Cleton et al., Population Pharmacokinetics of a Monocl…, PAGE (2011) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: Michaelis-Menten elimination</sub> | [Jonsson_2016_nlmixr2lib](drugs/drug_tanezumab/Tanezumab_Jonsson2016_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Jonsson EN et al., Population pharmacokinetics of tanezuma…, British journal of clinical… (2016) | [10.1111/bcp.12850](https://doi.org/10.1111/bcp.12850) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ reference](drugs/drug_tanezumab/Tanezumab_Jonsson2016_reference.md) | — | 2-compartment (no model) | 6 (+5 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Shoji_2021_PAGE_reference](drugs/drug_tanezumab/Tanezumab_Shoji2021_reference.md) | — | 2-compartment (no model) | 5 | Satoshi Shoji et al., Population Pharmacokinetic Analysis of…, PAGE (2021) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Shoji_2022_reference](drugs/drug_tanezumab/Tanezumab_Shoji2022_reference.md) | — | 2-compartment (no model) | 5 | Shoji S et al., Population pharmacokinetics of tanezuma…, British journal of clinical… (2022) | [10.1111/bcp.15259](https://doi.org/10.1111/bcp.15259) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Shoji_2021_PAGE_2_NGF](drugs/drug_tanezumab/pd_Shoji_2021_PAGE_2_NGF.md) | free systemic NGF concentration ← tanezumab · target-mediated drug disposition | — | Satoshi Shoji et al., Prediction of Free Target Suppression F…, PAGE (2021) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Xie_2009_PAGE_DPS](drugs/drug_tanezumab/pd_Xie_2009_PAGE_DPS.md) | overall daily pain score ← tanezumab · indirect response — drug inhibits the production of overall daily pain score | — | Rujia Xie et al., Population Pharmacokinetic/Pharmacodyna…, PAGE (2009) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 04:50 | 0:18 | 2/3/0 | 2/0/0 | 0/0/0 | 6,457/2,534 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 5  ·  **relevant:** 4
- **records:** 5  ·  extracted 0  ·  needs review 2  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Jonsson_2013_PAGE | relevant | 6 | 0 | The study performs a population PK/PD analysis for tanezumab in humans, but specific quantitative PK parameter values (CL, V, etc.) are not listed in the abstract; they are likely in the full text or figures which are not included in the evidence. |
| PD | Lian_2022 | not_relevant | 1 | 0 | The paper is a meta-analysis of clinical trials reporting aggregate efficacy outcomes (mean differences in pain scores) and safety, but it does not report any pharmacokinetic data, exposure-response relationships, or numeric PD parameters (e.g., Emax, EC50). |
| PGx | Shoji_2021_PAGE | not_relevant | 0 | 0 | The paper reports population PK models driven by demographic covariates (e.g., weight, sex, ADA status) and does not analyze or report any impact of genetic variants, genotypes, or pharmacogenomic phenotypes on PK or PD parameters. |
| popPK | Shoji_2021_PAGE_2 | relevant | 4 | 0 | The study reports population pharmacodynamic parameter estimates for NGF but explicitly states that population pharmacokinetic parameters were fixed to external estimates and are not listed in the provided text. |
| popPK | Shoji_2023 | irrelevant | 2 | 1 | The study focuses on target-mediated drug disposition (TMDD) modeling of NGF, and the specific population PK parameters for tanezumab (CL, V, etc.) are explicitly stated to be fixed from a previous reference and provided in Table S1, which is not included in the evidence. |
| PD | Tahir_2023 | not_relevant | 2 | 1 | The paper is a meta-analysis of clinical trial outcomes (dose-response in terms of fixed doses vs placebo) but does not report pharmacokinetic data, concentration-effect relationships, or formal PD model parameters (Emax, EC50, etc.). |
| popPK | Xie_2009_PAGE | irrelevant | 1 | 0 | The text confirms a population PK model was developed but does not provide the specific numeric values for clearance, volume, or half-life for tanezumab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btanezumab%5D&amp;body=Drug%3A%20tanezumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tanezumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 02:56 UTC</sub>
