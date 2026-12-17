<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Listeria monocytogenes&quot;}]"></div>

# Listeria monocytogenes

- **generic name:** Listeria monocytogenes
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17324](https://go.drugbank.com/drugs/DB17324) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Listeria_monocytogenes">Wikipedia</a></small></p>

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
| 2026-12-15 00:12 | 51:03 | 0/0/0 | 0/0/0 | 0/0/0 | 1,989,831/50,548 | einfracz / qwen3.8-27b | 69 | 44/24 | 69/0 | 0 |

## Coverage

- **PubMed hits:** 868 matched, 279 returned
- **screened:** 66  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_17 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Khalaf_2024.pdf` | Khalaf MM et al., Fabrication of smart nanogel based on c…, Food chemistry (2024) | pd | 5 | [10.1016/j.foodchem.2024.140719](https://doi.org/10.1016/j.foodchem.2024.140719) | [39146677](https://www.ncbi.nlm.nih.gov/pubmed/39146677) | metadata signals extractable PD data (EC50) |
| `Lemaire_2009.pdf` | Lemaire S et al., Cellular accumulation and pharmacodynam…, Antimicrobial agents and ch… (2009) | pd | 5 | [10.1128/AAC.00203-09](https://doi.org/10.1128/AAC.00203-09) | [19564365](https://www.ncbi.nlm.nih.gov/pubmed/19564365) | metadata signals extractable PD data (Emax) |
| `Mehrian_2014.pdf` | Mehrian M et al., Modeling of tumor growth in dendritic c…, Computational biology and c… (2014) | pd | 5 | [10.1016/j.compbiolchem.2013.09.007](https://doi.org/10.1016/j.compbiolchem.2013.09.007) | [24291489](https://www.ncbi.nlm.nih.gov/pubmed/24291489) | metadata signals extractable PD data (Exposure-response) |
| `Al-Zoreky_2019.pdf` | Al-Zoreky NS et al., In vitro and in situ inhibition of some…, International journal of fo… (2019) | pd | 4 | [10.1016/j.ijfoodmicro.2019.03.018](https://doi.org/10.1016/j.ijfoodmicro.2019.03.018) | [30978578](https://www.ncbi.nlm.nih.gov/pubmed/30978578) | metadata signals extractable PD data (IC50) |
| `Bittencourt_2019.pdf` | Bittencourt GM et al., Application of Green Technology for the…, Journal of food science (2019) | pd | 4 | [10.1111/1750-3841.14584](https://doi.org/10.1111/1750-3841.14584) | [31116886](https://www.ncbi.nlm.nih.gov/pubmed/31116886) | metadata signals extractable PD data (EC50) |
| `Calderón-Martínez_2024.pdf` | Calderón-Martínez P et al., Antioxidant and Antibacterial Propertie…, Chemistry & biodiversity (2024) | pd | 4 | [10.1002/cbdv.202401355](https://doi.org/10.1002/cbdv.202401355) | [39099184](https://www.ncbi.nlm.nih.gov/pubmed/39099184) | metadata signals extractable PD data (EC50) |
| `Ed-Dra_2020.pdf` | Ed-Dra A et al., Chemical composition, antioxidant capac…, Microbial pathogenesis (2020) | pd | 4 | [10.1016/j.micpath.2020.104510](https://doi.org/10.1016/j.micpath.2020.104510) | [32956790](https://www.ncbi.nlm.nih.gov/pubmed/32956790) | metadata signals extractable PD data (IC50) |
| `Fanjaoui_2026.pdf` | Fanjaoui N et al., Essential oils Composition, Antimicrobi…, Brazilian journal of biolog… (2026) | pd | 4 | [10.1590/1519-6984.298139](https://doi.org/10.1590/1519-6984.298139) | [41670124](https://www.ncbi.nlm.nih.gov/pubmed/41670124) | metadata signals extractable PD data (IC50) |
| `Felhi_2016.pdf` | Felhi S et al., Nutritional constituents, phytochemical…, Food science and biotechnol… (2016) | pd | 4 | [10.1007/s10068-016-0238-9](https://doi.org/10.1007/s10068-016-0238-9) | [30263442](https://www.ncbi.nlm.nih.gov/pubmed/30263442) | metadata signals extractable PD data (IC50) |
| `Ghasemi_2016.pdf` | Ghasemi Pirbalouti A et al., Chemical composition, antioxidant and a…, Pharmaceutical biology (2016) | pd | 4 | [10.3109/13880209.2016.1162816](https://doi.org/10.3109/13880209.2016.1162816) | [27102982](https://www.ncbi.nlm.nih.gov/pubmed/27102982) | metadata signals extractable PD data (IC50) |
| `Greenberg_1996.pdf` | Greenberg JW et al., Influence of lipoteichoic acid structur…, Infection and immunity (1996) | pd | 4 | [10.1128/iai.64.8.3318-3325.1996](https://doi.org/10.1128/iai.64.8.3318-3325.1996) | [8757870](https://www.ncbi.nlm.nih.gov/pubmed/8757870) | metadata signals extractable PD data (IC50) |
| `Khatua_2022.pdf` | Khatua S et al., Exploring the Chemical Composition and…, International journal of me… (2022) | pd | 4 | [10.1615/IntJMedMushrooms.2022043758](https://doi.org/10.1615/IntJMedMushrooms.2022043758) | [35695590](https://www.ncbi.nlm.nih.gov/pubmed/35695590) | metadata signals extractable PD data (EC50) |
| `Luo_2016.pdf` | Luo J et al., Antioxidant, Antibacterial, and Antipro…, Journal of food science (2016) | pd | 4 | [10.1111/1750-3841.13353](https://doi.org/10.1111/1750-3841.13353) | [27272442](https://www.ncbi.nlm.nih.gov/pubmed/27272442) | metadata signals extractable PD data (EC50) |
| `Murthy_2014.pdf` | Murthy PS et al., Fermentative recovery of lipids and pro…, Journal of food science and… (2014) | pd | 4 | [10.1007/s13197-012-0730-z](https://doi.org/10.1007/s13197-012-0730-z) | [25190843](https://www.ncbi.nlm.nih.gov/pubmed/25190843) | metadata signals extractable PD data (EC50) |
| `Nakamura_2013.pdf` | Nakamura H et al., Biofilm formation and resistance to ben…, Journal of food protection (2013) | pd | 4 | [10.4315/0362-028X.JFP-12-225](https://doi.org/10.4315/0362-028X.JFP-12-225) | [23834792](https://www.ncbi.nlm.nih.gov/pubmed/23834792) | metadata signals extractable PD data (EC50) |
| `Nwabor_2019.pdf` | Nwabor OF et al., Antioxidant Properties and Antibacteria…, Foodborne pathogens and dis… (2019) | pd | 4 | [10.1089/fpd.2019.2620](https://doi.org/10.1089/fpd.2019.2620) | [30998111](https://www.ncbi.nlm.nih.gov/pubmed/30998111) | metadata signals extractable PD data (IC50) |
| `Petropoulos_2017.pdf` | Petropoulos S et al., The chemical composition, nutritional v…, Food & function (2017) | pd | 4 | [10.1039/c7fo01446e](https://doi.org/10.1039/c7fo01446e) | [29165457](https://www.ncbi.nlm.nih.gov/pubmed/29165457) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 00:08 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdallah_2026 | irrelevant | 0 | 0 | The paper is a review of biogenic nanoparticles for antimicrobial resistance and does not report pharmacokinetic parameters for Listeria monocytogenes. |
| popPK | Ameur_2026 | irrelevant | 0 | 0 | The study investigates the antibacterial activity of an essential oil against Listeria monocytogenes, not the pharmacokinetics of Listeria monocytogenes as a drug. |
| popPK | Antonini_2002 | irrelevant | 0 | 0 | The study is a toxicology/infection model examining the effect of fly ash on bacterial clearance and lung injury, not a pharmacokinetic study of the drug listeria_monocytogenes. |
| popPK | Antonini_2004 | irrelevant | 0 | 0 | The study is an immunological/toxicology investigation of welding fume effects on lung defense against Listeria infection, not a pharmacokinetic study of the bacterium. |
| popPK | Antonini_2007 | irrelevant | 0 | 0 | The study investigates the effect of welding fume on lung defense against Listeria monocytogenes infection, not the pharmacokinetics of the bacterium. |
| popPK | Antunes_2024 | irrelevant | 0 | 0 | The paper is an in-vitro study on antimicrobial resistance evolution in Pseudomonas aeruginosa, not a pharmacokinetic study of Listeria monocytogenes. |
| popPK | Appelberg_1990 | irrelevant | 0 | 0 | The paper is an immunological study on Mycobacterium avium infection in mice, where Listeria monocytogenes is only used as a probe for non-specific resistance, not as a subject for pharmacokinetic analysis. |
| popPK | Araldi_2017 | irrelevant | 0 | 0 | The paper studies the immunological effects of lanosterol on macrophages and Listeria monocytogenes infection, not the pharmacokinetics of Listeria monocytogenes as a drug. |
| popPK | Armstrong_1993 | irrelevant | 0 | 0 | The study investigates the mechanism of cytochrome P450 modulation in mice during Listeria infection, not the pharmacokinetic parameters of Listeria monocytogenes as a drug. |
| popPK | Assaggaf_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study of the chemical composition and antimicrobial activity of Salvia officinalis essential oils, not a pharmacokinetic study of Listeria monocytogenes. |
| popPK | Aćimović_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antimicrobial activity of plant essential oils against Listeria monocytogenes, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Basak_2024 | irrelevant | 0 | 0 | The paper is a myco-chemical and pharmacological study of a mushroom extract where Listeria monocytogenes is used only as a test organism for antimicrobial activity, not as the subject of a pharmacokinetic study. |
| popPK | Belles_1999 | irrelevant | 0 | 0 | The paper is an immunological study on heat shock protein expression in mice infected with Listeria monocytogenes, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Besançon_2025 | irrelevant | 0 | 0 | The paper describes an in vitro mechanistic study of liposomal nanotraps neutralizing Listeria toxins, not a pharmacokinetic study of the bacterium itself. |
| popPK | Biju_2026 | irrelevant | 0 | 0 | The paper is a review on bacterial endophytic metabolites and does not contain pharmacokinetic data for Listeria monocytogenes. |
| popPK | Bittencourt_2019 | irrelevant | 0 | 0 | no_text gate: only 199 chars of text extracted (&lt; 400) |
| popPK | Bleavins_1991 | irrelevant | 0 | 0 | The study investigates the immunological effects of the drug CI-949 on host resistance to Listeria monocytogenes, rather than the pharmacokinetics of Listeria itself. |
| popPK | Bodie_2022 | irrelevant | 0 | 0 | The study is a food safety/microbiology investigation of antimicrobial efficacy on Listeria monocytogenes in frankfurters, not a pharmacokinetic study of the organism as a drug. |
| PGx | Bolten_2024 | not_relevant | 0 | 0 | The paper focuses on environmental microbiology and food safety interventions, not pharmacogenomics or drug PK/PD. |
| popPK | Boutzoukas_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug ampicillin, not for the pathogen Listeria monocytogenes, which is only mentioned as a target organism for MIC breakpoints. |
| popPK | Bowles_1989 | irrelevant | 0 | 0 | The study focuses on Rhodococcus equi infection in mice, with Listeria monocytogenes mentioned only as a comparative reference for host-parasite interaction mechanisms, not as the subject of pharmacokinetic analysis. |
| PGx | Brodiazhenko_2022 | not_relevant | 0 | 0 | The paper studies bacterial resistance mechanisms (ABCF ATPases) to an antibiotic, not human pharmacogenomics affecting drug PK/PD. |
| popPK | Burch_2019 | irrelevant | 0 | 0 | The paper is a clinical case report of a Listeria monocytogenes infection and does not contain any pharmacokinetic data or parameters for the organism. |
| popPK | Burnett_2025 | irrelevant | 0 | 0 | The paper is a systematic review of metagenomic studies regarding Listeria monocytogenes persistence in food processing environments, containing no pharmacokinetic data. |
| popPK | Cai_2021 | irrelevant | 0 | 0 | The study investigates the immunotoxicity of mycotoxins (ZEA and DON) on Th2 cell differentiation in mice infected with Listeria monocytogenes, rather than the pharmacokinetics of Listeria itself. |
| popPK | Calderón-Martínez_2024 | irrelevant | 0 | 0 | The study investigates the antibacterial properties of a natural product against Listeria monocytogenes, not the pharmacokinetics of the bacterium itself. |
| popPK | Calumby_2025 | irrelevant | 0 | 0 | The paper describes the antimicrobial and cytotoxic properties of fungal metabolites from Trichoderma afroharzianum, not the pharmacokinetics of Listeria monocytogenes. |
| popPK | Cao_2021 | irrelevant | 0 | 0 | The paper is an immunological study on RNF10 expression and Listeria clearance in macrophages, not a pharmacokinetic study of Listeria monocytogenes as a drug. |
| popPK | Chambers_2012 | irrelevant | 0 | 0 | The paper is an immunology study on Drosophila (fly) host-pathogen interactions, not a pharmacokinetic study of Listeria monocytogenes as a drug. |
| popPK | Chaturvedi_2013 | irrelevant | 0 | 0 | The paper is an immunology study on Slit2 and neutrophil recruitment, where Listeria monocytogenes is used only as a pathogen model to test immune function, not as a drug for pharmacokinetic analysis. |
| popPK | Chen_2010 | irrelevant | 0 | 0 | The paper is an immunological study on scavenger receptors and LPS/Listeria infection, not a pharmacokinetic study of Listeria monocytogenes as a drug. |
| popPK | Chen_2017 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of host-pathogen interactions and does not report pharmacokinetic parameters for Listeria monocytogenes. |
| popPK | Chen_2020 | irrelevant | 0 | 0 | The paper is a food safety study investigating the efficacy of nisin against Listeria monocytogenes in cold-smoked salmon, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Chen_2021 | irrelevant | 0 | 0 | The paper studies the immunomodulatory and antibacterial activity of a fish peptide (NK-lysin) against Listeria monocytogenes, not the pharmacokinetics of Listeria monocytogenes as a drug. |
| popPK | Cohen_2001 | irrelevant | 0 | 0 | The study is an immunotoxicology investigation of ozone exposure using Listeria monocytogenes as a challenge pathogen, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Cohen_2002 | irrelevant | 0 | 0 | The study investigates the effects of ozone exposure on pulmonary immune cells and their ability to clear a bacterial challenge (Listeria monocytogenes), which is an immunology/toxicology study, not a pharmacokinetic study of the drug Listeria monocytogenes. |
| popPK | Colliou_2018 | irrelevant | 0 | 0 | The paper is an immunological study on Th17/Th1 cell regulation and does not report any pharmacokinetic parameters for Listeria monocytogenes. |
| popPK | Cook_1999 | irrelevant | 0 | 0 | The paper is an immunology study investigating the role of MIP-1 alpha in Listeria monocytogenes infection, not a pharmacokinetic study of the bacterium as a drug. |
| PGx | Counihan_2026 | not_relevant | 0 | 0 | The paper studies bacterial growth and genetics, not the pharmacokinetics or pharmacodynamics of a drug in humans. |
| popPK | Cousens_2000 | irrelevant | 0 | 0 | The paper is a review of innate immune mechanisms in the liver during Listeria infection and does not report pharmacokinetic parameters for the drug listeria_monocytogenes. |
| PGx | Curtis_2016 | not_relevant | 0 | 0 | The paper describes a bacterial phenotype (Small Colony Variant) and its antibiotic tolerance, not a human pharmacogenomic effect on drug PK/PD. |
| popPK | DOrazio_2003 | irrelevant | 0 | 0 | The paper is an immunology study on Listeria monocytogenes infection and T-cell responses, not a pharmacokinetic study of a drug. |
| popPK | Dantigny_2005 | irrelevant | 0 | 0 | The paper models the growth rate of food spoilage moulds in response to ethanol, not the pharmacokinetics of Listeria monocytogenes. |
| popPK | Dean_2006 | irrelevant | 0 | 0 | The paper uses Listeria monocytogenes as an immune probe to study cytokine modulation in FIV-infected cats, not as a subject drug for pharmacokinetic analysis. |
| popPK | Degrandi_2009 | irrelevant | 0 | 0 | The paper is an immunological study on gene expression and protein localization in response to infection, not a pharmacokinetic study of Listeria monocytogenes. |
| PGx | Detrés_2024 | not_relevant | 0 | 0 | The paper investigates the immunological mechanism of a cancer vaccine (using Listeria as a vector) in a mouse model, not the pharmacogenomic impact of human gene variants on the PK or PD of Listeria monocytogenes. |
| PGx | Detrés_2024_2 | not_relevant | 0 | 0 | The paper investigates the efficacy of a Listeria-based cancer vaccine in a mouse model and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of Listeria monocytogenes. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a regulatory safety assessment (QPS list update) for microorganisms, not a pharmacokinetic study, and does not report any PK parameters for Listeria monocytogenes. |
| popPK | Ed-Dra_2020 | irrelevant | 0 | 0 | no_text gate: only 177 chars of text extracted (&lt; 400) |
| popPK | El-Saadony_2026 | irrelevant | 0 | 0 | The paper is a review of flavonoids and their bioavailability, containing no data or parameters for Listeria monocytogenes. |
| popPK | ElAwamy_2018 | irrelevant | 0 | 0 | The paper describes the antibacterial activity of new compounds against Listeria monocytogenes, not the pharmacokinetics of Listeria monocytogenes itself. |
| popPK | Esser_2023 | irrelevant | 0 | 0 | The paper is an in-vitro biochemical study characterizing the glmS ribozyme of L. monocytogenes, reporting kinetic parameters (EC50, kobs) for RNA cleavage, not pharmacokinetic parameters (CL, V, ka) for the bacterium as a drug. |
| popPK | Etaka_2025 | irrelevant | 0 | 0 | The study evaluates sanitation efficacy on harvest bags (microbiology/food safety) and does not report pharmacokinetic parameters for Listeria monocytogenes. |
| popPK | Fanjaoui_2026 | irrelevant | 0 | 0 | The study investigates the antimicrobial and antioxidant properties of essential oils against Listeria monocytogenes, not the pharmacokinetics of the bacterium itself. |
| popPK | Farris_2017 | irrelevant | 0 | 0 | The study investigates pulmonary toxicity and bacterial clearance of Listeria monocytogenes as an infection model, not the pharmacokinetic disposition parameters (CL, V, etc.) of the organism as a drug. |
| popPK | Fauve_1974 | irrelevant | 0 | 0 | The study investigates the immunological effect of bacterial extracts on Listeria monocytogenes infection in mice, not the pharmacokinetics of the bacterium itself. |
| popPK | Felhi_2016 | irrelevant | 0 | 0 | The study investigates the in vitro antimicrobial properties of grape seed extracts against Listeria monocytogenes, not the pharmacokinetics of the bacterium itself. |
| popPK | Feng_2026 | irrelevant | 0 | 0 | The paper is an immunology study on CD8+ T cell metabolism using Listeria monocytogenes as an infection model, not a pharmacokinetic study of the bacterium. |
| PGx | Freeman_2025 | not_relevant | 0 | 0 | The paper investigates bacterial metabolism and virulence factors in Listeria monocytogenes, not the pharmacogenomics of a drug's PK or PD parameters. |
| popPK | Ganusov_2024 | irrelevant | 0 | 0 | The paper is a perspective on mathematical modeling in biology and does not report pharmacokinetic parameters for Listeria monocytogenes. |
| popPK | Garcia-Rodriguez_2020 | irrelevant | 0 | 0 | The study investigates the immunological response of human mast cells to Listeria monocytogenes, not the pharmacokinetics of the bacterium. |
| popPK | Garre_2022 | irrelevant | 0 | 0 | The paper focuses on statistical methods for quantifying variability in microbial growth and inactivation kinetics (QMRA), not on pharmacokinetic parameters (CL, V, etc.) for Listeria monocytogenes as a drug. |
| popPK | Geng_2010 | irrelevant | 0 | 0 | The paper is an immunological study on T-cell signaling mechanisms and does not report pharmacokinetic parameters for Listeria monocytogenes. |
| popPK | Gjonbalaj_2020 | irrelevant | 0 | 0 | The study investigates antibiotic degradation by commensal bacteria and its effect on pathogen clearance, not the pharmacokinetic parameters (CL, V, etc.) of Listeria monocytogenes as a drug. |
| popPK | Grode_2001 | irrelevant | 0 | 0 | The paper is an immunology study on vaccine protection against listeriosis in mice, not a pharmacokinetic study of Listeria monocytogenes as a drug. |
| PGx | Grode_2005 | not_relevant | 0 | 0 | The paper describes a tuberculosis vaccine study involving Listeria monocytogenes proteins, not a pharmacogenomic effect on the PK/PD of Listeria monocytogenes as a drug. |
| PGx | Grunert_2014 | not_relevant | 0 | 0 | The paper investigates host genotype effects on bacterial metabolic fingerprints, not pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Guan_2022 | irrelevant | 0 | 0 | The paper is a bibliometric analysis of biosafety research trends and does not report any pharmacokinetic parameters for Listeria monocytogenes. |
| popPK | Guillou_2019 | irrelevant | 0 | 0 | The paper analyzes bacterial inactivation kinetics (t3δ) under high hydrostatic pressure, which is a food safety/microbiology study, not a pharmacokinetic study of drug disposition. |
| popPK | Hamilton_2025 | irrelevant | 0 | 0 | The paper is a systematic review of chemical sanitizer efficacy against bacterial biofilms, not a pharmacokinetic study of the drug Listeria monocytogenes. |
| popPK | Hanson_2019 | irrelevant | 0 | 0 | The paper describes an immunological vaccine platform and bacterial clearance in a tumor model, not the pharmacokinetic disposition parameters (CL, V, etc.) of Listeria monocytogenes as a drug. |
| popPK | Harding_2020 | irrelevant | 0 | 0 | The study investigates the immunological impact of Plasmodium infection on bacterial clearance in mice, not the pharmacokinetic parameters (CL, V, etc.) of Listeria monocytogenes as a drug. |
| popPK | Harrison_2013 | irrelevant | 0 | 0 | The paper is a review of dietary fatty acids and immune responses to food-borne pathogens, not a pharmacokinetic study of Listeria monocytogenes. |
| popPK | Hashad_2026 | irrelevant | 0 | 0 | The paper is an in-vitro antimicrobial study of essential oils against Listeria monocytogenes, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | He_2010 | irrelevant | 0 | 0 | The study evaluates the antimicrobial activity of plant extracts against Listeria monocytogenes, not the pharmacokinetics of the bacterium itself. |
| popPK | He_2011 | irrelevant | 0 | 0 | The study evaluates the antimicrobial activity of plant extracts against Listeria monocytogenes, not the pharmacokinetics of the bacterium itself. |
| popPK | Hossain_2013 | irrelevant | 0 | 0 | The paper is an in-vitro antimicrobial susceptibility study of ionic liquids against Listeria monocytogenes, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Hu_2022 | irrelevant | 0 | 0 | The paper is a meta-analysis of Listeria monocytogenes inactivation by sanitizers (microbiology/food safety), not a pharmacokinetic study of the drug listeria_monocytogenes. |
| popPK | Hughes_2017 | irrelevant | 0 | 0 | The paper is a review of glutathione's role in macrophage biology and host defense against Listeria monocytogenes, containing no pharmacokinetic parameters for the bacterium. |
| popPK | Irons_2005 | irrelevant | 0 | 0 | The study investigates the immunological mechanism of omega-3 fatty acids on Listeria monocytogenes infection in mice, not the pharmacokinetic parameters of the bacterium itself. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a review of probiotic-phytochemical interactions and does not contain pharmacokinetic data for Listeria monocytogenes. |
| popPK | Jackson_2025 | irrelevant | 0 | 0 | The paper models the population dynamics of the pathogen Listeria monocytogenes (infection kinetics), not the pharmacokinetics of a drug. |
| popPK | Johnson_2020 | irrelevant | 0 | 0 | The paper studies the metabolic phenotype of the host (mice) in response to Listeria monocytogenes infection, not the pharmacokinetics of the bacterium itself. |
| popPK | Joseph_2004 | irrelevant | 0 | 0 | The paper is an immunological study on LXR signaling and macrophage response to Listeria monocytogenes infection, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Just_2016 | irrelevant | 0 | 0 | The paper is an immunological study on T cell responses to Listeria monocytogenes infection, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | K_2024 | irrelevant | 0 | 0 | The paper is an in silico molecular docking study of terpenes against a Listeria protein, not a pharmacokinetic study of the bacterium itself. |
| popPK | Kalani_2019 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of an antisense molecule targeting Listeria monocytogenes, with no pharmacokinetic parameters reported. |
| popPK | Kaplan_1990 | irrelevant | 0 | 0 | The paper is a review of third-generation cephalosporins in pediatric infections and mentions Listeria monocytogenes only as a pathogen resistant to these drugs, providing no pharmacokinetic parameters for the organism. |
| popPK | Kareva_2021 | irrelevant | 0 | 0 | The paper is a review of immunodeficiencies and PK/PD modeling for immunosuppressive drugs (specifically atacicept), mentioning Listeria monocytogenes only as a potential infection risk, not as a subject of pharmacokinetic analysis. |
| popPK | Khalaf_2024 | irrelevant | 0 | 0 | The study investigates the antimicrobial and antibiofilm properties of nanogels against Listeria monocytogenes, not the pharmacokinetics of the bacterium itself. |
| popPK | Khan_2017 | irrelevant | 0 | 0 | The study investigates the effect of nanoparticles on bacterial clearance (infection model) rather than the pharmacokinetic disposition parameters (CL, V, etc.) of Listeria monocytogenes as a drug. |
| popPK | Khatua_2015 | irrelevant | 0 | 0 | The paper is a mycological and phytochemical study of a mushroom extract's antimicrobial activity against Listeria monocytogenes, not a pharmacokinetic study of the bacterium. |
| popPK | Khatua_2022 | irrelevant | 0 | 0 | The study investigates the chemical composition and bioactivity of a mushroom extract, using Listeria monocytogenes only as a target organism for antibacterial testing, not as a drug for pharmacokinetic analysis. |
| popPK | Kim_1986 | irrelevant | 0 | 0 | The study evaluates the pharmacodynamics (antibacterial activity) of imipenem-cilastatin against Listeria monocytogenes, not the pharmacokinetics of Listeria monocytogenes itself. |
| popPK | Kim_2013 | irrelevant | 0 | 0 | The paper is an immunological study on macrophage killing mechanisms of Listeria monocytogenes, not a pharmacokinetic study of the drug. |
| popPK | Kimura_2014 | irrelevant | 0 | 0 | The paper is an immunological study on the role of the Aryl hydrocarbon receptor in Listeria monocytogenes infection, not a pharmacokinetic study of the bacterium as a drug. |
| PGx | Koomen_2018 | not_relevant | 0 | 0 | The paper studies bacterial genetics and virulence of Listeria monocytogenes, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Korcan_2025 | irrelevant | 0 | 0 | The paper investigates the antioxidant and antibacterial properties of Echinacea purpurea extracts and does not report pharmacokinetic parameters for Listeria monocytogenes. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The paper studies the pharmacological properties of Pongamia pinnata extract, not the pharmacokinetics of Listeria monocytogenes. |
| PGx | Lage_2010 | not_relevant | 0 | 0 | The paper describes a bacterial delivery system for RNAi therapy and does not report pharmacogenomic effects on the PK or PD of Listeria monocytogenes. |
| popPK | Lang_2020 | irrelevant | 0 | 0 | The paper discusses glucose transport mechanisms in lymphocytes and host defense against Listeria monocytogenes infection, but does not report pharmacokinetic parameters for the bacterium itself. |
| PGx | Lauer_2008 | not_relevant | 0 | 0 | The paper discusses the immunological potency of Listeria monocytogenes vaccine strains based on PrfA mutations, not the pharmacokinetics or pharmacodynamics of a drug in humans. |
| popPK | Le_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ampicillin and gentamicin, not Listeria monocytogenes. |
| popPK | Lemaire_2009 | irrelevant | 0 | 0 | no_text gate: only 227 chars of text extracted (&lt; 400) |
| popPK | Lemaire_2011 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and accumulation of the antibiotic finafloxacin against Listeria monocytogenes, not the pharmacokinetics of Listeria monocytogenes itself. |
| PGx | Leonte_2026 | not_relevant | 0 | 0 | The paper reports antimicrobial activity (MIC) of peptide-antibiotic conjugates against Listeria monocytogenes, but does not investigate pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The paper describes a host defense mechanism (pore-forming protein) against Listeria monocytogenes infection, not the pharmacokinetics of the bacterium as a drug. |
| popPK | Lobo-Rojas_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacology of Trypanosoma cruzi (Chagas disease) and IMPDH inhibitors, with Listeria monocytogenes mentioned only as a comparative organism for enzyme targets, not as a subject for PK parameter measurement. |
| popPK | Luo_2016 | irrelevant | 0 | 0 | no_text gate: only 122 chars of text extracted (&lt; 400) |
| popPK | Malik_2018 | irrelevant | 0 | 0 | The paper is a toxicology study of azo dyes where Listeria monocytogenes is used as a test organism, not as the subject drug for pharmacokinetic analysis. |
| popPK | Martin_1983 | irrelevant | 0 | 0 | The study investigates the effect of malnutrition on the host's immune clearance of Listeria monocytogenes (an infection model), not the pharmacokinetic disposition parameters (CL, V, etc.) of Listeria as a drug. |
| popPK | Masamoto_2016 | irrelevant | 0 | 0 | The study investigates the immunological mechanism of Listeria clearance in mice, not the pharmacokinetic disposition parameters of the bacterium. |
| popPK | McKellar_1997 | irrelevant | 0 | 0 | The paper models bacterial growth kinetics (microbiology) rather than the pharmacokinetic disposition of the drug Listeria monocytogenes. |
| PGx | McLAUCHLIN_1996 | not_relevant | 0 | 0 | The paper discusses typing methods for Listeria monocytogenes and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Mechmechani_2026 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antimicrobial and antioxidant properties of essential oils against Listeria monocytogenes, not a pharmacokinetic study of the bacterium as a drug. |
| PGx | Merchak_2026 | not_relevant | 0 | 0 | The paper investigates the effect of a genetic variant on host defense against a bacterial infection, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Miller_2019 | irrelevant | 0 | 0 | The paper is an immunology study using Listeria monocytogenes as an infection model to study T cell tolerance, not a pharmacokinetic study of the bacterium. |
| popPK | Mitropoulou_2015 | irrelevant | 0 | 0 | The paper investigates the antimicrobial properties of essential oils against Listeria monocytogenes (MIC/NIC), not the pharmacokinetics of the bacterium itself. |
| popPK | Mitropoulou_2020 | irrelevant | 0 | 0 | The paper investigates the antimicrobial activity of an essential oil against Listeria monocytogenes (MIC/MLC), not the pharmacokinetics of the bacterium itself. |
| popPK | Mohamed_2026 | irrelevant | 0 | 0 | The paper is a review of heterocyclic compounds for antibacterial activity and does not report pharmacokinetic parameters for Listeria monocytogenes (which is a pathogen, not a drug). |
| popPK | Mohammad-Rafiei_2023 | irrelevant | 0 | 0 | The paper is a review of efferocytosis mechanisms in microbial immunity and does not report any pharmacokinetic parameters for Listeria monocytogenes. |
| popPK | Mosaheb_2018 | irrelevant | 0 | 0 | The paper is an immunology study on a vaccine adjuvant (PorB) and its effect on Listeria infection, not a pharmacokinetic study of Listeria monocytogenes. |
| PGx | Muchaamba_2020 | not_relevant | 0 | 0 | The paper describes the evolution of Listeria monocytogenes in a host and does not report pharmacogenomic effects on drug pharmacokinetics or pharmacodynamics. |
| popPK | Mukap_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug amoxicillin, not for the pathogen Listeria monocytogenes. |
| popPK | Mullarky_2005 | irrelevant | 0 | 0 | The paper is a mechanistic study on the role of fibrin in host defense against Listeria infection, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Murthy_2014 | irrelevant | 0 | 0 | The paper is a food science study on fermentation of fish waste and reports MIC values for Listeria monocytogenes, not pharmacokinetic parameters. |
| popPK | Nakamura_2013 | irrelevant | 0 | 0 | The paper studies biofilm formation and disinfectant resistance in Listeria monocytogenes, not the pharmacokinetics of a drug. |
| popPK | Nanbakhsh_2019 | irrelevant | 0 | 0 | The paper is an immunological study on NK cell function and Listeria clearance, not a pharmacokinetic study of the drug listeria_monocytogenes. |
| popPK | Narni-Mancinelli_2007 | irrelevant | 0 | 0 | The paper is an immunological study on T-cell mediated immunity against Listeria monocytogenes and does not report any pharmacokinetic parameters. |
| PGx | Nilsson_2005 | not_relevant | 0 | 0 | The paper studies microbial growth inhibition mechanisms, not the effect of human gene variants on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Ou_2019 | irrelevant | 0 | 0 | The paper is an immunology study investigating the role of PPT1 in dendritic cells and T-cell responses to Listeria monocytogenes, not a pharmacokinetic study of the bacterium. |
| popPK | Palmieri_2016 | irrelevant | 0 | 0 | The paper describes the antimicrobial activity of peptides against Listeria monocytogenes (a pathogen) rather than the pharmacokinetics of Listeria monocytogenes as a drug. |
| popPK | Palmieri_2018 | irrelevant | 0 | 0 | The paper describes the antimicrobial activity of peptides against Listeria monocytogenes, not the pharmacokinetics of the bacterium itself. |
| PGx | Parra-Flores_2025 | not_relevant | 0 | 0 | The paper focuses on the genomic typing and virulence of the pathogen Listeria monocytogenes, not on human pharmacogenomics or drug PK/PD parameters. |
| popPK | Patel_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug CRS0540, not for Listeria monocytogenes, which is the pathogen being treated. |
| popPK | Pedicord_2011 | irrelevant | 0 | 0 | The paper is an immunology study on T-cell memory and CTLA-4 blockade in the context of Listeria infection, not a pharmacokinetic study of the bacterium itself. |
| popPK | Petropoulos_2017 | irrelevant | 0 | 0 | The paper studies the antimicrobial properties of okra seeds against Listeria monocytogenes, not the pharmacokinetics of the bacterium itself. |
| PGx | Pightling_2014 | not_relevant | 0 | 0 | The paper discusses bioinformatics methods for SNP detection in Listeria monocytogenes genomes, not pharmacogenomic effects on drug PK/PD parameters. |
| PGx | Pightling_2015 | not_relevant | 0 | 0 | The paper evaluates bioinformatics tools for sequencing Listeria monocytogenes and does not report any pharmacogenomic effects on drug pharmacokinetics or pharmacodynamics. |
| PGx | Pightling_2018 | not_relevant | 0 | 0 | The paper discusses whole-genome sequencing for food safety and outbreak investigation, not pharmacogenomics or drug PK/PD parameters. |
| popPK | Pitts_2018 | irrelevant | 0 | 0 | The paper is an immunological study on neutrophil killing of Listeria monocytogenes in mice, not a pharmacokinetic study of the drug listeria_monocytogenes. |
| popPK | Prada-Delgado_2001 | irrelevant | 0 | 0 | The paper describes the immunological mechanism of Listeria monocytogenes clearance by macrophages (Rab5a/IFN-gamma), not the pharmacokinetics of a drug. |
| popPK | Prada-Delgado_2005 | irrelevant | 0 | 0 | The paper describes the molecular mechanism of Listeria monocytogenes survival in phagosomes (Rab5a inhibition) and is not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Pucca_2025 | irrelevant | 0 | 0 | The paper is a review of antimicrobial peptides from frogs and toads, containing no pharmacokinetic data for Listeria monocytogenes. |
| PGx | Qazi_2001 | not_relevant | 0 | 0 | The paper describes the development of GFP expression vectors for Listeria monocytogenes and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Qiao_2012 | irrelevant | 0 | 0 | The paper is an immunology study investigating T-cell responses to Listeria infection, not a pharmacokinetic study of the drug listeria_monocytogenes. |
| popPK | Rabiet_2005 | irrelevant | 0 | 0 | The paper studies the receptor pharmacology of N-formylated peptides derived from Listeria monocytogenes, not the pharmacokinetic disposition parameters of the bacterium itself. |
| popPK | Rahmani_2024 | irrelevant | 0 | 0 | The paper is a phytochemical and antimicrobial study on Thymus daenensis, not a pharmacokinetic study of Listeria monocytogenes. |
| popPK | Rajauria_2013 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antimicrobial activity of fucoxanthin against Listeria monocytogenes, not a pharmacokinetic study of the bacterium. |
| popPK | Ren_2019 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antimicrobial activity of a plant extract against Listeria monocytogenes, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Ren_2026 | irrelevant | 0 | 0 | The study investigates biofilm formation and interbacterial interactions in vitro, not pharmacokinetic parameters. |
| popPK | Ritsema_2025 | irrelevant | 0 | 0 | The paper is an in-vitro antimicrobial and membrane permeabilization study of prenylated phenolics against MRSA and Listeria monocytogenes, not a pharmacokinetic study of Listeria monocytogenes as a drug. |
| popPK | Roberts_2004 | irrelevant | 0 | 0 | The study investigates the effect of fly ash on bacterial clearance and lung injury, not the pharmacokinetic parameters (CL, V, etc.) of Listeria monocytogenes as a drug. |
| popPK | Roberts_2009 | irrelevant | 0 | 0 | The study investigates the effect of metal exposure on bacterial clearance (infection susceptibility) in rats, not the pharmacokinetic disposition parameters (CL, V, etc.) of Listeria monocytogenes as a drug. |
| popPK | Roberts_2011 | irrelevant | 0 | 0 | The study evaluates the toxicity of titanium dioxide nanorods, using Listeria monocytogenes only as a challenge agent to assess immune function, not as the subject of pharmacokinetic analysis. |
| PGx | Rothe_1993 | not_relevant | 0 | 0 | The paper reports on host susceptibility to bacterial infection due to a genetic knockout, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Rubio-Moraga_2013 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antimicrobial activity of plant extracts against Listeria monocytogenes, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Rüttner_1991 | irrelevant | 0 | 0 | The study investigates the immunological effects of Thymopentin on host resistance to Listeria monocytogenes infection, not the pharmacokinetic parameters of Listeria monocytogenes itself. |
| popPK | Sanchez-Ruiz_2008 | irrelevant | 0 | 0 | The paper is an immunology study on autoimmune disease mechanisms in mice using Listeria as a pathogen, not a pharmacokinetic study of the drug. |
| popPK | Sarkar_2006 | irrelevant | 0 | 0 | The study is a clinical evaluation of blood culture protocols for neonatal sepsis and does not report pharmacokinetic parameters for Listeria monocytogenes. |
| popPK | Schaad_1981 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of beta-lactam antibiotics (moxalactam, cefotaxime, etc.), and Listeria monocytogenes is only mentioned as a resistant bacterial strain, not as the subject drug. |
| popPK | Schultz_2021 | irrelevant | 0 | 0 | The paper is an in-vitro study of plant extracts' anti-inflammatory and antibacterial properties, not a pharmacokinetic study of Listeria monocytogenes. |
| popPK | Serushago_1992 | irrelevant | 0 | 0 | The paper is an immunological study on T-cell maturation and lymphokine production in mice, not a pharmacokinetic study of Listeria monocytogenes. |
| popPK | Severa_2014 | irrelevant | 0 | 0 | The paper is an immunological study on host defense mechanisms (BLIMP1/CCL8) in mice infected with Listeria monocytogenes, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Sharma_2017 | irrelevant | 0 | 0 | The study is an immunological/infection model in mice measuring bacterial load and survival, not a pharmacokinetic study of the drug listeria_monocytogenes. |
| popPK | Shi_2018 | irrelevant | 0 | 0 | The study is an in-vitro immunological investigation of bacterial agglutination and phagocytosis, not a pharmacokinetic study of Listeria monocytogenes. |
| popPK | Shvedova_2005 | irrelevant | 0 | 0 | The study investigates the toxicological effects of carbon nanotubes in mice, using Listeria monocytogenes only as a biological probe to assess bacterial clearance, not as a subject for pharmacokinetic parameter estimation. |
| popPK | Shvedova_2008 | irrelevant | 0 | 0 | The study investigates the interaction between carbon nanotubes and bacterial infection (clearance of bacteria from lungs), not the pharmacokinetic disposition parameters (CL, V, etc.) of Listeria monocytogenes as a drug. |
| PGx | Sigal_2015 | not_relevant | 0 | 0 | The paper describes the role of the P-glycoprotein transporter in the innate immune response to Listeria monocytogenes infection, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Siletti_2024 | not_relevant | 0 | 0 | The paper investigates the role of c-di-AMP and glutathione metabolism in Listeria monocytogenes virulence, not the pharmacogenomics of a drug's PK or PD. |
| PGx | Siletti_2024_2 | not_relevant | 0 | 0 | The paper investigates bacterial physiology and virulence mechanisms in Listeria monocytogenes, not the pharmacogenomics of a drug's PK or PD parameters. |
| popPK | Simeoli_2022 | irrelevant | 0 | 0 | The paper is a review of antibiotic pharmacokinetics in preterm neonates and does not contain any data for Listeria monocytogenes. |
| popPK | Simões_2012 | irrelevant | 0 | 0 | The study uses Listeria monocytogenes as an immune challenge/probe to assess NK cell function in FIV-infected cats, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Simões_2019 | irrelevant | 0 | 0 | The study investigates immune cell responses (Treg, NK cells) to a Listeria monocytogenes challenge in cats, not the pharmacokinetic disposition parameters of the bacterium. |
| popPK | Sirtori_2008 | irrelevant | 0 | 0 | The paper describes the mode of action of an antimicrobial peptide on Listeria monocytogenes in vitro, not the pharmacokinetics of Listeria monocytogenes as a drug. |
| PGx | Snyder_2022 | not_relevant | 0 | 0 | The paper investigates the genetic regulation of nitric oxide production and its effect on bacterial resistance in dendritic cells, not the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Song_2025 | irrelevant | 0 | 0 | The paper is an immunological study on host defense mechanisms (LAP) against Listeria monocytogenes, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Sorbara_2018 | irrelevant | 0 | 0 | The paper is an immunology study on autophagy and complement C3, not a pharmacokinetic study, and contains no PK parameters for Listeria monocytogenes. |
| popPK | Sousa_2023 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antimicrobial and antioxidant properties of plant extracts, using Listeria monocytogenes only as a test organism for MIC assays, not as a subject for pharmacokinetic analysis. |
| PGx | Staege_2001 | not_relevant | 0 | 0 | The paper studies host gene expression in response to Listeria infection and deactivators, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Sukhina_2025 | irrelevant | 0 | 0 | The paper is an immunology study investigating the effects of malnutrition on Listeria monocytogenes infection susceptibility in mice, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Sukhina_2025_2 | irrelevant | 0 | 0 | The paper is an immunology study investigating the effects of malnutrition on Listeria monocytogenes infection in mice, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Sun_2013 | irrelevant | 0 | 0 | The paper is an immunological study on T-cell signaling and bacterial clearance in mice, not a pharmacokinetic study of Listeria monocytogenes. |
| PGx | Sundarram_2021 | not_relevant | 0 | 0 | The paper studies bacteriophage lytic capacity against Listeria strains, not the pharmacokinetics or pharmacodynamics of a drug in a host. |
| popPK | Suzuki_1997 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study on scavenger receptors and infection susceptibility, not a pharmacokinetic study of Listeria monocytogenes. |
| popPK | Sánchez-González_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study of the antibacterial activity of resveratrol derivatives against Listeria monocytogenes, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Tabbene_2010 | irrelevant | 0 | 0 | The paper describes the antibacterial activity of a compound against Listeria monocytogenes, not the pharmacokinetics of Listeria monocytogenes itself. |
| popPK | Tang_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for amoxicillin, not for the subject drug listeria_monocytogenes. |
| popPK | Tessema_2025 | irrelevant | 0 | 0 | The paper is an in-vitro phytochemical and antimicrobial study of plant extracts against Listeria monocytogenes, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Turner_1998 | irrelevant | 0 | 0 | The paper describes the antimicrobial activity of the peptide LL-37 against Listeria monocytogenes, not the pharmacokinetics of the bacterium itself. |
| popPK | Tzima_2009 | irrelevant | 0 | 0 | The paper is an immunology study investigating the role of Heme oxygenase-1 in innate immunity using Listeria monocytogenes as an infection model, not a pharmacokinetic study of the bacterium. |
| popPK | Tükenmez_2026 | irrelevant | 0 | 0 | The paper is a mechanistic and antimicrobial efficacy study of TriPcides against MRSA, with no pharmacokinetic parameters reported for Listeria monocytogenes. |
| popPK | Ullah_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug piperacillin, not for the pathogen Listeria monocytogenes, which is only listed as a comparator in a MIC table. |
| popPK | Vallet_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fluoroquinolone antibiotics (gemifloxacin, ciprofloxacin, moxifloxacin) in macrophages, using Listeria monocytogenes only as an intracellular bacterial target for activity assays, not as the subject drug. |
| popPK | Varinou_2003 | irrelevant | 0 | 0 | The paper is an immunological study on Stat1 phosphorylation and Listeria infection, not a pharmacokinetic study of the drug listeria_monocytogenes. |
| popPK | Verschoor_2011 | irrelevant | 0 | 0 | The paper describes an immunological mechanism for bacterial shuttling to dendritic cells, not a pharmacokinetic study of Listeria monocytogenes as a drug. |
| PGx | Wang_2022 | not_relevant | 0 | 0 | The paper studies bacterial genetics and physiology (c-di-AMP metabolism and fosfomycin uptake in Listeria), not human pharmacogenomics or PK/PD parameters. |
| popPK | Wei_2024 | irrelevant | 0 | 0 | The paper is a review of bacteriophages in the gut and does not contain pharmacokinetic data for Listeria monocytogenes. |
| popPK | Xia_2019 | irrelevant | 0 | 0 | The paper is a review of pyroptosis mechanisms in microbial infections and does not report any pharmacokinetic parameters for Listeria monocytogenes. |
| popPK | Xu_2019 | irrelevant | 0 | 0 | The paper describes the molecular mechanism of innate immune response to Listeria monocytogenes infection, not the pharmacokinetics of the bacterium as a drug. |
| popPK | Yang_2018 | irrelevant | 0 | 0 | The paper investigates the mechanism of action of the toxin listeriolysin O on ion channels in cells and mice, not the pharmacokinetics of the drug Listeria monocytogenes. |
| popPK | Young_2009 | irrelevant | 0 | 0 | The study investigates the effect of zymosan on the immune response to Listeria monocytogenes infection (bacterial clearance/CFU), not the pharmacokinetics of the drug Listeria monocytogenes. |
| popPK | Zackariah_2025 | irrelevant | 0 | 0 | The paper is a review of antibiotic resistance in agri-foods and does not report pharmacokinetic parameters for Listeria monocytogenes. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper analyzes the pharmacokinetics of antimicrobial drugs (e.g., ampicillin) used to treat Listeria monocytogenes infections, not the pharmacokinetics of Listeria monocytogenes itself. |
| popPK | Zhao_2008 | irrelevant | 0 | 0 | The paper is an immunology study on the role of the Atg5 protein in host defense against Listeria monocytogenes, not a pharmacokinetic study of the pathogen as a drug. |
| popPK | Zhou_2012 | irrelevant | 0 | 0 | The paper is an in-vitro host-pathogen interaction study focusing on gene expression and immune mechanisms, not a pharmacokinetic study of Listeria monocytogenes. |
| popPK | Zwart_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drugs amoxicillin and benzylpenicillin, not for the pathogen Listeria monocytogenes, which is only mentioned as a target organism for efficacy analysis. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | The paper is a global epidemiological burden of disease study (GBD 2019) reporting incidence and mortality rates for meningitis, not a pharmacokinetic study of Listeria monocytogenes. |
| popPK | van_2020 | irrelevant | 0 | 0 | The study models the pharmacokinetics of the drug amoxicillin, using Listeria monocytogenes only as a target pathogen for MIC-based efficacy simulations, not as the subject drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blisteria_monocytogenes%5D&amp;body=Drug%3A%20listeria_monocytogenes%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_listeria_monocytogenes%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
