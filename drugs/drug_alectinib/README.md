<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;alectinib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Alectinib_Mohmaed2026_estimate&quot;,&quot;label&quot;:&quot;Mohmaed_2026_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_alectinib/Alectinib_Mohmaed2026_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Alectinib_Mohmaed2026_fasted_geometric_mean_cv&quot;,&quot;label&quot;:&quot;Mohmaed_2026_fasted_geometric_mean_cv&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_alectinib/Alectinib_Mohmaed2026_fasted_geometric_mean_cv.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Alectinib_Mohmaed2026_fed_geometric_mean_cv&quot;,&quot;label&quot;:&quot;Mohmaed_2026_fed_geometric_mean_cv&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_alectinib/Alectinib_Mohmaed2026_fed_geometric_mean_cv.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# alectinib

- **generic name:** alectinib
- **ATC codes:** `L01ED03`
- **DrugBank:** [DB11363](https://go.drugbank.com/drugs/DB11363) · **PubChem:** [CID 49806720](https://pubchem.ncbi.nlm.nih.gov/compound/49806720)
- **molar mass:** 482.6166 g/mol (C30H34N4O2) — DrugBank
- **groups:** approved, investigational

## About

Alectinib is a protein kinase inhibitor that blocks anaplastic lymphoma kinase to treat non-small-cell lung carcinoma. The medication is administered orally in capsule form. It is authorised for use in the European Union and other regions worldwide.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q21099132](https://www.wikidata.org/wiki/Q21099132), [Wikipedia](https://en.wikipedia.org/wiki/Alectinib?oldid=1383705635) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| alectinib | parent | 482.617 | C30H34N4O2 | DrugBank | [49806720](https://pubchem.ncbi.nlm.nih.gov/compound/49806720) | Mohmaed_2026, Wanika_2024, van_2023, van_2025 |
| M4 | metabolite | — (mass units only) | — | — | — | — |

## Start here

> **Mohmaed_2026_estimate** — <span class="pk-badge pk-badge--orange">Needs review</span> patients with ALK-positive, non-small cell lung cancer, n = 10. [Run it in the simulator](drugs/drug_alectinib/Alectinib_Mohmaed2026_estimate.md?tab=Simulation) · [record](drugs/drug_alectinib/Alectinib_Mohmaed2026_estimate.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: T1_cmax</sub><br><sub>blocking: unreported model parameter default(s): ka</sub> | [Mohmaed_2026_estimate](drugs/drug_alectinib/Alectinib_Mohmaed2026_estimate.md) | ▶ model + simulator | 1-compartment, oral | 5 (+1 cov.) | Mohmaed Ali MI et al., Reducing the Burden of Interaction Stud…, Clinical pharmacology and t… (2026) | [10.1002/cpt.70141](https://doi.org/10.1002/cpt.70141) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: T1_cmax</sub><br><sub>blocking: unreported model parameter default(s): ka</sub> | [↳ fasted_geometric_mean_cv](drugs/drug_alectinib/Alectinib_Mohmaed2026_fasted_geometric_mean_cv.md) | ▶ model + simulator | 1-compartment, oral | 4 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: T1_cmax</sub><br><sub>blocking: unreported model parameter default(s): ka</sub> | [↳ fed_geometric_mean_cv](drugs/drug_alectinib/Alectinib_Mohmaed2026_fed_geometric_mean_cv.md) | ▶ model + simulator | 1-compartment, oral | 4 |  |  |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states medium, intracellular, viability</sub> | [Wanika_2024_nlmixr2lib](drugs/drug_alectinib/Alectinib_Wanika2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Wanika L et al., In vitro PK/PD modeling of tyrosine kin…, Clinical and translational… (2024) | [10.1111/cts.13714](https://doi.org/10.1111/cts.13714) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [van_2023_nlmixr2lib](drugs/drug_alectinib/Alectinib_van2023_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | van der Heijden LT et al., The use of microtracers in food-effect…, Clinical and translational… (2023) | [10.1111/cts.13647](https://doi.org/10.1111/cts.13647) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Hsu_2021_reference](drugs/drug_alectinib/Alectinib_Hsu2021_reference.md) | — | parent + metabolite (no model) | 0 | Hsu JC et al., Pharmacometric analyses of alectinib to…, CPT: pharmacometrics & syst… (2021) | [10.1002/psp4.12702](https://doi.org/10.1002/psp4.12702) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [van_2025_1_3_5_years_190_mg_bid](drugs/drug_alectinib/Alectinib_van2025_1_3_5_years_190_mg_bid.md) | — | parent + metabolite (no model) | 1 | van Donge T et al., Middle-Out Physiologically Based Pharma…, CPT: pharmacometrics & syst… (2025) | [10.1002/psp4.70020](https://doi.org/10.1002/psp4.70020) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ 3_5_5_8_years_230_mg_bid](drugs/drug_alectinib/Alectinib_van2025_3_5_5_8_years_230_mg_bid.md) | — | parent + metabolite (no model) | 1 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ 5_8_7_8_years_270_mg_bid](drugs/drug_alectinib/Alectinib_van2025_5_8_7_8_years_270_mg_bid.md) | — | parent + metabolite (no model) | 1 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ value](drugs/drug_alectinib/Alectinib_van2025_value.md) | — | parent + metabolite (no model) | 5 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Wanika_2024_TumorCellViability](drugs/drug_alectinib/pd_Wanika_2024_TumorCellViability.md) | TumorCellViability ← alectinib · indirect response — drug inhibits the production of TumorCellViability | — | Wanika L et al., In vitro PK/PD modeling of tyrosine kin…, Clinical and translational… (2024) | [10.1111/cts.13714](https://doi.org/10.1111/cts.13714) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Groenland_2021_PFS](drugs/drug_alectinib/pd_Groenland_2021_PFS.md) | Progression-free survival ← alectinib · time-to-event model | — | Groenland SL et al., Exposure-Response Analyses of Anaplasti…, Clinical pharmacology and t… (2021) | [10.1002/cpt.1989](https://doi.org/10.1002/cpt.1989) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hsu_2017_ACoP_PFS](drugs/drug_alectinib/pd_Hsu_2017_ACoP_PFS.md) | progression-free survival ← alectinib · time-to-event model | — | Joy C. Hsu et al., Population Pharmacokinetic and Exposure… (2017) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hsu_2021_PFS](drugs/drug_alectinib/pd_Hsu_2021_PFS.md) | progression-free survival ← alectinib and M4 · time-to-event model | — | Hsu JC et al., Pharmacometric analyses of alectinib to…, CPT: pharmacometrics & syst… (2021) | [10.1002/psp4.12702](https://doi.org/10.1002/psp4.12702) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Lin_2024_PFS](drugs/drug_alectinib/pd_Lin_2024_PFS.md) | progression-free survival ← alectinib · time-to-event model | — | Lin L et al., A joint model of longitudinal pharmacok…, Cancer chemotherapy and pha… (2024) | [10.1007/s00280-024-04698-w](https://doi.org/10.1007/s00280-024-04698-w) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Lin_2024_PFS_2](drugs/drug_alectinib/pd_Lin_2024_PFS_2.md) | progression-free survival ← alectinib · time-to-event model | — | Lin L et al., A joint model of longitudinal pharmacok…, Cancer chemotherapy and pha… (2024) | [10.1007/s00280-024-04698-w](https://doi.org/10.1007/s00280-024-04698-w) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Lin_2024_PFS_3](drugs/drug_alectinib/pd_Lin_2024_PFS_3.md) | progression-free survival ← alectinib · time-to-event model | — | Lin L et al., A joint model of longitudinal pharmacok…, Cancer chemotherapy and pha… (2024) | [10.1007/s00280-024-04698-w](https://doi.org/10.1007/s00280-024-04698-w) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Lin_2024_PFS_4](drugs/drug_alectinib/pd_Lin_2024_PFS_4.md) | progression-free survival ← alectinib · time-to-event model | — | Lin L et al., A joint model of longitudinal pharmacok…, Cancer chemotherapy and pha… (2024) | [10.1007/s00280-024-04698-w](https://doi.org/10.1007/s00280-024-04698-w) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Lin_2024_PFS_5](drugs/drug_alectinib/pd_Lin_2024_PFS_5.md) | progression-free survival ← alectinib · time-to-event model | — | Lin L et al., A joint model of longitudinal pharmacok…, Cancer chemotherapy and pha… (2024) | [10.1007/s00280-024-04698-w](https://doi.org/10.1007/s00280-024-04698-w) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Morcos_2018_Grade_3_AEs](drugs/drug_alectinib/pd_Morcos_2018_Grade_3_AEs.md) | Grade ≥ 3 adverse events ← alectinib + M4 · categorical (graded) response model | — | Morcos PN et al., Exposure-response analysis of alectinib…, Cancer chemotherapy and pha… (2018) | [10.1007/s00280-018-3597-5](https://doi.org/10.1007/s00280-018-3597-5) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Morcos_2018_OS](drugs/drug_alectinib/pd_Morcos_2018_OS.md) | Overall survival ← alectinib + M4 · time-to-event model | — | Morcos PN et al., Exposure-response analysis of alectinib…, Cancer chemotherapy and pha… (2018) | [10.1007/s00280-018-3597-5](https://doi.org/10.1007/s00280-018-3597-5) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Morcos_2018_SAEs](drugs/drug_alectinib/pd_Morcos_2018_SAEs.md) | Serious adverse events ← alectinib + M4 · categorical (graded) response model | — | Morcos PN et al., Exposure-response analysis of alectinib…, Cancer chemotherapy and pha… (2018) | [10.1007/s00280-018-3597-5](https://doi.org/10.1007/s00280-018-3597-5) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=alectinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor, `ABCG2` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor, `ABCG2` inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor, `ABCG2` inhibitor | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor, `ABCG2` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ALK (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 02:23 | 0:12 | 5/5/0 | 12/0/0 | 0/0/0 | 6,606/1,223 | einfracz / qwen3.8-27b | 10 | 0/10 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 3  ·  **relevant:** 2
- **records:** 10  ·  extracted 0  ·  needs review 5  ·  rejected 5  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hsu_2017_ACoP.pdf` | Joy C. Hsu et al., Population Pharmacokinetic and Exposure… (2017) | popPK | 5 |  |  | The study is a population PK model for alectinib in humans, but no specific numeric parameter values (CL, V, etc.) are present in the evidence provided; they are likely in the supplementary or reference [1]. |

<sub>queue written 2026-12-08 02:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chen_2021 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for lorlatinib, not alectinib. |
| PGx | Chen_2021 | not_relevant | 3 | 8 | The study focuses on lorlatinib, not alectinib, and although it evaluates CYP metabolizer phenotypes, alectinib is only mentioned as a prior therapy in the indication context. |
| popPK | Groenland_2021 | irrelevant | 2 | 1 | This human exposure–response study reports alectinib concentrations but no quantitative disposition parameters or PK model. |
| popPK | Gupta_2021 | irrelevant | 0 | 0 | This is a human brigatinib PK study; alectinib is only mentioned as a comparator, with no alectinib parameter values. |
| popPK | Hsu_2016_ACoP_2 | relevant | 10 | 0 | The paper describes a population PK model for alectinib in humans, but the abstract provided does not contain the specific numeric parameter values (e.g., CL, V, T1/2), which are likely in the full text or supplementary material not included here. |
| popPK | Hsu_2017_ACoP | irrelevant | 5 | 0 | The study is a population PK model for alectinib in humans, but no specific numeric parameter values (CL, V, etc.) are present in the evidence provided; they are likely in the supplementary or reference [1]. |
| popPK | Hsu_2018_PAGE | irrelevant | 2 | 0 | The paper reports qualitative consistency with previous models and exposure-efficacy relationships, but does not contain the quantitative PK parameter values (CL, V, etc.) for alectinib itself. |
| popPK | Hsu_2021 | relevant | 10 | 3 | The paper describes a population PK model for alectinib and reports a half-life of 34 h, but the specific numeric values for clearance and volume (CL/F, V/F) are located in Supplementary Tables S1 and S2 which are not included in the evidence. |
| PGx | Hsu_2021 | not_relevant | 0 | 0 | The paper analyzes population pharmacokinetics and pharmacodynamics of alectinib based on non-genetic covariates (specifically body weight and race/geography) but does not report any effects of gene variants, genotypes, or phenotypes. |
| popPK | Lin_2024 | irrelevant | 1 | 2 | This human exposure–response study reports no alectinib disposition estimates; the 32 h half-life is cited for concentration extrapolation. |
| PGx | Mohmaed_2026 | not_relevant | 0 | 0 | The study investigates drug-food interactions (fed vs. fasted) and does not analyze the impact of genetic variants or genotypes on alectinib pharmacokinetics. |
| popPK | Morcos_2018 | irrelevant | 2 | 0 | This human exposure–response analysis reports no numeric alectinib disposition parameters; referenced figures and supplementary material are not provided. |
| popPK | VanDonge_2024_PAGE | relevant | 7 | 2 | The paper describes a PBPK and popPK modeling study for alectinib in humans, but specific quantitative disposition parameters (CL, V, Q, ka) are not explicitly listed in the text, only target AUC and dosing recommendations. |
| popPK | Wanika_2024 | irrelevant | 2 | 2 | This is an in-vitro cell-line model, and only a limited alectinib parameter value is readable; the full estimates are in Table 2, which is not provided. |
| popPK | van_2023 | irrelevant | 3 | 1 | The paper is an in silico simulation study for trial design feasibility and does not report original quantitative disposition parameters (CL, V, etc.) for alectinib in the evidence, relying instead on a previously published model. |
| PGx | van_2023 | not_relevant | 0 | 0 | The paper focuses on a microtracer study design for assessing food effects and contains no pharmacogenomic data or analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balectinib%5D&amp;body=Drug%3A%20alectinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_alectinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 10:17 UTC</sub>
