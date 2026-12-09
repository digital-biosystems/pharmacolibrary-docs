<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Efpeglenatide&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Efpeglenatide_Choi2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Choi_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efpeglenatide/Efpeglenatide_Choi2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# Efpeglenatide

- **generic name:** Efpeglenatide
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15650](https://go.drugbank.com/drugs/DB15650) · **PubChem:** none
- **groups:** investigational

## About

**Description.** Efpeglenatide is under investigation in clinical trial NCT03713684 (Efficacy and Safety of Efpeglenatide Versus Placebo in Patients With Type 2 Diabetes Mellitus Inadequately Controlled With Basal Insulin Alone or in Combination With Oral Antidiabetic Drug(s)).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB15650">DrugBank DB15650</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Start here

> **Choi_2025_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Type 2 diabetes mellitus (293 participants, 58.84%) or non-diabetic obesity (205 participants, 41.16%), n = 498. [Run it in the simulator](drugs/drug_efpeglenatide/Efpeglenatide_Choi2025_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_efpeglenatide/Efpeglenatide_Choi2025_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Choi_2025_nlmixr2lib](drugs/drug_efpeglenatide/Efpeglenatide_Choi2025_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 5 | Choi S et al., Population pharmacokinetics of efpeglen…, Frontiers in pharmacology (2025) | [10.3389/fphar.2025.1715585](https://doi.org/10.3389/fphar.2025.1715585) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ reference](drugs/drug_efpeglenatide/Efpeglenatide_Choi2025_reference.md) | — | 2-compartment (no model) | 4 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Seo_2025_PAGE_Nausea_and_Vomiting](drugs/drug_efpeglenatide/pd_Seo_2025_PAGE_Nausea_and_Vomiting.md) | Nausea and Vomiting ← efpeglenatide · inhibition effect | — | Jiyoung Seo et al., Repeated time-to-events model of Nausea…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ma_2018_PAGE_HbA1c](drugs/drug_efpeglenatide/pd_Ma_2018_PAGE_HbA1c.md) | glycated hemoglobin A1c (HbA1c) ← efpeglenatide · indirect response — drug inhibits the production of glycated hemoglobin A1c (HbA1c) | model (no simulator) | Lei Ma et al., Efpeglenatide dose selection for a phas…, PAGE (2018) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=efpeglenatide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: GLP1R (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 16:10 | 0:12 | 1/1/0 | 2/0/0 | 0/0/0 | 8,056/1,897 | einfracz / qwen3.8-27b | 6 | 2/4 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 1  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PD | Choi_2025 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (PK) analysis only, with no pharmacodynamic (PD) or exposure-response modeling or numeric PD parameters. |
| popPK | Lam_2022 | irrelevant | 0 | 0 | The paper is a cardiovascular outcome trial analysis focusing on clinical efficacy and safety, not pharmacokinetics, and contains no PK parameters for efpeglenatide. |
| popPK | Ma_2018_PAGE | irrelevant | 2 | 1 | The study focuses on pharmacodynamics (HbA1c exposure-response) and clinical trial simulation for dose selection, reporting only exposure-response metrics (IC50, Cavg) rather than quantitative PK disposition parameters (CL, V, ka). |
| popPK | Min_2025 | irrelevant | 0 | 0 | The paper is a review of other GLP-1 receptor agonists (exenatide, liraglutide, etc.) and does not contain any data or parameters for efpeglenatide. |
| PD | Min_2025 | not_relevant | 1 | 0 | The paper is a review of pharmacokinetics and drug-drug interactions for GLP-1 RAs and does not report specific numeric pharmacodynamic parameters (e.g., Emax, EC50) or exposure-response relationships for efpeglenatide. |
| popPK | Seo_2025_PAGE | irrelevant | 2 | 2 | The study focuses on pharmacodynamic modeling of nausea and vomiting (time-to-event) and only reports PK-driven model parameters (TC50, Emax parameters) rather than direct quantitative disposition parameters (CL, V, ka) for efpeglenatide. |
| popPK | Yoon_2020 | relevant | 9 | 4 | The paper reports PK parameters for efpeglenatide, but specific numeric values for clearance and volume are in supplementary tables (S2, S4) not provided, while only ranges for t1/2 and tmax are in the text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befpeglenatide%5D&amp;body=Drug%3A%20efpeglenatide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efpeglenatide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-08-26 21:30 UTC</sub>
