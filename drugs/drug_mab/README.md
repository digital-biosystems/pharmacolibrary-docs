<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;mab&quot;}]"></div>

# mab

- **generic name:** mab
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">0.001</text><line x1="365.0" y1="18" x2="365.0" y2="74" stroke="#ddd"/><text x="365.0" y="88" font-size="10" text-anchor="middle">0.01</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">0.1</text><text x="184" y="34.0" font-size="11" text-anchor="end">Davda_2014 · CL</text><circle cx="351.1" cy="30.0" r="4" fill="#66bb6a"><title>Davda_2014 · CL: 0.008333 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Betts_2018 · CL</text><circle cx="368.7" cy="46.0" r="4" fill="#2e7d32"><title>Betts_2018 · CL: 0.0105 L/h</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Betts_2018 · CL</text><circle cx="373.6" cy="62.0" r="4" fill="#66bb6a"><title>Betts_2018 · CL: 0.0112 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Betts_2018 · V1</text><circle cx="365.0" cy="30.0" r="4" fill="#66bb6a"><title>Betts_2018 · V1: 3.163 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Betts_2018 · V1</text><circle cx="368.8" cy="46.0" r="4" fill="#2e7d32"><title>Betts_2018 · V1: 3.242 L</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Davda_2014 · V1</text><circle cx="385.1" cy="62.0" r="4" fill="#66bb6a"><title>Davda_2014 · V1: 3.61 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces with caveats" data-sim="no"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Betts_2018_nlmixr2lib_combined](drugs/drug_mab/Mab_Betts2018_nlmixr2lib_combined.md) | — | 2-compartment (no model) | 4 | Betts (2018) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces paper" data-sim="no"></span><span class="pk-badge pk-badge--green">Reproduces paper</span> | [↳ nlmixr2lib_human](drugs/drug_mab/Mab_Betts2018_nlmixr2lib_human.md) | — | 2-compartment (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [↳ nlmixr2lib_cyno](drugs/drug_mab/Mab_Betts2018_nlmixr2lib_cyno.md) | — | 2-compartment (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [↳ nlmixr2lib_tg32mouse](drugs/drug_mab/Mab_Betts2018_nlmixr2lib_tg32mouse.md) | — | 2-compartment (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces with caveats" data-sim="no"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Davda_2014_nlmixr2lib](drugs/drug_mab/Mab_Davda2014_nlmixr2lib.md) | — | 2-compartment (no model) | 6 | Davda (2014) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target</sub> | [Duffull_2025_nlmixr2lib_tmdd_qss](drugs/drug_mab/Mab_Duffull2025_nlmixr2lib_tmdd_qss.md) | — | nonlinear / manual (no model) | 0 | Duffull (2025) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target</sub> | [↳ nlmixr2lib_tmdd_simplified](drugs/drug_mab/Mab_Duffull2025_nlmixr2lib_tmdd_simplified.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states target_soluble, target_membrane, compl…</sub> | [Gibiansky_2010_nlmixr2lib_two_target_tmdd_full](drugs/drug_mab/Mab_Gibiansky2010_nlmixr2lib_two_target_tmdd_full.md) | — | nonlinear / manual (no model) | 0 | Gibiansky (2010) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target_soluble</sub> | [↳ nlmixr2lib_two_target_tmdd_qss](drugs/drug_mab/Mab_Gibiansky2010_nlmixr2lib_two_target_tmdd_qss.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states vp_lung, vp_liver, vp_heart, vp_muscle…</sub> | [Jones_2019_nlmixr2lib_human_pbpk](drugs/drug_mab/Mab_Jones2019_nlmixr2lib_human_pbpk.md) | — | nonlinear / manual (no model) | 0 | Jones (2019) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states vp_heart, vp_lung, vp_muscle, vp_skin,…</sub> | [Kumar_2024_nlmixr2lib_poppbpk_iv](drugs/drug_mab/Mab_Kumar2024_nlmixr2lib_poppbpk_iv.md) | — | nonlinear / manual (no model) | 0 | Kumar (2024) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states vp_heart, vp_lung, vp_muscle, vp_skin,…</sub> | [↳ nlmixr2lib_poppbpk_sc](drugs/drug_mab/Mab_Kumar2024_nlmixr2lib_poppbpk_sc.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states vp_heart, vp_lung, vp_muscle, vp_skin,…</sub> | [Liu_2023_nlmixr2lib_mouse_pbpk](drugs/drug_mab/Mab_Liu2023_nlmixr2lib_mouse_pbpk.md) | — | nonlinear / manual (no model) | 0 | Liu (2023) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states tissue_vasc, tissue_endo_u, tissue_end…</sub> | [Muliaditan_2025_nlmixr2lib_mpbpk_human](drugs/drug_mab/Mab_Muliaditan2025_nlmixr2lib_mpbpk_human.md) | — | nonlinear / manual (no model) | 0 | Muliaditan (2025) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states tissue_vasc, tissue_endo_u, tissue_end…</sub> | [↳ nlmixr2lib_mpbpk_nhp](drugs/drug_mab/Mab_Muliaditan2025_nlmixr2lib_mpbpk_nhp.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states a_p, t_p, atc_p, a_e, t_e, atc_e, fcrn…</sub> | [Patidar_2024_nlmixr2lib_human](drugs/drug_mab/Mab_Patidar2024_nlmixr2lib_human.md) | — | nonlinear / manual (no model) | 0 | Patidar (2024) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states a_p, t_p, atc_p, a_e, t_e, atc_e, fcrn…</sub> | [↳ nlmixr2lib_mouse](drugs/drug_mab/Mab_Patidar2024_nlmixr2lib_mouse.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states vp_heart, vp_lung, vp_muscle, vp_skin,…</sub> | [Shah_2012_nlmixr2lib_pbpk](drugs/drug_mab/Mab_Shah2012_nlmixr2lib_pbpk.md) | — | nonlinear / manual (no model) | 0 | Shah (2012) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states leaky, tight, tumor_isf, lymph, target…</sub> | [Spinosa_2026_nlmixr2lib_bivalent_mpbpk](drugs/drug_mab/Mab_Spinosa2026_nlmixr2lib_bivalent_mpbpk.md) | — | nonlinear / manual (no model) | 0 | Spinosa (2026) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (monkey), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">monkey</span> | [Perdaems_2019_PAGE_RO](drugs/drug_mab/pd_Perdaems_2019_PAGE_RO.md) | receptor occupancy ← mAb · direct sigmoid Emax (Hill) effect | — | Nathalie Perdaems et al., Translational PK-RO modelling for a mAb…, PAGE (2019) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Callies_2012_PAGE_biomarker](drugs/drug_mab/pd_Callies_2012_PAGE_biomarker.md) | biomarker ← mAb · target-mediated drug disposition | — | Callies Sophie et al., Sensitivity analysis to help the assess…, PAGE (2012) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 02:26 | 0:00 | 17/2/0 | 2/0/0 | 0/0/0 | 1,190/67 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 19  ·  extracted 3  ·  needs review 14  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Niebecker_2011_PAGE.pdf` | Niebecker et al., Importance of study design for estimati…, PAGE (2011) | popPK | 5 |  |  | The paper reports Vmax and Km for a mAb, but lacks the core linear PK parameters (CL, V) required for a standard population-PK disposition model. |

