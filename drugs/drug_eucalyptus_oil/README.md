<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Eucalyptus oil&quot;}]"></div>

# Eucalyptus oil

- **generic name:** Eucalyptus oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11114](https://go.drugbank.com/drugs/DB11114) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Eucalyptus_oil">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other organism</span> | [Clemente_2026_GI](drugs/drug_eucalyptus_oil/pd_Clemente_2026_GI.md) | percentage of seed germination inhibition ← eucalyptus oil · direct sigmoid Emax (Hill) effect | — | Clemente C et al., Chemical composition and phytotoxicity…, Frontiers in plant science (2026) | [10.3389/fpls.2026.1774330](https://doi.org/10.3389/fpls.2026.1774330) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other organism</span> | [Clemente_2026_RLI](drugs/drug_eucalyptus_oil/pd_Clemente_2026_RLI.md) | percentage inhibition of radicle length ← eucalyptus oil · direct sigmoid Emax (Hill) effect | — | Clemente C et al., Chemical composition and phytotoxicity…, Frontiers in plant science (2026) | [10.3389/fpls.2026.1774330](https://doi.org/10.3389/fpls.2026.1774330) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Unger_2004_CYP_activity](drugs/drug_eucalyptus_oil/pd_Unger_2004_CYP_activity.md) | activity of six major cytochrome P450 enzymes ← eucalyptus oil (Eucalyptus globulus) · inhibition effect | — | Unger M et al., Simultaneous determination of the inhib…, Rapid communications in mas… (2004) | [10.1002/rcm.1621](https://doi.org/10.1002/rcm.1621) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 08:04 | 7:09 | 0/0/0 | 3/0/0 | 0/0/0 | 247,766/12,041 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 45 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdallah_2026 | irrelevant | 0 | 0 | The paper is a review on biogenic nanoparticles and antibiotic resistance, and does not report any pharmacokinetic parameters for eucalyptus oil. |
| popPK | Cai_2023 | irrelevant | 0 | 0 | The study focuses on the formulation and antimicrobial efficacy of a wound dressing, containing no pharmacokinetic parameters or disposition data for eucalyptus oil. |
| popPK | Clemente_2026 | irrelevant | 0 | 0 | The paper analyzes the chemical composition and phytotoxicity of essential oils in plants, not the pharmacokinetics of a drug in an animal or human subject. |
| popPK | Elsebai_2022 | irrelevant | 0 | 0 | This is a review article discussing the antiviral mechanisms of essential oils against SARS-CoV-2, containing no pharmacokinetic data for eucalyptus oil. |
| popPK | Fayez_2023 | irrelevant | 0 | 0 | The study focuses on chemical composition, in vitro antimicrobial/anti-inflammatory activities, and in silico ADME predictions; it does not contain original pharmacokinetic disposition parameters (CL, V, etc.) measured in vivo. |
| popPK | Ginting_2023 | irrelevant | 0 | 0 | The paper is a bibliometric review analyzing publication trends and contains no original pharmacokinetic data or quantitative parameters for eucalyptus oil. |
| popPK | Huang_2019 | irrelevant | 0 | 0 | The study is an in vitro safety and efficacy evaluation of a nasal lavage solution containing eucalyptus oil, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Kolassa_2013 | irrelevant | 0 | 0 | The paper is a regulatory review/commentary discussing the safety of terpenic derivatives and does not report original quantitative pharmacokinetic parameters for eucalyptus oil. |
| popPK | Lad_2026 | irrelevant | 0 | 0 | The study reports phytochemical composition and in-vitro bioactivities (antioxidant, antibacterial, anticancer) but contains no pharmacokinetic data (CL, V, t1/2) for eucalyptus oil. |
| popPK | Lal_2023 | irrelevant | 0 | 0 | The paper is a review on nanoemulgel formulations for anti-inflammatory drugs where eucalyptus oil is used as an excipient or oil phase, not as the subject drug for pharmacokinetic analysis. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study is a mechanistic/toxicology investigation using transcriptomics and metabolomics to elucidate the anti-fibrotic mechanisms of eucalyptus oil, reporting no quantitative pharmacokinetic parameters (CL, V, t1/2, etc.). |
| popPK | Lin_2018 | irrelevant | 0 | 0 | The study investigates physiological and biochemical markers of anti-fatigue effects, not the pharmacokinetic parameters (clearance, volume, half-life) of eucalyptus oil. |
| popPK | Mills_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ketoprofen, using eucalyptus oil only as an excipient to enhance transdermal penetration, not as the subject drug. |
| popPK | More_2025 | irrelevant | 0 | 0 | The subject drug is rhein, and eucalyptus oil is used only as an excipient/oil phase in the formulation, not as the pharmacokinetic subject. |
| popPK | Mostafa-Hedeab_2025 | irrelevant | 0 | 0 | The paper is an in-vitro antiviral activity study (cytotoxicity and viral inhibition) and does not report any pharmacokinetic parameters for eucalyptus oil. |
| popPK | Panikar_2021 | irrelevant | 0 | 0 | The study is an in silico molecular docking analysis of Mpro inhibitors and does not report quantitative pharmacokinetic disposition parameters for eucalyptus oil. |
| popPK | Pei_2026 | irrelevant | 0 | 0 | The study focuses on the antimicrobial mechanism and in vivo efficacy of eucalyptus essential oil as an antibiotic adjuvant in mice, reporting no pharmacokinetic parameters (CL, V, etc.) for the drug. |
| popPK | Qindeel_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for methotrexate, while eucalyptus oil is used only as a penetration enhancer and is not the subject drug. |
| popPK | Rantzsch_2009 | irrelevant | 0 | 0 | The study is an ex vivo mechanistic analysis of anti-inflammatory and antioxidative effects on alveolar macrophages, reporting cytokine and ROS levels rather than pharmacokinetic disposition parameters. |
| popPK | Rathod_2022 | irrelevant | 0 | 0 | The study is a clinical trial assessing the safety and symptomatic efficacy of essential oil nebulization in COVID-19 patients, not a pharmacokinetic study reporting disposition parameters for eucalyptus oil. |
| popPK | Ravuri_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ketoprofen, with eucalyptus oil serving only as a penetration enhancer in the formulation rather than the subject drug. |
| popPK | Rizg_2022 | irrelevant | 0 | 0 | The study is an in-vitro formulation and cytotoxicity assessment of a nanoemulgel carrier for lovastatin, containing no pharmacokinetic parameters or disposition data for eucalyptus oil. |
| popPK | Sajjadi_2013 | irrelevant | 1 | 0 | The study assesses the effect of eucalyptus oil as a permeation enhancer on the pharmacokinetics of salicylic acid, rather than modeling the disposition of eucalyptus oil itself. |
| popPK | Schnitzler_2001 | irrelevant | 0 | 0 | The study is an in vitro antiviral activity assay against herpes simplex virus, not a pharmacokinetic study reporting disposition parameters for eucalyptus oil. |
| popPK | Shen_2013 | irrelevant | 0 | 0 | Eucalyptus oil is used only as a penetration enhancer for the subject drug tetramethylpyrazine (TMP), so no PK parameters for eucalyptus oil itself are reported. |
| popPK | Shen_2013_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tetramethylpyrazine (TMP) where eucalyptus oil acts only as a penetration enhancer, not as the subject drug. |
| popPK | Unger_2004 | irrelevant | 0 | 0 | The study is an in-vitro assessment of CYP450 enzyme inhibition by herbal extracts, not a pharmacokinetic study of eucalyptus oil disposition parameters. |
| PGx | Unger_2004 | not_relevant | 0 | 1 | The paper reports in vitro CYP enzyme inhibition by eucalyptus oil, not a pharmacogenomic effect on a PK/PD parameter. |
| popPK | Weyers_1989 | irrelevant | 1 | 0 | The paper focuses on 1,8-cineole (a component) and reports relative bioavailability differences for dermal application, but lacks quantitative PK parameters (CL, V, t1/2) for eucalyptus oil itself and the specific values are not extractable from the provided text. |
| popPK | Worth_2012 | irrelevant | 0 | 0 | The study is a clinical trial assessing the pharmacodynamic efficacy of cineole in asthma patients, containing no pharmacokinetic modeling or disposition parameters (e.g., CL, V, t1/2). |
| popPK | Wu_2024 | irrelevant | 0 | 0 | The paper focuses on chemical analysis and in vitro antitumor activity, containing no pharmacokinetic data. |
| popPK | Yadav_2017 | irrelevant | 0 | 0 | The study investigates the immunomodulatory mechanisms of eucalyptus oil in macrophage cells and does not report any pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The study focuses on the chemical composition and in-vitro pharmacological activities (antioxidant, antimicrobial, phytotoxic) of the essential oil, not pharmacokinetics. |
| popPK | Zonfrillo_2022 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on immunology (phagocytosis) and does not report any pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Beucalyptus_oil%5D&amp;body=Drug%3A%20eucalyptus_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_eucalyptus_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
