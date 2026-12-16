<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;QS-21&quot;}]"></div>

# QS-21

- **generic name:** QS-21
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05400](https://go.drugbank.com/drugs/DB05400) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/QS21">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Antunes_2024_bacterial_growth_rate](drugs/drug_qs_21/pd_Antunes_2024_bacterial_growth_rate.md) | bacterial growth rate biomarker turnover ← qs_21 | — | Antunes B et al., The evolution of antimicrobial peptide…, PLoS biology (2024) | [10.1371/journal.pbio.3002692](https://doi.org/10.1371/journal.pbio.3002692) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 00:24 | 39:51 | 0/0/0 | 0/1/0 | 0/0/0 | 1,437,575/26,867 | einfracz / qwen3.8-27b | 48 | 21/27 | 48/0 | 0 |

## Coverage

- **PubMed hits:** 350 matched, 126 returned
- **screened:** 48  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdallah_2026 | irrelevant | 0 | 0 | The paper is a review on biogenic nanoparticles for antibiotic resistance and does not contain pharmacokinetic data for the drug qs_21. |
| popPK | AboulFotouh_2022 | irrelevant | 0 | 0 | The paper focuses on the formulation and aerosol properties of a vaccine adjuvant (AS01B containing QS-21) and does not report any pharmacokinetic parameters for QS-21. |
| popPK | Adams_2010 | irrelevant | 0 | 0 | The paper focuses on the design and synthesis of vaccine adjuvants and their immunological efficacy, not on the pharmacokinetic parameters of QS-21. |
| popPK | Adluri_1995 | irrelevant | 0 | 0 | The paper is an immunogenicity study where QS-21 is used as an immunological adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | Ahlén_2025 | irrelevant | 0 | 0 | The paper is a systems vaccinology study using QS-21 as an adjuvant in a vaccine, not a pharmacokinetic study of QS-21 itself. |
| popPK | Antunes_2024 | irrelevant | 0 | 0 | The paper is an in-vitro study on antimicrobial peptide resistance in Pseudomonas aeruginosa and does not report pharmacokinetic parameters for qs_21. |
| popPK | Arai_2015 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the safety and immunogenicity of a vaccine (vanutide cridificar) with QS-21 as an adjuvant, not a pharmacokinetic study of QS-21 itself. |
| popPK | Asuni_2006 | irrelevant | 0 | 0 | The paper is an immunotherapy study in mice where QS-21 is mentioned only as a historical adjuvant associated with toxicity, not as the subject of pharmacokinetic analysis. |
| popPK | Ayala-Ruano_2022 | irrelevant | 0 | 0 | The paper is a computational study on the discovery of antiparasitic peptides using network science and does not report any pharmacokinetic parameters for the drug qs_21. |
| popPK | Baderna_2021 | irrelevant | 0 | 0 | The paper describes a toxicological risk assessment strategy (HB-TTCs) for organic chemicals in freshwater and does not report pharmacokinetic parameters for the drug qs_21. |
| popPK | Bai_2024 | irrelevant | 0 | 0 | The paper is a review of structure-activity relationships for saponin adjuvants and does not report pharmacokinetic parameters (CL, V, etc.) for QS-21. |
| popPK | Bhardwaj_2025 | irrelevant | 0 | 0 | The paper is an in-silico molecular docking study of thiazole derivatives as LasR inhibitors, not a pharmacokinetic study of the drug qs_21. |
| popPK | Bobadilla-Fazzini_2026 | irrelevant | 0 | 0 | The paper focuses on the chemical characterization and biological activity (immunogenicity, antimicrobial, antiviral) of a new saponin (Saponin FR) and uses QS-21 only as a comparator or reference standard, containing no pharmacokinetic data. |
| popPK | Bombois_2007 | irrelevant | 0 | 0 | The paper is a neuropathological case report on an Alzheimer's disease patient, and QS-21 is mentioned only as an adjuvant in the immunization, not as the subject of a pharmacokinetic study. |
| PGx | Bombois_2007 | not_relevant | 0 | 0 | The paper is a case report on the neuropathological outcome of an immunization trial and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Bonam_2017 | irrelevant | 0 | 0 | The paper is a review of vaccine adjuvants and does not contain pharmacokinetic data for qs_21. |
| popPK | Britt_1995 | irrelevant | 0 | 0 | The paper is an immunology study evaluating the adjuvant properties of QS-21 in mice, not a pharmacokinetic study of QS-21. |
| popPK | Cao_2025 | irrelevant | 0 | 0 | The paper is an immunology study on HSV-1 vaccines where QS-21 is used as an adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | Chand_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of botensilimab (an anti-CTLA-4 antibody), not qs_21, which is only mentioned as an adjuvant in a vaccine formulation. |
| popPK | Chen_1996 | irrelevant | 0 | 0 | The paper is an immunology study evaluating a vaccine candidate (UspA) using QS-21 as an adjuvant, and it does not report any pharmacokinetic parameters for QS-21. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for isoniazid (INH), not qs_21. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper is a computational drug design study focusing on virtual screening and target identification, not a pharmacokinetic study of qs_21. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on apoptosis and lysophagy, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Chiba_2023 | irrelevant | 0 | 0 | The paper is an immunology study on SARS-CoV-2 vaccines and adjuvants, not a pharmacokinetic study of the drug qs_21. |
| popPK | Ciarlet_1998 | irrelevant | 0 | 0 | The study is an immunogenicity and protective efficacy trial for a rotavirus vaccine in rabbits, where QS-21 is used as an adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | Coughlin_1995 | irrelevant | 0 | 0 | The paper describes the immunological adjuvant activity of QS-21 in mice, not its pharmacokinetic disposition parameters. |
| popPK | Croce_2002 | irrelevant | 0 | 0 | The paper is a review of cancer immunotherapy vaccines where QS-21 is mentioned only as an adjuvant, with no pharmacokinetic data or disposition parameters reported. |
| popPK | Del_2018 | irrelevant | 0 | 0 | The paper is a review on vaccine adjuvants and does not report pharmacokinetic parameters for QS-21. |
| popPK | Di_2021 | irrelevant | 0 | 0 | The paper is a bibliometric analysis of mass cytometry publications and does not contain any pharmacokinetic data for qs_21. |
| popPK | Didierlaurent_2017 | irrelevant | 0 | 0 | The paper is a review of the immunological mechanism of action of the adjuvant system AS01 (containing QS-21) and does not report pharmacokinetic parameters for QS-21. |
| popPK | Doss-Gollin_2023 | irrelevant | 0 | 0 | The paper is an immunological study on vaccine adjuvants (QS-21) and does not report pharmacokinetic parameters for the drug qs_21. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper is a safety assessment of erythritol (E 968), not a pharmacokinetic study of the drug qs_21. |
| popPK | EFSA_2025 | irrelevant | 0 | 0 | The paper is a toxicological re-evaluation of the food additive neotame (E 961), not a pharmacokinetic study of the drug qs_21. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a safety re-evaluation of sucralose (E 955), not a pharmacokinetic study of qs_21. |
| popPK | Ellison_2023 | irrelevant | 0 | 0 | The paper focuses on the immunogenicity of an influenza vaccine delivered via a skin patch containing QS-21 as an adjuvant, not on the pharmacokinetic parameters of QS-21 itself. |
| popPK | Fenton_1995 | irrelevant | 0 | 0 | The paper is an immunology study on T-cell immunity against Ras oncoproteins in mice, where QS-21 is used as an adjuvant, not as the subject of pharmacokinetic analysis. |
| popPK | Foster_2009 | irrelevant | 0 | 0 | The paper is a review of immunotherapy for Alzheimer's disease and does not report pharmacokinetic parameters for QS-21. |
| popPK | Fuentes_2022 | irrelevant | 0 | 0 | The paper is a medicinal chemistry and immunology study on saponin vaccine adjuvants, reporting antibody titers and synthesis details, but contains no pharmacokinetic parameters (CL, V, ka, etc.) for QS-21. |
| popPK | Gamboa_2025 | irrelevant | 0 | 0 | The paper is a synthetic chemistry and immunology study focusing on the synthesis of QS-21 analogues and their evaluation as vaccine adjuvants, containing no pharmacokinetic data or disposition parameters. |
| popPK | Gao_2026 | irrelevant | 0 | 0 | The paper is an in-vitro microbiology study on the antibacterial effects of dihydroquercetin and ceftazidime on Pseudomonas aeruginosa, containing no pharmacokinetic data for qs_21. |
| popPK | García_2004 | irrelevant | 0 | 0 | The paper is a veterinary vaccine efficacy study in sheep where QS-21 is used as an adjuvant, not a subject drug for pharmacokinetic analysis. |
| popPK | Ge_2026 | irrelevant | 0 | 0 | The paper is an immunology study evaluating QS-21 as a vaccine adjuvant in mice, reporting immune responses (antibodies, cytokines, cell counts) rather than pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Gilewski_2001 | irrelevant | 0 | 0 | The study is a Phase I clinical trial evaluating the immunogenicity and toxicity of a vaccine using QS-21 as an adjuvant, not a pharmacokinetic study of QS-21. |
| popPK | Guzmán_2020 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity and molecular docking analysis, not a pharmacokinetic study, and reports no disposition parameters (CL, V, ka, etc.). |
| popPK | Hancock_1995 | irrelevant | 0 | 0 | The paper is an immunology study on vaccine adjuvants in mice and does not report pharmacokinetic parameters for QS-21. |
| popPK | Hancock_2003 | irrelevant | 0 | 0 | The paper is an immunology study on RSV vaccines in mice, and QS-21 is mentioned only as a comparator adjuvant, not as the subject of a pharmacokinetic study. |
| popPK | Helling_1994 | irrelevant | 0 | 0 | The paper is an immunology study on GD3 vaccines in mice where QS-21 is used as an adjuvant, not a pharmacokinetic study of QS-21. |
| popPK | Helling_1995 | irrelevant | 0 | 0 | The paper is an immunology study evaluating QS-21 as an adjuvant for a vaccine, not a pharmacokinetic study of QS-21. |
| popPK | Hill_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ambrisentan, not qs_21. |
| popPK | Huang_2020 | irrelevant | 0 | 0 | The paper is a vaccine immunogenicity study where QS-21 is used as an adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | Jessen_2016 | irrelevant | 0 | 0 | no_text gate: only 80 chars of text extracted (&lt; 400) |
| popPK | Jiménez_1994 | irrelevant | 0 | 0 | The paper is an immunology study on Brucella ovis vaccines in mice where QS-21 is used as an adjuvant, not a pharmacokinetic study of QS-21. |
| popPK | Kensil_1991 | irrelevant | 0 | 0 | The paper describes the purification and immunological adjuvant activity of saponins, not their pharmacokinetic disposition parameters. |
| popPK | Ketter_2016 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the immunogenicity and safety of a vaccine adjuvant (QS-21) and does not report pharmacokinetic parameters for QS-21. |
| popPK | Khan_2023 | irrelevant | 0 | 0 | The paper is an immunology study on SARS-CoV-2 vaccines where QS-21 is used as an adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | King_2026 | irrelevant | 0 | 0 | The paper is an immunology study evaluating vaccine adjuvants (including QS-21) in macaques and does not report pharmacokinetic parameters for QS-21. |
| popPK | Lacaille-Dubois_2019 | irrelevant | 0 | 0 | The paper is a review of QS-21's mechanism of action as a vaccine adjuvant and its clinical trial history, containing no pharmacokinetic disposition parameters (CL, V, etc.) for QS-21. |
| popPK | Lemere_2009 | irrelevant | 0 | 0 | The paper is a review of Alzheimer's disease vaccine development where QS-21 is mentioned only as an adjuvant in a past clinical trial, with no pharmacokinetic parameters reported. |
| popPK | Liu_2002 | irrelevant | 0 | 0 | The paper focuses on the immunological adjuvant activity and structure-function relationship of QS-21, not its pharmacokinetic disposition parameters. |
| popPK | Livingston_1995 | irrelevant | 0 | 0 | The paper discusses QS-21 as an immunological adjuvant in cancer vaccines and does not report any pharmacokinetic parameters for QS-21. |
| popPK | Lu_2026 | irrelevant | 0 | 0 | The paper describes a vaccine adjuvant system using QS-21 as an immunostimulant, not a pharmacokinetic study of QS-21 as a subject drug. |
| PGx | Lu_2026 | not_relevant | 0 | 0 | The paper describes a vaccine adjuvant system using QS-21 and reports immune responses, but does not investigate pharmacogenomic effects on the PK or PD parameters of QS-21. |
| popPK | Luo_2026 | irrelevant | 0 | 0 | The paper focuses on the immunogenicity and toxicity of vaccine adjuvants (QS-21 derivatives) and does not report pharmacokinetic parameters for qs_21. |
| popPK | Ma_1994 | irrelevant | 0 | 0 | The study investigates the immunogenicity of QS-21 as an adjuvant in mice, not its pharmacokinetic parameters. |
| popPK | Ma_2026 | irrelevant | 0 | 0 | The paper focuses on the immunological efficacy of a liposomal adjuvant containing QS-21 in mouse models, not on the pharmacokinetic disposition parameters of QS-21 itself. |
| popPK | Martin_2024 | irrelevant | 0 | 0 | The paper describes the biosynthetic pathway and enzymatic characterization of QS-21 in plants and yeast, not its pharmacokinetics in an animal or human subject. |
| popPK | Meraldi_2005 | irrelevant | 0 | 0 | The study is an immunological investigation of malaria vaccine efficacy in mice, where QS-21 is used as an adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | Newman_1994 | irrelevant | 0 | 0 | The paper is an immunology study using QS-21 as an adjuvant in a vaccine, not a pharmacokinetic study of QS-21. |
| popPK | Nonoshita_2020 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for doripenem (DRPM), not for the target drug qs_21. |
| popPK | Ober_2024 | irrelevant | 0 | 0 | The study is a Phase 1 clinical trial assessing the safety and immunogenicity of a vaccine containing QS-21 as an adjuvant, not a pharmacokinetic study of QS-21 itself. |
| popPK | Panza_2012 | irrelevant | 0 | 0 | The paper is a review of Alzheimer's disease immunotherapy and mentions QS-21 only as an adjuvant in a vaccine, providing no pharmacokinetic parameters for QS-21. |
| popPK | Pasquier_2016 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the immunogenicity and safety of a vaccine (ACC-001) with QS-21 as an adjuvant, not a pharmacokinetic study of QS-21 itself. |
| popPK | Pernas_2022 | irrelevant | 0 | 0 | The paper is a clinical trial and transcriptomic analysis of inflammatory breast cancer treatment, containing no pharmacokinetic data for qs_21. |
| popPK | Petri_2006 | irrelevant | 0 | 0 | The paper discusses QS-21 as an adjuvant for a vaccine, not as a subject drug for pharmacokinetic analysis. |
| popPK | Powell_1995 | irrelevant | 0 | 0 | The study evaluates the immunogenicity of an HIV vaccine adjuvant (QS-21) in guinea pigs and does not report pharmacokinetic parameters for the drug. |
| popPK | Priyanka_2026 | irrelevant | 0 | 0 | The paper is a review of the antimicrobial properties of neem (Azadirachta indica) and contains no pharmacokinetic data for the drug qs_21. |
| popPK | Quan_2025 | irrelevant | 0 | 0 | The paper is an immunogenicity study of a vaccine adjuvant containing QS-21, not a pharmacokinetic study of QS-21, and no PK parameters are reported. |
| popPK | Ragupathi_2005 | irrelevant | 0 | 0 | The paper discusses QS-21 as an adjuvant for cancer vaccines and does not report any pharmacokinetic parameters for QS-21. |
| popPK | Ramakrishnan_2019 | irrelevant | 0 | 0 | The paper is an immunology study evaluating vaccine adjuvants (including QS-21) and does not report pharmacokinetic parameters for QS-21. |
| popPK | Rivera-Patron_2022 | irrelevant | 0 | 0 | The paper describes the formulation of saponin nanoparticles as vaccine adjuvants and does not report any pharmacokinetic parameters for QS-21. |
| popPK | Roman_2024 | irrelevant | 0 | 0 | The paper is a review of the immunological mode of action of the vaccine adjuvant AS01 (which contains QS-21) and does not report pharmacokinetic parameters for QS-21. |
| popPK | Saha_2026 | irrelevant | 0 | 0 | The paper focuses on the mechanism of action and receptor identification (Cathepsin D) of QS-21 as an adjuvant, not on its pharmacokinetic disposition parameters. |
| popPK | Sahu_2026 | irrelevant | 0 | 0 | The paper is a review of oral candidiasis pathogenesis and antifungal therapies, containing no pharmacokinetic data for the drug qs_21. |
| popPK | Saxton_2025 | irrelevant | 0 | 0 | The paper is a computational study on cardiovascular model sloppiness and does not involve the drug qs_21 or any pharmacokinetic parameters. |
| popPK | Sengupta_2026 | irrelevant | 0 | 0 | The paper is a review of dengue vaccine development where QS-21 is mentioned only as an adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | Shen_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for hydroxychloroquine (HCQ), not qs_21. |
| popPK | Shu_2026 | irrelevant | 0 | 0 | The paper describes microbial fermentation and metabolomics of a traditional Chinese medicine formula, not the pharmacokinetics of the drug qs_21. |
| popPK | Slovin_2005 | irrelevant | 0 | 0 | The paper is a review on carbohydrate vaccines and mentions QS-21 only as an adjuvant, not as a subject drug for pharmacokinetic analysis. |
| popPK | Soltysik_1993 | irrelevant | 0 | 0 | The paper focuses on the structural characterization and adjuvant activity of QS-21 isomers, not on its pharmacokinetic disposition parameters. |
| popPK | Stegmann_2023 | irrelevant | 0 | 0 | The paper is an immunology study on cancer vaccines where QS-21 is used as an adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | Stylianou_2024 | irrelevant | 0 | 0 | The paper is an immunological study on vaccine adjuvants in human lymph node explants and does not report pharmacokinetic parameters for QS-21. |
| popPK | Sun_2009 | irrelevant | 0 | 0 | The paper is a review of saponin-based adjuvants and does not report pharmacokinetic parameters for QS-21. |
| popPK | Sun_2015 | irrelevant | 0 | 0 | The paper is a study protocol for a future trial and does not report original quantitative PK parameters for the subject drug qs_21 (the provided table is for a different drug, Qishe pill, in rats). |
| popPK | Talukdar_2025 | irrelevant | 0 | 0 | The paper is a review of QS-21 as a vaccine adjuvant, focusing on immunological mechanisms and production, and does not report pharmacokinetic parameters (CL, V, etc.) for QS-21. |
| popPK | Tang_2023 | irrelevant | 0 | 0 | The study is an immunogenicity and efficacy trial for an mpox vaccine in mice where QS-21 is used as an adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | Valderrama_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for fluorouracil (5FU) and sunitinib, not for the target drug qs_21. |
| popPK | Vaubel_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for navtemadlin, not qs_21. |
| popPK | Verma_2023 | irrelevant | 0 | 0 | The paper is an immunology study on HIV vaccine adjuvants in rhesus macaques where QS-21 is used as an adjuvant component, not as the subject drug for pharmacokinetic analysis. |
| popPK | Verma_2024 | irrelevant | 0 | 0 | The paper is an immunology study on HIV vaccine adjuvants in rhesus macaques, not a pharmacokinetic study of QS-21. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tacrolimus, not qs_21. |
| popPK | Wang_2024_2 | irrelevant | 0 | 0 | The paper is a vaccine immunology study using QS-21 as an adjuvant, not a pharmacokinetic study of QS-21 itself. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper is an immunology study on an HBV vaccine where QS-21 is used as an adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The paper is an immunology study on anti-nicotine vaccines where QS-21 is used as an adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | Yu_2024 | irrelevant | 0 | 0 | The paper is an immunology study on malaria vaccine adjuvants where QS-21 is used as an adjuvant, not a drug subject to pharmacokinetic analysis. |
| popPK | Załupska_2026 | irrelevant | 0 | 0 | The paper is a review of vaccine adjuvants and does not report pharmacokinetic parameters for QS-21. |
| popPK | Zhang_1996 | irrelevant | 0 | 0 | The paper is an immunology study using QS-21 as an adjuvant, not a pharmacokinetic study of QS-21. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | The paper is a review on liposomal vaccine delivery and does not contain any pharmacokinetic data for qs_21. |
| popPK | von_2020 | irrelevant | 0 | 0 | The study focuses on the RTS,S/AS01 malaria vaccine and the pharmacokinetics of antimalarial drugs (piperaquine, primaquine), not the pharmacokinetics of QS-21 (which is an adjuvant component of the vaccine). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bqs_21%5D&amp;body=Drug%3A%20qs_21%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_qs_21%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