<sub>queue written 2026-12-08 02:26 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Callies_2012_PAGE | irrelevant | 0 | 0 | The paper is a generic conference abstract describing a TMDD model for a monoclonal antibody without specifying that the subject drug is mab (which typically refers to a specific small molecule or distinct entity) and contains no specific quantitative PK parameter values in the text. |
| popPK | Chen_2015_ACoP_2 | relevant | 10 | 4 | The paper reports quantitative PK parameters (r_joint, k_int, k_deg) for a monoclonal antibody (mAb) in mice, although specific values for total clearance or volume of distribution are not explicitly stated in the abstract. |
| popPK | Niebecker_2011_PAGE | relevant | 5 | 3 | The paper reports Vmax and Km for a mAb, but lacks the core linear PK parameters (CL, V) required for a standard population-PK disposition model. |
| popPK | Pellowe_2023_PAGE | irrelevant | 2 | 1 | This is a mechanistic modeling study describing a generic PBPK-QSP framework for therapeutic proteins and mAbs in general, not a pharmacokinetic study reporting specific quantitative disposition parameters for the specific drug 'mab'. |
| popPK | Perdaems_2019_PAGE | relevant | 9 | 0 | The study describes a quantitative population PK model (2-compartment) for a mAb in monkeys with specific parameters (CL, VC, Q, Ka, Vmax, Km), but the specific numeric values for these parameters are not listed in the provided abstract/text. |
| popPK | Zamuner_2013_ACoP | irrelevant | 1 | 0 | The study simulates a hypothetical mAb for sample size estimation rather than reporting measured PK parameters for a specific drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmab%5D&amp;body=Drug%3A%20mab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
