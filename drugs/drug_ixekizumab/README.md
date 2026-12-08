<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;ixekizumab&quot;}]"></div>

# ixekizumab

- **generic name:** ixekizumab
- **ATC codes:** `L04AC13`
- **DrugBank:** [DB11569](https://go.drugbank.com/drugs/DB11569) · **PubChem:** none
- **groups:** approved, investigational

## About

Ixekizumab is a monoclonal antibody immunosuppressant used to treat psoriasis, psoriatic arthritis, axial spondyloarthritis, and juvenile arthritis. It is administered by subcutaneous injection.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q13574436](https://www.wikidata.org/wiki/Q13574436), [Wikipedia](https://en.wikipedia.org/wiki/Ixekizumab?oldid=1295916304) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [Ayyar_2022_nlmixr2lib_mbma](drugs/drug_ixekizumab/Ixekizumab_Ayyar2022_nlmixr2lib_mbma.md) | — | nonlinear / manual (no model) | 0 | Ayyar (2022) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states plasma, is_muscle, leaky, is_skin, lym…</sub> | [↳ nlmixr2lib_mpbpk](drugs/drug_ixekizumab/Ixekizumab_Ayyar2022_nlmixr2lib_mpbpk.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C2 negative clearance/volume in a covariate scenario or base (implausible — bas…</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: closed-form curve differs from R (Cmax 38.9%,…</sub> | [Jackson_2022_nlmixr2lib](drugs/drug_ixekizumab/Ixekizumab_Jackson2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 5 | Jackson K et al., Population pharmacokinetic and exposure…, British journal of clinical… (2022) | [10.1111/bcp.15034](https://doi.org/10.1111/bcp.15034) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Chigutsa_2018_PASI](drugs/drug_ixekizumab/pd_Chigutsa_2018_PASI.md) | Psoriasis Activity and Severity Index [PASI] scores ← ixekizumab · categorical (graded) response model | — | Chigutsa E et al., Exposure-Response Modeling to Character…, Journal of clinical pharmac… (2018) | [10.1002/jcph.1268](https://doi.org/10.1002/jcph.1268) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Chigutsa_2018_sPGA](drugs/drug_ixekizumab/pd_Chigutsa_2018_sPGA.md) | static Physician Global Assessment [sPGA] (sPGA(0,1) response) ← ixekizumab · categorical (graded) response model | — | Chigutsa E et al., Exposure-Response Modeling to Character…, Journal of clinical pharmac… (2018) | [10.1002/jcph.1268](https://doi.org/10.1002/jcph.1268) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ernest_2017_ACoP_ACR20](drugs/drug_ixekizumab/pd_Ernest_2017_ACoP_ACR20.md) | ACR20 ← ixekizumab · categorical (graded) response model | — | C. Steven Ernest II et al., An exposure response model to describe… (2017) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ernest_2017_ACoP_ACR50](drugs/drug_ixekizumab/pd_Ernest_2017_ACoP_ACR50.md) | ACR50 ← ixekizumab · categorical (graded) response model | — | C. Steven Ernest II et al., An exposure response model to describe… (2017) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ernest_2017_ACoP_ACR70](drugs/drug_ixekizumab/pd_Ernest_2017_ACoP_ACR70.md) | ACR70 ← ixekizumab · categorical (graded) response model | — | C. Steven Ernest II et al., An exposure response model to describe… (2017) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Liu_2026_PASI75](drugs/drug_ixekizumab/pd_Liu_2026_PASI75.md) | PASI 75 ← ixekizumab · direct sigmoid Emax (Hill) effect | — | Liu Y et al., Model-Based Meta-Analysis of IL-17 A In…, Clinical reviews in allergy… (2026) | [10.1007/s12016-025-09123-5](https://doi.org/10.1007/s12016-025-09123-5) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Liu_2026_PASI90](drugs/drug_ixekizumab/pd_Liu_2026_PASI90.md) | PASI 90 ← ixekizumab · direct sigmoid Emax (Hill) effect | — | Liu Y et al., Model-Based Meta-Analysis of IL-17 A In…, Clinical reviews in allergy… (2026) | [10.1007/s12016-025-09123-5](https://doi.org/10.1007/s12016-025-09123-5) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Tham_2014_PASI](drugs/drug_ixekizumab/pd_Tham_2014_PASI.md) | absolute Psoriasis Area and Severity Index (PASI) scores ← ixekizumab · indirect response — drug inhibits the production of absolute Psoriasis Area and Severity Index (PASI) scores | — | Tham LS et al., Population exposure-response model to s…, Journal of clinical pharmac… (2014) | [10.1002/jcph.312](https://doi.org/10.1002/jcph.312) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [VelezdeMendizabal_2016_PAGE_PASI_50_75_90_100](drugs/drug_ixekizumab/pd_VelezdeMendizabal_2016_PAGE_PASI_50_75_90_100.md) | PASI percent improvement from baseline ← ixekizumab · indirect response — drug inhibits the loss of PASI percent improvement from baseline | — | Nieves Velez de Mendizabal et al., A Categorical Time Course PKPD Model De…, PAGE (2016) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ixekizumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: IL17A (inhibitor), IL17A (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 03:15 | 0:11 | 3/0/0 | 5/4/0 | 0/0/0 | 6,084/1,629 | einfracz / qwen3.8-27b | 7 | 0/7 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 3  ·  extracted 0  ·  needs review 3  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chigutsa_2018 | irrelevant | 1 | 0 | The study is an exposure-response modeling analysis that characterizes the relationship between drug concentration and efficacy, but it does not report the underlying pharmacokinetic disposition parameters (CL, V, Q, t1/2, or PK model parameters) for ixekizumab. |
| popPK | Choi_2016_ACoP | irrelevant | 2 | 0 | The paper describes a PKPD model for efficacy (sPGA response) and mentions a two-compartment PK model, but no numeric PK parameter values (CL, V, etc.) are provided in the evidence. |
| popPK | Deodhar_2021 | irrelevant | 0 | 0 | The paper is a clinical trial analysis of patient-reported outcomes and efficacy, reporting no pharmacokinetic parameters (CL, V, ka) for ixekizumab. |
| popPK | Deodhar_2021_2 | irrelevant | 0 | 0 | The study reports patient-reported outcomes (sleep, work productivity) for ixekizumab in nr-axSpA, not pharmacokinetic parameters. |
| popPK | Deodhar_2021_3 | irrelevant | 0 | 0 | This is a clinical efficacy study of ixekizumab in axial spondyloarthritis that reports patient-reported outcomes and ASAS responses, containing no pharmacokinetic parameters or disposition data. |
| popPK | Ernest_2017_ACoP | irrelevant | 3 | 0 | The paper focuses on an exposure-efficacy (PD) model for ACR response, and while a 2-compartment PK model is used, no specific quantitative PK parameter values (CL, V, etc.) are reported in the provided text. |
| popPK | Liu_2026 | irrelevant | 2 | 0 | This is an exposure-response modeling study using PK parameters extracted from external documents, and no quantitative PK parameter values (CL, V, ka, etc.) for ixekizumab are present in the provided evidence. |
| popPK | Mease_2019 | irrelevant | 0 | 0 | The paper is a clinical efficacy analysis of patient-reported outcomes (pain, fatigue, sleep) and does not report pharmacokinetic parameters such as clearance, volume of distribution, or half-life for ixekizumab. |
| popPK | Paci_2026 | irrelevant | 0 | 0 | The paper is a real-world clinical effectiveness study comparing disease activity scores and does not report any pharmacokinetic parameters. |
| popPK | Rodríguez-Fernández_2022 | irrelevant | 2 | 0 | The paper is a review that summarizes PK/PD models for ixekizumab, but the specific quantitative disposition parameters (CL, V) for ixekizumab are not present in the provided text (only EC50 PD parameters are mentioned, and CL/V values are referenced as being in a table not included in the evidence). |
| popPK | Tham_2014 | relevant | 10 | 2 | The paper describes a population pharmacokinetic model for ixekizumab, but the specific numeric parameter values are not provided in the extracted evidence. |
| popPK | VelezdeMendizabal_2015_ACoP | irrelevant | 6 | 0 | The text describes a PK/PD model for efficacy (PASI) but does not report quantitative pharmacokinetic disposition parameters (CL, V, etc.) for ixekizumab in the provided evidence. |
| popPK | VelezdeMendizabal_2016_PAGE | irrelevant | 2 | 2 | This is a PKPD modeling study focused on pharmacodynamic endpoints (PASI score) and exposure-response metrics (EC50, EMAX) rather than reporting quantitative disposition parameters (CL, V) for ixekizumab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bixekizumab%5D&amp;body=Drug%3A%20ixekizumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ixekizumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 23:57 UTC</sub>
