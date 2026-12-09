<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;sarilumab&quot;}]"></div>

# sarilumab

- **generic name:** sarilumab
- **ATC codes:** `L04AC14`
- **DrugBank:** [DB11767](https://go.drugbank.com/drugs/DB11767) · **PubChem:** none
- **groups:** approved, investigational

## About

Sarilumab is an interleukin inhibitor monoclonal antibody used to treat rheumatoid arthritis. It is administered as a subcutaneous injection. The drug is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q7424081](https://www.wikidata.org/wiki/Q7424081), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Xu_2019 · V1/F</text><circle cx="301.3" cy="30.0" r="4" fill="#ef6c00"><title>Xu_2019 · V1/F: 2.08 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Xu_2019 · V1/F</text><circle cx="301.3" cy="46.0" r="4" fill="#ef6c00"><title>Xu_2019 · V1/F: 2.08 L</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Xu_2019 · V1/F</text><circle cx="301.3" cy="62.0" r="4" fill="#ef6c00"><title>Xu_2019 · V1/F: 2.08 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states circ, marginated, moderator1, moderato…</sub> | [Kovalenko_2020_nlmixr2lib_tocilizumab_anc](drugs/drug_sarilumab/Sarilumab_Kovalenko2020_nlmixr2lib_tocilizumab_anc.md) | — | nonlinear / manual (no model) | 0 | Kovalenko P et al., Population Pharmacodynamic Model of Neu…, CPT: pharmacometrics & syst… (2020) | [10.1002/psp4.12534](https://doi.org/10.1002/psp4.12534) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect</sub> | [Ma_2020_nlmixr2lib_anc](drugs/drug_sarilumab/Sarilumab_Ma2020_nlmixr2lib_anc.md) | — | nonlinear / manual (no model) | 0 | Ma L et al., Population Pharmacokinetic-Pharmacodyna…, Clinical pharmacokinetics (2020) | [10.1007/s40262-020-00899-7](https://doi.org/10.1007/s40262-020-00899-7) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states das28</sub> | [↳ nlmixr2lib_das28crp](drugs/drug_sarilumab/Sarilumab_Ma2020_nlmixr2lib_das28crp.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Ka (day)' 0.136…</sub> | [Xu_2019_estimate](drugs/drug_sarilumab/Sarilumab_Xu2019_estimate.md) | — | 2-compartment (no model) | 6 (+5 cov.) | Xu C et al., Population Pharmacokinetics of Sariluma…, Clinical pharmacokinetics (2019) | [10.1007/s40262-019-00765-1](https://doi.org/10.1007/s40262-019-00765-1) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: Michaelis-Menten elimination</sub> | [↳ nlmixr2lib](drugs/drug_sarilumab/Sarilumab_Xu2019_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q49 — no SI value to build from</sub> | [↳ sarilumab150_mg_q2w](drugs/drug_sarilumab/Sarilumab_Xu2019_sarilumab150_mg_q2w.md) | — | 2-compartment (no model) | 7 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q49 — no SI value to build from</sub> | [↳ sarilumab200_mg_q2w](drugs/drug_sarilumab/Sarilumab_Xu2019_sarilumab200_mg_q2w.md) | — | 2-compartment (no model) | 7 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Xu_2026_reference](drugs/drug_sarilumab/Sarilumab_Xu2026_reference.md) | — | 2-compartment (no model) | 6 (+2 cov.) | Xu C et al., Modeling, Simulation, and Extrapolation…, Journal of pharmacokinetics… (2026) | [10.1007/s10928-026-10024-z](https://doi.org/10.1007/s10928-026-10024-z) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Kovalenko_2017_PAGE_ANC](drugs/drug_sarilumab/pd_Kovalenko_2017_PAGE_ANC.md) | absolute neutrophil count (ANC) ← sarilumab · inhibition effect | — | Pavel Kovalenko et al., Pharmacodynamic (PD) model of neutrophi…, PAGE (2017) | — |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Ma_2016_ACoP_DAS28_CRP](drugs/drug_sarilumab/pd_Ma_2016_ACoP_DAS28_CRP.md) | DAS28-CRP biomarker turnover ← sarilumab | — | Lei Ma et al., Population Pharmacokinetics and Pharmac… (2016) | — |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Ma_2020_ANC](drugs/drug_sarilumab/pd_Ma_2020_ANC.md) | Absolute Neutrophil Count ← sarilumab · indirect response — drug stimulates the loss of Absolute Neutrophil Count | — | Ma L et al., Population Pharmacokinetic-Pharmacodyna…, Clinical pharmacokinetics (2020) | [10.1007/s40262-020-00899-7](https://doi.org/10.1007/s40262-020-00899-7) |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Ma_2020_DAS28_CRP](drugs/drug_sarilumab/pd_Ma_2020_DAS28_CRP.md) | 28-joint disease activity score by C-reactive protein ← sarilumab · indirect response — drug inhibits the production of 28-joint disease activity score by C-reactive protein | — | Ma L et al., Population Pharmacokinetic-Pharmacodyna…, Clinical pharmacokinetics (2020) | [10.1007/s40262-020-00899-7](https://doi.org/10.1007/s40262-020-00899-7) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ma_2016_ACoP_2_ANC](drugs/drug_sarilumab/pd_Ma_2016_ACoP_2_ANC.md) | absolute neutrophil count ← sarilumab · indirect response — drug stimulates the loss of absolute neutrophil count | — | Lei Ma et al., Population Pharmacokinetics and Pharmac… (2016) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Kovalenko_2020_ANC](drugs/drug_sarilumab/pd_Kovalenko_2020_ANC.md) | absolute neutrophil count ← sarlumab · inhibition effect | — | Kovalenko P et al., Population Pharmacodynamic Model of Neu…, CPT: pharmacometrics & syst… (2020) | [10.1002/psp4.12534](https://doi.org/10.1002/psp4.12534) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=sarilumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` inducer/inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inducer/inhibitor | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: FCGR1A (unknown), FCGR2A (unknown), FCGR2B (unknown), FCGR3A (unknown), FCGR3B (unknown), IL6R (antibody), IL6R (target), IL6ST (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 06:22 | 0:01 | 7/1/0 | 5/1/0 | 0/0/0 | 4,038/111 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 1 |

## Coverage

- **PubMed hits:** 8 matched, 8 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 8  ·  extracted 0  ·  needs review 7  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Koride_2018_ACoP | irrelevant | 1 | 0 | This is a QSP model of platelet production where sarilumab is used as a therapeutic input agent, and no quantitative PK parameters (CL, V, t1/2) for sarilumab itself are reported in the evidence. |
| popPK | Kovalenko_2020 | irrelevant | 1 | 0 | The paper reports a population pharmacodynamic (PD) model for neutrophil counts, not sarilumab pharmacokinetic (PK) parameters, and the PK values are in a cited reference. |
| popPK | Ma_2016_ACoP | irrelevant | 5 | 0 | The study is a population PK/PD model but the evidence text only reports pharmacodynamic (DAS28-CRP/IC50) outcomes, lacking specific quantitative disposition parameters (CL, V, half-life) for sarilumab. |
| popPK | Ma_2016_ACoP_2 | relevant | 5 | 2 | The abstract describes a PopPK/PD analysis for sarilumab but only reports pharmacodynamic parameters (ANC reduction, EC50) without explicit numeric values for PK parameters (CL, V) which are likely in the full text or supplementary material not provided. |
| popPK | Ma_2020 | relevant | 8 | 2 | The study develops a PopPK/PD model for sarilumab, but the specific PK disposition parameters (CL, V, etc.) are from a previous study [14], and only one fragmentary covariate estimate is present in the text. |
| popPK | Tanaka_2023 | irrelevant | 0 | 0 | The study is a clinical efficacy analysis of haemoglobin levels and disease activity, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Xu_2017_ACoP | relevant | 10 | 4 | The paper reports a population-PK model for sarilumab in humans, but the specific numeric parameter values (e.g., CL, V) are described only qualitatively or via exposure changes in the provided abstract/evidence, with detailed values likely in the full text or supplementary material not fully shown. |
| popPK | Xu_2017_PAGE | relevant | 10 | 2 | The paper describes a population PK model for sarilumab in humans but lacks specific numeric parameter values (CL, V, ka) in the provided text, which are likely in the full abstract or supplementary data. |
| popPK | Xu_2018_ACoP_3 | irrelevant | 1 | 0 | The paper describes a PBPK model for drug-drug interactions (CYP substrates) rather than the population-pharmacokinetic disposition parameters (CL, V, half-life) of sarilumab itself. |
| popPK | Xu_2025 | relevant | 10 | 2 | The paper describes a population PK analysis of sarilumab in humans, but the abstract only provides qualitative descriptions of factors and relative comparisons without specific numeric parameter values (CL, V, etc.). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsarilumab%5D&amp;body=Drug%3A%20sarilumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sarilumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 00:27 UTC</sub>
