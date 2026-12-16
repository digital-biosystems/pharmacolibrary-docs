<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Ad5-nCoV&quot;}]"></div>

# Ad5-nCoV

- **generic name:** Ad5-nCoV
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15655](https://go.drugbank.com/drugs/DB15655) · **PubChem:** none

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 06:26 | 9:26 | 0/0/0 | 0/0/0 | 0/0/0 | 258,746/11,953 | einfracz / qwen3.8-27b | 9 | 1/8 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 88 matched, 74 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Alemany_2000.pdf` | Alemany R et al., Blood clearance rates of adenovirus typ…, The Journal of general viro… (2000) | popPK | 8 | [10.1099/0022-1317-81-11-2605](https://doi.org/10.1099/0022-1317-81-11-2605) | [11038370](https://pubmed.ncbi.nlm.nih.gov/11038370) | The study reports quantitative clearance parameters (half-life &lt; 2 min) for the specific subject (Ad5) in mice, but the evidence only provides a qualitative bound rather than precise numeric values for CL or V. |

<sub>queue written 2026-12-13 06:26 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ackerman_2018 | irrelevant | 0 | 0 | The paper reports on immune correlates of protection (antibody mechanisms) against SIV in nonhuman primates and does not contain any pharmacokinetic parameter estimates (CL, V, Q, etc.) for ad5_ncov. |
| popPK | Alemany_2000 | relevant | 8 | 2 | The study reports quantitative clearance parameters (half-life &lt; 2 min) for the specific subject (Ad5) in mice, but the evidence only provides a qualitative bound rather than precise numeric values for CL or V. |
| popPK | Anghelina_2016 | irrelevant | 0 | 0 | This is an immunology study in mice examining the role of cGAS/STING in antiviral immune responses to an adenovirus vector, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Barton_2003 | irrelevant | 0 | 0 | The paper focuses on gene expression imaging (hNIS) and adenoviral vector biodistribution in dogs, not the pharmacokinetic parameters of ad5_ncov. |
| popPK | Bhoopathi_2024 | irrelevant | 0 | 0 | The paper discusses a different adenovirus construct (CTV, Ad5-based) for brain cancer therapy and does not report PK parameters for ad5_ncov. |
| popPK | Bortolanza_2009 | irrelevant | 0 | 0 | The paper is an immunology/oncology study in hamsters regarding adenovirus persistence and does not report quantitative PK parameters for the specific drug ad5_ncov. |
| popPK | Buge_1999 | irrelevant | 0 | 0 | The study is an immunology/vaccine efficacy trial in macaques focused on immune responses to SIV, not a pharmacokinetic study reporting disposition parameters for the vector or drug. |
| popPK | Cahn_2025 | irrelevant | 0 | 0 | The paper reports immunogenicity and safety data for the Ad5-nCoV vaccine, containing no pharmacokinetic parameters such as clearance or volume. |
| popPK | Chew_2024 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers) and vaccine efficacy, but contains no pharmacokinetic parameters (clearance, volume, half-life) for Ad5-nCoV. |
| popPK | Chi_2022 | irrelevant | 0 | 0 | The paper describes a MERS-CoV vaccine study in mice, camels, and alpacas and does not report any pharmacokinetic parameters for ad5_ncov. |
| popPK | De_2020 | irrelevant | 0 | 0 | The paper is a case report on transient pigmentary lines and anophthalmia in a newborn and contains no pharmacokinetic data for ad5_ncov. |
| popPK | Di_2009 | irrelevant | 0 | 0 | The paper investigates the biological mechanisms of liver sequestration for adenovirus vectors, not the quantitative population pharmacokinetic parameters (CL, V, etc.) of the specific drug ad5_ncov. |
| popPK | Dong_2025 | irrelevant | 0 | 0 | The paper focuses on the molecular structure and immunogenicity of the vaccine using cryo-ET and microscopy, containing no pharmacokinetic data or disposition parameters. |
| popPK | Elkon_1997 | irrelevant | 0 | 0 | The paper investigates the immunological mechanism of adenoviral vector clearance in mice (specifically the role of TNF-alpha) and does not report quantitative population-pharmacokinetic parameters for the drug ad5_ncov. |
| popPK | Gordon_1998 | irrelevant | 0 | 0 | The paper studies the effect of NSAIDs on adenoviral replication, not the pharmacokinetics of the drug ad5_ncov. |
| popPK | Hao_2020 | irrelevant | 0 | 0 | The paper describes the efficacy of an adenovirus-based immunotherapy (rAd5) for tuberculosis and does not report pharmacokinetic parameters for the drug ad5_ncov. |
| popPK | He_2025 | irrelevant | 0 | 0 | The paper investigates immunodominant CTL epitopes and T-cell responses in vaccinees, not the pharmacokinetics of ad5_ncov. |
| PGx | He_2025 | not_relevant | 2 | 3 | The paper focuses on T-cell immune response (immunology) rather than classic pharmacokinetics or pharmacodynamic parameters like exposure (AUC/Cmax). |
| popPK | Huang_2023 | irrelevant | 0 | 0 | The study reports on immunogenicity (neutralizing antibody titers) and safety, containing no pharmacokinetic parameters for Ad5-nCoV. |
| popPK | Iwanaga_2022 | irrelevant | 0 | 0 | The study focuses on an ACE2-IgG1 fusion protein, not the drug ad5_ncov, and reports antiviral activity rather than specific PK parameters for ad5_ncov. |
| popPK | Jadhav_2026 | irrelevant | 0 | 0 | This is a review article discussing oncolytic viruses in cancer therapy and does not report quantitative pharmacokinetic parameters for ad5_ncov. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The study analyzes viral clearance kinetics of SARS-CoV-2 in vaccinated patients, not the pharmacokinetic disposition parameters of the vaccine candidate Ad5-nCoV. |
| popPK | Kanerva_2002 | irrelevant | 1 | 0 | The study focuses on gene transfer efficacy and biodistribution of adenoviral vectors in mice rather than population pharmacokinetic modeling, and it does not study the drug ad5_ncov. |
| popPK | Khare_2013 | irrelevant | 0 | 0 | The paper investigates the immunological mechanisms of adenovirus clearance and transduction efficiency in mice, not the pharmacokinetic parameters (CL, V, ka) of the drug ad5_ncov. |
| popPK | Konz_2005 | irrelevant | 0 | 0 | The paper discusses the clearance of host cell DNA during the purification process of recombinant Ad5, not the pharmacokinetic parameters (e.g., drug clearance, volume of distribution) of the viral vector in a biological subject. |
| popPK | Kramp_1982 | irrelevant | 0 | 0 | no_text gate: only 72 chars of text extracted (&lt; 400) |
| popPK | Liu_2011 | irrelevant | 0 | 0 | The paper studies a different adenoviral vector (Ad5F11.wnt-E1A-hIL24) for cancer therapy, not the pharmacokinetics of the ad5_ncov vaccine. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The study focuses on immunology and virology in mouse models using adenoviral vectors as tools to sensitize mice to coronavirus infection, with no pharmacokinetic analysis of Ad5-NCOV. |
| popPK | Lu_2022 | irrelevant | 0 | 0 | The study is an immunological assessment of antibody and T-cell responses to Ad5-nCoV, not a pharmacokinetic study of the drug vector's disposition. |
| popPK | Maisonnasse_2021 | irrelevant | 0 | 0 | The study investigates the antiviral efficacy of the monoclonal antibody COVA1-18 in animal models, not the pharmacokinetics of the drug ad5_ncov. |
| popPK | Melo-Cardenas_2012 | irrelevant | 0 | 0 | The study concerns the biodistribution of Ad-ISF35, not the pharmacokinetics of ad5_ncov. |
| popPK | Miao_2016 | irrelevant | 0 | 0 | This is an immunology study focused on immune response suppression and transgene expression, not a pharmacokinetic study, and it reports no disposition parameters (CL, V, etc.). |
| popPK | Morse_2013 | irrelevant | 0 | 0 | The study focuses on the immunological efficacy and safety of an Ad5-based cancer vaccine, reporting no pharmacokinetic parameters such as clearance or volume of distribution. |
| popPK | Namila_2025 | irrelevant | 0 | 0 | The paper discusses virus filtration for AAV gene therapy manufacturing and uses Adenovirus type 5 (Adv-5) as a spiking virus for clearance testing, not as the subject drug for pharmacokinetic analysis. |
| popPK | Nestola_2014 | irrelevant | 0 | 0 | The paper describes a purification method for Adenovirus serotype 5 (Ad5), not the pharmacokinetics of the vaccine candidate ad5_ncov. |
| popPK | Nestola_2015 | irrelevant | 0 | 0 | The paper describes purification strategies for virus vectors and does not contain any pharmacokinetic data or parameters. |
| popPK | Oberg_2010 | irrelevant | 0 | 0 | The paper studies oncolytic adenoviral mutants in cancer models, not the pharmacokinetic parameters of ad5_ncov. |
| popPK | Page_2007 | irrelevant | 0 | 0 | The study investigates biodistribution and toxicity of a different adenovirus (Ad5-delta24-RGD) in cotton rats and does not report population pharmacokinetic parameters for ad5_ncov. |
| popPK | Pahl_2012 | irrelevant | 0 | 0 | The paper is an in-vitro immunological study on adenovirus serotypes and NK cell activation, containing no pharmacokinetic parameters. |
| popPK | Poller_1996 | irrelevant | 0 | 0 | The paper describes gene therapy and transgene expression stability (Factor IX) in mice, not the pharmacokinetic disposition of ad5_ncov. |
| popPK | Praetorius_2007 | irrelevant | 1 | 0 | The study is in mice (not humans) and focuses on qualitative distribution/dynamics of an Ad5 vector rather than reporting quantitative PK parameters (CL, V, etc.) for the ad5_ncov drug specifically. |
| popPK | Qiu_2023 | irrelevant | 0 | 0 | The paper is an immunological study of immune responses and viral clearance following vaccination, containing no pharmacokinetic parameter estimation or quantitative disposition data. |
| PGx | Qiu_2023 | not_relevant | 0 | 0 | The paper describes the clinical efficacy of Ad5-nCoV vaccine in clearing persistent SARS-CoV-2 infection in a patient cohort, but does not report any pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Rice_2015 | irrelevant | 0 | 0 | The paper is an immunology study using an adenovirus vaccine (Ad5-E6/E7) for HPV in mice and does not report pharmacokinetic parameters for the drug ad5_ncov. |
| popPK | Romanowski_2001 | irrelevant | 0 | 0 | The study investigates viral shedding and immune clearance of Ad5 in rabbits, not the pharmacokinetic parameters (CL, V, etc.) of the drug ad5_ncov. |
| popPK | Romanowski_2002 | irrelevant | 0 | 0 | The study focuses on adenovirus type 5 (Ad5) replication in rabbits, not the pharmacokinetics of the drug ad5_ncov. |
| popPK | Routes_1993 | irrelevant | 0 | 0 | The paper describes an in vitro mechanistic study of Adenovirus 5 gene expression and immune response, not the pharmacokinetics of the specific vaccine ad5_ncov. |
| popPK | Schlink_2016 | irrelevant | 0 | 0 | The study focuses on immunology and disease mitigation in pigs using an adenoviral vector (Ad5-G-CSF) and contains no pharmacokinetic data for ad5_ncov. |
| popPK | Schmid_2018 | irrelevant | 0 | 0 | The paper describes the engineering of a viral vector (shielded adenovirus) and its biological effects (tumor specificity, liver clearance reduction) but does not report quantitative pharmacokinetic parameters (CL, V, etc.) for the drug ad5_ncov. |
| popPK | Schultz_2025 | irrelevant | 0 | 0 | The study focuses on immunogenicity and immune responses in mice and hamsters, not the pharmacokinetic parameters of ad5_ncov. |
| popPK | Schurmans_2001 | irrelevant | 0 | 0 | The paper is an immunology study on tumor rejection in mice using Ad5-transformed cells and does not report any pharmacokinetic parameters for ad5_ncov. |
| popPK | Shen_2026 | irrelevant | 1 | 8 | This paper models the waning kinetics of neutralizing antibody titers (immunogenicity) rather than the pharmacokinetic disposition parameters (CL, V, Q, ka) of the Ad5-nCoV vaccine vector. |
| PGx | Shen_2026 | not_relevant | 0 | 0 | The paper models antibody waning kinetics in a general population but does not report pharmacogenomic effects, specifically how specific gene variants/genotypes affect PK or PD parameters. |
| popPK | Simayi_2024 | irrelevant | 0 | 0 | The paper investigates immunological responses (T cells, B cells, neutralizing antibodies) to vaccination and infection, not pharmacokinetic disposition parameters like clearance or volume for Ad5-nCoV. |
| popPK | Stevenson_2007 | irrelevant | 0 | 0 | The paper focuses on the targeting and biodistribution of a polymer-modified adenovirus vector in mice, not the population pharmacokinetic parameters (CL, V, ka) of the drug ad5_ncov. |
| popPK | Sun_2020 | irrelevant | 0 | 0 | The paper describes a pathogenesis model for SARS-CoV-2 using Ad5-hACE2, but does not report pharmacokinetic parameters for the drug ad5_ncov. |
| popPK | Tang_2023 | irrelevant | 0 | 0 | The paper is an immunogenicity and safety trial for an adenoviral vector vaccine, containing no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Uusi-Kerttula_2015 | irrelevant | 0 | 0 | The paper is a review of oncolytic adenovirus vector design and does not report quantitative pharmacokinetic parameters for the specific drug ad5_ncov. |
| popPK | Wang_2003 | irrelevant | 0 | 0 | This study is a mechanistic tumor biology model focusing on immune response and gene manipulation in mice, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, ka) for the specific drug ad5_ncov. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper is an immunogenicity study reporting neutralizing antibody titers, not pharmacokinetic parameters. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper is a study of a drug delivery mechanism for an oncolytic adenovirus in a mouse tumor model and does not report quantitative population pharmacokinetic parameters (CL, V, ka) for ad5_ncov. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper describes an oncolytic adenovirus armed with cGAS for cancer therapy, not a population pharmacokinetic study of the drug ad5_ncov. |
| popPK | Weijzen_2001 | irrelevant | 0 | 0 | The paper is about peptide pharmacokinetics in mice (Ad5 E1A and HPV16 E7 peptides), not the drug ad5_ncov. |
| popPK | Wesley_2006 | irrelevant | 0 | 0 | The paper describes an immunological efficacy study in piglets focusing on immune response and viral clearance, with no pharmacokinetic data for ad5_ncov. |
| popPK | Wienen_2023 | irrelevant | 0 | 0 | The paper discusses oncolytic adenoviral vectors (HAdV-5) for cancer therapy, not the drug ad5_ncov (Sputnik V vaccine). |
| popPK | Wu_2018 | irrelevant | 0 | 0 | The study evaluates a different recombinant adenovirus vaccine (HPV16 E6E7-Ad5), not ad5_ncov, and does not report quantitative PK parameters for the target drug. |
| popPK | Yeh_1996 | irrelevant | 0 | 0 | The paper describes the construction of a cell line for adenovirus vector production (E1/E4 transcomplementation) and does not report pharmacokinetic parameters for ad5_ncov. |
| popPK | Ying_2009 | irrelevant | 0 | 0 | The study investigates INGN 007 (Ad5-based oncolytic vector) in Syrian hamsters and mice, not the drug ad5_ncov, and lacks specific quantitative PK parameters (CL, V) for ad5_ncov. |
| popPK | Zhang_2012 | irrelevant | 1 | 0 | The paper describes the design and efficacy of an oncolytic adenovirus 6 (Ad6miR) in a mouse model, not the pharmacokinetics of the specific drug ad5_ncov, and no quantitative PK parameters for ad5_ncov are reported. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper reports immunogenicity (antibody titers) and safety data for the Ad5-nCoV vaccine, but contains no pharmacokinetic parameters such as clearance, volume of distribution, or compartmental models. |
| popPK | Zisman_1997 | irrelevant | 0 | 0 | The study is an immunological investigation of cytokine effects in mice, not a pharmacokinetic study of ad5_ncov. |
| popPK | Zsengeller_1995 | irrelevant | 0 | 0 | The paper reports gene expression (luciferase activity) and immunological responses to a gene therapy vector, not quantitative pharmacokinetic disposition parameters (CL, V, t1/2) for ad5_ncov. |
| popPK | ter_2006 | irrelevant | 0 | 0 | The study focuses on the intratumoral distribution (volume of distribution in mm^3) and imaging of an adenoviral vector in a xenograft model, not on the population pharmacokinetic parameters (CL, V, Q, ka) of the drug ad5_ncov. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bad5_ncov%5D&amp;body=Drug%3A%20ad5_ncov%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ad5_ncov%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
