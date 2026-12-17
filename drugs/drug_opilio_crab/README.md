<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Opilio crab&quot;}]"></div>

# Opilio crab

- **generic name:** Opilio crab
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10855](https://go.drugbank.com/drugs/DB10855) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Opilio_crab">Wikipedia</a></small></p>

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
| 2026-12-14 19:49 | 21:44 | 0/0/0 | 0/0/0 | 0/0/0 | 773,373/29,480 | einfracz / qwen3.8-27b | 13 | 3/10 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 495 matched, 254 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_15 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bian_2019.pdf` | Bian X et al., Dose Optimization of Colistin Combinati…, Antimicrobial agents and ch… (2019) | pd | 5 | [10.1128/AAC.01989-18](https://doi.org/10.1128/AAC.01989-18) | [30745385](https://www.ncbi.nlm.nih.gov/pubmed/30745385) | metadata signals extractable PD data (PharmacodynamicModel) |
| `Elumalai_2007.pdf` | Elumalai M et al., Enzymatic biomarkers in the crab Carcin…, Chemosphere (2007) | pd | 5 | [10.1016/j.chemosphere.2006.07.030](https://doi.org/10.1016/j.chemosphere.2006.07.030) | [16949639](https://www.ncbi.nlm.nih.gov/pubmed/16949639) | metadata signals extractable PD data (EC50) |
| `Fu_2016.pdf` | Fu G et al., Pharmacokinetics and pharmacodynamics o…, Environmental toxicology an… (2016) | pd | 5 | [10.1016/j.etap.2016.06.029](https://doi.org/10.1016/j.etap.2016.06.029) | [27434870](https://www.ncbi.nlm.nih.gov/pubmed/27434870) | metadata signals extractable PD data (PK/PD) |
| `Liu_2016.pdf` | Liu X et al., Synergistic killing by meropenem and co…, International journal of an… (2016) | pd | 5 | [10.1016/j.ijantimicag.2016.07.018](https://doi.org/10.1016/j.ijantimicag.2016.07.018) | [27670371](https://www.ncbi.nlm.nih.gov/pubmed/27670371) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Mohd_2021.pdf` | Mohd Sazlly Lim S et al., Semi-mechanistic PK/PD modelling of mer…, European journal of clinica… (2021) | pd | 5 | [10.1007/s10096-021-04252-z](https://doi.org/10.1007/s10096-021-04252-z) | [33884516](https://www.ncbi.nlm.nih.gov/pubmed/33884516) | metadata signals extractable PD data (PK/PD) |
| `Mohd_2023.pdf` | Mohd Sazlly Lim S et al., Semi-mechanistic PK/PD modelling of fos…, Antimicrobial agents and ch… (2023) | pd | 5 | [10.1128/AAC.02472-20](https://doi.org/10.1128/AAC.02472-20) | [33685901](https://www.ncbi.nlm.nih.gov/pubmed/33685901) | metadata signals extractable PD data (PK/PD) |
| `Vitale_1999.pdf` | Vitale AM et al., Inhibitory effects of cadmium on carbon…, Comparative biochemistry an… (1999) | pd | 5 | [10.1016/s0742-8413(98)10094-4](https://doi.org/10.1016/s0742-8413(98)10094-4) | [10190036](https://www.ncbi.nlm.nih.gov/pubmed/10190036) | metadata signals extractable PD data (EC50) |
| `Beganovic_2021.pdf` | Beganovic M et al., Minocycline Alone and in Combination wi…, Antimicrobial agents and ch… (2021) | pd | 4 | [10.1128/AAC.01680-20](https://doi.org/10.1128/AAC.01680-20) | [33318006](https://www.ncbi.nlm.nih.gov/pubmed/33318006) | metadata signals extractable PD data (PharmacodynamicModel) |
| `Cesar-Ribeiro_2021.pdf` | Cesar-Ribeiro C, Chemical Contents of Disposed Light Sti…, Bulletin of environmental c… (2021) | pd | 4 | [10.1007/s00128-021-03321-5](https://doi.org/10.1007/s00128-021-03321-5) | [34216230](https://www.ncbi.nlm.nih.gov/pubmed/34216230) | metadata signals extractable PD data (EC50) |
| `Glowik_1997.pdf` | Glowik RM et al., D-glucose-sensitive neurosecretory cell…, The Journal of experimental… (1997) | pd | 4 | [10.1242/jeb.200.10.1421](https://doi.org/10.1242/jeb.200.10.1421) | [9192495](https://www.ncbi.nlm.nih.gov/pubmed/9192495) | metadata signals extractable PD data (EC50) |
| `Mo_2024.pdf` | Mo N et al., Activation and characterization of G pr…, Comparative biochemistry an… (2024) | pd | 4 | [10.1016/j.cbpa.2023.111563](https://doi.org/10.1016/j.cbpa.2023.111563) | [38122925](https://www.ncbi.nlm.nih.gov/pubmed/38122925) | metadata signals extractable PD data (EC50) |
| `Murray_1988.pdf` | Murray TF et al., Evidence for heterogeneity of muscarini…, Brain research bulletin (1988) | pd | 4 | [10.1016/0361-9230(88)90230-4](https://doi.org/10.1016/0361-9230(88)90230-4) | [3191405](https://www.ncbi.nlm.nih.gov/pubmed/3191405) | metadata signals extractable PD data (IC50) |
| `Ramachandran_1997.pdf` | Ramachandran S et al., Effect of copper and cadmium on three M…, Ecotoxicology and environme… (1997) | pd | 4 | [10.1006/eesa.1996.1508](https://doi.org/10.1006/eesa.1996.1508) | [9126437](https://www.ncbi.nlm.nih.gov/pubmed/9126437) | metadata signals extractable PD data (EC50) |
| `Tang_2024.pdf` | Tang Y et al., Identification of ETH receptor and its…, Comparative biochemistry an… (2024) | pd | 4 | [10.1016/j.cbpa.2024.111692](https://doi.org/10.1016/j.cbpa.2024.111692) | [38977174](https://www.ncbi.nlm.nih.gov/pubmed/38977174) | metadata signals extractable PD data (EC50) |
| `Zhang_2016.pdf` | Zhang Y et al., Identification of the major allergenic…, Molecular immunology (2016) | pd | 4 | [10.1016/j.molimm.2016.05.003](https://doi.org/10.1016/j.molimm.2016.05.003) | [27208437](https://www.ncbi.nlm.nih.gov/pubmed/27208437) | metadata signals extractable PD data (sigmoid) |

<sub>queue written 2026-12-14 19:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Acharya_2025 | irrelevant | 0 | 0 | The paper is an ethnozoological study documenting traditional animal-based medicine in India and contains no pharmacokinetic data for opilio_crab. |
| popPK | Adamczewska_1998 | irrelevant | 0 | 0 | The paper is a physiological study on locomotion and metabolism in red crabs, not a pharmacokinetic study of the drug opilio_crab. |
| popPK | Alaman_2024 | irrelevant | 0 | 0 | The paper describes the molecular characterization of a pentraxin gene in shrimp, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Alexander_2017 | irrelevant | 0 | 0 | The paper is a functional characterization of neuropeptide receptors in the green shore crab (Carcinus maenas) and does not report pharmacokinetic parameters for a drug named opilio_crab. |
| popPK | Alexander_2018 | irrelevant | 0 | 0 | The paper describes the functional characterization of a neuropeptide (DH31) in crabs, not the pharmacokinetics of a drug named opilio_crab. |
| popPK | Ariki_2008 | irrelevant | 0 | 0 | The paper describes the immunological mechanism of complement activation in horseshoe crabs and does not involve the drug opilio_crab or any pharmacokinetic parameters. |
| popPK | Arueira_2025 | irrelevant | 0 | 0 | The paper is an ecological study on predator-prey dynamics in sandy beach macrofauna and contains no pharmacokinetic data for opilio_crab. |
| popPK | Arun_2026 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacodynamic study of antibiotics (ampicillin/sulbactam, ceftazidime/avibactam) against bacteria, not a pharmacokinetic study of the drug opilio_crab. |
| PGx | Bai_2026 | not_relevant | 0 | 0 | The paper analyzes population genetics and adaptive differentiation in Chinese mitten crabs, not pharmacogenomics or drug PK/PD parameters. |
| popPK | Becker_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of apramycin (EBL-1003), not opilio_crab. |
| popPK | Beganovic_2021 | irrelevant | 0 | 0 | no_text gate: only 186 chars of text extracted (&lt; 400) |
| popPK | Belinda_2008 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study on SARM protein function in horseshoe crabs and humans, containing no pharmacokinetic data for opilio_crab. |
| popPK | Bhuiyan_2026 | irrelevant | 0 | 0 | The paper is an ecological study on crab invasion dynamics and contains no pharmacokinetic data for the drug opilio_crab. |
| popPK | Bian_2019 | irrelevant | 0 | 0 | no_text gate: only 210 chars of text extracted (&lt; 400) |
| popPK | Bjerregaard_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cadmium in shore crabs (Carcinus maenas), not the drug opilio_crab. |
| popPK | Bunjoungmanee_2024 | irrelevant | 0 | 0 | The paper is a clinical epidemiological study on Acinetobacter baumannii infection in pediatric patients and contains no pharmacokinetic data for opilio_crab. |
| popPK | Cammarata_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for sulbactam and durlobactam, not for the drug opilio_crab. |
| popPK | Campos_2022 | irrelevant | 0 | 0 | The paper is an ecological study on the body condition of shore crabs and does not involve the drug opilio_crab or any pharmacokinetic parameters. |
| popPK | Cebrero-Cangueiro_2021 | irrelevant | 0 | 0 | The study evaluates the efficacy of carbapenems (imipenem and meropenem) in a mouse sepsis model and does not report pharmacokinetic parameters for the drug opilio_crab. |
| popPK | Cesar-Ribeiro_2021 | irrelevant | 0 | 0 | no_text gate: only 142 chars of text extracted (&lt; 400) |
| popPK | Chassard-Bouchaud_1996 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on bioindicators (mussels, crabs, trout, trees) regarding pollution, not a pharmacokinetic study of the drug opilio_crab. |
| PGx | Chiglintseva_2024 | not_relevant | 0 | 0 | The paper describes the engineering of artificial ribonucleases for cancer therapy and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Choi_2025 | irrelevant | 0 | 0 | The paper studies bacteriophage and antibiotic therapy against bacteria, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Chung_1996 | irrelevant | 0 | 0 | The paper studies crustacean hyperglycemic neuropeptides in crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Chung_2014 | irrelevant | 0 | 0 | The paper studies carbohydrate metabolism in blue crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Clem_1984 | irrelevant | 0 | 0 | The study investigates the clearance of xenogeneic proteins in blue crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Cojutti_2026 | irrelevant | 0 | 0 | The study reports population PK parameters for cefiderocol, not opilio_crab. |
| popPK | Conder_1993 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics and resistance of ivermectin and moxidectin in parasites and jirds, not the pharmacokinetics of opilio_crab. |
| popPK | Condini_2024 | irrelevant | 0 | 0 | The paper is an ecological study on fish abundance and physicochemical variables, not a pharmacokinetic study of opilio_crab. |
| popPK | Cuculescu_1999 | irrelevant | 0 | 0 | The paper studies thermal acclimation and membrane lipid composition in crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Dai_2025 | irrelevant | 0 | 0 | The paper is a systematic review of the pharmacokinetics of tigecycline, not opilio_crab. |
| popPK | Dai_2026 | irrelevant | 0 | 0 | The study focuses on tigecycline, not opilio_crab. |
| popPK | Davran_2026 | irrelevant | 0 | 0 | The paper is a review of marine bioactive compounds and does not report pharmacokinetic parameters for the specific drug opilio_crab. |
| PGx | Ding_2018 | not_relevant | 0 | 0 | The paper studies the transcriptomic response of a crab to a microsporidian parasite infection, not the pharmacogenomics of drug metabolism or response. |
| popPK | Donnelly_1982 | irrelevant | 0 | 0 | The paper describes the immunological specificity of a humoral factor in blue crabs neutralizing bacteriophage, not the pharmacokinetics of a drug named opilio_crab. |
| popPK | Drummond_2025 | irrelevant | 0 | 0 | The paper is a morphological study on hermit crabs and contains no pharmacokinetic data for the drug opilio_crab. |
| popPK | Duan_2000 | irrelevant | 0 | 0 | The paper describes electrophysiological responses to neurotransmitters in crab neurons and does not report pharmacokinetic parameters for the drug opilio_crab. |
| popPK | Dubey_2022 | irrelevant | 0 | 0 | The paper studies the efficacy of disulfiram and meropenem against bacteria, not the pharmacokinetics of opilio_crab. |
| popPK | Elumalai_2007 | irrelevant | 0 | 0 | no_text gate: only 119 chars of text extracted (&lt; 400) |
| popPK | Fang_2008 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for enrofloxacin in mud crabs, not for the drug opilio_crab. |
| popPK | Fellous_2017 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on copper toxicity in marine organisms, not a pharmacokinetic study of opilio_crab. |
| popPK | Feng_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oxytetracycline in Chinese mitten crabs, not the drug opilio_crab. |
| popPK | Feng_2011 | irrelevant | 0 | 0 | The study investigates oxytetracycline in crabs, not the drug opilio_crab. |
| PGx | Feng_2025 | not_relevant | 0 | 0 | The paper studies antibiotic synergy in bacteria, not pharmacogenomics in humans or the specific organism opilio_crab. |
| popPK | Fu_2016 | irrelevant | 0 | 0 | no_text gate: only 239 chars of text extracted (&lt; 400) |
| popPK | Futane_2023 | irrelevant | 0 | 0 | The paper is a review on aptamer-based biosensors for point-of-care diagnosis and contains no pharmacokinetic data for opilio_crab. |
| PGx | Gaitán-Espitia_2017 | not_relevant | 0 | 0 | The paper studies thermal physiology in crabs and does not involve pharmacogenomics or drug PK/PD parameters. |
| popPK | Garcia_2015 | irrelevant | 0 | 0 | The paper studies neuropeptide receptor expression and ionic currents in a crab, not the pharmacokinetics of the drug opilio_crab. |
| PGx | Gatti_2026 | not_relevant | 0 | 0 | The paper reviews real-world evidence for beta-lactam antibiotics in human multidrug-resistant infections and does not report pharmacogenomic effects on PK/PD parameters for opilio_crab. |
| popPK | Ghionna_2026 | irrelevant | 0 | 0 | The paper investigates saxitoxin occurrence in marine invertebrates and does not involve the drug opilio_crab or any pharmacokinetic parameters. |
| popPK | Glowik_1997 | irrelevant | 0 | 0 | no_text gate: only 124 chars of text extracted (&lt; 400) |
| popPK | Golowasch_2009 | irrelevant | 0 | 0 | The paper is a study on electrophysiological membrane capacitance in crab neurons and does not involve the drug opilio_crab or any pharmacokinetic parameters. |
| popPK | Granato_2004 | irrelevant | 0 | 0 | The paper studies pigment migration in crab melanophores, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Groft_2021 | irrelevant | 0 | 0 | The paper is a review of meropenem/vaborbactam, not a pharmacokinetic study of opilio_crab. |
| popPK | Gu_2019 | irrelevant | 0 | 0 | The paper is a molecular biology study on the NFIL3 transcription factor in mud crabs, not a pharmacokinetic study of the drug opilio_crab. |
| popPK | He_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of eravacycline, not opilio_crab. |
| popPK | Henry_1987 | irrelevant | 0 | 0 | The paper studies carbonic anhydrase physiology in blue crabs using a probe inhibitor, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Ho_2025 | irrelevant | 0 | 0 | The paper describes pharmacodynamic modeling of antibiotic activity against bacteria, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Hoess_1993 | irrelevant | 0 | 0 | The paper describes the crystal structure of a protein from a horseshoe crab and is not a pharmacokinetic study of the drug opilio_crab. |
| popPK | Holliday_1984 | irrelevant | 0 | 0 | The study investigates PAH excretion in crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Holman_2004 | irrelevant | 0 | 0 | The study investigates the clearance of a bacterial pathogen (Vibrio campbellii) in crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ceftazidime-avibactam, not for the target drug opilio_crab. |
| popPK | Huang_2014 | irrelevant | 0 | 0 | The paper describes the function of C-type lectins in the innate immune system of the Chinese mitten crab, not the pharmacokinetics of a drug. |
| popPK | Huang_2014_2 | irrelevant | 0 | 0 | The paper describes the cloning and characterization of lectin genes in a crab, not the pharmacokinetics of a drug. |
| popPK | Huang_2015 | irrelevant | 0 | 0 | The paper is a molecular biology study on a peritrophin-like gene in crabs, not a pharmacokinetic study of a drug. |
| popPK | Huang_2016 | irrelevant | 0 | 0 | The paper describes the immunological function of endoplasmic reticulum proteins in Chinese mitten crabs and does not report any pharmacokinetic parameters for the drug opilio_crab. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | The paper is a molecular biology study on a tumor necrosis factor gene in crabs and contains no pharmacokinetic data for the drug opilio_crab. |
| popPK | Ilges_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for sulbactam and durlobactam, not for the target drug opilio_crab. |
| popPK | Iswarya_2017 | irrelevant | 0 | 0 | The paper describes the immunological and biochemical properties of a protein (β-GBP) from a crab, not the pharmacokinetics of a drug named opilio_crab. |
| popPK | Iwaki_1996 | irrelevant | 0 | 0 | The paper describes the molecular cloning and characterization of alpha 2-macroglobulin in horseshoe crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Jabeen_2021 | irrelevant | 0 | 0 | The paper is about chitin extraction from crab shells and bacterial isolation, not the pharmacokinetics of a drug named opilio_crab. |
| popPK | Jeon_2016 | irrelevant | 0 | 0 | The paper studies bacteriophage therapy for Acinetobacter baumannii in mice and does not report pharmacokinetic parameters for the drug opilio_crab. |
| popPK | Karaiskos_2019 | irrelevant | 0 | 0 | The paper is a review of antibiotics for Gram-negative pathogens and does not mention opilio_crab or provide any pharmacokinetic parameters for it. |
| popPK | Karakonstantis_2026 | irrelevant | 0 | 0 | The paper is a systematic review of antibiotic resistance prevalence in bacteria and does not contain pharmacokinetic data for opilio_crab. |
| popPK | Kawabata_2022 | irrelevant | 0 | 0 | The paper studies the transfer of cesium and iodine in apple fruit, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Kawabata_2024 | irrelevant | 0 | 0 | The study investigates the translocation of cesium in apple trees, not the pharmacokinetics of the drug opilio_crab. |
| PGx | Kim_2025 | not_relevant | 0 | 0 | The paper studies bacterial resistance (tetB gene in Acinetobacter baumannii) and antibiotic susceptibility, not human pharmacogenomics or the effect of host genetic variants on drug PK/PD. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lenalidomide, not opilio_crab. |
| popPK | King_1984 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of kainic acid in crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Kong_2018 | irrelevant | 0 | 0 | The paper is an immunological study on scavenger receptors in mud crabs and does not report any pharmacokinetic parameters for opilio_crab. |
| popPK | Koush_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of indomethacin, not opilio_crab. |
| popPK | Kousouli_2018 | irrelevant | 0 | 0 | The paper is an epidemiological study on infection control and bacteremia incidence, not a pharmacokinetic study of a drug named opilio_crab. |
| popPK | Krajniak_1991 | irrelevant | 0 | 0 | The paper describes the identification and structure-activity relations of a peptide in blue crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Kubin_2025 | irrelevant | 0 | 0 | The paper is a review of Acinetobacter baumannii treatment strategies and does not contain pharmacokinetic data for the drug opilio_crab. |
| popPK | Kuncka_2026 | irrelevant | 0 | 0 | The paper is a review of CRAB treatment and does not report PK parameters for the drug opilio_crab. |
| popPK | Lagos_2001 | irrelevant | 0 | 0 | The paper describes the pharmacological and toxicological effects of sea anemone venom on crab nerves and mouse erythrocytes, not the pharmacokinetics of a drug named opilio_crab. |
| popPK | Landersdorfer_2018 | irrelevant | 0 | 0 | The study focuses on imipenem and tobramycin pharmacodynamics in a hollow-fiber model, not the pharmacokinetics of opilio_crab. |
| popPK | Lee_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of colistin, not opilio_crab. |
| popPK | Lenhard_2017 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of meropenem and polymyxin B against Acinetobacter baumannii, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The paper describes the cloning and function of a Dscam gene in mud crabs, not the pharmacokinetics of a drug named opilio_crab. |
| popPK | Li_2018 | irrelevant | 0 | 0 | The paper describes the immunological function of the Dscam protein in crabs, not the pharmacokinetics of a drug named opilio_crab. |
| PGx | Li_2018 | not_relevant | 0 | 0 | The paper describes the immune function of the Dscam gene in crabs, not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The paper is a molecular biology study on the TGF-β receptor in mud crabs, not a pharmacokinetic study of the drug opilio_crab. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | no_text gate: only 189 chars of text extracted (&lt; 400) |
| popPK | Liu_2019 | irrelevant | 0 | 0 | The paper describes the functional characterization of immune proteins in a crab, not the pharmacokinetics of a drug. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper describes the immunological function of a ficolin protein in a crab, not the pharmacokinetics of a drug named opilio_crab. |
| popPK | Liu_2025_2 | irrelevant | 0 | 0 | The paper describes phage therapy for bacterial infections and contains no pharmacokinetic data for opilio_crab. |
| PGx | Liu_2026 | not_relevant | 0 | 0 | The paper discusses bacterial resistance mutations in Acinetobacter baumannii, not human pharmacogenomics or PK/PD parameters. |
| popPK | Lou_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for eravacycline, not opilio_crab. |
| popPK | Lu_2021 | irrelevant | 0 | 0 | The paper studies the microbiological efficacy of Polymyxin B in human patients and does not report pharmacokinetic parameters for opilio_crab. |
| popPK | Makino_1989 | irrelevant | 0 | 0 | The paper describes the structural and functional properties of hemocyanin subunits in horseshoe crabs, not the pharmacokinetics of a drug. |
| popPK | Makino_1989_2 | irrelevant | 0 | 0 | The paper studies the oxygen-binding properties of hemocyanin in horseshoe crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Manríquez_2021 | irrelevant | 0 | 0 | The paper is an ecological study on mussels and climate change stressors, not a pharmacokinetic study of the drug opilio_crab. |
| popPK | Massol_2024 | irrelevant | 0 | 0 | The paper is a review of cefiderocol pharmacokinetics and clinical outcomes, not a study of the drug opilio_crab. |
| popPK | McGaw_2007 | irrelevant | 0 | 0 | The paper studies oxygen uptake and gastric processing in crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | McGaw_2008 | irrelevant | 0 | 0 | The paper investigates gastric physiology in Dungeness crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | McGaw_2013 | irrelevant | 0 | 0 | The paper investigates specific dynamic action and gastric processing in crustaceans, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Melchior_1995 | irrelevant | 0 | 0 | The study investigates the clearance of proteases (trypsin) in horseshoe crabs, not the pharmacokinetics of the drug opilio_crab. |
| PGx | Mezcord_2023 | not_relevant | 0 | 0 | The paper studies bacterial heteroresistance in Acinetobacter baumannii, not human pharmacogenomics or PK/PD parameters. |
| popPK | Mezcord_2026 | irrelevant | 0 | 0 | The paper investigates the mechanism of cefiderocol resistance in Acinetobacter baumannii mediated by Vitamin B12, which is unrelated to the pharmacokinetics of opilio_crab. |
| popPK | Miao_2026 | irrelevant | 0 | 0 | The paper studies environmental contamination by Carbapenem-resistant Acinetobacter baumannii (CRAB), not the pharmacokinetics of the drug opilio_crab. |
| popPK | Mo_2024 | irrelevant | 0 | 0 | no_text gate: only 108 chars of text extracted (&lt; 400) |
| popPK | Mohd_2021 | irrelevant | 0 | 0 | no_text gate: only 135 chars of text extracted (&lt; 400) |
| popPK | Mohd_2023 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| popPK | Mullainadhan_1984 | irrelevant | 0 | 0 | The study investigates the clearance of foreign proteins (HRP and Hb) in mud crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Mullainadhan_1984_2 | irrelevant | 0 | 0 | The study investigates the clearance of dyes in the mud crab (Scylla serrata), not the pharmacokinetics of the drug opilio_crab. |
| popPK | Na_2021 | irrelevant | 0 | 0 | The paper studies the therapeutic effects of compound 62520 against Acinetobacter baumannii, not the pharmacokinetics of opilio_crab. |
| popPK | Nadim_1998 | irrelevant | 0 | 0 | The paper describes a neurophysiological model of the stomatogastric nervous system in crabs and does not contain any pharmacokinetic data for the drug opilio_crab. |
| popPK | Nakao_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of endotoxin in rats, not the drug opilio_crab. |
| popPK | Nazer_2015 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy and safety of colistin, not the pharmacokinetics of opilio_crab. |
| popPK | Ng_2004 | irrelevant | 0 | 0 | The paper describes the immunological function of C-reactive protein in horseshoe crabs and does not report pharmacokinetic parameters for the drug opilio_crab. |
| popPK | Nishikawa_2025 | irrelevant | 0 | 0 | The paper reports acute toxicity (EC50/LC50) and transcriptomic effects of local anesthetics (lidocaine/dibucaine) in crab larvae, not pharmacokinetic parameters for opilio_crab. |
| popPK | ODonnell_2021 | irrelevant | 0 | 0 | The paper is a review of treatment options for carbapenem-resistant Acinetobacter baumannii (CRAB) infections and does not contain pharmacokinetic data for the drug opilio_crab. |
| popPK | Onita_2025 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of sulbactam, not opilio_crab. |
| popPK | Onita_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of sulbactam, not opilio_crab. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review on marine bioactives for cosmetics and does not contain pharmacokinetic data for the drug opilio_crab. |
| popPK | Parkinson_2000 | irrelevant | 0 | 0 | The paper is a physiological study on muscle activation properties in crustaceans, not a pharmacokinetic study of a drug. |
| popPK | Pham_2026 | irrelevant | 0 | 0 | The paper is an epigenetic study on mangrove crabs measuring DNA methylation and contaminant levels, not a pharmacokinetic study of the drug opilio_crab. |
| popPK | Pouya_2024 | irrelevant | 0 | 0 | The study is an in vitro/infection model evaluation of ceftazidime/avibactam against bacteria, not a pharmacokinetic study of the drug opilio_crab. |
| popPK | Pratheepa_2017 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of toxins (TTX/STX) in fish and crabs, not the drug opilio_crab. |
| popPK | Qu_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of polymyxin B and minocycline in an in vitro model, not the drug opilio_crab. |
| popPK | Que_2024 | irrelevant | 0 | 0 | The paper is a commentary on a new antibiotic (zosurabalpin) and does not contain pharmacokinetic data for opilio_crab. |
| popPK | Ramachandran_1997 | irrelevant | 0 | 0 | no_text gate: only 86 chars of text extracted (&lt; 400) |
| popPK | Remaili_2018 | irrelevant | 0 | 0 | The paper is an ecological study on hypersaline sediment recovery and bioturbation, containing no pharmacokinetic data for opilio_crab. |
| PGx | Rezk_2026 | not_relevant | 0 | 0 | The paper evaluates antimicrobial synergy in bacteria, not pharmacogenomic effects on PK/PD parameters in humans or other animals. |
| popPK | Riekkola_2024 | irrelevant | 0 | 0 | The paper is a fisheries management study modeling Dungeness crab fishing effort and whale entanglement risk, not a pharmacokinetic study of a drug. |
| PGx | Rivera-Ingraham_2027 | not_relevant | 0 | 0 | The paper studies the physiology and genetics of the European green crab (Carcinus maenas), not the pharmacogenomics of a drug in a subject named opilio_crab. |
| popPK | Robert_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fluoxetine in crabs, not the drug opilio_crab. |
| popPK | Rodrigues_2021 | irrelevant | 0 | 0 | The paper describes the extraction of chitin from crab shells using deep eutectic systems and is not a pharmacokinetic study of a drug. |
| popPK | Shan_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of diazepam in grass carp, not opilio_crab. |
| popPK | Shetlar_1989 | irrelevant | 0 | 0 | The paper describes in-vitro membrane transport mechanisms in crab gills, not the pharmacokinetics of a drug named opilio_crab. |
| popPK | Silva_2025 | irrelevant | 0 | 0 | The paper is a review of osteoarthritis treatments (glucosamine, chondroitin sulfate, hyaluronic acid) and does not mention opilio_crab or provide any pharmacokinetic parameters. |
| popPK | Simons_2021 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on the effects of a bacterial algicide on marine invertebrates, not a pharmacokinetic study of the drug opilio_crab. |
| popPK | Smith_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of meropenem in bacteria, not the pharmacokinetics of opilio_crab. |
| popPK | Song_2022 | irrelevant | 0 | 0 | The paper describes the immunological function of a protein in crabs, not the pharmacokinetics of a drug. |
| popPK | Sreekumar_2022 | irrelevant | 0 | 0 | The paper describes the biotechnological production and properties of chitosan, a biopolymer, and does not involve the drug opilio_crab or any pharmacokinetic parameters. |
| popPK | Su_2020 | irrelevant | 0 | 0 | The paper describes a C-type lectin protein in a crab, not the pharmacokinetics of a drug named opilio_crab. |
| popPK | Su_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tigecycline, not opilio_crab. |
| popPK | Sun_2018 | irrelevant | 0 | 0 | The paper studies dual oxidases in mud crabs and is not a pharmacokinetic study of the drug opilio_crab. |
| popPK | Sun_2021 | irrelevant | 0 | 0 | The paper is an immunological study on vitellogenin domains in crabs and does not report pharmacokinetic parameters for the drug opilio_crab. |
| popPK | Tan_2000 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of a recombinant horseshoe crab protein (SSCrFCES), not the drug opilio_crab. |
| popPK | Tan_2021 | irrelevant | 0 | 0 | The paper describes a clinical case of phage therapy for a bacterial infection and does not contain any pharmacokinetic data for the drug opilio_crab. |
| popPK | Tang_2012 | irrelevant | 0 | 0 | The study evaluates the therapeutic efficacy of antibiotics (colistimethate, imipenem, meropenem) in a mouse pneumonia model and does not report pharmacokinetic parameters for the drug opilio_crab. |
| popPK | Tang_2024 | irrelevant | 0 | 0 | no_text gate: only 89 chars of text extracted (&lt; 400) |
| popPK | Terzi_2025 | irrelevant | 0 | 0 | The paper is a review of zosurabalpin, not a pharmacokinetic study of opilio_crab. |
| popPK | Tidwong_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of fosfomycin, not opilio_crab. |
| popPK | Tucker_2025 | irrelevant | 0 | 0 | The paper studies a drug delivery system for fosfomycin in a rat model of osteomyelitis and does not report pharmacokinetic parameters for opilio_crab. |
| popPK | Turner_2013 | irrelevant | 0 | 0 | The paper studies crustacean hyperglycaemic hormone in a crab, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Vitale_1999 | irrelevant | 0 | 0 | no_text gate: only 149 chars of text extracted (&lt; 400) |
| PGx | Vodarici_2026 | not_relevant | 0 | 0 | The paper is a narrative review on antimicrobial synergy and resistance mechanisms in Gram-negative bacteria, not a pharmacogenomic study on opilio_crab. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The paper describes an immune protein (SpMD2) in mud crabs and its role in bacterial clearance, not the pharmacokinetics of a drug named opilio_crab. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper describes a bacteriophage for treating bacterial infections, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of cefoperazone-sulbactam and glutamine against bacteria, not the pharmacokinetics of opilio_crab. |
| popPK | Wei_2020 | irrelevant | 0 | 0 | The paper investigates the immunoregulatory role of a crustacean peptide in mud crabs, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Wei_2022 | irrelevant | 0 | 0 | The paper studies the immunomodulatory role of a neuropeptide in a mud crab, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Wei_2026 | irrelevant | 0 | 0 | The paper is a study on the growth and histology of Chinese mitten crabs, not a pharmacokinetic study of the drug opilio_crab. |
| popPK | Weiss_2000 | irrelevant | 0 | 0 | The paper studies a peptide derived from horseshoe crab protein (LALF) for its bactericidal activity, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Weiss_2003 | irrelevant | 0 | 0 | The paper is a neurophysiological study on FMRFamide peptides in crustaceans and does not report pharmacokinetic parameters for opilio_crab. |
| PGx | Weydemann_1995 | not_relevant | 0 | 0 | The paper describes heterologous protein expression in yeast, not pharmacogenomics or PK/PD parameters of opilio_crab. |
| popPK | Wintachai_2022 | irrelevant | 0 | 0 | The paper studies a bacteriophage and colistin against bacteria, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Yan_2025 | irrelevant | 0 | 0 | The paper reports biochemical and hematological reference intervals in macaques and does not contain pharmacokinetic data for opilio_crab. |
| popPK | Yang_2019 | irrelevant | 0 | 0 | The paper is a molecular biology study on the p38 MAPK gene in mud crabs, not a pharmacokinetic study of the drug opilio_crab. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The paper is a molecular biology study on a transcription factor in mud crabs, not a pharmacokinetic study of the drug opilio_crab. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for polymyxin B, not opilio_crab. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper is a clinical study on Acinetobacter baumannii bacteremia and does not report pharmacokinetic parameters for opilio_crab. |
| PGx | Yao_2022 | not_relevant | 0 | 0 | The paper studies gene regulation of vitellogenin in mud crabs using RNAi, not pharmacogenomics of a drug's PK/PD parameters. |
| popPK | Zang_2023 | irrelevant | 0 | 0 | The paper is a computational study on neuronal morphology and channel conductances in crabs, containing no pharmacokinetic data for the drug opilio_crab. |
| popPK | Zhang_2010 | irrelevant | 0 | 0 | The paper studies the toxicity of heavy metals on crab sperm acrosome reaction, not the pharmacokinetics of the drug opilio_crab. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The paper is a study on innate immune responses and metabolic alterations in mud crabs infected with bacteria, not a pharmacokinetic study of a drug. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper is a robotics engineering study on crab-inspired leg design and contains no pharmacokinetic data for the drug opilio_crab. |
| PGx | Zhang_2023 | not_relevant | 0 | 0 | The paper describes the immune function of Dscam splice variants in crabs, not a pharmacogenomic effect on a drug's PK or PD parameters. |
| popPK | Zhang_2023_2 | irrelevant | 0 | 0 | The paper is an immunological study on Dscam in crabs, not a pharmacokinetic study of a drug. |
| popPK | Zhao_2022 | irrelevant | 0 | 0 | The paper describes the immunological function of a protein (ficolin) in a crab, not the pharmacokinetics of a drug. |
| popPK | Zhou_2018 | irrelevant | 0 | 0 | The paper is an immunological study on the IMD signaling pathway in mud crabs and contains no pharmacokinetic data for the drug opilio_crab. |
| popPK | Zhou_2019 | irrelevant | 0 | 0 | The paper is a molecular biology study on immune signaling in mud crabs and contains no pharmacokinetic data for the drug opilio_crab. |
| popPK | Zhou_2022 | irrelevant | 0 | 0 | The paper describes the immunological function of a C-type lectin in crabs, not the pharmacokinetics of a drug named opilio_crab. |
| popPK | Zhou_2022_2 | irrelevant | 0 | 0 | The paper is an immunological study on the FADD gene in crabs, not a pharmacokinetic study of a drug. |
| PGx | Zhu_2025 | not_relevant | 0 | 0 | The paper analyzes gene expression related to carapace color in crabs and does not report any pharmacokinetic or pharmacodynamic effects of a drug. |
| popPK | van_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of polymyxin B in mice, not the pharmacokinetics of opilio_crab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bopilio_crab%5D&amp;body=Drug%3A%20opilio_crab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_opilio_crab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
