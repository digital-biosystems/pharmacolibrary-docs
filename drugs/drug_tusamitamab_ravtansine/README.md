<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Tusamitamab ravtansine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TusamitamabRavtansine_Muro2025_reference&quot;,&quot;label&quot;:&quot;Muro_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tusamitamab_ravtansine/TusamitamabRavtansine_Muro2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Tusamitamab ravtansine

- **generic name:** Tusamitamab ravtansine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17448](https://go.drugbank.com/drugs/DB17448) · **PubChem:** none

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| DM4 | metabolite | 780.371 | C38H54ClN3O10S | PubChem | [11686439](https://pubchem.ncbi.nlm.nih.gov/compound/11686439) | Pouzin_2022, Pouzin_2022_PAGE |
| MeDM4 | metabolite | — (mass units only) | — | — | — | — |
| NAB | metabolite | — (mass units only) | — | — | — | — |
| naked antibody | metabolite | — (mass units only) | — | — | — | — |
| naked_antibody | metabolite | — (mass units only) | — | — | — | — |

## Start here

> **Muro_2025_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> review reference. [Run it in the simulator](drugs/drug_tusamitamab_ravtansine/TusamitamabRavtansine_Muro2025_reference.md?tab=Simulation) · [record](drugs/drug_tusamitamab_ravtansine/TusamitamabRavtansine_Muro2025_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.01</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">0.1</text><text x="184" y="34.0" font-size="11" text-anchor="end">Pouzin_2022_PAGE · CL</text><circle cx="325.9" cy="30.0" r="4" fill="#ef6c00"><title>Pouzin_2022_PAGE · CL: 0.02446 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Muro_2025 · CL</text><circle cx="397.8" cy="46.0" r="4" fill="#78909c"><title>Muro_2025 · CL: 0.03925 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Muro_2025_reference](drugs/drug_tusamitamab_ravtansine/TusamitamabRavtansine_Muro2025_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Muro K et al., Phase 1 study evaluating safety and pha…, International journal of cl… (2025) | [10.1007/s10147-025-02784-4](https://doi.org/10.1007/s10147-025-02784-4) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q32 — no SI value to build from</sub> | [Cerou_2026_efficacy_model_value](drugs/drug_tusamitamab_ravtansine/TusamitamabRavtansine_Cerou2026_efficacy_model_value.md) | — | 1-compartment (no model) | 2 | Cerou M et al., Novel Drug-Disease Modeling Framework f…, CPT: pharmacometrics & syst… (2026) | [10.1002/psp4.70190](https://doi.org/10.1002/psp4.70190) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q32 — no SI value to build from</sub> | [↳ safety_model_value](drugs/drug_tusamitamab_ravtansine/TusamitamabRavtansine_Cerou2026_safety_model_value.md) | — | 1-compartment (no model) | 2 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>stale — current check: Needs review</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints pa…</sub><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Pouzin_2022_PAGE_reference](drugs/drug_tusamitamab_ravtansine/TusamitamabRavtansine_Pouzin2022_reference.md) | — | general linear (no model) | 1 | Clemence Pouzin et al., Modelling approaches to support tusamit…, PAGE (2022) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>stale — current check: Rejected</sub><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Pouzin_2021_PAGE_reference](drugs/drug_tusamitamab_ravtansine/TusamitamabRavtansine_Pouzin2021_reference.md) | — | general linear (no model) | 0 | Clemence Pouzin et al., Integrated multiple analytes and semi-m…, PAGE (2021) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Pouzin_2022_reference](drugs/drug_tusamitamab_ravtansine/TusamitamabRavtansine_Pouzin2022_reference.md) | — | general linear (no model) | 10 | Pouzin C et al., Integrated multiple analytes and semi-m…, Journal of pharmacokinetics… (2022) | [10.1007/s10928-021-09799-0](https://doi.org/10.1007/s10928-021-09799-0) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Pouzin_2022_2_reference](drugs/drug_tusamitamab_ravtansine/TusamitamabRavtansine_Pouzin2022v2_reference.md) | — | general linear (no model) | 2 | Pouzin C et al., Covariate analysis of tusamitamab ravta…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12769](https://doi.org/10.1002/psp4.12769) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cerou_2024_PAGE_PFS](drugs/drug_tusamitamab_ravtansine/pd_Cerou_2024_PAGE_PFS.md) | progression-free survival ← tusamitamab_ravtansine · time-to-event model | — | Marc Cerou et al., A novel drug disease model in oncology…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cerou_2024_PAGE_duration_of_corneal_event](drugs/drug_tusamitamab_ravtansine/pd_Cerou_2024_PAGE_duration_of_corneal_event.md) | duration of corneal event ← tusamitamab_ravtansine · direct linear effect | — | Marc Cerou et al., A novel drug disease model in oncology…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cerou_2024_PAGE_duration_of_noncorneal_event](drugs/drug_tusamitamab_ravtansine/pd_Cerou_2024_PAGE_duration_of_noncorneal_event.md) | duration of noncorneal event ← tusamitamab_ravtansine · direct linear effect | — | Marc Cerou et al., A novel drug disease model in oncology…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cerou_2024_PAGE_risk_of_corneal_event](drugs/drug_tusamitamab_ravtansine/pd_Cerou_2024_PAGE_risk_of_corneal_event.md) | risk of corneal event ← tusamitamab_ravtansine · time-to-event model | — | Marc Cerou et al., A novel drug disease model in oncology…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cerou_2024_PAGE_risk_of_noncorneal_event](drugs/drug_tusamitamab_ravtansine/pd_Cerou_2024_PAGE_risk_of_noncorneal_event.md) | risk of noncorneal event ← tusamitamab_ravtansine · time-to-event model | — | Marc Cerou et al., A novel drug disease model in oncology…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cerou_2026_TS](drugs/drug_tusamitamab_ravtansine/pd_Cerou_2026_TS.md) | Tumor Size ← tusamitamab_ravtansine · disease-progression model | — | Cerou M et al., Novel Drug-Disease Modeling Framework f…, CPT: pharmacometrics & syst… (2026) | [10.1002/psp4.70190](https://doi.org/10.1002/psp4.70190) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 06:02 | 28:10 | 4/3/0 | 6/0/0 | 0/0/0 | 708,613/213,475 | einfracz / qwen3.8-27b | 5 | 1/4 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 11 returned
- **screened:** 6  ·  **relevant:** 5
- **records:** 7  ·  extracted 1  ·  needs review 3  ·  rejected 3  ·  stale 2
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gazzah_2022.pdf` | Gazzah A et al., Safety, pharmacokinetics, and antitumor…, Annals of oncology : offici… (2022) | popPK | 7 | [10.1016/j.annonc.2021.12.012](https://doi.org/10.1016/j.annonc.2021.12.012) | [35026412](https://pubmed.ncbi.nlm.nih.gov/35026412) | The paper is a Phase I clinical trial of tusamitamab ravtansine that explicitly reports pharmacokinetics, but the specific quantitative parameter values (CL, V, t1/2) are not present in the provided abstract text, which only mentions dose-proportional exposure qualitatively. |

<sub>queue written 2026-12-13 05:50 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cerou_2024_PAGE | irrelevant | 0 | 0 | The paper focuses on a disease outcome model (PFS/AE) and does not report quantitative PK parameter values (CL, V, Q, ka) for tusamitamab ravtansine. |
| popPK | Cerou_2026 | irrelevant | 2 | 0 | The paper presents a drug-disease model using PK exposure metrics (Cmax, AUC) as inputs, but the evidence does not contain the specific quantitative population PK parameter estimates (CL, V, Q, t1/2) for tusamitamab ravtansine. |
| popPK | Gazzah_2022 | relevant | 7 | 0 | The paper is a Phase I clinical trial of tusamitamab ravtansine that explicitly reports pharmacokinetics, but the specific quantitative parameter values (CL, V, t1/2) are not present in the provided abstract text, which only mentions dose-proportional exposure qualitatively. |
| popPK | Gazzah_2025 | relevant | 8 | 1 | The study reports PK for the subject drug, but detailed numeric values (like CL, V) are in Supplementary Tables/Figures not provided, with only a terminal half-life mentioned in the text. |
| popPK | Pouzin_2022_WCoP | relevant | 10 | 0 | The paper describes a population PK model for tusamitamab ravtansine, but the specific numeric parameter values are not provided in the text, tables, or evidence (only qualitative results and figure descriptions are given). |
| popPK | Pouzin_2024 | irrelevant | 4 | 0 | The paper focuses on CYP enzyme downregulation (DDI mechanism) and while it references a population PK model for the payload, it does not report the specific quantitative PK parameters (CL, V, t1/2) for tusamitamab ravtansine itself. |
| popPK | Tabernero_2023 | irrelevant | 1 | 0 | The provided evidence consists of the abstract for a clinical trial which discusses safety and efficacy but does not contain any quantitative pharmacokinetic parameter values (such as CL, V, or t1/2). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btusamitamab_ravtansine%5D&amp;body=Drug%3A%20tusamitamab_ravtansine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tusamitamab_ravtansine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 05:51 UTC</sub>
