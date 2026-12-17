<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Propionibacterium acnes&quot;}]"></div>

# Propionibacterium acnes

- **generic name:** Propionibacterium acnes
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19089](https://go.drugbank.com/drugs/DB19089) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Cutibacterium_acnes">Wikipedia</a></small></p>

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
| 2026-12-15 12:25 | 11:33 | 0/0/0 | 0/0/0 | 0/0/0 | 617,851/15,039 | einfracz / qwen3.8-27b | 16 | 16/0 | 16/0 | 0 |

## Coverage

- **PubMed hits:** 88 matched, 89 returned
- **screened:** 16  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dahal_2017.pdf` | Dahal RH et al., Development of actinobacterial resource…, Journal of cosmetic dermato… (2017) | pd | 4 | [10.1111/jocd.12304](https://doi.org/10.1111/jocd.12304) | [28097821](https://www.ncbi.nlm.nih.gov/pubmed/28097821) | metadata signals extractable PD data (IC50) |
| `Liu_2020.pdf` | Liu H et al., Polymethylated Phloroglucinol Meroterpe…, Chemistry & biodiversity (2020) | pd | 4 | [10.1002/cbdv.202000489](https://doi.org/10.1002/cbdv.202000489) | [32761773](https://www.ncbi.nlm.nih.gov/pubmed/32761773) | metadata signals extractable PD data (IC50) |
| `Mustati_2025.pdf` | Mustati LF et al., Development of transfersomal nanocarrie…, Food science and biotechnol… (2025) | pd | 4 | [10.1007/s10068-025-01933-9](https://doi.org/10.1007/s10068-025-01933-9) | [40918473](https://www.ncbi.nlm.nih.gov/pubmed/40918473) | metadata signals extractable PD data (IC50) |
| `Rattanasena_2012.pdf` | Rattanasena P, Antioxidant and antibacterial activitie…, Pakistan journal of biologi… (2012) | pd | 4 | [10.3923/pjbs.2012.877.882](https://doi.org/10.3923/pjbs.2012.877.882) | [24205757](https://www.ncbi.nlm.nih.gov/pubmed/24205757) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 12:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | An_2019 | irrelevant | 0 | 0 | The paper is a natural product isolation and structural elucidation study where Propionibacterium acnes is used only as a stimulus for an in-vitro cell line assay, not as a drug subject for pharmacokinetic analysis. |
| popPK | Angel_2006 | irrelevant | 0 | 0 | The paper describes a laser treatment study for acne and does not report any pharmacokinetic parameters for Propionibacterium acnes. |
| popPK | Behsaz_2026 | irrelevant | 0 | 0 | The paper describes a computational platform for discovering natural products (specifically an antifungal peptide) and does not contain any pharmacokinetic data for Propionibacterium acnes. |
| popPK | Berthelot_2018 | irrelevant | 0 | 0 | The paper is a mechanistic review of SAPHO syndrome and inflammation, containing no pharmacokinetic data for Propionibacterium acnes. |
| popPK | Bonamonte_2014 | irrelevant | 0 | 0 | The paper is a review of fusidic acid, and Propionibacterium acnes is mentioned only as a target pathogen, not as the subject drug for PK analysis. |
| popPK | Cunliffe_2001 | irrelevant | 0 | 0 | The paper is a clinical review of infantile acne treatment and does not report any pharmacokinetic parameters for Propionibacterium acnes (which is a bacterium, not a drug). |
| popPK | Dahal_2017 | irrelevant | 0 | 0 | The paper is a microbiological study on antibacterial activity against Propionibacterium acnes, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Dahal_2020 | irrelevant | 0 | 0 | The paper is a cosmetic formulation study where Propionibacterium acnes is used only as a target organism for antimicrobial testing, not as a drug subject to pharmacokinetic analysis. |
| popPK | De_2019 | irrelevant | 0 | 0 | The study investigates the antimicrobial and anti-inflammatory properties of a plant extract against the bacterium Cutibacterium acnes, not the pharmacokinetics of the bacterium as a drug. |
| popPK | Ding_2019 | irrelevant | 0 | 0 | The paper is a natural product chemistry study isolating depsidones from a fungus, using Propionibacterium acnes only as a bacterial inducer in an in vitro cell assay, and contains no pharmacokinetic data. |
| popPK | Docherty_2007 | irrelevant | 0 | 0 | The study evaluates the antimicrobial activity of resveratrol on Propionibacterium acnes (a bacterium), not the pharmacokinetics of a drug named propionibacterium_acnes. |
| popPK | Elman_2003 | irrelevant | 0 | 0 | The paper describes a clinical trial for acne phototherapy and does not report any pharmacokinetic parameters for Propionibacterium acnes. |
| popPK | Elman_2004 | irrelevant | 0 | 0 | The paper describes a clinical trial for acne treatment using light and heat energy, not a pharmacokinetic study of Propionibacterium acnes as a drug. |
| popPK | Faggioni_2001 | irrelevant | 0 | 0 | The study focuses on the immunological effects of IL-18BP-Fc in mice, using Propionibacterium acnes only as a pathogen for priming, not as a drug subject to pharmacokinetic analysis. |
| PGx | Fan_2016 | not_relevant | 0 | 0 | The paper investigates antibiotic resistance and genotypes of the bacterium Propionibacterium acnes, not human pharmacogenomics affecting the PK/PD of a drug. |
| popPK | Fanous_1997 | irrelevant | 0 | 0 | The paper is a clinical case report of an infection (endophthalmitis) caused by Propionibacterium acnes, not a pharmacokinetic study of the organism as a drug. |
| popPK | Farooqi_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and characterization of silver nanoparticles and their antimicrobial activity against Propionibacterium acnes, but contains no pharmacokinetic data for the bacterium. |
| popPK | Felmingham_1987 | irrelevant | 0 | 0 | The study is an in-vitro microbiological assay measuring minimum inhibitory concentrations (MICs) of antibiotics against bacteria, not a pharmacokinetic study of Propionibacterium acnes as a drug. |
| popPK | Fernández_2018 | irrelevant | 0 | 0 | The paper studies SIG1459, a drug targeting Propionibacterium acnes, and does not report pharmacokinetic parameters for Propionibacterium acnes itself. |
| popPK | Freitas_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antimicrobial and antioxidant properties of propolis extracts, where Propionibacterium acnes is used as a test organism for MIC determination, not as a drug subject to pharmacokinetic analysis. |
| popPK | Gollnick_2015 | irrelevant | 0 | 0 | The paper is a review of acne pathogenesis and treatment strategies, focusing on Propionibacterium acnes as a pathogenic bacterium rather than a drug, and contains no pharmacokinetic data. |
| popPK | Gomez-Ramirez_2021 | irrelevant | 0 | 0 | The paper is a systematic review of gastric microbiota and H. pylori infection, containing no pharmacokinetic data for Propionibacterium acnes. |
| popPK | Grossman_2012 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of the antibiotic TP-434 against bacteria, not a pharmacokinetic study of Propionibacterium acnes. |
| popPK | Hayes_2002 | irrelevant | 0 | 0 | The study investigates the antimicrobial and cytotoxic properties of lemon myrtle oil in vitro, with Propionibacterium acnes serving only as a test organism for antimicrobial activity, not as a drug subject to pharmacokinetic analysis. |
| popPK | Hörfelt_2007 | irrelevant | 0 | 0 | The study investigates the clinical efficacy of photodynamic therapy for acne and measures bacterial counts, but does not report pharmacokinetic parameters for Propionibacterium acnes (which is a bacterium, not a drug). |
| popPK | Ikeda_1976 | irrelevant | 0 | 0 | The study investigates the immunological effects (macrophage activation and anti-tumor activity) of Propionibacterium acnes in mice, not its pharmacokinetic disposition parameters. |
| popPK | Jantarat_2018 | irrelevant | 0 | 0 | The paper is a formulation and in-vitro antimicrobial study of a herbal gel, not a pharmacokinetic study of the drug propionibacterium_acnes (which is a bacterium, not a drug). |
| popPK | Jauréguiberry_2005 | irrelevant | 0 | 0 | The paper is a clinical retrospective study of leptospirosis patients and does not contain any pharmacokinetic data for propionibacterium_acnes. |
| popPK | Kang_2023 | irrelevant | 0 | 0 | The paper investigates the antibacterial activity of seaweed peptides against Propionibacterium acnes, not the pharmacokinetics of the bacterium itself. |
| popPK | Kobayashi_1998 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of E5531 in mice, using Propionibacterium acnes only as a priming agent for a toxicity model, and contains no pharmacokinetic parameters for Propionibacterium acnes. |
| popPK | Krahenbuhl_1982 | irrelevant | 0 | 0 | The paper is an immunological study on the effect of P. acnes on M. leprae infection in mice, not a pharmacokinetic study of P. acnes as a drug. |
| popPK | Layton_2001 | irrelevant | 0 | 0 | The paper is a clinical review of acne management and discusses Propionibacterium acnes as a pathogen, not as a drug subject to pharmacokinetic analysis. |
| popPK | LeBlanc_2009 | irrelevant | 0 | 0 | The paper is a review of endometritis in mares and mentions Propionibacterium acnes only as a source for immunomodulators, not as a subject drug for pharmacokinetic analysis. |
| popPK | Le_2011 | irrelevant | 0 | 0 | The paper discusses sugar metabolism and virulence in enterobacteria (E. coli) and does not contain any pharmacokinetic data for Propionibacterium acnes. |
| popPK | Lee_2009 | irrelevant | 0 | 0 | The study investigates the in vitro anti-adhesive activity of green tea extract against Propionibacterium acnes, not the pharmacokinetics of the bacterium itself. |
| popPK | Lewis_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Ro 32-3555, while Propionibacterium acnes is used only as an agent to induce arthritis in the animal model. |
| popPK | Leyden_2011 | irrelevant | 0 | 0 | The paper is a review of tetracycline antibiotics used to treat acne, where Propionibacterium acnes is the pathogen/target, not the subject drug. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study is a pharmacodynamic/pathological imaging study of an acne model in mice, not a pharmacokinetic study of Propionibacterium acnes as a drug. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The paper reports antibacterial activity (MIC) of a plant compound against Propionibacterium acnes, not the pharmacokinetics of the drug propionibacterium_acnes. |
| popPK | Mapunya_2011 | irrelevant | 0 | 0 | The paper investigates the antibacterial activity of plant extracts against Propionibacterium acnes, not the pharmacokinetics of the bacterium itself. |
| popPK | Matsumoto_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of polyphenols in the traditional medicine Jumihaidokuto, using Propionibacterium acnes only as an inducer of dermatitis, not as the subject drug. |
| PGx | Mizuno_2017 | not_relevant | 0 | 0 | The paper investigates the mechanism by which Propionibacterium acnes induces sebum secretion via ABCB1 activation, but it does not report a pharmacogenomic effect (gene variant) on the PK or PD of a drug. |
| popPK | Mustati_2025 | irrelevant | 0 | 0 | The study evaluates the antibacterial activity of a nanocarrier against Propionibacterium acnes (MIC values) but does not report pharmacokinetic parameters for the bacterium itself. |
| popPK | Nakatsuji_2009 | irrelevant | 0 | 0 | The paper studies the antimicrobial properties of lauric acid against the bacterium Propionibacterium acnes, not the pharmacokinetics of a drug named propionibacterium_acnes. |
| popPK | Nelson_2016 | irrelevant | 0 | 0 | The paper is an in-vitro study screening plant extracts for antibacterial activity against Propionibacterium acnes, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Ochsendorf_2006 | irrelevant | 0 | 0 | The paper is a review of antibiotic therapy for acne where Propionibacterium acnes is the target pathogen, not the subject drug for pharmacokinetic analysis. |
| popPK | Ochsendorf_2010 | irrelevant | 0 | 0 | The paper is a review of antibiotic treatments for acne where Propionibacterium acnes is the target pathogen, not the subject drug for pharmacokinetic analysis. |
| popPK | Olivera_1992 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of SK&F 105809 in a mouse model where Propionibacterium acnes is used as a sensitizer, not as the subject drug for PK analysis. |
| popPK | Ono_2017 | irrelevant | 0 | 0 | The study evaluates the effect of levofloxacin on bacterial flora and MICs, not the pharmacokinetics of propionibacterium_acnes. |
| popPK | Panangala_1986 | irrelevant | 0 | 0 | The study is an immunology experiment in guinea pigs using P. acnes as an immunomodulator, not a pharmacokinetic study of the drug. |
| popPK | Patil_2012 | irrelevant | 0 | 0 | The study investigates the inhibition of Propionibacterium acnes lipase by plant extracts (in vitro microbiology/pharmacology), not the pharmacokinetics of a drug. |
| popPK | Potduang_2006 | irrelevant | 0 | 0 | The paper reports in-vitro antimicrobial activity (MIC) of a plant extract against Propionibacterium acnes, not pharmacokinetic parameters for the bacterium as a drug. |
| popPK | Pothitirat_2010 | irrelevant | 0 | 0 | The study investigates the antimicrobial activity of mangosteen extracts against Propionibacterium acnes, not the pharmacokinetics of the bacterium itself. |
| popPK | Priyanka_2026 | irrelevant | 0 | 0 | The paper is a review of the phytochemical and antimicrobial properties of the neem plant (Azadirachta indica) and contains no pharmacokinetic data for Propionibacterium acnes. |
| popPK | Rattanasena_2012 | irrelevant | 0 | 0 | The study evaluates the antibacterial activity of plant extracts against Propionibacterium acnes, not the pharmacokinetics of the bacterium as a drug. |
| PGx | Ross_2003 | not_relevant | 0 | 0 | The paper reports on antibiotic resistance in Propionibacterium acnes (a bacterium), not pharmacogenomic effects on the PK/PD of a drug in humans. |
| popPK | Sathishkumar_2016 | irrelevant | 0 | 0 | The study is an in-vitro antimicrobial efficacy assessment of silver nanoparticles against Propionibacterium acnes, not a pharmacokinetic study of the bacterium as a drug. |
| PGx | Schmedes_2018 | not_relevant | 0 | 0 | The paper focuses on forensic identification using skin microbiome markers and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of any drug. |
| popPK | Shamban_2008 | irrelevant | 0 | 0 | The paper is a clinical study on acne treatment using light therapy, not a pharmacokinetic study of Propionibacterium acnes. |
| popPK | Sharma_2021 | irrelevant | 0 | 0 | The study focuses on the formulation and pharmacodynamic efficacy of isotretinoin and clindamycin for acne, using Propionibacterium acnes only as a bacterial target for antimicrobial testing, not as a drug subject to pharmacokinetic analysis. |
| popPK | Shin_1992 | irrelevant | 0 | 0 | The study uses Propionibacterium acnes as an immunological agent to induce cholestasis in guinea pigs, not as a drug subject to pharmacokinetic analysis. |
| popPK | Siam_2026 | irrelevant | 0 | 0 | The paper is a review of the medicinal plant Lannea coromandelica and does not report pharmacokinetic parameters for the drug propionibacterium_acnes. |
| popPK | Singh_2026 | irrelevant | 0 | 0 | The study focuses on the formulation and efficacy of tazarotene for acne, using Propionibacterium acnes only as a pathogen in an animal model, not as the subject drug for pharmacokinetic analysis. |
| popPK | Stone_2023 | irrelevant | 0 | 0 | The paper is a clinical study on surgical treatment of shoulder infections and does not report pharmacokinetic parameters for propionibacterium_acnes. |
| popPK | Taniguchi_2015 | irrelevant | 0 | 0 | The paper describes the antimicrobial activity of a peptide against Propionibacterium acnes, not the pharmacokinetics of the bacterium itself. |
| popPK | Taniguchi_2016 | irrelevant | 0 | 0 | The paper investigates the antimicrobial and endotoxin-neutralizing activity of a peptide (AmyI-1-18) against Propionibacterium acnes, not the pharmacokinetics of Propionibacterium acnes itself. |
| popPK | Taniguchi_2017 | irrelevant | 0 | 0 | The paper studies antimicrobial peptides from soybean proteins and their activity against bacteria, not the pharmacokinetics of Propionibacterium acnes. |
| popPK | Torok_2013 | irrelevant | 0 | 0 | The paper discusses minocycline pharmacokinetics and efficacy in acne, where Propionibacterium acnes is the target pathogen, not the subject drug. |
| popPK | Tsai_2015 | irrelevant | 0 | 0 | The study investigates the anti-inflammatory effects of flavones on Propionibacterium acnes-induced inflammation, not the pharmacokinetics of Propionibacterium acnes itself. |
| popPK | Underdahl_2000 | irrelevant | 0 | 0 | The paper is a clinical case series regarding Propionibacterium acnes as a pathogen causing keratitis, not a pharmacokinetic study of the drug propionibacterium_acnes. |
| popPK | Vowels_1995 | irrelevant | 0 | 0 | The study investigates the immunological mechanism of cytokine induction by Propionibacterium acnes in vitro, not the pharmacokinetics of the drug. |
| popPK | Wali_2026 | irrelevant | 0 | 0 | The paper is a review of the gut microbiome's role in breast cancer and mentions Propionibacterium acnes only as a microbial taxus associated with inflammation, not as a drug subject to pharmacokinetic analysis. |
| popPK | Weber_2019 | irrelevant | 0 | 0 | The study investigates the antimicrobial and antioxidant effects of a hop extract on Propionibacterium acnes (a bacterium), not the pharmacokinetics of a drug named propionibacterium_acnes. |
| popPK | Werner_2017 | irrelevant | 0 | 0 | The paper is an immunological study on granuloma formation in mice using Propionibacterium acnes as a pathogen, not a pharmacokinetic study of the drug. |
| popPK | Yang_2011 | irrelevant | 0 | 0 | The paper studies the immune clearance of the bacterium Propionibacterium acnes by host cells, not the pharmacokinetics of a drug named propionibacterium_acnes. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The paper is a phytochemical and pharmacological study of plant compounds (e.g., cinnamtannin B1) with anti-inflammatory and anti-bacterial activity against *Propionibacterium acnes*, not a pharmacokinetic study of the bacterium itself. |
| popPK | Yoon_2020 | irrelevant | 0 | 0 | The paper is an in-vitro antimicrobial study where Propionibacterium acnes is a test organism, not a drug subject to pharmacokinetic analysis. |
| popPK | Zimmermann_2019 | irrelevant | 0 | 0 | The paper is a review of the role of the bacterium Cutibacterium acnes (formerly Propionibacterium acnes) in auto-inflammatory bone disorders, not a pharmacokinetic study of a drug. |
| popPK | Zu_2010 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antibacterial activity of essential oils against Propionibacterium acnes, not a pharmacokinetic study of the bacterium as a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpropionibacterium_acnes%5D&amp;body=Drug%3A%20propionibacterium_acnes%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_propionibacterium_acnes%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
