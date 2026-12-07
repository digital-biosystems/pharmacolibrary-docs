<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06D&quot;,&quot;href&quot;:&quot;atc/N06D.md&quot;},{&quot;label&quot;:&quot;lecanemab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Lecanemab_Majid2024_reference&quot;,&quot;label&quot;:&quot;Majid_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_lecanemab/Lecanemab_Majid2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Bhagunde_2026_2_GFAP&quot;,&quot;label&quot;:&quot;Bhagunde_2026_2 \u00b7 GFAP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lecanemab/pd_Bhagunde_2026_2_GFAP.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Hayato_2022_SUVr&quot;,&quot;label&quot;:&quot;Hayato_2022 \u00b7 SUVr&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lecanemab/pd_Hayato_2022_SUVr.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_van_2025_amyloid_PET_plaque&quot;,&quot;label&quot;:&quot;van_2025 \u00b7 amyloid PET plaque&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lecanemab/pd_van_2025_amyloid_PET_plaque.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# lecanemab

- **generic name:** lecanemab
- **ATC codes:** `N06DX04`
- **DrugBank:** [DB14580](https://go.drugbank.com/drugs/DB14580) · **PubChem:** none
- **groups:** approved, investigational

## About

Lecanemab is a monoclonal antibody used to treat mild Alzheimer's disease. It is administered as an intravenous infusion or a subcutaneous injection. It is authorized in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q56274769](https://www.wikidata.org/wiki/Q56274769), [Wikipedia](https://en.wikipedia.org/wiki/Lecanemab?oldid=1378609493) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Majid_2024_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> subjects with early Alzheimer's disease (MCI or mild dementia), n = 1619. [Run it in the simulator](drugs/drug_lecanemab/Lecanemab_Majid2024_reference.md?tab=Simulation) · [record](drugs/drug_lecanemab/Lecanemab_Majid2024_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: cross_check_disputed</sub> | [Majid_2024_reference](drugs/drug_lecanemab/Lecanemab_Majid2024_reference.md) | ▶ model + simulator | 2-compartment, IV | 6 (+6 cov.) | Majid O et al., Population pharmacokinetics and exposur…, CPT: pharmacometrics & syst… (2024) | [10.1002/psp4.13224](https://doi.org/10.1002/psp4.13224) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Hayato_2022_reference](drugs/drug_lecanemab/Lecanemab_Hayato2022_reference.md) | — | 2-compartment (no model) | 5 (+6 cov.) | Hayato S et al., Population pharmacokinetic-pharmacodyna…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12862](https://doi.org/10.1002/psp4.12862) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Lim_2025_reference](drugs/drug_lecanemab/Lecanemab_Lim2025_reference.md) | — | 2-compartment (no model) | 3 | Lim S et al., Sex differences in efficacy/safety of a…, Translational and clinical… (2025) | [10.12793/tcp.2025.33.e19](https://doi.org/10.12793/tcp.2025.33.e19) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Bhagunde_2026_2_A_42_40](drugs/drug_lecanemab/pd_Bhagunde_2026_2_A_42_40.md) | plasma Aβ42/40 ratio ← lecanemab · indirect response — drug stimulates the production of plasma Aβ42/40 ratio | — | Bhagunde P et al., Pharmacokinetic/pharmacodynamic analyse…, Alzheimer's & dementia (New… (2026) | [10.1002/trc2.70246](https://doi.org/10.1002/trc2.70246) |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Bhagunde_2026_2_GFAP](drugs/drug_lecanemab/pd_Bhagunde_2026_2_GFAP.md) | plasma GFAP ← lecanemab · disease-progression model | ▶ model + simulator | Bhagunde P et al., Pharmacokinetic/pharmacodynamic analyse…, Alzheimer's & dementia (New… (2026) | [10.1002/trc2.70246](https://doi.org/10.1002/trc2.70246) |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Bhagunde_2026_2_p_tau181](drugs/drug_lecanemab/pd_Bhagunde_2026_2_p_tau181.md) | plasma p‐tau181 ← lecanemab · indirect response — drug inhibits the production of plasma p‐tau181 | model (no simulator) | Bhagunde P et al., Pharmacokinetic/pharmacodynamic analyse…, Alzheimer's & dementia (New… (2026) | [10.1002/trc2.70246](https://doi.org/10.1002/trc2.70246) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Hayato_2022_A_42_40_ratio](drugs/drug_lecanemab/pd_Hayato_2022_A_42_40_ratio.md) | Plasma Aβ42/40 ratio ← lecanemab · indirect response — drug stimulates the production of Plasma Aβ42/40 ratio | — | Hayato S et al., Population pharmacokinetic-pharmacodyna…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12862](https://doi.org/10.1002/psp4.12862) |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Hayato_2022_SUVr](drugs/drug_lecanemab/pd_Hayato_2022_SUVr.md) | Amyloid PET standard uptake ratio ← lecanemab · indirect response — drug stimulates the loss of Amyloid PET standard uptake ratio | ▶ model + simulator | Hayato S et al., Population pharmacokinetic-pharmacodyna…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12862](https://doi.org/10.1002/psp4.12862) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Hayato_2022_p_tau181](drugs/drug_lecanemab/pd_Hayato_2022_p_tau181.md) | Plasma p-tau181 ← lecanemab · indirect response — drug stimulates the production of Plasma p-tau181 | — | Hayato S et al., Population pharmacokinetic-pharmacodyna…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12862](https://doi.org/10.1002/psp4.12862) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [VanMaanen_2025_PAGE_amyloid_plaque](drugs/drug_lecanemab/pd_VanMaanen_2025_PAGE_amyloid_plaque.md) | amyloid plaque ← lecanemab · indirect response — drug stimulates the production of amyloid plaque | — | Eline Van Maanen et al., Joint Exposure-Response Analysis of PET…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Majid_2024_ARIA_E](drugs/drug_lecanemab/pd_Majid_2024_ARIA_E.md) | ARIA-E ← lecanemab · categorical (graded) response model | — | Majid O et al., Population pharmacokinetics and exposur…, CPT: pharmacometrics & syst… (2024) | [10.1002/psp4.13224](https://doi.org/10.1002/psp4.13224) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [van_2025_amyloid_PET_plaque](drugs/drug_lecanemab/pd_van_2025_amyloid_PET_plaque.md) | amyloid plaque burden ← lecanemab · indirect response — drug stimulates the loss of amyloid plaque burden | ▶ model + simulator | van Maanen E et al., Modeling amyloid plaque turnover dynami…, Alzheimer's & dementia (New… (2025) | [10.1002/trc2.70169](https://doi.org/10.1002/trc2.70169) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 02:37 | 0:10 | 1/2/0 | 9/0/0 | 0/0/0 | 7,051/1,544 | einfracz / qwen3.8-27b | 11 | 1/10 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 19 matched, 14 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 1  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bhagunde_2026 | irrelevant | 4 | 2 | This is a PK/PD disease-progression model; the lecanemab population PK parameters (2-compartment model) are only in supplementary Table S1, not provided in the evidence. |
| popPK | Bhagunde_2026_2 | relevant | 6 | 3 | Population PK model for lecanemab (CL, V1, V2, Q) is described but numeric parameter values are in Table S1/supplementary material not provided; only PD biomarker half-lives appear. |
| popPK | Bregman_2025 | irrelevant | 0 | 0 | Real-world clinical outcomes study (MMSE, ARIA, safety) with no PK parameters such as CL, V, or half-life reported. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | Clinical efficacy/safety and biomarker study; no PK parameters (CL, V, half-life, or PK model) for lecanemab are reported. |
| popPK | Dou_2026 | irrelevant | 0 | 0 | This is an amyloid-PET imaging study of amyloid clearance (Centiloid/SUVR changes), not a pharmacokinetic study reporting CL, V, or a population-PK model for lecanemab. |
| popPK | Hartz_2024 | irrelevant | 0 | 0 | This is a clinical outcomes study of CDR-SB and independence in AD; lecanemab appears only as a treatment with published trial effect sizes, with no PK parameters (CL, V, half-life, or PK model) reported. |
| popPK | Hartz_2025 | irrelevant | 0 | 0 | Clinical meaningfulness study of CDR-SB and ADLs; no PK parameters for lecanemab are reported. |
| popPK | Li_2026 | irrelevant | 0 | 0 | MRI volumetric imaging study of lecanemab-treated AD patients; no PK parameters (CL, V, half-life, or PK model) for lecanemab are reported. |
| popPK | Lim_2025 | relevant | 6 | 4 | Review citing population PK models of lecanemab with some numeric covariate effects (F/M CL ratio 0.792, V1 0.893, AUC +26%), but full parameter values live in cited references/supplementary tables not provided. |
| popPK | van_2025 | irrelevant | 2 | 3 | This is a plaque turnover E-R model, not a PK study of lecanemab; lecanemab appears only as a comparator with an effect slope (13.8-fold Kout increase), and no lecanemab disposition parameters (CL, V, half-life) are given — details live in supplementary tables. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blecanemab%5D&amp;body=Drug%3A%20lecanemab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lecanemab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 02:53 UTC</sub>
