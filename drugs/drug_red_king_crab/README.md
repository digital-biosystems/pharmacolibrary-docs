<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Red king crab&quot;}]"></div>

# Red king crab

- **generic name:** Red king crab
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10526](https://go.drugbank.com/drugs/DB10526) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Crab">Wikipedia</a></small></p>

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
| 2026-12-14 20:09 | 20:08 | 0/0/0 | 0/0/0 | 0/0/0 | 706,633/22,919 | einfracz / qwen3.8-27b | 13 | 3/10 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 303 matched, 168 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_17 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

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
| `Menzorova_2008.pdf` | Menzorova NI et al., [Phosphatases and phosphodiesterases is…, Prikladnaia biokhimiia i mi… (2008) | pd | 4 |  | [18491606](https://www.ncbi.nlm.nih.gov/pubmed/18491606) | metadata signals extractable PD data (IC50) |
| `Mo_2024.pdf` | Mo N et al., Activation and characterization of G pr…, Comparative biochemistry an… (2024) | pd | 4 | [10.1016/j.cbpa.2023.111563](https://doi.org/10.1016/j.cbpa.2023.111563) | [38122925](https://www.ncbi.nlm.nih.gov/pubmed/38122925) | metadata signals extractable PD data (EC50) |
| `Murray_1988.pdf` | Murray TF et al., Evidence for heterogeneity of muscarini…, Brain research bulletin (1988) | pd | 4 | [10.1016/0361-9230(88)90230-4](https://doi.org/10.1016/0361-9230(88)90230-4) | [3191405](https://www.ncbi.nlm.nih.gov/pubmed/3191405) | metadata signals extractable PD data (IC50) |
| `Ramachandran_1997.pdf` | Ramachandran S et al., Effect of copper and cadmium on three M…, Ecotoxicology and environme… (1997) | pd | 4 | [10.1006/eesa.1996.1508](https://doi.org/10.1006/eesa.1996.1508) | [9126437](https://www.ncbi.nlm.nih.gov/pubmed/9126437) | metadata signals extractable PD data (EC50) |
| `Smiley_1994.pdf` | Smiley JW et al., Distribution and characterization of an…, Comparative biochemistry an… (1994) | pd | 4 | [10.1016/0300-9629(94)90332-8](https://doi.org/10.1016/0300-9629(94)90332-8) | [7915656](https://www.ncbi.nlm.nih.gov/pubmed/7915656) | metadata signals extractable PD data (IC50) |
| `Tang_2024.pdf` | Tang Y et al., Identification of ETH receptor and its…, Comparative biochemistry an… (2024) | pd | 4 | [10.1016/j.cbpa.2024.111692](https://doi.org/10.1016/j.cbpa.2024.111692) | [38977174](https://www.ncbi.nlm.nih.gov/pubmed/38977174) | metadata signals extractable PD data (EC50) |
| `Zhang_2016.pdf` | Zhang Y et al., Identification of the major allergenic…, Molecular immunology (2016) | pd | 4 | [10.1016/j.molimm.2016.05.003](https://doi.org/10.1016/j.molimm.2016.05.003) | [27208437](https://www.ncbi.nlm.nih.gov/pubmed/27208437) | metadata signals extractable PD data (sigmoid) |

<sub>queue written 2026-12-14 20:07 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbey_2022 | irrelevant | 0 | 0 | The paper is an in-vitro microbiology study evaluating the antibacterial activity of omadacycline against Acinetobacter baumannii, not a pharmacokinetic study of red_king_crab. |
| popPK | Acharya_2025 | irrelevant | 0 | 0 | The paper is an ethnozoological study documenting traditional animal-based medicine in India and contains no pharmacokinetic data for red_king_crab. |
| popPK | Alexander_2017 | irrelevant | 0 | 0 | The paper is a functional characterization of neuropeptide receptors in the green shore crab (Carcinus maenas) and does not involve the drug red_king_crab or any pharmacokinetic modeling. |
| popPK | Alexander_2018 | irrelevant | 0 | 0 | The paper describes the functional characterization of a neuropeptide (DH31) in the green shore crab, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Arueira_2025 | irrelevant | 0 | 0 | The paper is an ecological study on predator-prey dynamics in sandy beach macrofauna and contains no pharmacokinetic data for red_king_crab. |
| popPK | Arun_2026 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacodynamic study of antibiotics against bacteria, not a pharmacokinetic study of the drug red_king_crab. |
| PGx | Bai_2026 | not_relevant | 0 | 0 | The paper studies population genetics of Chinese mitten crab, not pharmacogenomics of red king crab. |
| popPK | Beganovic_2021 | irrelevant | 0 | 0 | no_text gate: only 186 chars of text extracted (&lt; 400) |
| popPK | Bhuiyan_2026 | irrelevant | 0 | 0 | The paper is an ecological study on crab invasion dynamics and contains no pharmacokinetic data for red_king_crab. |
| popPK | Bian_2019 | irrelevant | 0 | 0 | no_text gate: only 210 chars of text extracted (&lt; 400) |
| popPK | Bjerregaard_2005 | irrelevant | 0 | 0 | The study investigates cadmium pharmacokinetics in the shore crab (Carcinus maenas), not the drug red_king_crab. |
| popPK | Bunjoungmanee_2024 | irrelevant | 0 | 0 | The paper is a clinical epidemiological study on Acinetobacter baumannii infection in pediatric patients and contains no pharmacokinetic data for red_king_crab. |
| popPK | Cammarata_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for sulbactam and durlobactam, not for the drug red_king_crab. |
| popPK | Campos_2022 | irrelevant | 0 | 0 | The paper studies the body condition and energy content of the shore crab (Carcinus maenas) and is not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Cesar-Ribeiro_2021 | irrelevant | 0 | 0 | no_text gate: only 142 chars of text extracted (&lt; 400) |
| PGx | Chiglintseva_2024 | not_relevant | 0 | 0 | The paper describes the engineering of artificial ribonucleases for cancer therapy in mice and does not involve red king crab or pharmacogenomics. |
| popPK | Cojutti_2026 | irrelevant | 0 | 0 | The study reports population PK parameters for cefiderocol, not red_king_crab. |
| popPK | Condini_2024 | irrelevant | 0 | 0 | The paper is an ecological study on fish abundance and physicochemical variables, containing no pharmacokinetic data for red_king_crab. |
| popPK | Cuculescu_1999 | irrelevant | 0 | 0 | The paper studies thermal acclimation and membrane lipid composition in crabs, not the pharmacokinetics of a drug. |
| popPK | Dai_2025 | irrelevant | 0 | 0 | The paper is a systematic review of the pharmacokinetics of tigecycline, not red_king_crab. |
| popPK | Dai_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tigecycline, not red_king_crab. |
| popPK | Davran_2026 | irrelevant | 0 | 0 | The paper is a review of marine bioactive compounds and does not report pharmacokinetic parameters for the drug red_king_crab. |
| popPK | Dettweiler_2020 | irrelevant | 0 | 0 | The paper studies the antimicrobial activity of pentagalloyl glucose against bacteria, not the pharmacokinetics of red_king_crab. |
| PGx | Ding_2018 | not_relevant | 0 | 0 | The paper studies the transcriptomic response of the Chinese mitten crab to a microsporidian parasite, not the pharmacogenomics of red king crab. |
| popPK | Drummond_2025 | irrelevant | 0 | 0 | The paper is a morphological study on hermit crabs (Pagurus bernhardus) and contains no pharmacokinetic data for red_king_crab. |
| popPK | Duan_2000 | irrelevant | 0 | 0 | The paper describes electrophysiological responses to neurotransmitters in crab neurons, not the pharmacokinetics of a drug called red_king_crab. |
| popPK | Dubey_2022 | irrelevant | 0 | 0 | The study evaluates the efficacy of disulfiram and meropenem against bacterial infections in mice and does not report pharmacokinetic parameters for red_king_crab. |
| popPK | El-Ghali_2023 | irrelevant | 0 | 0 | The paper is a review of sulbactam-durlobactam for treating bacterial infections, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Elumalai_2007 | irrelevant | 0 | 0 | no_text gate: only 119 chars of text extracted (&lt; 400) |
| popPK | Fang_2008 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for enrofloxacin in mud crab, not for the drug red_king_crab. |
| popPK | Fellous_2017 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on copper toxicity in kelp and crab larvae, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Feng_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oxytetracycline in Chinese mitten crab, not the drug red_king_crab. |
| PGx | Feng_2025 | not_relevant | 0 | 0 | The paper studies antibiotic synergy in bacteria, not pharmacogenomics in red king crab. |
| popPK | Fu_2016 | irrelevant | 0 | 0 | no_text gate: only 239 chars of text extracted (&lt; 400) |
| popPK | Fu_2025 | irrelevant | 0 | 0 | The paper is a review of sulbactam-durlobactam, which is a different drug from red_king_crab. |
| popPK | Futane_2023 | irrelevant | 0 | 0 | The paper is a review on aptamer-based biosensors for point-of-care diagnosis and contains no pharmacokinetic data for red_king_crab. |
| PGx | Gaitán-Espitia_2017 | not_relevant | 0 | 0 | The paper studies thermal physiology in a different crab species (Petrolisthes violaceus) and does not involve pharmacogenomics or red king crab. |
| popPK | Garcia_2015 | irrelevant | 0 | 0 | The paper studies neuropeptide receptor expression and ionic currents in a crab nervous system, not the pharmacokinetics of a drug called red_king_crab. |
| PGx | Gatti_2026 | not_relevant | 0 | 0 | The paper is a review of clinical evidence for beta-lactam antibiotics in human multidrug-resistant infections and does not report pharmacogenomic effects on PK/PD parameters for red_king_crab. |
| popPK | Gautrin_2010 | irrelevant | 0 | 0 | The paper is an epidemiological study on occupational asthma and allergy in snow crab workers, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Ghionna_2026 | irrelevant | 0 | 0 | The paper investigates saxitoxin occurrence in marine invertebrates (oysters, blue crabs, zooplankton) and does not involve the drug red_king_crab or any pharmacokinetic modeling. |
| popPK | Glowik_1997 | irrelevant | 0 | 0 | no_text gate: only 124 chars of text extracted (&lt; 400) |
| popPK | Godoy_1995 | irrelevant | 0 | 0 | The paper studies the behavioral effect of an opioid analog in a crab, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Golowasch_2009 | irrelevant | 0 | 0 | The paper is a biophysics study on membrane capacitance measurement in crab neurons and does not report pharmacokinetic parameters for the drug red_king_crab. |
| popPK | Granato_2004 | irrelevant | 0 | 0 | The paper studies pigment migration in a different crab species (Chasmagnathus granulata) and does not report pharmacokinetic parameters for red_king_crab. |
| popPK | Han_2022 | irrelevant | 0 | 0 | The paper reports in vitro antimicrobial susceptibility (MICs) of KBP-7072 against bacteria, not pharmacokinetic parameters for red_king_crab. |
| popPK | Ho_2025 | irrelevant | 0 | 0 | The paper describes pharmacodynamic modeling of antibiotic activity against bacteria, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ceftazidime-avibactam, not for the subject drug red_king_crab. |
| popPK | Jeebhay_2001 | irrelevant | 0 | 0 | The paper is a review of occupational seafood allergy and contains no pharmacokinetic data for red_king_crab. |
| popPK | Karakonstantis_2026 | irrelevant | 0 | 0 | The paper is a systematic review of antibiotic resistance prevalence in bacteria, not a pharmacokinetic study of red_king_crab. |
| popPK | Kawabata_2022 | irrelevant | 0 | 0 | The paper studies the transfer of cesium and iodine in apple fruit, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Kawabata_2024 | irrelevant | 0 | 0 | The study investigates the translocation of cesium in apple trees, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Khalil_2019 | irrelevant | 0 | 0 | The paper studies the antimicrobial activity of colistin and cotrimoxazole in a Galleria mellonella model, not the pharmacokinetics of red_king_crab. |
| PGx | Kim_2025 | not_relevant | 0 | 0 | The paper studies bacterial resistance (tetB gene in Acinetobacter baumannii) and antibiotic susceptibility, not human pharmacogenomics or PK/PD parameters of red_king_crab. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lenalidomide, not red_king_crab. |
| popPK | King_1984 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of kainic acid on crab neuromuscular junctions, not the pharmacokinetics of red_king_crab. |
| popPK | Kollef_2023 | irrelevant | 0 | 0 | The paper is a review of cefiderocol for treating bacterial infections, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Koush_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of indomethacin in mice, not red_king_crab. |
| popPK | Kousouli_2018 | irrelevant | 0 | 0 | The paper is an epidemiological study on infection control and bacteremia incidence, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Krajniak_1991 | irrelevant | 0 | 0 | The paper studies a peptide in the blue crab (Callinectes sapidus), not the drug red_king_crab, and reports pharmacodynamic data (EC50) rather than pharmacokinetic parameters. |
| popPK | Kufel_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cefiderocol, not red_king_crab. |
| popPK | Kufel_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of sulbactam-durlobactam, not red_king_crab. |
| popPK | Kuncka_2026 | irrelevant | 0 | 0 | The paper is a review of antibiotic treatment for Acinetobacter baumannii and does not involve the drug red_king_crab. |
| popPK | Lagos_2001 | irrelevant | 0 | 0 | The paper describes the pharmacological effects of sea anemone venom on crab nerves and mouse erythrocytes, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Landersdorfer_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of imipenem and tobramycin in a hollow-fiber infection model, not red_king_crab. |
| popPK | Latyshev_2019 | irrelevant | 0 | 0 | The paper investigates the anticancer activity of lipids from a crab, not the pharmacokinetics of a drug named red_king_crab. |
| popPK | Laustsen_2021 | irrelevant | 0 | 0 | The paper is a cross-sectional epidemiological study on occupational asthma and allergy in seafood workers, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Lee_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of colistin in humans, not red_king_crab. |
| popPK | Lenhard_2017 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamics of meropenem and polymyxin B against Acinetobacter baumannii, not the pharmacokinetics of red_king_crab. |
| PGx | Li_2018 | not_relevant | 0 | 0 | The paper studies immune gene function in crabs, not pharmacogenomics or drug PK/PD parameters. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | no_text gate: only 189 chars of text extracted (&lt; 400) |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper studies the antibacterial activity of MRX-8 and meropenem against bacteria, not the pharmacokinetics of red_king_crab. |
| PGx | Liu_2026 | not_relevant | 0 | 0 | The paper discusses antibiotic resistance in Acinetobacter baumannii, not pharmacogenomics in red_king_crab. |
| popPK | Lou_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for eravacycline, not red_king_crab. |
| popPK | Makino_1989 | irrelevant | 0 | 0 | The paper describes the structural biology and oxygen binding cooperativity of hemocyanin in horseshoe crabs, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Makino_1989_2 | irrelevant | 0 | 0 | The paper studies the oxygen-binding properties of hemocyanin in horseshoe crabs, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Marino_2025 | irrelevant | 0 | 0 | The paper is a clinical review on antibiotic therapy duration for bacterial infections and does not contain pharmacokinetic data for red_king_crab. |
| popPK | Matsuda_1985 | irrelevant | 0 | 0 | The paper studies radiation-induced chromosomal translocations in crab-eating monkeys, not the pharmacokinetics of the drug red_king_crab. |
| popPK | McBain_1984 | irrelevant | 0 | 0 | The paper is a pharmacological study on the neuromuscular junction of a hermit crab, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Menzorova_2008 | irrelevant | 0 | 0 | The paper describes the isolation and characterization of enzymes (phosphatases/phosphodiesterases) from the red king crab, not the pharmacokinetics of a drug administered to the crab. |
| PGx | Mezcord_2023 | not_relevant | 0 | 0 | The paper studies bacterial heteroresistance in Acinetobacter baumannii, not human pharmacogenomics or red_king_crab. |
| popPK | Mezcord_2026 | irrelevant | 0 | 0 | The paper studies the effect of vitamin B12 on cefiderocol resistance in bacteria, not the pharmacokinetics of red_king_crab. |
| popPK | Miao_2026 | irrelevant | 0 | 0 | The paper studies environmental contamination by Carbapenem-resistant Acinetobacter baumannii (CRAB), not the pharmacokinetics of the drug red_king_crab. |
| popPK | Mo_2024 | irrelevant | 0 | 0 | no_text gate: only 108 chars of text extracted (&lt; 400) |
| popPK | Mohd_2021 | irrelevant | 0 | 0 | no_text gate: only 135 chars of text extracted (&lt; 400) |
| popPK | Mohd_2023 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| popPK | Murray_1988 | irrelevant | 0 | 0 | The paper describes in vitro receptor binding kinetics (Kd, Bmax) in molluscs and crabs, not the pharmacokinetic disposition of a drug. |
| popPK | Mycroft-West_2019 | irrelevant | 0 | 0 | The paper describes the in vitro inhibition of BACE1 by a glycosaminoglycan extract from the crab *Portunus pelagicus*, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Nadim_1998 | irrelevant | 0 | 0 | The paper is a computational neuroscience study on the stomatogastric nervous system of a crab, not a pharmacokinetic study of a drug. |
| popPK | Nishikawa_2025 | irrelevant | 0 | 0 | The paper is a toxicology study on red-clawed crabs (Chiromantes haematocheir) exposed to local anesthetics, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Nässel_1993 | irrelevant | 0 | 0 | The paper is a neuroanatomical study of pigment-dispersing hormone in flies, not a pharmacokinetic study of red_king_crab. |
| popPK | ODonnell_2021 | irrelevant | 0 | 0 | The paper is a review of treatment options for carbapenem-resistant Acinetobacter baumannii (CRAB) infections and does not report pharmacokinetic parameters for the drug red_king_crab. |
| popPK | OLeary_2017 | irrelevant | 0 | 0 | The paper studies the parasitic infection of fiddler crabs by Hematodinium perezi and does not involve the drug red_king_crab or any pharmacokinetic parameters. |
| popPK | Olney_2023 | irrelevant | 0 | 0 | The paper is a review of beta-lactam antibiotics in pediatric patients and does not involve the drug red_king_crab. |
| popPK | Onita_2025 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of sulbactam, not red_king_crab. |
| popPK | Onita_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of sulbactam in humans, not red_king_crab. |
| popPK | Pan_2006 | irrelevant | 0 | 0 | The paper is a toxicology study on a marine crab (Charybdis japonica) investigating biomarkers of cadmium exposure, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Pankau_2022 | irrelevant | 0 | 0 | The paper investigates the physiological effects of manganese exposure in invertebrates (Drosophila, crustaceans) and does not report pharmacokinetic parameters for the drug red_king_crab. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review on marine bioactives for cosmetics and does not contain pharmacokinetic data for red_king_crab. |
| popPK | Parkinson_2000 | irrelevant | 0 | 0 | The paper is a study on muscle physiology and contractile properties in crustaceans, not a pharmacokinetic study of a drug. |
| popPK | Pham_2026 | irrelevant | 0 | 0 | The paper is an ecological/epigenetic study on the mangrove crab *Ucides occidentalis* and does not involve the drug red_king_crab or any pharmacokinetic parameters. |
| popPK | Pouya_2024 | irrelevant | 0 | 0 | The study is an in vitro/infection model evaluation of ceftazidime/avibactam against bacteria, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Qu_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of polymyxin B and minocycline in an in vitro model, not the drug red_king_crab. |
| popPK | Ragini_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro characterization of hydroxyapatite derived from crab shells, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Ramachandran_1997 | irrelevant | 0 | 0 | no_text gate: only 86 chars of text extracted (&lt; 400) |
| popPK | Remaili_2018 | irrelevant | 0 | 0 | The paper is an ecological study on hypersaline sediment remediation and organism tolerance, not a pharmacokinetic study of the drug red_king_crab. |
| PGx | Rezk_2026 | not_relevant | 0 | 0 | The paper evaluates antimicrobial synergy in bacteria, not pharmacogenomic effects on PK/PD parameters in red king crab. |
| popPK | Riekkola_2024 | irrelevant | 0 | 0 | The paper is a fisheries management study modeling Dungeness crab fishing effort and whale entanglement risk, not a pharmacokinetic study of a drug. |
| PGx | Rivera-Ingraham_2027 | not_relevant | 0 | 0 | The paper studies the European green crab (Carcinus maenas), not the red king crab, and focuses on physiological plasticity and invasion success rather than pharmacogenomic effects on drug PK/PD parameters. |
| popPK | Rodrigues_2021 | irrelevant | 0 | 0 | The paper is a materials science study on extracting chitin from brown crab shells using deep eutectic systems, not a pharmacokinetic study of a drug. |
| popPK | Rodríguez_2018 | irrelevant | 0 | 0 | The paper describes the isolation and characterization of a sea anemone toxin (PhcrTx2) and its effects on ion channels, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Russo_2023 | irrelevant | 0 | 0 | The paper is a clinical efficacy study comparing antibiotic regimens for pneumonia, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Serapide_2024 | irrelevant | 0 | 0 | The paper is a narrative review of antibiotic treatment for bacterial infections and does not contain pharmacokinetic data for the drug red_king_crab. |
| popPK | Shan_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of diazepam in grass carp, not the drug red_king_crab. |
| popPK | Shetlar_1989 | irrelevant | 0 | 0 | The paper describes in-vitro membrane transport mechanisms in a crab, not the pharmacokinetics of a drug. |
| popPK | Shields_2023 | irrelevant | 0 | 0 | The paper is a narrative review on treating Acinetobacter baumannii infections and does not report pharmacokinetic parameters for red_king_crab. |
| popPK | Silva_2025 | irrelevant | 0 | 0 | The paper is a review of osteoarthritis treatments (glucosamine, chondroitin sulfate, hyaluronic acid) and does not mention red_king_crab or provide any pharmacokinetic parameters. |
| popPK | Simons_2021 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on the effects of an algicide on marine invertebrates (copepods, blue crabs, oysters) and does not involve the drug red_king_crab or pharmacokinetic parameters. |
| popPK | Smiley_1994 | irrelevant | 0 | 0 | no_text gate: only 128 chars of text extracted (&lt; 400) |
| popPK | Smith_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of meropenem in bacteria, not the pharmacokinetics of red_king_crab. |
| popPK | Sreekumar_2022 | irrelevant | 0 | 0 | The paper describes the biotechnological production and properties of chitosan, a biopolymer, and contains no pharmacokinetic data for the drug red_king_crab. |
| popPK | Su_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tigecycline, not red_king_crab. |
| popPK | Takahashi_1979 | irrelevant | 0 | 0 | The paper studies radiation-induced chromosomal damage (dicentrics) in humans and monkeys, not the pharmacokinetics of red_king_crab. |
| popPK | Takahashi_1982 | irrelevant | 0 | 0 | The paper studies radiation-induced chromosome aberrations in lymphocytes, not the pharmacokinetics of red_king_crab. |
| popPK | Tan_2000 | irrelevant | 0 | 0 | The paper studies a recombinant horseshoe crab protein (SSCrFCES) for LPS neutralization, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Tang_2024 | irrelevant | 0 | 0 | no_text gate: only 89 chars of text extracted (&lt; 400) |
| popPK | Teerawattanapong_2018 | irrelevant | 0 | 0 | The paper is a systematic review of multidrug-resistant infections in Southeast Asian ICUs and contains no pharmacokinetic data for red_king_crab. |
| popPK | Tidwong_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the antibiotic fosfomycin, not the drug red_king_crab. |
| popPK | Tobari_1988 | irrelevant | 0 | 0 | The paper reports on radiation-induced translocations in crab-eating monkeys and does not contain any pharmacokinetic data for the drug red_king_crab. |
| popPK | Tucker_2025 | irrelevant | 0 | 0 | The paper studies a drug delivery system for fosfomycin in a rat model of osteomyelitis and does not report pharmacokinetic parameters for red_king_crab. |
| popPK | Vitale_1999 | irrelevant | 0 | 0 | no_text gate: only 149 chars of text extracted (&lt; 400) |
| PGx | Vodarici_2026 | not_relevant | 0 | 0 | The paper is a review of antimicrobial synergy in bacterial infections and does not report pharmacogenomic effects on PK/PD parameters for red_king_crab. |
| popPK | Wanamaker_2019 | irrelevant | 0 | 0 | The paper is a metabolomics study on Dungeness crabs regarding ocean acidification and hypoxia, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Wei_2026 | irrelevant | 0 | 0 | The paper is a study on the growth and physiology of Chinese mitten crabs, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | Weiss_2003 | irrelevant | 0 | 0 | The paper is a neurophysiological study on FMRFamide peptides in crustaceans, not a pharmacokinetic study of the drug red_king_crab. |
| PGx | Weydemann_1995 | not_relevant | 0 | 0 | The paper describes heterologous protein expression in yeast, not pharmacogenomics in red king crab. |
| popPK | Yan_2025 | irrelevant | 0 | 0 | The paper reports biochemical and hematological reference intervals in macaques and does not contain pharmacokinetic data for red_king_crab. |
| popPK | Yang_2022 | irrelevant | 0 | 0 | The paper studies minocycline susceptibility in bacteria (Acinetobacter baumannii), not the pharmacokinetics of red_king_crab. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for polymyxin B, not red_king_crab. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper is a clinical study of Acinetobacter baumannii bacteremia and does not report pharmacokinetic parameters for red_king_crab. |
| PGx | Yao_2022 | not_relevant | 0 | 0 | The paper studies gene regulation in mud crabs (Scylla paramamosain), not red king crabs, and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Zang_2023 | irrelevant | 0 | 0 | The paper is a computational study on neuronal morphology and channel conductances in crabs, not a pharmacokinetic study of a drug. |
| popPK | Zhang_2010 | irrelevant | 0 | 0 | The paper studies the toxicity of heavy metals on mud crab sperm, not the pharmacokinetics of the drug red_king_crab. |
| popPK | Zhang_2016 | irrelevant | 0 | 0 | The paper is an immunological study on crab allergens (hemocyanin) and does not report any pharmacokinetic parameters for a drug. |
| PGx | Zhang_2023 | not_relevant | 0 | 0 | The paper studies immune functions of Dscam splice variants in Chinese mitten crab, not pharmacogenomics or PK/PD parameters of red king crab. |
| PGx | Zhu_2025 | not_relevant | 0 | 0 | The paper studies gene expression related to carapace color in Chinese mitten crabs, not pharmacogenomics or PK/PD parameters in red king crabs. |
| popPK | van_2010 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on mud crabs (Scylla serrata) measuring biomarkers of contaminant exposure, not a pharmacokinetic study of the drug red_king_crab. |
| popPK | van_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of polymyxin B in mice, not the pharmacokinetics of red_king_crab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bred_king_crab%5D&amp;body=Drug%3A%20red_king_crab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_red_king_crab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
