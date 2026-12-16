<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human interferon omega-1&quot;}]"></div>

# Human interferon omega-1

- **generic name:** Human interferon omega-1
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05472](https://go.drugbank.com/drugs/DB05472) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/IFNW1">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states egfr, ifnr, c_egf, c_ifn, c_full</sub> | [DoldanMartelli_2013_nlmixr2lib_egf_chimera](drugs/drug_human_interferon_omega_1/HumanInterferonOmega1_DoldanMartelli2013_nlmixr2lib_egf_chim.md) | — | nonlinear / manual (no model) | 0 | DoldanMartelli (2013) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states uninfected, infected, vi1, vi2, vi3, v…</sub> | [PiresdeMello_2018_nlmixr2lib_zika_fav_rbv](drugs/drug_human_interferon_omega_1/HumanInterferonOmega1_PiresdeMello2018_nlmixr2lib_zika_fav_r.md) | — | nonlinear / manual (no model) | 0 | PiresdeMello (2018) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 02:31 | 14:04 | 2/0/0 | 0/0/0 | 0/0/0 | 665,640/14,613 | einfracz / qwen3.8-27b | 22 | 0/22 | 22/0 | 0 |

## Coverage

- **PubMed hits:** 60 matched, 31 returned
- **screened:** 22  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cutrone_1997.pdf` | Cutrone EC et al., Contributions of cloned type I interfer…, FEBS letters (1997) | pd | 4 | [10.1016/s0014-5793(97)00129-4](https://doi.org/10.1016/s0014-5793(97)00129-4) | [9119063](https://www.ncbi.nlm.nih.gov/pubmed/9119063) | metadata signals extractable PD data (IC50) |
| `Meloni_2012.pdf` | Meloni A et al., Autoimmune polyendocrine syndrome type…, The Journal of clinical end… (2012) | pgx | 5 | [10.1210/jc.2011-2461](https://doi.org/10.1210/jc.2011-2461) | [22344197](https://www.ncbi.nlm.nih.gov/pubmed/22344197) | metadata signals extractable PGX data (CYP1A2) |

<sub>queue written 2026-12-13 02:30 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alexandre_2022 | irrelevant | 0 | 0 | The paper models viral dynamics of SARS-CoV-2 in non-human primates, not the pharmacokinetics of human interferon omega 1. |
| popPK | Almquist_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for anifrolumab, a type I interferon receptor-blocking antibody, not for the specific drug human interferon omega 1. |
| popPK | Bender_2024 | irrelevant | 0 | 0 | The study is a population pharmacokinetic analysis of mosunetuzumab, not human_interferon_omega_1. |
| popPK | Buckwold_2007 | irrelevant | 0 | 0 | The paper reports in vitro antiviral activity (EC50) and transcription factor profiling, not pharmacokinetic parameters. |
| popPK | Cai_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the monoclonal antibody BMS-986184, not the drug human_interferon_omega_1. |
| popPK | Chaudhary_2024 | irrelevant | 0 | 0 | The paper studies lipid nanoparticles for mRNA delivery in pregnancy, not the pharmacokinetics of human_interferon_omega_1. |
| popPK | Chauhan_2024 | irrelevant | 0 | 0 | The paper studies the arginase inhibitor nor-NOHA in mouse models of TB/HIV co-infection and does not report pharmacokinetic parameters for human_interferon_omega_1. |
| popPK | Chia_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of anifrolumab, not human_interferon_omega_1. |
| popPK | Cortés-Ríos_2025 | irrelevant | 0 | 0 | The paper is a methodological tutorial on in silico clinical trials using general examples (tumor growth, hepatitis B), with no data or models for human interferon omega 1. |
| popPK | Cutrone_1997 | irrelevant | 0 | 0 | no_text gate: only 90 chars of text extracted (&lt; 400) |
| popPK | Duffull_2025 | irrelevant | 0 | 0 | The paper is a methodological tutorial on model stability using allopurinol as a case study; it does not report pharmacokinetic parameters for human_interferon_omega_1. |
| popPK | Gibiansky_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ocrelizumab, not human interferon omega-1 (which is only mentioned as a comparator or not present). |
| popPK | Kim_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of baricitinib, not human_interferon_omega_1. |
| PGx | Lenci_2012 | not_relevant | 2 | 0 | The paper reports associations between IFNW1 gene variants and melanoma survival/metastasis rates (clinical outcomes), not PK/PD parameters of human_interferon_omega_1 drug treatment. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study reports population PK parameters for modakafusp alfa (a bispecific fusion protein containing interferon alfa-2b), not human_interferon_omega_1. |
| popPK | Maleki_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for brepocitinib, not human_interferon_omega_1. |
| PGx | Meloni_2012 | not_relevant | 0 | 0 | The study analyzes the genetics of a disease (APS1) and mentions interferon-omega autoantibodies, but it does not evaluate pharmacogenomic effects on the PK/PD of a drug. |
| popPK | Mørup_2024 | irrelevant | 0 | 0 | The paper is a genetic association study analyzing SNPs in Type 1 Interferon genes (including IFNW1) and their relationship to HIV viral load, not a pharmacokinetic study of the drug human_interferon_omega_1. |
| popPK | Narwal_2013 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for sifalimumab (an anti-interferon-α antibody), not for the drug human_interferon_omega_1. |
| popPK | Nguyen_2013 | irrelevant | 0 | 0 | The paper reports viral kinetic parameters (viral clearance c, death rate d) for Hepatitis C Virus (HCV) in a simulation study, not pharmacokinetic parameters (CL, V, etc.) for the drug human_interferon_omega_1. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review of marine bioactives for cosmetics and does not contain any pharmacokinetic data for human_interferon_omega_1. |
| popPK | Pereira_2021 | irrelevant | 0 | 0 | The paper is a review of neuroprotective properties of seaweed compounds and contains no pharmacokinetic data for human_interferon_omega_1. |
| popPK | Qin_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ropeginterferon alfa-2b, not human_interferon_omega_1. |
| popPK | Rhee_2026 | irrelevant | 0 | 0 | The paper describes the development and mechanism of action of GTACs (bispecific antibodies) targeting GPCRs such as RXFP1 and CCR6, and contains no pharmacokinetic data or disposition parameters for human_interferon_omega_1. |
| popPK | Savic_2017 | irrelevant | 0 | 0 | The study reports population PK parameters for cladribine (CdA), not human interferon omega 1 (which is not mentioned; IFN beta-1a is mentioned only as a co-administered agent). |
| popPK | Seridi_2021 | irrelevant | 0 | 0 | The study evaluates a monoclonal antibody (JNJ-55920839) targeting interferon for pharmacodynamic gene signatures in SLE, not the pharmacokinetic parameters of interferon omega itself. |
| popPK | Wethington_2019 | irrelevant | 0 | 0 | The paper focuses on mathematical modeling of respiratory syncytial virus (RSV) in cotton rats and humans, not the pharmacokinetics of human_interferon_omega_1. |
| popPK | Yuandani_2021 | irrelevant | 0 | 0 | The paper is a review of immunomodulatory effects of Curcuma species and contains no pharmacokinetic data for human_interferon_omega_1. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_interferon_omega_1%5D&amp;body=Drug%3A%20human_interferon_omega_1%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_interferon_omega_1%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
