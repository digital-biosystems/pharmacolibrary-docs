<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Bacillus subtilis&quot;}]"></div>

# Bacillus subtilis

- **generic name:** Bacillus subtilis
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11347](https://go.drugbank.com/drugs/DB11347) · **PubChem:** none
- **groups:** approved, investigational

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Bacillus_subtilis">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Yang_2021_growth_inhibition](drugs/drug_bacillus_subtilis/pd_Yang_2021_growth_inhibition.md) | growth inhibition ← NRP metabolites of B. subtilis fmb60 · inhibition effect | — | Yang J et al., [Inhibition of Microcystis aeruginosa b…, Sheng wu gong cheng xue bao… (2021) | [10.13345/j.cjb.200382](https://doi.org/10.13345/j.cjb.200382) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 16:14 | 31:08 | 0/0/0 | 1/0/0 | 0/0/0 | 1,178,645/77,129 | einfracz / qwen3.8-27b | 26 | 17/9 | 26/0 | 0 |

## Coverage

- **PubMed hits:** 1443 matched, 319 returned
- **screened:** 17  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_20 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ojha_2013.pdf` | Ojha D et al., Evaluation of anti-infective potential…, Journal of applied microbio… (2013) | pd | 5 | [10.1111/jam.12330](https://doi.org/10.1111/jam.12330) | [23957446](https://www.ncbi.nlm.nih.gov/pubmed/23957446) | metadata signals extractable PD data (EC50) |
| `Ahmad_2023.pdf` | Ahmad AA et al., Encapsulation of Dicranopteris linearis…, International journal of bi… (2023) | pd | 4 | [10.1016/j.ijbiomac.2023.126795](https://doi.org/10.1016/j.ijbiomac.2023.126795) | [37689304](https://www.ncbi.nlm.nih.gov/pubmed/37689304) | metadata signals extractable PD data (EC50) |
| `Chunthorng-Orn_2012.pdf` | Chunthorng-Orn J et al., Antimicrobial, antioxidant activities a…, Journal of the Medical Asso… (2012) | pd | 4 |  | [23964459](https://www.ncbi.nlm.nih.gov/pubmed/23964459) | metadata signals extractable PD data (EC50) |
| `Dechayont_2012.pdf` | Dechayont B et al., Comparison of antimicrobial, antioxidan…, Journal of the Medical Asso… (2012) | pd | 4 |  | [23964458](https://www.ncbi.nlm.nih.gov/pubmed/23964458) | metadata signals extractable PD data (EC50) |
| `Ghosh_2024.pdf` | Ghosh D et al., Antibacterial activity of hydrophobicit…, Journal of materials chemis… (2024) | pd | 4 | [10.1039/d3tb02801a](https://doi.org/10.1039/d3tb02801a) | [38436419](https://www.ncbi.nlm.nih.gov/pubmed/38436419) | metadata signals extractable PD data (EC50) |
| `Iqbal_2016.pdf` | Iqbal SM et al., ANTIOXIDANT, ANTIBACTERIAL AND GUT MODU…, Acta poloniae pharmaceutica (2016) | pd | 4 |  | [29638062](https://www.ncbi.nlm.nih.gov/pubmed/29638062) | metadata signals extractable PD data (EC50) |
| `Kastury_2015.pdf` | Kastury F et al., Ecotoxicity of neutral red (dye) and it…, Ecotoxicology and environme… (2015) | pd | 4 | [10.1016/j.ecoenv.2015.07.028](https://doi.org/10.1016/j.ecoenv.2015.07.028) | [26247897](https://www.ncbi.nlm.nih.gov/pubmed/26247897) | metadata signals extractable PD data (EC50) |
| `Khatua_2017.pdf` | Khatua S et al., Introducing a novel mushroom from mycop…, PloS one (2017) | pd | 4 | [10.1371/journal.pone.0178050](https://doi.org/10.1371/journal.pone.0178050) | [28552988](https://www.ncbi.nlm.nih.gov/pubmed/28552988) | metadata signals extractable PD data (EC50) |
| `Khatua_2022.pdf` | Khatua S et al., Exploring the Chemical Composition and…, International journal of me… (2022) | pd | 4 | [10.1615/IntJMedMushrooms.2022043758](https://doi.org/10.1615/IntJMedMushrooms.2022043758) | [35695590](https://www.ncbi.nlm.nih.gov/pubmed/35695590) | metadata signals extractable PD data (EC50) |
| `Labala_2020.pdf` | Labala RK et al., Small double-stranded RNA with anti-HIV…, International journal of bi… (2020) | pd | 4 | [10.1016/j.ijbiomac.2020.06.112](https://doi.org/10.1016/j.ijbiomac.2020.06.112) | [32553954](https://www.ncbi.nlm.nih.gov/pubmed/32553954) | metadata signals extractable PD data (EC50) |
| `Liu_2026.pdf` | Liu J et al., Chemical diversity of abietane diterpen…, Fitoterapia (2026) | pd | 4 | [10.1016/j.fitote.2026.107328](https://doi.org/10.1016/j.fitote.2026.107328) | [42242559](https://www.ncbi.nlm.nih.gov/pubmed/42242559) | metadata signals extractable PD data (IC50) |
| `Niu_2013.pdf` | Niu LY et al., Preparation and evaluation of antioxida…, Journal of food science and… (2013) | pd | 4 | [10.1007/s13197-011-0318-z](https://doi.org/10.1007/s13197-011-0318-z) | [24425887](https://www.ncbi.nlm.nih.gov/pubmed/24425887) | metadata signals extractable PD data (EC50) |
| `Nongthombam_2024.pdf` | Nongthombam KS et al., In Vitro Biological Activities of an En…, Indian journal of microbiol… (2024) | pd | 4 | [10.1007/s12088-024-01232-7](https://doi.org/10.1007/s12088-024-01232-7) | [39678975](https://www.ncbi.nlm.nih.gov/pubmed/39678975) | metadata signals extractable PD data (IC50) |
| `Pinteus_2015.pdf` | Pinteus S et al., Asparagopsis armata and Sphaerococcus c…, World journal of microbiolo… (2015) | pd | 4 | [10.1007/s11274-015-1797-2](https://doi.org/10.1007/s11274-015-1797-2) | [25588525](https://www.ncbi.nlm.nih.gov/pubmed/25588525) | metadata signals extractable PD data (IC50) |
| `Ren_2023.pdf` | Ren L et al., Four new cembranoids from the South Chi…, Natural product research (2023) | pd | 4 | [10.1080/14786419.2021.1948041](https://doi.org/10.1080/14786419.2021.1948041) | [34569875](https://www.ncbi.nlm.nih.gov/pubmed/34569875) | metadata signals extractable PD data (IC50) |
| `Tanvir_2023.pdf` | Tanvir R et al., Fatty acid based antimicrobials from St…, Letters in applied microbio… (2023) | pd | 4 | [10.1093/lambio/ovad080](https://doi.org/10.1093/lambio/ovad080) | [37463795](https://www.ncbi.nlm.nih.gov/pubmed/37463795) | metadata signals extractable PD data (EC50) |
| `Wang_2026.pdf` | Wang Y et al., Etiology and Control of Panax notoginse…, Plant disease (2026) | pd | 4 | [10.1094/PDIS-02-25-0378-RE](https://doi.org/10.1094/PDIS-02-25-0378-RE) | [41854419](https://www.ncbi.nlm.nih.gov/pubmed/41854419) | metadata signals extractable PD data (EC50) |
| `Wong_2014.pdf` | Wong MH et al., Antioxidant and antimicrobial propertie…, Asian Pacific journal of tr… (2014) | pd | 4 | [10.12980/APJTB.4.2014C1129](https://doi.org/10.12980/APJTB.4.2014C1129) | [25182724](https://www.ncbi.nlm.nih.gov/pubmed/25182724) | metadata signals extractable PD data (EC50) |
| `Zhou_2021.pdf` | Zhou XG et al., Combined Use of PGPRs and Reduced Rates…, Plant disease (2021) | pd | 4 | [10.1094/PDIS-07-20-1596-RE](https://doi.org/10.1094/PDIS-07-20-1596-RE) | [32931392](https://www.ncbi.nlm.nih.gov/pubmed/32931392) | metadata signals extractable PD data (EC50) |
| `Dai_2022.pdf` | Dai Y et al., Bacillus subtilis plays a role in the i…, Epilepsy research (2022) | pgx | 7 | [10.1016/j.eplepsyres.2022.106925](https://doi.org/10.1016/j.eplepsyres.2022.106925) | [35526327](https://www.ncbi.nlm.nih.gov/pubmed/35526327) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |

<sub>queue written 2026-12-11 16:07 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbas_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and characterization of iron oxide nanoparticles, not the pharmacokinetics of *Bacillus subtilis*. |
| popPK | Abd_2001 | irrelevant | 0 | 0 | Bacillus subtilis is used as the test organism in a microbiological assay to measure the pharmacokinetics of ceftazidime in rabbits, not as the subject drug. |
| popPK | Abd_2004 | irrelevant | 0 | 0 | Bacillus subtilis is used as a reference organism for the assay, not the subject drug. |
| popPK | Abd_2004_2 | irrelevant | 0 | 0 | Bacillus subtilis is used as a microbiological assay test organism, not as the subject drug. |
| popPK | Abdallah_2026 | irrelevant | 0 | 0 | The paper is a review on biogenic nanoparticles for antibiotic resistance and does not contain pharmacokinetic data for *Bacillus subtilis* or any specific drug. |
| popPK | Abdel_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro antimicrobial testing of new compounds, where *Bacillus subtilis* is used as a test organism (pathogen) rather than the subject drug. |
| popPK | Abdelaziz_2024 | irrelevant | 0 | 0 | The study evaluates the antimicrobial and antioxidant properties of a plant extract against Bacillus subtilis, not the pharmacokinetics of Bacillus subtilis itself. |
| popPK | Afzal_2026 | irrelevant | 0 | 0 | The paper focuses on antimicrobial activity and molecular docking of terpenoids from *Anagallis foemina* against *Acinetobacter baumannii*, containing no pharmacokinetic data for *Bacillus subtilis*. |
| popPK | Ahmad_2023 | irrelevant | 0 | 0 | The paper describes the encapsulation of a plant extract for antiulcer medication and reports antimicrobial activity against Bacillus subtilis, which is a microorganism, not a drug for which pharmacokinetics are being studied. |
| popPK | Akhtar_2017 | irrelevant | 0 | 0 | The study evaluates the antibacterial and antioxidant properties of a plant extract in vitro, with Bacillus subtilis serving as a test bacterial strain rather than a subject for pharmacokinetic analysis. |
| popPK | Akhtar_2020 | irrelevant | 0 | 0 | Bacillus subtilis is used as the organism for the microbiological assay to measure gentamicin concentrations, not as the subject drug for pharmacokinetic analysis. |
| popPK | Al-Khalaifah_2026 | irrelevant | 0 | 0 | The paper is a review of phytogenic feed additives in poultry nutrition and contains no data or pharmacokinetic models for *Bacillus subtilis* as a drug. |
| popPK | Aladesanmi_2006 | irrelevant | 0 | 0 | The study investigates antimicrobial and antioxidant properties of medicinal plants, with Bacillus subtilis serving as a test microorganism rather than a subject drug. |
| PGx | Albarracín_2020 | not_relevant | 0 | 0 | The paper describes microbiological interactions and metabolite production in Bacillus subtilis, not human pharmacogenomics or PK/PD parameters of a drug. |
| popPK | Alexandrino_2021 | irrelevant | 0 | 0 | The paper studies the antioxidant and antimicrobial properties of sunflower seed phenolic extracts, where Bacillus subtilis is used as a test organism for antimicrobial susceptibility (MIC/MBC), not as a subject for pharmacokinetic analysis of a drug. |
| popPK | Amanullah_2001 | irrelevant | 0 | 0 | The study is a bioreactor engineering/process simulation using Bacillus subtilis as a model organism, containing no pharmacokinetic parameters. |
| popPK | Anahtar_2026 | irrelevant | 0 | 0 | The paper describes the discovery of antibiotics against Neisseria gonorrhoeae using deep learning and contains no pharmacokinetic data for Bacillus subtilis. |
| popPK | Arancibia_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dibekacin, using Bacillus subtilis only as the biological agent for the microbiological assay, not as the subject drug. |
| popPK | Aratani_1976 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of gentamicin, sulbenicillin, and cephacetrile; Bacillus subtilis is used only as a biological test organism for antimicrobial assay. |
| popPK | Aratani_1978 | irrelevant | 0 | 0 | Bacillus subtilis is used as the test organism for antibiotic susceptibility testing, not as the subject drug for pharmacokinetic analysis. |
| popPK | Aratani_1979 | irrelevant | 0 | 0 | Bacillus subtilis is used as a test organism for assay methodology, not the subject drug of the pharmacokinetic study (which focuses on ampicillin and dibekacin). |
| popPK | Atolani_2020 | irrelevant | 0 | 0 | The paper studies Citrus sinensis seed oil soaps, and *Bacillus subtilis* is mentioned only as a test organism for antimicrobial activity, not as a drug for pharmacokinetic analysis. |
| popPK | Azzouni_2025 | irrelevant | 0 | 0 | The paper is a study on Vitex agnus-castus essential oil where Bacillus subtilis is used only as a test organism for antibacterial activity, not as the subject drug for pharmacokinetic analysis. |
| PGx | BANERJEE_1964 | not_relevant | 0 | 0 | The paper studies the biosynthesis of an antifungal peptide (mycobacillin) in Bacillus subtilis, not the pharmacokinetics or pharmacodynamics of a drug in a host. |
| popPK | Basak_2024 | irrelevant | 0 | 0 | The paper is a pharmacological evaluation of a mushroom extract where Bacillus subtilis is only mentioned as a target organism for antimicrobial testing, not as the subject drug for pharmacokinetic analysis. |
| popPK | Bayer_1997 | irrelevant | 0 | 0 | The paper investigates the role of Staphylococcus aureus alpha-toxin in endocarditis virulence and mentions Bacillus subtilis only as a diagnostic control organism for platelet microbicidal activity, not as the subject drug for pharmacokinetic analysis. |
| popPK | Behsaz_2026 | irrelevant | 0 | 0 | The paper focuses on the discovery of a novel peptide (edaphochelin A) against Candida, not the pharmacokinetics of Bacillus subtilis. |
| PGx | Bendjaballah_2026 | not_relevant | 0 | 0 | The paper reviews enzyme engineering and taxonomy of Geobacillus and Bacillus subtilis, but does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Benek_2024 | irrelevant | 0 | 0 | The paper investigates the antimicrobial and antioxidant properties of a mushroom extract; Bacillus subtilis is used as a test bacterial strain, not as a subject drug for pharmacokinetic analysis. |
| popPK | Benkhaira_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacological properties of essential oil, using Bacillus subtilis only as a test organism for antimicrobial activity, rather than as the subject drug for pharmacokinetic analysis. |
| popPK | Bhagat_2020 | irrelevant | 0 | 0 | The paper describes *Bacillus subtilis* as a bacterial species used for antimicrobial susceptibility testing, not as a drug for which pharmacokinetic parameters are measured. |
| popPK | Biju_2026 | irrelevant | 0 | 0 | The paper is a review on endophytic metabolites and does not contain any pharmacokinetic data or quantitative disposition parameters for Bacillus subtilis. |
| popPK | Bondarenko_2010 | irrelevant | 0 | 0 | The study is a toxicity/ecotoxicology investigation of Bacillus subtilis as a model organism, containing no pharmacokinetic parameters for the drug Bacillus subtilis. |
| popPK | Bondarenko_2013 | irrelevant | 0 | 0 | The paper studies the antibacterial activity of silver nanoparticles against Bacillus subtilis, not the pharmacokinetics of the drug Bacillus subtilis. |
| popPK | Boro_2025 | irrelevant | 0 | 0 | The study focuses on the expression, purification, and in vivo activity of a recombinant enzyme derived from Bacillus subtilis, not the pharmacokinetics of Bacillus subtilis itself or a drug administered as such. |
| popPK | Bouslamti_2022 | irrelevant | 0 | 0 | The paper studies the antimicrobial activity of plant extracts against Bacillus subtilis, not the pharmacokinetics of Bacillus subtilis as a drug. |
| PGx | Brodiazhenko_2022 | not_relevant | 2 | 8 | The paper investigates antibiotic resistance mechanisms in bacteria (L. monocytogenes, B. subtilis) and reports MIC changes and post-antibiotic effects, not human pharmacogenomic effects on drug PK/PD parameters. |
| popPK | Brugnari_2018 | irrelevant | 0 | 0 | The paper investigates the antioxidant and antimicrobial properties of a mushroom, where Bacillus subtilis is used as a test microorganism for antimicrobial susceptibility, not as the subject drug for pharmacokinetic modeling. |
| popPK | Bugyei_1999 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of enrofloxacin, and *Bacillus subtilis* is used only as a biological assay method for measuring drug levels, not as the subject drug. |
| popPK | Cadórniga_1990 | irrelevant | 0 | 0 | Bacillus Subtilis is used only as the microbiological assay organism for measuring cefroxadine concentrations; the pharmacokinetic data (CL, V, half-life) are for cefroxadine in humans, not for Bacillus Subtilis. |
| PGx | Castro-Cerritos_2018 | not_relevant | 0 | 0 | The paper analyzes proteomic changes in Bacillus subtilis (a bacterium) during starvation and does not involve human pharmacogenomics or pharmacokinetics/pharmacodynamics. |
| popPK | Cavallero_2025 | irrelevant | 0 | 0 | The paper studies the antimicrobial activity of bee pollen against Bacillus subtilis (a test organism) and has no pharmacokinetic data. |
| popPK | Chan_2020 | irrelevant | 0 | 0 | The paper studies the antioxidant effects of a fermented red bean extract produced by *Bacillus subtilis*, not the pharmacokinetics of *Bacillus subtilis* itself. |
| PGx | Chandra_1967 | not_relevant | 0 | 0 | The paper reports microbial genetics (antibiotic sensitivity mutants), which is not pharmacogenomics (study of human genetics affecting drug response). |
| popPK | Chen_2008 | irrelevant | 0 | 0 | The paper studies the antimicrobial activity of volatiles produced by *Bacillus subtilis* on the pathogen *Botrytis cinerea*, containing no pharmacokinetic data. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper is a microbiological study on the efficacy of Bacillus subtilis as a probiotic in treating Salmonella infections in chickens, and it contains no pharmacokinetic data or disposition parameters. |
| popPK | Cheng_2025 | irrelevant | 0 | 0 | The paper investigates the biocontrol efficacy of *Bacillus subtilis* volatiles against a fungal pathogen, not the pharmacokinetics of *Bacillus subtilis* as a drug in an animal or human host. |
| PGx | Choi_2024 | not_relevant | 0 | 0 | The paper focuses on metabolic engineering of Bacillus subtilis for galactose utilization, not on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Chunthorng-Orn_2012 | irrelevant | 0 | 0 | no_text gate: only 116 chars of text extracted (&lt; 400) |
| popPK | DAtri_2025 | irrelevant | 0 | 0 | The paper describes an immunology study using synthetic particles derived from Bacillus subtilis to deliver peptide antigens; it does not study the pharmacokinetics of Bacillus subtilis as a drug. |
| popPK | Dai_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of Bacillus subtilis's effect on ABCB1 transporters and does not report pharmacokinetic parameters for Bacillus subtilis itself. |
| PGx | Dai_2022 | not_relevant | 0 | 1 | The paper studies the effect of the bacterium Bacillus subtilis on drug transport, not the effect of a gene variant or genotype on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Dai_2023 | irrelevant | 0 | 0 | The study investigates the toxicokinetics of cadmium (Cd) in crayfish, using Bacillus subtilis only as a dietary supplement/co-administered agent, not as the subject drug. |
| popPK | Dechayont_2012 | irrelevant | 0 | 0 | The paper describes an antimicrobial susceptibility test (MIC) of a fruit extract against Bacillus subtilis, which is a microbiology study, not a pharmacokinetic study of Bacillus subtilis as a drug. |
| popPK | Del_1990 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the drug roxithromycin, using Bacillus subtilis only as a reference organism for microbiological assay. |
| popPK | Deng_2022 | irrelevant | 0 | 0 | The study focuses on *Bacillus subtilis* as the bacterial target for antimicrobial activity (MIC), not as the subject of a pharmacokinetic study, and the PK parameters refer to the test compound, not *Bacillus subtilis*. |
| popPK | Deryabina_2016 | irrelevant | 0 | 0 | The study investigates the toxicity of nanomaterials on Bacillus subtilis as a biosensor organism, rather than performing pharmacokinetic analysis of Bacillus subtilis as a drug. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a regulatory safety assessment (QPS) for microbial agents in food/feed and contains no pharmacokinetic data for Bacillus subtilis. |
| popPK | Ebrahim_2016 | irrelevant | 0 | 0 | The paper describes the isolation and biological activity (cytotoxicity/antibacterial) of metabolites from a fungus, using *Bacillus subtilis* only as a co-culture partner or biological test strain, with no pharmacokinetic data. |
| popPK | El-Saadony_2026 | irrelevant | 0 | 0 | The paper is a review of flavonoids and does not involve the drug bacillus_subtilis or report any pharmacokinetic parameters. |
| PGx | Elshafey_2025 | not_relevant | 0 | 0 | The paper evaluates the antibacterial and anti-Alzheimer activities of natural extracts, not the pharmacogenomics of Bacillus subtilis. |
| popPK | Fang_1999 | irrelevant | 0 | 0 | The paper studies the in vitro folding kinetics of a Bacillus subtilis ribozyme, which is a mechanistic study unrelated to the pharmacokinetics of a drug named "bacillus_subtilis". |
| popPK | Farias_2013 | irrelevant | 0 | 0 | The paper investigates the antimicrobial activity of plant extracts against Bacillus subtilis, not the pharmacokinetics of Bacillus subtilis as a drug. |
| PGx | Feng_2019 | not_relevant | 0 | 0 | The paper describes the heterologous expression of a bacterial enzyme for food processing, not a pharmacogenomic effect of a gene variant on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Ferreira_2016 | irrelevant | 0 | 0 | The paper evaluates the antimicrobial activity of spider venom against *Bacillus subtilis* as a test organism, not the pharmacokinetics of the drug *bacillus_subtilis*. |
| popPK | Gallagher_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics/pharmacodynamics of meropenem for treating Pseudomonas keratitis, using Bacillus subtilis only as a test organism for antimicrobial activity, not as the drug subject. |
| popPK | Ghosh_2024 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| PGx | Goldthwaite_1970 | not_relevant | 0 | 0 | The paper describes genetic mapping of antibiotic resistance markers in Bacillus subtilis but does not report pharmacogenomic effects on PK or PD parameters of a drug. |
| PGx | Gopinathan_2015 | not_relevant | 0 | 0 | The paper investigates the toxicological effects of malachite green on soil organisms and does not contain any pharmacogenomic data or pharmacokinetic/pharmacodynamic parameters for bacillus_subtilis. |
| popPK | Gouda_2024 | irrelevant | 0 | 0 | The paper describes the antimicrobial efficacy of silver nanoparticles against *Bacillus subtilis* (microbial subject) rather than the pharmacokinetics of *Bacillus subtilis* as a drug. |
| popPK | Goudah_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cefepime, using Bacillus subtilis only as a test organism for microbiological assay, not as the subject drug. |
| popPK | Grospiron_2026 | irrelevant | 0 | 0 | The study evaluates Bacillus subtilis as a probiotic treatment for broiler chickens (focusing on growth, meat quality, and gut health) and does not report pharmacokinetic parameters (CL, V, etc.) for the organism itself. |
| popPK | Guo_2019 | irrelevant | 0 | 0 | The study assesses the efficacy of Bacillus subtilis in reducing aflatoxin levels in dairy cows, not the pharmacokinetic parameters of Bacillus subtilis itself. |
| PGx | Guo_2024 | not_relevant | 0 | 0 | The paper characterizes the enzymatic activity and localization of a native B. subtilis protein (YisK) and has no relation to pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Gupta_2022 | irrelevant | 0 | 0 | The paper describes phosphate-solubilizing bacteria (PSRB) including Bacillus subtilis strains used as biofertilizers, and contains no pharmacokinetic data. |
| popPK | Hafez_2024 | irrelevant | 0 | 0 | The paper is a review of the herbal plant Vachellia nilotica (Acacia) and its pharmacological properties, containing no data for the drug bacillus_subtilis. |
| PGx | Halmschlag_2020 | not_relevant | 0 | 0 | The paper focuses on metabolic engineering and production of poly-γ-glutamic acid in Bacillus subtilis, not on human pharmacogenomics or drug PK/PD parameters. |
| popPK | Hassan_2023 | irrelevant | 0 | 0 | Bacillus subtilis is used as a test microorganism for antibacterial activity assessment, not as the subject drug for pharmacokinetic study. |
| PGx | Hellmann_2026 | not_relevant | 0 | 0 | The paper studies the inhibition of a bacterial transporter (BmrA) by an antidepressant; it is a mechanistic study of drug-transporter interaction, not a pharmacogenomic study of how genetic variants in humans affect the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Hoefler_2017 | not_relevant | 0 | 0 | The paper discusses antibiotic biosynthesis in Streptomyces and has no relation to pharmacogenomics of Bacillus subtilis. |
| popPK | Holley_2021 | irrelevant | 0 | 0 | The paper describes an in-vitro immunogenicity study of a peptide drug where Bacillus subtilis is only one of several impurities, containing no pharmacokinetic data for Bacillus subtilis. |
| PGx | Hu_2025 | not_relevant | 0 | 0 | The paper focuses on the biocontrol activity of Bacillus subtilis against a plant pathogen (Fusarium graminearum), not pharmacogenomic effects on PK/PD parameters of B. subtilis. |
| popPK | Hua_2012 | irrelevant | 0 | 0 | The paper reports antibacterial activity (MICs) of plant steroids against *Bacillus subtilis*, not the pharmacokinetic parameters of *Bacillus subtilis* as a drug. |
| popPK | Huang_2014 | irrelevant | 0 | 0 | The paper investigates C-type lectin expression in Chinese mitten crabs and mentions Bacillus subtilis only as a test organism for agglutination binding, not as a subject drug for pharmacokinetic analysis. |
| PGx | Huang_2016 | not_relevant | 0 | 0 | The paper studies the biocontrol efficacy of a *Bacillus* strain in tomatoes, not a pharmacogenomic effect on the PK/PD parameters of *Bacillus subtilis*. |
| popPK | Ibrahim_2025 | irrelevant | 0 | 0 | The paper is an in silico study on plant phytoconstituents for tuberculosis and does not involve bacillus_subtilis or report its pharmacokinetic parameters. |
| popPK | Iqbal_2016 | irrelevant | 0 | 0 | The paper describes pharmacological activities of a plant extract against Bacillus subtilis as a bacterial test organism, not the pharmacokinetics of the drug Bacillus subtilis. |
| PGx | Jehangir_2024 | not_relevant | 0 | 0 | The study investigates microbial biotransformation of sumatriptan, not human pharmacogenomics or PK/PD effects of genetic variants. |
| popPK | Junne_2011 | irrelevant | 0 | 0 | The paper focuses on bioreactor engineering and microbial physiology of Bacillus subtilis, not on pharmacokinetic parameters. |
| popPK | Kalenga_2021 | irrelevant | 0 | 0 | The paper is a phytochemical study identifying compounds and testing their antimicrobial activity against Bacillus subtilis, not a pharmacokinetic study of the drug bacillus_subtilis. |
| popPK | Kalenga_2021_2 | irrelevant | 0 | 0 | The paper reports antibacterial activity (MIC) of plant compounds against Bacillus subtilis, not the pharmacokinetics of Bacillus subtilis as a drug. |
| popPK | Kartbayeva_2026 | irrelevant | 0 | 0 | The paper is a review of the phytochemistry and pharmacology of Cirsium arvense and Cirsium vulgare, not a pharmacokinetic study of Bacillus subtilis. |
| popPK | Kastury_2015 | irrelevant | 0 | 0 | The paper is an ecotoxicology study using Bacillus subtilis as a test organism to measure neutral red toxicity, not a pharmacokinetic study of Bacillus subtilis as a drug. |
| popPK | Kayukova_2026 | irrelevant | 0 | 0 | The paper is about the synthesis of new chemical compounds and their in vitro biological screening, not the pharmacokinetics of the bacterium Bacillus subtilis. |
| PGx | Kennedy_2022 | not_relevant | 0 | 0 | The paper investigates bacterial gene regulatory mechanisms (riboswitches) rather than human pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| PGx | Kevorkian_2017 | not_relevant | 0 | 0 | The paper focuses on spore germination in Clostridium difficile and Bacillus subtilis, not the pharmacokinetics or pharmacodynamics of a drug in humans or other drug targets. |
| popPK | Khan_2015 | irrelevant | 0 | 0 | The study is an in-vitro antimicrobial susceptibility assay where Bacillus subtilis is the test organism, not a drug subject to pharmacokinetic analysis. |
| popPK | Khatua_2015 | irrelevant | 0 | 0 | The paper is a mycological taxonomic and phytochemical study of a mushroom; Bacillus subtilis is listed only as a test organism for antimicrobial susceptibility, and no pharmacokinetic data for Bacillus subtilis (as a drug) are present. |
| popPK | Khatua_2017 | irrelevant | 0 | 0 | The paper describes a new mushroom taxon and its in-vitro antimicrobial activity against Bacillus subtilis, rather than reporting pharmacokinetic parameters for Bacillus subtilis. |
| popPK | Khatua_2022 | irrelevant | 0 | 0 | The study investigates the chemical composition and bioactivity of a mushroom extract, mentioning *Bacillus subtilis* only as a test microorganism for antibacterial activity, not as a subject for pharmacokinetic analysis. |
| popPK | Krishnan_2025 | irrelevant | 0 | 0 | The paper describes a method for designing novel antibiotics and testing their efficacy in mice, containing no pharmacokinetic data for Bacillus subtilis. |
| PGx | Krüger_2022 | not_relevant | 0 | 0 | The paper describes a gene expression toolbox in Bacillus subtilis for protein overproduction, not the pharmacogenomics of a drug's PK/PD parameters. |
| popPK | Kudoyarova_2014 | irrelevant | 0 | 0 | The paper is a plant-microbe interaction study about amino acid rhizodeposition, not a pharmacokinetic study of a drug. |
| popPK | Kumar_2023 | irrelevant | 0 | 0 | The paper is a nanotechnology and in-vitro antimicrobial study where Bacillus subtilis is used as a test organism for zone of inhibition, not a subject for pharmacokinetic modeling. |
| popPK | Kurt-Kızıldoğan_2022 | irrelevant | 0 | 0 | The paper describes the antibiotic activity of a compound against Bacillus subtilis, not the pharmacokinetics of Bacillus subtilis as a drug. |
| popPK | Kushwah_2026 | irrelevant | 0 | 0 | The paper studies the pharmacological effects of phlorizin, and *Bacillus subtilis* is used only as a bacterial strain in antimicrobial assays, not as the subject drug for PK analysis. |
| popPK | Labala_2020 | irrelevant | 0 | 0 | The paper describes the anti-HIV activity of dsRNA produced by Bacillus subtilis, not the pharmacokinetics of Bacillus subtilis itself. |
| popPK | Lai_2026 | irrelevant | 0 | 0 | The paper investigates chromosome segregation and cell division mechanics in Bacillus subtilis, not pharmacokinetics. |
| popPK | Lakshmikanthan_2026 | irrelevant | 0 | 0 | The paper is a review on the bioengineered synthesis of silver nanoparticles and does not contain any pharmacokinetic data or parameters for Bacillus subtilis. |
| popPK | Lani_2026 | irrelevant | 0 | 0 | The paper is a review of date palm (Phoenix dactylifera) nutraceuticals and contains no pharmacokinetic data for Bacillus subtilis. |
| popPK | Lewis_1998 | irrelevant | 0 | 0 | The paper studies gene expression and molecular mechanisms in the bacterium Bacillus subtilis, not the pharmacokinetics of a drug. |
| popPK | Li_2018 | irrelevant | 0 | 0 | The paper describes the synthesis of a new pesticide candidate and its in vitro/in vivo biological activity against Bacillus subtilis, not the pharmacokinetics of Bacillus subtilis as a drug. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The paper reports the discovery and antibacterial activity (EC50) of fungal metabolites against *Bacillus subtilis*, not the pharmacokinetics of the bacterium itself. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper describes a molecular biology workflow for heterologous expression of biosynthetic gene clusters in Bacillus subtilis, not a pharmacokinetic study of a drug. |
| popPK | Li_2026_2 | irrelevant | 0 | 0 | The paper studies antibiotic resistance in Escherichia coli and does not report pharmacokinetic parameters for bacillus_subtilis. |
| popPK | Li_2026_3 | irrelevant | 0 | 0 | The paper describes the production of genistein by a fungus and its antibacterial activity against Bacillus subtilis; it does not report pharmacokinetic parameters for Bacillus subtilis as a drug subject. |
| popPK | Lin_2021 | irrelevant | 0 | 0 | The study investigates immunological mechanisms and T-cell memory generation using Bacillus subtilis spores, containing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Liu_2023_2 | irrelevant | 0 | 0 | The paper describes the biological mechanism of Bacillus subtilis as a biocontrol agent against a plant pathogen, not pharmacokinetic parameters for Bacillus subtilis as a drug. |
| PGx | Liu_2025 | not_relevant | 0 | 0 | The paper describes protein engineering of an enzyme in Bacillus subtilis, not a pharmacogenomic effect on the PK or PD parameters of a drug. |
| PGx | Liu_2026 | not_relevant | 0 | 0 | The paper focuses on metabolic engineering and genetic modification in the bacterium Bacillus subtilis, with no mention of a drug, pharmacokinetics, or pharmacodynamics. |
| popPK | Liu_2026_2 | irrelevant | 0 | 0 | no_text gate: only 122 chars of text extracted (&lt; 400) |
| popPK | Liu_2026_3 | irrelevant | 0 | 0 | The paper reports on the isolation and biological activity (antibacterial/antifungal) of compounds from a fungus against *Bacillus subtilis*, which is a bacterial test organism, not a pharmacokinetic study of a drug called "bacillus_subtilis." |
| popPK | Lode_1975 | irrelevant | 0 | 0 | Bacillus subtilis is used as a microbiological assay agent for measuring aminoglycoside concentrations, not as the subject drug for pharmacokinetic analysis. |
| popPK | Lode_1977 | irrelevant | 0 | 0 | The study reports pharmacokinetics for azlocillin and mezlocillin, using Bacillus subtilis only as a test strain for microbiological assays, not as the drug. |
| popPK | Lyubenova_2013 | irrelevant | 0 | 0 | The paper concerns software sensor design for microbial bioreactor monitoring, not the pharmacokinetics of the drug bacillus_subtilis. |
| popPK | Maeda_2020 | irrelevant | 0 | 0 | The paper is a phytochemical study reporting the isolation and antibacterial activity (MIC) of plant compounds against Bacillus subtilis, not a pharmacokinetic study of Bacillus subtilis as a drug. |
| popPK | Maeda_2021 | irrelevant | 0 | 0 | The paper is a phytochemical study isolating natural products from Uvaria pandensis and testing their in vitro antibacterial activity against Bacillus subtilis, not a pharmacokinetic study of the bacterium. |
| popPK | Maeda_2022 | irrelevant | 0 | 0 | The paper is a phytochemical study evaluating antibacterial activity against *Bacillus subtilis*, not a pharmacokinetic study of *Bacillus subtilis* as a drug. |
| popPK | Maia_2020 | irrelevant | 0 | 0 | The paper is an immunological study on nasal delivery of an antigen using Bacillus subtilis spores as a vehicle, containing no pharmacokinetic parameters for the bacterium. |
| popPK | Malik_2018 | irrelevant | 0 | 0 | The paper is a toxicology study using Bacillus subtilis as a test organism to assess the toxicity of azo dyes, not a pharmacokinetic study of Bacillus subtilis as a drug. |
| popPK | Mashjoor_2019 | irrelevant | 0 | 0 | The paper studies the antibacterial activity of magnetite nanoparticles against Bacillus subtilis, not the pharmacokinetics of Bacillus subtilis. |
| popPK | Matsuhashi_1996 | irrelevant | 0 | 0 | The study investigates bacterial signal-mediated antibiotic resistance in bacteria, not the pharmacokinetics of Bacillus subtilis as a drug. |
| PGx | Mendelson_1974 | not_relevant | 0 | 0 | The paper describes physiological studies of Bacillus subtilis minicells and has no relation to pharmacogenomics or the pharmacokinetics/pharmacodynamics of a drug. |
| popPK | Merzouki_2026 | irrelevant | 0 | 0 | This is an in vitro antimicrobial and antioxidant study where Bacillus subtilis is the pathogen target, not a drug subject for pharmacokinetic modeling. |
| popPK | Meyers_2008 | irrelevant | 0 | 0 | The paper describes the antibacterial activity (EC50) of a dendrimer against Bacillus subtilis, not the pharmacokinetics of Bacillus subtilis as a drug. |
| popPK | Mohamed_2026 | irrelevant | 0 | 0 | The paper is a review of heterocyclic compounds for antimicrobial activity and does not report any pharmacokinetic parameters for Bacillus subtilis. |
| popPK | Mohd_2026 | irrelevant | 0 | 0 | This is a chemical review of synthetic strategies for β-carboline derivatives, and Bacillus subtilis is mentioned only as a microorganism used for antimicrobial susceptibility testing (MIC), not as a drug subject to pharmacokinetic analysis. |
| popPK | Monsalve_1996 | irrelevant | 0 | 0 | The paper investigates molecular mechanisms of transcriptional regulation in Bacillus subtilis phage, not the pharmacokinetics of a drug. |
| popPK | Mu_2018 | irrelevant | 0 | 0 | The paper describes the synthesis and antimicrobial/anticancer activity of organometallic complexes against *Bacillus subtilis*, but does not study *Bacillus subtilis* as a drug and reports no pharmacokinetic parameters. |
| popPK | Muneeb_2026 | irrelevant | 0 | 0 | The paper is a review of bacteriophage cocktails in veterinary medicine and does not contain pharmacokinetic data for the drug bacillus_subtilis. |
| popPK | Murray_2025 | irrelevant | 0 | 0 | The study investigates antibiotic degradation and sequestration by alpha-amylase enzymes from Bacillus subtilis and Aspergillus oryzae in Pseudomonas aeruginosa biofilms, containing no pharmacokinetic data for Bacillus subtilis. |
| popPK | Muthukumar_2026 | irrelevant | 0 | 0 | The paper is a computational/in-silico study on B. subtilis metabolites targeting IL6 in diabetes, not a pharmacokinetic study of Bacillus subtilis as a drug. |
| popPK | Muzhinji_2018 | irrelevant | 0 | 0 | The paper studies fungicide sensitivity in Rhizoctonia pathogens, where Bacillus subtilis is a bio-fungicide agent, not a pharmacokinetic subject. |
| popPK | Nam_2014 | irrelevant | 0 | 0 | The paper is an ecological toxicity study of gold (III) ions, using Bacillus subtilis as a test organism, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Nandurkar_2023 | irrelevant | 0 | 0 | The paper is a study on the antimicrobial properties of synthetic compounds against *Bacillus subtilis* (the microbe), not a pharmacokinetic study of a drug administered to an animal or human subject. |
| popPK | Nayak_2023 | irrelevant | 0 | 0 | The study evaluates the probiotic efficacy and pathogen inhibition of Bacillus subtilis, not the pharmacokinetic parameters (CL, V, etc.) of a drug named bacillus_subtilis. |
| popPK | Naz_2020 | irrelevant | 0 | 0 | The paper evaluates the pharmacological and chemical properties of *Jacaranda mimosifolia* extracts, and *Bacillus subtilis* is only mentioned as a bacterial species used for antimicrobial testing, not as the subject of a pharmacokinetic study. |
| popPK | Nguyen_2024 | irrelevant | 0 | 0 | The paper investigates the antibacterial and antioxidant properties of a plant extract against Bacillus subtilis as a test organism, rather than the pharmacokinetics of Bacillus subtilis as a drug. |
| popPK | Niu_2013 | irrelevant | 0 | 0 | no_text gate: only 114 chars of text extracted (&lt; 400) |
| popPK | Noori_2024 | irrelevant | 0 | 0 | The paper is an in silico study on Helicobacter pylori and Bacillus subtilis is not the subject or even mentioned. |
| popPK | Obied_2007 | irrelevant | 0 | 0 | The paper reports antimicrobial activity against *Bacillus subtilis*, but contains no pharmacokinetic parameters for the bacterium. |
| popPK | Ojha_2013 | irrelevant | 0 | 0 | The paper is an in-vitro antimicrobial activity study of a plant extract, where Bacillus subtilis is a test microbe, not a drug. |
| popPK | Pan_1997 | irrelevant | 0 | 0 | The paper studies the folding kinetics of a Bacillus subtilis ribozyme (a protein/RNA complex) using biophysical methods, not the pharmacokinetics of a drug. |
| popPK | Papareddy_2016 | irrelevant | 0 | 0 | The study is about the antimicrobial peptide NLF20 against Pseudomonas aeruginosa; Bacillus subtilis is only mentioned as a test organism for antimicrobial activity, not as a drug subject to PK analysis. |
| PGx | Pattapulavar_2026 | not_relevant | 0 | 0 | The paper describes antibiotic discovery against Bacillus subtilis as a test organism, not pharmacogenomics of the organism itself. |
| popPK | Pereira_2008 | irrelevant | 0 | 0 | The paper studies the chemical and antimicrobial properties of walnuts, with *Bacillus subtilis* used only as a test organism for antimicrobial activity, not as a subject for pharmacokinetic analysis. |
| popPK | Piętka-Ottlik_2012 | irrelevant | 0 | 0 | The paper investigates the ecotoxicity and biodegradability of surfactants, where Bacillus subtilis serves only as a biological test organism rather than the subject of a pharmacokinetic study. |
| popPK | Prazdnova_2026 | irrelevant | 0 | 0 | The paper is an in-silico molecular docking and dynamics study of Bacillus lipopeptides binding to receptors, reporting no pharmacokinetic parameters for bacillus_subtilis. |
| popPK | Pucca_2025 | irrelevant | 0 | 0 | The paper reviews the antimicrobial activity of frog toxins and does not report pharmacokinetic parameters for Bacillus subtilis. |
| PGx | Qian_2020 | not_relevant | 0 | 0 | The paper describes enzyme engineering (protein engineering) of a Bacillus subtilis enzyme, not a human pharmacogenomic effect on a drug's PK/PD. |
| PGx | Qiao_2020 | not_relevant | 0 | 0 | The paper reports on the production of a drug (4-hydroxyisoleucine) by an engineered microbial host, not the effect of human genetic variants on the pharmacokinetics or pharmacodynamics of bacillus_subtilis. |
| popPK | Qiao_2023 | irrelevant | 0 | 0 | The paper is a study on hepcidin gene expression and immune protection in carp, where Bacillus subtilis is only mentioned as a test organism for in-vitro antibacterial activity, not as a pharmacokinetic subject. |
| popPK | Qin_2020 | irrelevant | 0 | 0 | The paper is an immunological study on the river prawn where Bacillus subtilis is used merely as a microbial pathogen for in vitro binding assays, not as a drug subject to pharmacokinetic analysis. |
| popPK | Ramazanova_2026 | irrelevant | 0 | 0 | The paper investigates the phytochemical profile and anti-inflammatory activity of Iris songarica rhizomes, with no pharmacokinetic data or mention of Bacillus subtilis. |
| popPK | Ramström_2004 | irrelevant | 0 | 0 | The paper describes in vitro enzymatic inhibition of a Bacillus subtilis enzyme, not the pharmacokinetics of the drug Bacillus subtilis. |
| PGx | Restuccia_2006 | not_relevant | 0 | 0 | The paper investigates biological control of fungal pathogens using Bacillus subtilis and yeasts, containing no pharmacogenomic data regarding human gene variants affecting the PK or PD of the bacteria. |
| PGx | Robleto_2012 | not_relevant | 0 | 0 | The paper describes the biological mechanism of transcription-associated mutagenesis in Bacillus subtilis, not a pharmacogenomic effect on drug pharmacokinetics or pharmacodynamics. |
| popPK | Rojo_1998 | irrelevant | 0 | 0 | The paper is a review of transcriptional regulation by a phage protein in Bacillus subtilis and contains no pharmacokinetic data. |
| PGx | Rostami_2024 | not_relevant | 0 | 0 | The paper discusses gamma radiation-induced mutations in Bacillus subtilis for plant disease biocontrol, not the pharmacokinetics or pharmacodynamics of a drug in humans or animals. |
| popPK | Royatvand-Ghiyasvand_2023 | irrelevant | 0 | 0 | The paper concerns the environmental biodegradation of azo dyes and antibacterial testing, not the pharmacokinetics of bacillus_subtilis. |
| popPK | Rusu_2026 | irrelevant | 0 | 0 | The paper is a review of pyrrolidine-based antibacterial compounds and does not report pharmacokinetic parameters for the drug bacillus_subtilis. |
| PGx | Saha_1996 | not_relevant | 0 | 0 | The paper reports a directed mutagenesis of a Bacillus subtilis enzyme and its effects in E. coli, which is a protein engineering/enzymology study, not a pharmacogenomic study of a drug's PK/PD. |
| PGx | Saha_2026 | not_relevant | 0 | 0 | The paper reports plant physiological and transcriptomic responses to bacterial inoculation for iron tolerance, not a pharmacogenomic effect on a PK/PD parameter of a drug. |
| popPK | Salas_1998 | irrelevant | 0 | 0 | The paper describes the molecular mechanisms of bacteriophage DNA transcription in Bacillus subtilis and contains no pharmacokinetic data or parameters. |
| popPK | Salgado_2025 | irrelevant | 0 | 0 | The paper is a review on bacterial cytological profiling for antibiotic discovery and does not report pharmacokinetic parameters for the bacterium Bacillus subtilis. |
| popPK | Santana_2024 | irrelevant | 0 | 0 | The paper investigates the antimicrobial activity of plant extracts against Bacillus subtilis, rather than the pharmacokinetics of Bacillus subtilis as a drug. |
| popPK | Sarasola_1992 | irrelevant | 0 | 0 | Bacillus subtilis is used as the test organism for a microbiological assay to measure ampicillin, not as the subject drug for pharmacokinetic parameter extraction. |
| popPK | Satish_2007 | irrelevant | 0 | 0 | The paper is a systems biology/computational study on gap-filling in genome-scale metabolic models for E. coli and S. cerevisiae, not a pharmacokinetic study of Bacillus subtilis. |
| popPK | Saunders_1983 | irrelevant | 0 | 0 | The study measures the clearance of bacterial spores (the drug) from the lung tissue of the host, rather than the pharmacokinetic disposition of a drug metabolized by the organism or administered to a subject. |
| popPK | Schilling_2005 | irrelevant | 0 | 0 | The paper describes the structural and functional characterization of a tRNase Z enzyme from *Bacillus subtilis*, not the pharmacokinetics of the organism itself. |
| popPK | Schubert_2026 | irrelevant | 0 | 0 | This is an in vitro microbiology study focusing on a bioreporter system for antibiotic discovery, not a pharmacokinetic study of Bacillus subtilis. |
| popPK | Seo_2024 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic and antibacterial activity investigation of synthetic compounds, not a pharmacokinetic study of Bacillus subtilis. |
| popPK | Serrano-Martínez_2026 | irrelevant | 0 | 0 | The paper investigates plant metabolites (e.g., caffeic acid) for antileishmanial activity and contains no pharmacokinetic data for bacillus_subtilis. |
| popPK | Shah_2026 | irrelevant | 0 | 0 | The paper describes in silico structural characterization of enzymes in the bacterium Bacillus subtilis, not the pharmacokinetics of a drug. |
| popPK | Shen_2022 | irrelevant | 0 | 0 | no_text gate: only 388 chars of text extracted (&lt; 400) |
| PGx | Shiio_1971 | not_relevant | 0 | 0 | The paper studies bacterial genetics and metabolic enzyme repression, not human pharmacogenomics or PK/PD parameters of a drug. |
| popPK | Singh_2023 | irrelevant | 0 | 0 | The study is a materials science/pollution remediation paper testing zinc oxide nanoparticles; Bacillus subtilis is used as a model organism for antibacterial activity, not as a subject for pharmacokinetic parameter estimation. |
| popPK | Sinha_2008 | irrelevant | 0 | 0 | The paper describes Schiff base analogues labeled with Technetium-99m, and *Bacillus subtilis* is only mentioned as a target organism for antimicrobial testing, not as a subject drug for which PK parameters are reported. |
| PGx | Siranosian_1993 | not_relevant | 0 | 0 | The paper studies the role of the ald gene in sporulation and metabolism in Bacillus subtilis, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Smaldone_2012 | not_relevant | 0 | 0 | The paper describes bacterial physiology and gene regulation in Bacillus subtilis, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Soberón_2010 | irrelevant | 0 | 0 | The paper is an in-vitro study on plant phenolics, and *Bacillus subtilis* is only used as a biological system for a genotoxicity assay (rec assay), not as a drug subject for pharmacokinetic analysis. |
| popPK | Song_2019 | irrelevant | 0 | 0 | The paper studies the effect of Bacillus subtilis volatile compounds on plant growth and immunity, not the pharmacokinetics of the bacterium itself. |
| popPK | Stebbins_1992 | irrelevant | 0 | 0 | The paper describes enzymology and protein structure of Bacillus subtilis aspartate transcarbamoylase, not the pharmacokinetics of the drug "bacillus_subtilis". |
| popPK | Stefanović_2015 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antimicrobial and antioxidant properties of plant extracts against Bacillus subtilis, containing no pharmacokinetic data for the bacterium itself. |
| PGx | Sun_2025 | not_relevant | 0 | 10 | The study involves metabolic engineering of Bacillus subtilis to improve menaquinone production, reporting no drug pharmacokinetic or pharmacodynamic parameters. |
| popPK | Tabbene_2010 | irrelevant | 0 | 0 | The paper describes the purification and in vitro biological activity (antibacterial, antioxidant) of a compound produced by Bacillus subtilis, not pharmacokinetic parameters for Bacillus subtilis itself. |
| popPK | Tachibana_1982 | irrelevant | 0 | 0 | Bacillus subtilis is used as the biological test organism for the bioassay of cefotetan, not as the subject drug for pharmacokinetic analysis. |
| popPK | Tadić_2008 | irrelevant | 0 | 0 | The study investigates the pharmacological activities of a hawthorn extract where Bacillus subtilis is merely a test organism in antimicrobial assays, not a drug subject to pharmacokinetic analysis. |
| popPK | Tandon_2024 | irrelevant | 0 | 0 | The paper investigates the mechanism of phagocytosis and opsonin activity of an MD2-derived peptide, and Bacillus subtilis is used only as a Gram-positive bacterial control, not as a drug subject for pharmacokinetic analysis. |
| popPK | Tanvir_2016 | irrelevant | 0 | 0 | The study investigates antimicrobial activity against *Bacillus subtilis*, not the pharmacokinetics of the drug *Bacillus subtilis*. |
| popPK | Tanvir_2023 | irrelevant | 0 | 0 | no_text gate: only 107 chars of text extracted (&lt; 400) |
| popPK | Tayyab_2025 | irrelevant | 0 | 0 | The paper is a review on probiotic-vaccine synergy in fish aquaculture and does not report pharmacokinetic parameters for Bacillus subtilis. |
| popPK | Tejeda-Garibay_2024 | irrelevant | 0 | 0 | The paper is an in-vitro microbiology study investigating the interaction between host microbiome and Coccidioides, not a pharmacokinetic study of Bacillus subtilis. |
| popPK | Todd_2012 | irrelevant | 0 | 0 | The study analyzes the kinetics of a viral DNA packaging motor protein, not the population pharmacokinetics of the bacterium Bacillus subtilis. |
| popPK | Trang_2025 | irrelevant | 0 | 0 | The paper focuses on the chemical composition and in vitro biological activity of Hedyotis diffusa essential oils, using Bacillus subtilis only as a test organism for antimicrobial assays, and does not report any pharmacokinetic parameters for Bacillus subtilis. |
| popPK | Tsuchiya_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tacrolimus (the subject drug of interest) with Bacillus subtilis acting as a probiotic/comparator that degrades the drug, rather than performing PK on Bacillus subtilis itself. |
| popPK | Tunsagool_2021 | irrelevant | 0 | 0 | The paper is an in vitro study on the antifungal activity of metabolites produced by Bacillus subtilis against Microsporum canis, and does not report pharmacokinetic parameters for Bacillus subtilis as a drug. |
| popPK | Tükenmez_2026 | irrelevant | 0 | 0 | The paper describes the antimicrobial activity of TriPcides against Staphylococcus aureus, not the pharmacokinetics of Bacillus subtilis. |
| popPK | Umereweneza_2021 | irrelevant | 0 | 0 | The paper is a phytochemical study investigating antibacterial activity against the bacterium Bacillus subtilis, not a pharmacokinetic study of a drug called bacillus_subtilis. |
| popPK | Vats_2025 | irrelevant | 0 | 0 | The paper is a review of the plant *Tecomella undulata* and does not contain pharmacokinetic data for *Bacillus subtilis*. |
| PGx | Vimal_2025 | not_relevant | 0 | 0 | The paper studies the effect of a bacteria (Bacillus subtilis) on plant salinity stress, not a pharmacogenomic effect on a PK/PD parameter. |
| popPK | Viveros-Valdez_2015 | irrelevant | 0 | 0 | The paper studies the antibacterial activity of plant extracts against Bacillus subtilis, not the pharmacokinetics of Bacillus subtilis as a drug. |
| popPK | Vázquez_2011 | irrelevant | 0 | 0 | The paper describes toxicodynamic modelling of carboxylic acid effects on bacterial growth kinetics, not the pharmacokinetics of the drug bacillus_subtilis. |
| PGx | WEED_1963 | not_relevant | 0 | 0 | The paper studies the effects of copper (a metal/chemical) on Bacillus subtilis growth and DNA, not the pharmacokinetics or pharmacodynamics of a specific drug modulated by a human gene variant. |
| PGx | WIAME_1954 | not_relevant | 0 | 0 | The paper describes oxidative dissimilation of glycerol by Bacillus subtilis variants; it is a microbiological/metabolic study, not a pharmacogenomic study of a drug's PK/PD in a human/animal host. |
| PGx | WIAME_1954_2 | not_relevant | 0 | 0 | The paper studies Bacillus subtilis variants as a microbial model for glycerin oxidation, not the pharmacokinetics or pharmacodynamics of Bacillus subtilis as a drug in a human or animal host. |
| PGx | WIAME_1955 | not_relevant | 0 | 0 | The paper studies the assimilation of ammonium in Bacillus subtilis and contains no pharmacogenomic data. |
| PGx | Wang_2021 | not_relevant | 0 | 0 | The paper describes metabolic reprogramming in Bacillus subtilis using CRISPR, not pharmacokinetic or pharmacodynamic effects of a drug. |
| PGx | Wang_2022 | not_relevant | 0 | 0 | The paper describes enzyme engineering of Bacillus subtilis, not pharmacogenomics of a drug's PK/PD profile. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper is a natural product isolation and activity study where Bacillus subtilis is only a test organism for antibacterial MICs, not the subject drug. |
| PGx | Wang_2025 | not_relevant | 0 | 0 | The paper reports metabolic engineering of Bacillus subtilis to improve fengycin production, not a pharmacogenomic effect on a pharmacokinetic or pharmacodynamic parameter. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper focuses on the etiology and biological control of a plant disease by Bacillus subtilis, containing no pharmacokinetic data for the organism as a drug. |
| popPK | Watson_1973 | irrelevant | 0 | 0 | no_text gate: only 104 chars of text extracted (&lt; 400) |
| popPK | Wei_2026 | irrelevant | 0 | 0 | The study investigates the immunological function of a mucin protein (Homuc15) in fish and mentions Bacillus subtilis only as a bacteria used in agglutination assays, not as a drug with pharmacokinetic parameters. |
| popPK | Wong_2014 | irrelevant | 0 | 0 | no_text gate: only 104 chars of text extracted (&lt; 400) |
| popPK | Wu_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of luteolin and apigenin monophosphate derivatives in rats, and bacillus_subtilis is not the subject drug. |
| popPK | Xia_2026 | irrelevant | 0 | 0 | The paper focuses on the efficacy of a probiotic-based vaccine (Bacillus subtilis) for cervical cancer, reporting immunological and tumor regression data rather than quantitative pharmacokinetic parameters (CL, V, ka) for the organism as a drug. |
| popPK | Yagi_2016 | irrelevant | 0 | 0 | The study focuses on the chemical composition and antibacterial activity of plant essential oils, where Bacillus subtilis is used only as a test organism, not as a subject for pharmacokinetic analysis. |
| popPK | Yan_2024 | irrelevant | 0 | 0 | The paper characterizes the structural and biological properties of extracellular polysaccharides from Bacillus subtilis, not the pharmacokinetics of the bacterium as a drug. |
| popPK | Yang_2021 | irrelevant | 0 | 0 | The paper describes the ecological effect of Bacillus subtilis metabolites on algae (Microcystis aeruginosa) and does not report pharmacokinetic parameters (CL, V, etc.) for Bacillus subtilis as a drug. |
| PGx | Yang_2024 | not_relevant | 0 | 0 | The paper reports a stability improvement in an engineered enzyme (Fhb7) in B. subtilis, not a pharmacogenomic effect on a PK/PD parameter of the organism. |
| popPK | Yang_2024_2 | irrelevant | 0 | 0 | The paper describes a biological therapy using *Bacillus subtilis* to clear lactate in mice, not a pharmacokinetic study of *Bacillus subtilis* as a drug. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper describes a biological engineering study using *Bacillus subtilis* as a delivery vehicle for a therapeutic enzyme, not a pharmacokinetic study of *Bacillus subtilis* as a drug subject; no PK parameters are reported. |
| PGx | Yao_2026 | not_relevant | 0 | 0 | The paper describes the engineering of a biocatalytic enzyme from Bacillus subtilis for chemical synthesis, not the pharmacogenomics of a drug treating B. subtilis infection. |
| PGx | Yoshida_2007 | not_relevant | 0 | 0 | The paper focuses on yeast genetics and metabolism, not the pharmacokinetics or pharmacodynamics of bacillus_subtilis. |
| popPK | Yu_2014 | irrelevant | 0 | 0 | The paper is an environmental safety assessment of chemicals against cyanobacteria, using *Bacillus subtilis* only as a non-target organism in toxicity tests, not a pharmacokinetic study of *Bacillus subtilis*. |
| PGx | Zamudio_2026 | not_relevant | 0 | 0 | The paper discusses the mechanisms of Aflatoxin B1 and mentions Bacillus subtilis only as a biocontrol agent, not as a drug subject to pharmacogenomic analysis. |
| popPK | Zhan_2016 | irrelevant | 0 | 0 | The paper studies a C-type lectin in silkworms and its effects on bacterial clearance/growth, not the pharmacokinetics of *Bacillus subtilis* as a drug. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper investigates the antifungal mechanism of a volatile organic compound (6-methyl-2-heptanone) produced by Bacillus subtilis, containing no pharmacokinetic data or disposition parameters. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper evaluates Bacillus subtilis as a biocontrol agent for plant disease (sorghum anthracnose) and reports efficacy rates, not pharmacokinetic parameters. |
| popPK | Zhao_2023 | irrelevant | 0 | 0 | The paper is an in-vitro microbiology study on the antimicrobial activity of peptides, not a pharmacokinetic study, and Bacillus subtilis is used as an expression host, not the subject drug. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| popPK | Zhou_2024 | irrelevant | 0 | 0 | The paper studies the immune function of zebrafish ANGPT4 protein, where Bacillus subtilis is used only as a bacterial pathogen/ligand for binding and bacteriolytic assays, not as a pharmacokinetic subject. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The paper describes the immune function and antibacterial activity of the protein Ism1 in zebrafish, using Bacillus subtilis as a bacterial target, rather than reporting pharmacokinetic parameters for Bacillus subtilis as a drug. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The paper investigates the antifungal mechanism of Bacillus subtilis volatile organic compounds in vitro, containing no pharmacokinetic data for the bacterium itself. |
| popPK | Zouirech_2022 | irrelevant | 0 | 0 | The study evaluates the phytochemical composition and antimicrobial/antioxidant effects of essential oil on microorganisms, not the pharmacokinetics of a drug. |
| popPK | de_1993 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the drug teicoplanin, using *Bacillus subtilis* merely as the indicator organism for the microbiological assay, not as the subject drug. |
| PGx | van_2001 | not_relevant | 0 | 0 | The paper describes the crystal structure of a bacterial regulatory protein (LicT) in Bacillus subtilis and does not involve human pharmacogenomics, drug PK/PD, or therapeutic effects. |
| popPK | Álvarez_2013 | irrelevant | 0 | 0 | Bacillus subtilis is used as the biological indicator organism in the gel diffusion assay to measure piperacillin concentrations, not as the subject drug for which pharmacokinetic parameters are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbacillus_subtilis%5D&amp;body=Drug%3A%20bacillus_subtilis%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bacillus_subtilis%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
