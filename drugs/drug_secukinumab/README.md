<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;secukinumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Secukinumab_Bruin2017_reference&quot;,&quot;label&quot;:&quot;Bruin_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_secukinumab/Secukinumab_Bruin2017_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Secukinumab_RodrguezFernndez2022_reference&quot;,&quot;label&quot;:&quot;Rodr\u00edguez-Fern\u00e1ndez_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_secukinumab/Secukinumab_RodrguezFernndez2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Rodriguez_Fernandez_2024_PASI&quot;,&quot;label&quot;:&quot;Rodriguez-Fernandez_2024 \u00b7 PASI&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_secukinumab/pd_Rodriguez_Fernandez_2024_PASI.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# secukinumab

- **generic name:** secukinumab
- **ATC codes:** `L04AC10`
- **DrugBank:** [DB09029](https://go.drugbank.com/drugs/DB09029) · **PubChem:** none
- **groups:** approved, investigational

## About

Secukinumab is an interleukin inhibitor and monoclonal antibody used to treat psoriasis, ankylosing spondylitis, and psoriatic arthritis. It is given as a subcutaneous injection. Secukinumab is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q7444755](https://www.wikidata.org/wiki/Q7444755), [Wikipedia](https://en.wikipedia.org/wiki/Secukinumab?oldid=1352104213) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Bruin_2017_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> patients with moderate to severe psoriasis. [Run it in the simulator](drugs/drug_secukinumab/Secukinumab_Bruin2017_reference.md?tab=Simulation) · [record](drugs/drug_secukinumab/Secukinumab_Bruin2017_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.001</text><line x1="365.0" y1="18" x2="365.0" y2="58" stroke="#ddd"/><text x="365.0" y="72" font-size="10" text-anchor="middle">0.01</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">0.1</text><text x="184" y="34.0" font-size="11" text-anchor="end">Bruin_2017 · CL</text><circle cx="347.2" cy="30.0" r="4" fill="#ef6c00"><title>Bruin_2017 · CL: 0.007917 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Rodríguez-Fernández_2022 · CL/F</text><circle cx="497.9" cy="46.0" r="4" fill="#ef6c00"><title>Rodríguez-Fernández_2022 · CL/F: 0.0575 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: T1_cmax</sub><br><sub>blocking: T1_tmax</sub> | [Bruin_2017_reference](drugs/drug_secukinumab/Secukinumab_Bruin2017_reference.md) | ▶ model + simulator | 2-compartment, oral | 6 | Bruin G et al., Population Pharmacokinetic Modeling of…, Journal of clinical pharmac… (2017) | [10.1002/jcph.876](https://doi.org/10.1002/jcph.876) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: param_derived: model built from a non-compartmental / descriptive PK analysis,…</sub> | [Rodríguez-Fernández_2022_reference](drugs/drug_secukinumab/Secukinumab_RodrguezFernndez2022_reference.md) | ▶ model + simulator | 1-compartment, oral | 3 | Rodríguez-Fernández K et al., Impact of Pharmacokinetic and Pharmacod…, Pharmaceutics (2022) | [10.3390/pharmaceutics14030654](https://doi.org/10.3390/pharmaceutics14030654) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Dumortier_2025_reference](drugs/drug_secukinumab/Secukinumab_Dumortier2025_reference.md) | — | 1-compartment (no model) | 0 | Dumortier T et al., Model-Informed Drug Development-Based B…, Clinical pharmacology and t… (2025) | [10.1002/cpt.3716](https://doi.org/10.1002/cpt.3716) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Dumortier_2021_PAGE_PASI](drugs/drug_secukinumab/pd_Dumortier_2021_PAGE_PASI.md) | PASI ← secukinumab · indirect response — drug inhibits the production of PASI | — | Thomas Dumortier et al., A model-based approach to support a lab…, PAGE (2021) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [RodriguezFernandez_2023_PAGE_PASI](drugs/drug_secukinumab/pd_RodriguezFernandez_2023_PAGE_PASI.md) | Psoriasis Area and Severity Index ← secukinumab · indirect response — drug inhibits the production of Psoriasis Area and Severity Index | — | Karine Rodriguez-Fernandez et al., Individualized dosing regimen optimizat…, PAGE (2023) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Sander_2016_PAGE_PASI](drugs/drug_secukinumab/pd_Sander_2016_PAGE_PASI.md) | PASI score ← secukinumab · indirect response — drug stimulates the loss of PASI score | — | Oliver Sander et al., Model-based development of the secukinu…, PAGE (2016) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Sardu_2022_PAGE_2_ACR20](drugs/drug_secukinumab/pd_Sardu_2022_PAGE_2_ACR20.md) | ACR20 score response ← dose · stimulation effect | — | Maria Luisa Sardu et al., Characterising the onset of response us…, PAGE (2022) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Simeoni_2021_PAGE_ACR20](drugs/drug_secukinumab/pd_Simeoni_2021_PAGE_ACR20.md) | ACR20 ← secukinumab · direct Emax (saturable) effect | — | Monica Simeoni et al., A Model Based Meta-Analysis for Bridgin…, PAGE (2021) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Simeoni_2021_PAGE_ASAS20](drugs/drug_secukinumab/pd_Simeoni_2021_PAGE_ASAS20.md) | ASAS20 ← secukinumab · direct Emax (saturable) effect | — | Monica Simeoni et al., A Model Based Meta-Analysis for Bridgin…, PAGE (2021) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Rodriguez-Fernandez_2024_PASI](drugs/drug_secukinumab/pd_Rodriguez_Fernandez_2024_PASI.md) | Psoriasis Area and Severity Index ← secukinumab · indirect response — drug inhibits the production of Psoriasis Area and Severity Index | ▶ model + simulator | Rodriguez-Fernandez K et al., Personalized Secukinumab Treatment in P…, Pharmaceutics (2024) | [10.3390/pharmaceutics16121576](https://doi.org/10.3390/pharmaceutics16121576) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Tsyplakova_2026_PAGE_BSA_3](drugs/drug_secukinumab/pd_Tsyplakova_2026_PAGE_BSA_3.md) | time to first achievement of BSA &lt;3% ← secukinumab · time-to-event model | — | Anastasia Tsyplakova et al., Modeling Treatment Response to Secukinu…, PAGE (2026) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Tsyplakova_2026_PAGE_PASI75](drugs/drug_secukinumab/pd_Tsyplakova_2026_PAGE_PASI75.md) | time to first achievement of PASI75 ← secukinumab · time-to-event model | — | Anastasia Tsyplakova et al., Modeling Treatment Response to Secukinu…, PAGE (2026) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 19:42 | 0:11 | 2/1/0 | 9/0/0 | 0/0/0 | 6,030/1,113 | einfracz / qwen3.8-27b | 8 | 0/8 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 14 returned
- **screened:** 4  ·  **relevant:** 4
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sander_2016_PAGE.pdf` | Oliver Sander et al., Model-based development of the secukinu…, PAGE (2016) | popPK | 10 |  |  | The paper describes a compartmental PK model for secukinumab, but no numeric parameter values (CL, V, ka, etc.) are provided in the evidence. |

<sub>queue written 2026-12-07 19:42 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alavi_2026 | relevant | 8 | 2 | The study describes a population PK model for secukinumab and reports qualitative covariate effects (e.g., % change in concentration), but the specific quantitative parameter values (CL, V, ka, half-life) are not explicitly stated in the text. |
| popPK | Dumortier_2021_PAGE | irrelevant | 1 | 0 | The paper describes a PK-PD (PASI) model for efficacy prediction and label support, but does not report quantitative population PK parameters (CL, V, Q, t1/2) for secukinumab. |
| popPK | Dumortier_2025_PAGE | irrelevant | 4 | 0 | The text describes a model-informed drug development approach for secukinumab but does not provide any specific quantitative pharmacokinetic parameter values (e.g., CL, V, T1/2) in the evidence provided. |
| popPK | Fromage_2024 | irrelevant | 4 | 0 | The paper describes a case report using a population PK model for secukinumab but provides no quantitative disposition parameter values (CL, V, etc.) in the evidence. |
| popPK | Liu_2023 | irrelevant | 2 | 0 | The paper focuses on exposure-response modeling for efficacy outcomes (PASI scores) to optimize dose regimens, not on characterizing the population pharmacokinetic parameters (CL, V, ka, half-life) of secukinumab itself. |
| popPK | Liu_2026 | relevant | 5 | 0 | The paper is a model-based meta-analysis that uses secukinumab PK parameters extracted from FDA/EMA documents to build an exposure-response model, but the specific numeric PK values are not presented in the provided evidence. |
| popPK | Marzo-Ortega_2017 | irrelevant | 0 | 0 | The paper reports long-term efficacy and safety outcomes for secukinumab in ankylosing spondylitis but does not contain pharmacokinetic disposition parameters. |
| popPK | McInnes_2017 | irrelevant | 0 | 0 | This is a clinical efficacy and safety study (FUTURE 2) reporting ACR/PASI outcomes and adverse events, with no population pharmacokinetic parameter estimation or quantitative disposition data for secukinumab. |
| popPK | Monchietto_2026_PAGE | irrelevant | 0 | 0 | This is a methodological framework paper that uses secukinumab only as a generic case study to illustrate simulation techniques; it does not report original quantitative PK parameter values for secukinumab itself. |
| popPK | Ramanathan_2025 | relevant | 4 | 0 | Secukinumab is one of 13 antibodies used to validate a diffusion dimensionality absorption model, but no specific quantitative PK parameters (e.g., CL, V, ka) are reported in the provided evidence. |
| popPK | RodriguezFernandez_2023_PAGE | relevant | 8 | 4 | The study reports a population PK/PD model for secukinumab in humans and provides specific numeric values for PD parameters (kin, kout, IC50, Imax) and therapeutic concentration ranges, but the specific PK parameter values (CL, V, etc.) are referenced as being derived from a prior study [5] rather than explicitly listed in the provided evidence. |
| popPK | Sander_2016_PAGE | relevant | 10 | 0 | The paper describes a compartmental PK model for secukinumab, but no numeric parameter values (CL, V, ka, etc.) are provided in the evidence. |
| popPK | Zhiwei_2025 | relevant | 9 | 0 | The study describes a PBPK model for secukinumab in humans but provides no specific numeric PK parameter values (CL, V, etc.) in the text. |
| popPK | van_2020 | irrelevant | 0 | 0 | The paper is a Phase 3 clinical efficacy study reporting radiographic progression and clinical responses, containing no pharmacokinetic parameters (CL, V, t1/2) for secukinumab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsecukinumab%5D&amp;body=Drug%3A%20secukinumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_secukinumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 00:30 UTC</sub>
