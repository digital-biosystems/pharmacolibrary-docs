<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human papillomavirus type 16 L1 capsid protein residues 2-471 antigen&quot;}]"></div>

# Human papillomavirus type 16 L1 capsid protein residues 2-471 antigen

- **generic name:** Human papillomavirus type 16 L1 capsid protein residues 2-471 antigen
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10994](https://go.drugbank.com/drugs/DB10994) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Schwarz_2011_Anti_HPV_16](drugs/drug_human_papillomavirus_type_16_l1_capsid_protein_residues_2_471_antigen/pd_Schwarz_2011_Anti_HPV_16.md) | Anti-HPV-16 antibody biomarker turnover ← none | — | Schwarz TF et al., Persistence of immune response to HPV-1…, Human vaccines (2011) | [10.4161/hv.7.9.15999](https://doi.org/10.4161/hv.7.9.15999) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Schwarz_2011_Anti_HPV_18](drugs/drug_human_papillomavirus_type_16_l1_capsid_protein_residues_2_471_antigen/pd_Schwarz_2011_Anti_HPV_18.md) | Anti-HPV-18 antibody biomarker turnover ← none | — | Schwarz TF et al., Persistence of immune response to HPV-1…, Human vaccines (2011) | [10.4161/hv.7.9.15999](https://doi.org/10.4161/hv.7.9.15999) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 23:47 | 6:07 | 0/0/0 | 2/0/0 | 0/0/0 | 303,368/9,266 | einfracz / qwen3.8-27b | 6 | 2/4 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 80 matched, 51 returned
- **screened:** 6  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Ali-Risasi_2008 | not_relevant | 0 | 0 | The paper analyzes HPV genotype prevalence in a population to assess vaccine coverage implications; it does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of the HPV L1 capsid protein antigen. |
| popPK | Artemchuk_2019 | irrelevant | 0 | 0 | The paper reports long-term antibody titers (immunogenicity) to HPV vaccines, not pharmacokinetic parameters (CL, V, t1/2) for the antigen. |
| PGx | Ayesha_2021 | not_relevant | 0 | 0 | The paper is a review of therapeutic HPV vaccines and does not discuss pharmacogenomic effects on PK/PD parameters of the specific antigen. |
| popPK | Boxus_2014 | irrelevant | 0 | 0 | The study reports immunological parameters (antibody avidity) for an HPV vaccine, not pharmacokinetic disposition parameters (CL, V, etc.) for the antigen itself. |
| popPK | Brun_2007 | irrelevant | 0 | 0 | The paper is a narrative review discussing HPV vaccines and does not report any pharmacokinetic parameters or quantitative disposition data for the L1 antigen. |
| PGx | Brun_2007 | not_relevant | 0 | 0 | The text is a general overview of HPV vaccines and immunity, containing no data on gene variants affecting PK or PD parameters of HPV-16 L1 antigen. |
| popPK | Chen_2011 | irrelevant | 0 | 0 | The paper is a review of immunological mechanisms and vaccine design for HPV VLPs, not a pharmacokinetic study, and contains no quantitative disposition parameters (CL, V, ka, etc.). |
| popPK | Cortés_2025 | irrelevant | 0 | 0 | The study reports immunogenicity data (antibody concentrations/GMCs) for an HPV vaccine, not pharmacokinetic parameters (CL, V, ka, etc.) for the L1 capsid protein. |
| popPK | DOnofrio_2025 | irrelevant | 0 | 0 | The paper is an immunological study measuring neutralizing antibody titers and cellular mechanisms, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Dessy_2008 | irrelevant | 0 | 0 | The paper reports immunogenicity data (antibody levels and assay correlations) for an HPV vaccine, not pharmacokinetic disposition parameters (CL, V, etc.) for the antigen. |
| popPK | Didierlaurent_2009 | irrelevant | 0 | 0 | The paper focuses on the immunological mechanism of the AS04 adjuvant and HPV vaccine, not on the pharmacokinetic parameters (CL, V, etc.) of the HPV type 16 antigen. |
| popPK | Dubensky_2010 | irrelevant | 0 | 0 | The paper is a review of adjuvants for cancer vaccines and does not contain any pharmacokinetic data or quantitative disposition parameters for the HPV16 L1 antigen. |
| popPK | Einstein_2009 | irrelevant | 0 | 0 | The paper is an immunogenicity study measuring antibody titers, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for the vaccine antigen. |
| popPK | Faust_2016 | irrelevant | 0 | 0 | The paper reports immunogenicity data (antibody titers/seroconversion rates) rather than pharmacokinetic parameters (CL, V, ka) for the antigen. |
| popPK | Fawzy_2023 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the therapeutic efficacy of HPV vaccines for anogenital warts and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Franck_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amoxicillin and MPLA in mice, not the drug human_papillomavirus_type_16_l1_capsid_protein_residues_2_471_antigen. |
| popPK | Frazer_2010 | irrelevant | 0 | 0 | The paper is a review of serological markers and immune memory for HPV vaccines, not a pharmacokinetic study reporting disposition parameters for the antigen. |
| popPK | Godi_2019 | irrelevant | 0 | 0 | The study reports neutralizing antibody titers (immunodynamics/pharmacodynamics) rather than pharmacokinetic parameters (e.g., clearance, volume of distribution) for the antigen. |
| popPK | Gregg_2017 | irrelevant | 0 | 0 | The paper describes the design and in vitro immunological screening of TLR4 ligands for vaccine adjuvant discovery, reporting no pharmacokinetic parameters for the HPV16 L1 antigen or any other drug. |
| popPK | Haskins-Coulter_2017 | irrelevant | 0 | 0 | The study assesses the reactogenicity (safety) of HPV vaccines, not the pharmacokinetic parameters of the HPV16 L1 capsid antigen. |
| popPK | Kamolratanakul_2021 | irrelevant | 0 | 0 | This is a review of HPV vaccine efficacy and safety (immunology/epidemiology) and does not report any pharmacokinetic parameters (clearance, volume, half-life) for the L1 capsid protein. |
| popPK | Kann_2021 | irrelevant | 0 | 0 | The study reports immunological antibody responses (seropositivity and avidity) rather than pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Kawana_2009 | irrelevant | 0 | 0 | The paper is a review on HPV vaccines and cervical cancer prevention, containing no quantitative pharmacokinetic parameters for the specific antigen. |
| popPK | Keam_2008 | irrelevant | 0 | 0 | The paper is a clinical review of the HPV vaccine focusing on immunogenicity and efficacy, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for the antigen. |
| popPK | Kemp_2012 | irrelevant | 0 | 0 | The paper reports immunological kinetics (antibody titers and avidity) rather than pharmacokinetic disposition parameters (CL, V, half-life) for the antigen. |
| popPK | Lim_2014 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers) and safety data, not pharmacokinetic parameters (CL, V, etc.) for the antigen. |
| popPK | Ljubojević_2006 | irrelevant | 0 | 0 | The paper is a review discussing HPV vaccine development, approval, and clinical efficacy, containing no pharmacokinetic data or disposition parameters. |
| popPK | Marei_2020 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of HPV vaccine therapy for warts and contains no pharmacokinetic or population-PK data. |
| popPK | Medeiros_2009 | irrelevant | 0 | 0 | The paper is a systematic review of HPV vaccine efficacy and immunogenicity (seroconversion), not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for the antigen. |
| popPK | Mohsen_2017 | irrelevant | 0 | 0 | The paper is a review of virus-like particle (VLP) vaccine development and immunology, containing no pharmacokinetic data for the specific HPV16 L1 antigen. |
| popPK | Nakayama_2018 | irrelevant | 0 | 0 | The study investigates cytokine production and immune response following vaccination in mice, not the pharmacokinetic disposition (CL, V, etc.) of the antigen. |
| popPK | Nelson_2013 | irrelevant | 0 | 0 | The study focuses on immunogenicity (seroconversion) and safety of HPV vaccines, not on the pharmacokinetic disposition parameters (CL, V, ka, half-life) of the protein antigen. |
| popPK | Nofal_2020 | irrelevant | 0 | 0 | The paper is a clinical efficacy study on warts using an HPV vaccine, not a pharmacokinetic study reporting quantitative disposition parameters for the specific antigen. |
| popPK | Nofal_2022 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the therapeutic efficacy of an HPV vaccine for treating warts, containing no pharmacokinetic modeling or quantitative disposition parameters (CL, V, etc.) for the HPV L1 capsid protein antigen. |
| popPK | Panwar_2022 | irrelevant | 0 | 0 | The paper reports immunogenicity (antibody levels) of HPV vaccines, not pharmacokinetic parameters for the drug. |
| popPK | Roy_2023 | irrelevant | 0 | 0 | The study focuses on immunological correlates of protection (antibody Fc-effector functions) following HPV vaccination, not on the pharmacokinetic disposition parameters (CL, V, etc.) of the antigen itself. |
| popPK | Schwarz_2008 | irrelevant | 0 | 0 | The paper is a review of immunological data and efficacy for an HPV vaccine, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for the antigen. |
| popPK | Schwarz_2009 | irrelevant | 0 | 0 | The paper is a clinical review focusing on the immunogenicity (antibody levels, B-cells, T-cells) and efficacy of the HPV vaccine, and does not report pharmacokinetic parameters (CL, V, t1/2) for the specific antigen. |
| popPK | Schwarz_2011 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers/seropositivity) for a vaccine, not pharmacokinetic disposition parameters (CL, V, t1/2) for the antigen. |
| popPK | Szarewski_2010 | irrelevant | 0 | 0 | This is a review of HPV vaccine efficacy and immunogenicity, not a pharmacokinetic study reporting quantitative disposition parameters for the antigen. |
| popPK | Szarewski_2012 | irrelevant | 0 | 0 | The paper describes a bivalent HPV vaccine (Cervarix) and discusses its efficacy and safety, but it does not report pharmacokinetic parameters (CL, V, ka, etc.) for the specific protein antigen "HPV16 L1 capsid protein residues 2-471 antigen" as a standalone drug substance; rather, it is a vaccine immunology review. |
| popPK | Toh_2015 | irrelevant | 0 | 0 | The paper is a review of immunological antibody responses to HPV vaccines and does not report pharmacokinetic parameters (CL, V, etc.) for the antigen. |
| popPK | Toh_2017 | irrelevant | 0 | 0 | The study measures immunological responses (antibody titers) rather than pharmacokinetic parameters (CL, V, ka) for the HPV-16 L1 antigen. |
| popPK | Van_2014 | irrelevant | 0 | 0 | The paper is a dynamic compartmental epidemiological model of HPV infection and disease progression, not a pharmacokinetic study of the HPV-16 L1 antigen drug, and contains no PK parameters (CL, V, ka, etc.). |
| popPK | Van_2016 | irrelevant | 0 | 0 | The paper is a dynamic epidemiological transmission model for HPV vaccination impact, not a pharmacokinetic study of the HPV16 L1 capsid protein antigen as a drug substance. |
| popPK | Wiggins_2025 | irrelevant | 0 | 0 | The paper is an immunological study assessing memory B-cell responses to HPV vaccines, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Zadeh_2025 | not_relevant | 0 | 0 | The paper is a systematic review of HPV vaccine effectiveness and does not report pharmacogenomic effects on PK or PD parameters for a specific drug. |
| PGx | Zaravinos_2014 | not_relevant | 0 | 0 | The paper is a review of HPV-associated head and neck carcinomas and does not report any pharmacogenomic effects on PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_papillomavirus_type_16_l1_capsid_protein_residues_2_471_antigen%5D&amp;body=Drug%3A%20human_papillomavirus_type_16_l1_capsid_protein_residues_2_471_antigen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_papillomavirus_type_16_l1_capsid_protein_residues_2_471_antigen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
