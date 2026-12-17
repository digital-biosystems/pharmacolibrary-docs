<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Turnera diffusa leaf&quot;}]"></div>

# Turnera diffusa leaf

- **generic name:** Turnera diffusa leaf
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14302](https://go.drugbank.com/drugs/DB14302) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Huang_2026_reference](drugs/drug_turnera_diffusa_leaf/TurneraDiffusaLeaf_Huang2026_reference.md) | — | 1-compartment (no model) | 0 | Huang Z et al., Automated model selection in population… (2026) | [10.21203/rs.3.rs-10420620/v1](https://doi.org/10.21203/rs.3.rs-10420620/v1) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Schoemaker_2019_reference](drugs/drug_turnera_diffusa_leaf/TurneraDiffusaLeaf_Schoemaker2019_reference.md) | — | 1-compartment (no model) | 0 | Schoemaker R et al., Performance of the SAEM and FOCEI Algor…, CPT: pharmacometrics & syst… (2019) | [10.1002/psp4.12471](https://doi.org/10.1002/psp4.12471) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 14:27 | 4:06 | 0/2/0 | 0/0/0 | 0/0/0 | 7,382/645 | einfracz / qwen3.8-27b | 68 | 5/63 | 68/0 | 0 |

## Coverage

- **PubMed hits:** 878 matched, 344 returned
- **screened:** 65  ·  **relevant:** 0
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_32 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ali_2004.pdf` | Ali NN et al., Beta-adrenoceptor subtype dependence of…, Basic research in cardiology (2004) | pd | 5 | [10.1007/s00395-004-0484-5](https://doi.org/10.1007/s00395-004-0484-5) | [15365729](https://www.ncbi.nlm.nih.gov/pubmed/15365729) | metadata signals extractable PD data (EC50) |
| `Baars_2005.pdf` | Baars JH et al., Concentration-dependent suppression of…, British journal of anaesthe… (2005) | pd | 5 | [10.1093/bja/aei252](https://doi.org/10.1093/bja/aei252) | [16199415](https://www.ncbi.nlm.nih.gov/pubmed/16199415) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Baars_2006.pdf` | Baars JH et al., Suppression of the human spinal H-refle…, Acta anaesthesiologica Scan… (2006) | pd | 5 | [10.1111/j.1399-6576.2006.00923.x](https://doi.org/10.1111/j.1399-6576.2006.00923.x) | [16430541](https://www.ncbi.nlm.nih.gov/pubmed/16430541) | metadata signals extractable PD data (PKPD) |
| `Egan_1996.pdf` | Egan TD et al., Remifentanil versus alfentanil: compara…, Anesthesiology (1996) | pd | 5 | [10.1097/00000542-199604000-00009](https://doi.org/10.1097/00000542-199604000-00009) | [8638836](https://www.ncbi.nlm.nih.gov/pubmed/8638836) | metadata signals extractable PD data (effectcompartment) |
| `Haidar_1997.pdf` | Haidar SH et al., The pharmacokinetics and electroencepha…, Pharmaceutical research (1997) | pd | 5 | [10.1023/a:1012156502624](https://doi.org/10.1023/a:1012156502624) | [9453074](https://www.ncbi.nlm.nih.gov/pubmed/9453074) | metadata signals extractable PD data (sigmoid) |
| `Jones_1990.pdf` | Jones SM et al., Contraction of cardiac myocytes from no…, European journal of pharmac… (1990) | pd | 5 | [10.1016/0014-2999(90)94140-s](https://doi.org/10.1016/0014-2999(90)94140-s) | [1964904](https://www.ncbi.nlm.nih.gov/pubmed/1964904) | metadata signals extractable PD data (EC50) |
| `Jääskeläinen_2003.pdf` | Jääskeläinen SK et al., Sevoflurane is epileptogenic in healthy…, Neurology (2003) | pd | 5 | [10.1212/01.wnl.0000090565.15739.8d](https://doi.org/10.1212/01.wnl.0000090565.15739.8d) | [14581667](https://www.ncbi.nlm.nih.gov/pubmed/14581667) | metadata signals extractable PD data (EC50) |
| `Kroboth_1988.pdf` | Kroboth PD et al., Tolerance to alprazolam after intraveno…, Clinical pharmacology and t… (1988) | pd | 5 | [10.1038/clpt.1988.32](https://doi.org/10.1038/clpt.1988.32) | [3345619](https://www.ncbi.nlm.nih.gov/pubmed/3345619) | metadata signals extractable PD data (EC50) |
| `Modi_1994.pdf` | Modi NB et al., Application of a variable direction hys…, Journal of pharmaceutical s… (1994) | pd | 5 | [10.1002/jps.2600830317](https://doi.org/10.1002/jps.2600830317) | [8207680](https://www.ncbi.nlm.nih.gov/pubmed/8207680) | metadata signals extractable PD data (sigmoid) |
| `Moreira_2017.pdf` | Moreira RA et al., Toxicity of abamectin and difenoconazol…, Aquatic toxicology (Amsterd… (2017) | pd | 5 | [10.1016/j.aquatox.2017.02.001](https://doi.org/10.1016/j.aquatox.2017.02.001) | [28187361](https://www.ncbi.nlm.nih.gov/pubmed/28187361) | metadata signals extractable PD data (EC50) |
| `Stanski_1990.pdf` | Stanski DR et al., Population pharmacokinetics and pharmac…, Anesthesiology (1990) | pd | 5 | [10.1097/00000542-199003000-00003](https://doi.org/10.1097/00000542-199003000-00003) | [2310020](https://www.ncbi.nlm.nih.gov/pubmed/2310020) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Billard_1997.pdf` | Billard V et al., A comparison of spectral edge, delta po…, Clinical pharmacology and t… (1997) | pd | 4 | [10.1016/S0009-9236(97)90181-8](https://doi.org/10.1016/S0009-9236(97)90181-8) | [9024173](https://www.ncbi.nlm.nih.gov/pubmed/9024173) | metadata signals extractable PD data (sigmoid) |
| `Gao_2018.pdf` | Gao Y et al., Toxicity and biochemical action of the…, Pesticide biochemistry and… (2018) | pd | 4 | [10.1016/j.pestbp.2018.02.012](https://doi.org/10.1016/j.pestbp.2018.02.012) | [29933993](https://www.ncbi.nlm.nih.gov/pubmed/29933993) | metadata signals extractable PD data (EC50) |
| `Hansen_1993.pdf` | Hansen M et al., Intercellular calcium signaling induced…, Journal of cell science (1993) | pd | 4 | [10.1242/jcs.106.4.995](https://doi.org/10.1242/jcs.106.4.995) | [8126116](https://www.ncbi.nlm.nih.gov/pubmed/8126116) | metadata signals extractable PD data (EC50) |
| `Harding_1988.pdf` | Harding SE et al., Contractile responses of isolated adult…, Journal of molecular and ce… (1988) | pd | 4 | [10.1016/s0022-2828(88)80121-4](https://doi.org/10.1016/s0022-2828(88)80121-4) | [3172250](https://www.ncbi.nlm.nih.gov/pubmed/3172250) | metadata signals extractable PD data (EC50) |
| `Kakorin_1996.pdf` | Kakorin S et al., Electro-optics of membrane electroporat…, Biophysical chemistry (1996) | pd | 4 | [10.1016/0301-4622(95)00090-9](https://doi.org/10.1016/0301-4622(95)00090-9) | [8679914](https://www.ncbi.nlm.nih.gov/pubmed/8679914) | metadata signals extractable PD data (Emax) |
| `Larsen_2001.pdf` | Larsen R et al., Novel modified Ussing chamber for the s…, Acta physiologica Scandinav… (2001) | pd | 4 | [10.1046/j.1365-201X.2001.00865.x](https://doi.org/10.1046/j.1365-201X.2001.00865.x) | [11683679](https://www.ncbi.nlm.nih.gov/pubmed/11683679) | metadata signals extractable PD data (EC50) |
| `Leppik_1994.pdf` | Leppik RA et al., Role of acidic amino acids in the allos…, Molecular pharmacology (1994) | pd | 4 |  | [8190113](https://www.ncbi.nlm.nih.gov/pubmed/8190113) | metadata signals extractable PD data (IC50) |
| `Mazzei_2019.pdf` | Mazzei L et al., Inhibition Mechanism of Urease by Au(II…, ACS medicinal chemistry let… (2019) | pd | 4 | [10.1021/acsmedchemlett.8b00585](https://doi.org/10.1021/acsmedchemlett.8b00585) | [30996797](https://www.ncbi.nlm.nih.gov/pubmed/30996797) | metadata signals extractable PD data (IC50) |
| `McMahon_1996.pdf` | McMahon AC et al., Contractile dysfunction of isolated ven…, Experimental nephrology (1996) | pd | 4 |  | [8773476](https://www.ncbi.nlm.nih.gov/pubmed/8773476) | metadata signals extractable PD data (EC50) |
| `Moore_1996.pdf` | Moore BM et al., DNA polymerase photoprobe 2-[(4-azidoph…, Biochemistry (1996) | pd | 4 | [10.1021/bi952515m](https://doi.org/10.1021/bi952515m) | [8794744](https://www.ncbi.nlm.nih.gov/pubmed/8794744) | metadata signals extractable PD data (EC50) |
| `Olofsen_1999.pdf` | Olofsen E et al., The dynamic relationship between end-ti…, Anesthesiology (1999) | pd | 4 | [10.1097/00000542-199905000-00019](https://doi.org/10.1097/00000542-199905000-00019) | [10319783](https://www.ncbi.nlm.nih.gov/pubmed/10319783) | metadata signals extractable PD data (effectcompartment) |
| `Pezzi_2017.pdf` | Pezzi TA et al., Patterns and correlates of treatment fa…, Radiotherapy and oncology :… (2017) | pd | 4 | [10.1016/j.radonc.2017.09.018](https://doi.org/10.1016/j.radonc.2017.09.018) | [29054376](https://www.ncbi.nlm.nih.gov/pubmed/29054376) | metadata signals extractable PD data (sigmoid) |
| `Rehberg_1999.pdf` | Rehberg B et al., Comparative pharmacodynamic modeling of…, Anesthesiology (1999) | pd | 4 | [10.1097/00000542-199908000-00013](https://doi.org/10.1097/00000542-199908000-00013) | [10443602](https://www.ncbi.nlm.nih.gov/pubmed/10443602) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Rehberg_2004.pdf` | Rehberg B et al., Monitoring of immobility to noxious sti…, Anesthesiology (2004) | pd | 4 | [10.1097/00000542-200401000-00011](https://doi.org/10.1097/00000542-200401000-00011) | [14695723](https://www.ncbi.nlm.nih.gov/pubmed/14695723) | metadata signals extractable PD data (Pharmacodynamicmodel) |
| `Shi_2014.pdf` | Shi J et al., Phytotoxicity and accumulation of coppe…, Nanotoxicology (2014) | pd | 4 | [10.3109/17435390.2013.766768](https://doi.org/10.3109/17435390.2013.766768) | [23311584](https://www.ncbi.nlm.nih.gov/pubmed/23311584) | metadata signals extractable PD data (EC50) |
| `Sun_2026.pdf` | Sun S et al., A Fe3+-Phenylalanine Coordinated 3D Net…, ACS applied materials & int… (2026) | pd | 4 | [10.1021/acsami.5c17623](https://doi.org/10.1021/acsami.5c17623) | [41486705](https://www.ncbi.nlm.nih.gov/pubmed/41486705) | metadata signals extractable PD data (EC50) |
| `Tripathi_2021.pdf` | Tripathi S et al., Elucidating the bioremediation mechanis…, Chemosphere (2021) | pd | 4 | [10.1016/j.chemosphere.2021.131196](https://doi.org/10.1016/j.chemosphere.2021.131196) | [34146883](https://www.ncbi.nlm.nih.gov/pubmed/34146883) | metadata signals extractable PD data (IC50) |
| `Xiong_2020.pdf` | Xiong H et al., Fungicidal Effect of Pyraclostrobin aga…, Journal of agricultural and… (2020) | pd | 4 | [10.1021/acs.jafc.0c04908](https://doi.org/10.1021/acs.jafc.0c04908) | [32857513](https://www.ncbi.nlm.nih.gov/pubmed/32857513) | metadata signals extractable PD data (EC50) |
| `Tachikawa_2013.pdf` | Tachikawa M et al., [Multi-disciplinary research approaches…, Brain and nerve = Shinkei k… (2013) | pgx | 8 |  | [23399670](https://www.ncbi.nlm.nih.gov/pubmed/23399670) | metadata signals extractable PGX data (SLC7A5, PK/PD-context) |
| `Kumar_2024.pdf` | Kumar P et al., Harnessing Pharmacogenomics for Persona…, Zhongguo ying yong sheng li… (2024) | pgx | 5 | [10.62958/j.cjap.2024.035](https://doi.org/10.62958/j.cjap.2024.035) | [39647853](https://www.ncbi.nlm.nih.gov/pubmed/39647853) | metadata signals extractable PGX data (CYP2C9) |
| `Xie_2019.pdf` | Xie GL et al., [Effect of opioid-related gene polymorp…, Zhonghua yi xue za zhi (2019) | pgx | 5 | [10.3760/cma.j.issn.0376-2491.2019.47.009](https://doi.org/10.3760/cma.j.issn.0376-2491.2019.47.009) | [31874497](https://www.ncbi.nlm.nih.gov/pubmed/31874497) | metadata signals extractable PGX data (ABCB1) |

<sub>queue written 2026-12-14 14:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abdel-Latif_2024 | not_relevant | 0 | 0 | The paper is a strategic overview of the QPGx-CARES initiative in Qatar and does not report any specific pharmacogenomic effect for turnera_diffusa_leaf. |
| PGx | Abu-Absi_2010 | not_relevant | 0 | 0 | The paper discusses biopharmaceutical manufacturing (monoclonal antibodies), not the pharmacogenomics of turnera_diffusa_leaf. |
| popPK | Acosta-Tovar_2025 | irrelevant | 0 | 0 | The paper is an epidemiological modeling study regarding infectious disease spread and contains no pharmacokinetic data for the plant extract turnera_diffusa_leaf. |
| popPK | Adeagbo_2026 | irrelevant | 0 | 0 | The paper is a conference report on pharmacometrics in Africa and does not report any pharmacokinetic parameters for turnera_diffusa_leaf. |
| popPK | Adekeye_2026 | irrelevant | 0 | 0 | The paper investigates muscle structure and Myosin Light Chain Phosphorylatable Fast (Mylpf) genetics in zebrafish, not the pharmacokinetics of turnera_diffusa_leaf. |
| PGx | Afzal_2025 | not_relevant | 0 | 0 | The paper studies the effect of CYP3A4 variants on lidocaine, not turnera_diffusa_leaf. |
| popPK | Ahmed_2020 | irrelevant | 0 | 0 | The paper studies the formulation of rosuvastatin nanoparticles and does not involve the drug turnera_diffusa_leaf. |
| popPK | Ait-Oudhia_2017 | irrelevant | 0 | 0 | The paper is a review of antibody-based drugs and does not contain any data for the subject drug turnera_diffusa_leaf. |
| popPK | Akl_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Atorvastatin Calcium, not turnera_diffusa_leaf. |
| PGx | Al-Dewik_2024 | not_relevant | 0 | 0 | The paper is a review of precision medicine in maternal/neonatal health in Qatar and does not mention turnera_diffusa_leaf or specific pharmacokinetic/pharmacodynamic data for it. |
| popPK | Ali_2004 | irrelevant | 0 | 0 | The paper describes beta-adrenergic pharmacology in mouse cardiomyocytes and does not involve the drug turnera_diffusa_leaf or pharmacokinetic analysis. |
| PGx | Ali_2024 | not_relevant | 0 | 0 | The text is a review of atopic dermatitis treatments and mentions no specific pharmacogenomic data for Turner diffusa leaf. |
| popPK | Amewu_2021 | irrelevant | 0 | 0 | The paper is a review of heterocyclic anticancer compounds and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Ampong_2018 | irrelevant | 0 | 0 | The paper is a review on depression and pharmacogenetics and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| PGx | Ampong_2018 | not_relevant | 0 | 0 | The paper discusses pharmacogenetics of antidepressants, not turnera_diffusa_leaf. |
| popPK | Aoun_2025 | irrelevant | 0 | 0 | The paper investigates equine gait kinetics in relation to shoe configuration and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Araikum_1996 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of technetium-99m-IDA analogs, not the drug turnera_diffusa_leaf. |
| popPK | Augustinsson_2025 | irrelevant | 0 | 0 | The paper studies EEG markers of anesthetic depth in children and does not report pharmacokinetic parameters for turnera_diffusa_leaf. |
| popPK | Baars_2005 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of sevoflurane, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Baars_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of propofol, not turnera_diffusa_leaf. |
| PGx | Bahmanyar_2022 | not_relevant | 0 | 0 | The paper discusses CAR NK cell therapy for melanoma and does not mention *Turnera diffusa* (epimedium) or its pharmacokinetics/pharmacodynamics. |
| popPK | Ballif_2024 | irrelevant | 0 | 0 | The paper models ovarian follicle development in mice and does not study the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Barnard_2018 | irrelevant | 0 | 0 | The paper describes an SIR epidemic model on a multiplex network and does not involve pharmacokinetics of Turnera diffusa. |
| popPK | Bass_2021 | irrelevant | 0 | 0 | The paper describes a statistical method for gene expression analysis and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Bastiaens_1992 | irrelevant | 0 | 0 | The paper describes photophysical properties of a bacterial enzyme and does not involve the pharmacokinetics of turnera_diffusa_leaf. |
| PGx | Bbosa_2024 | not_relevant | 0 | 0 | The paper investigates SARS-CoV-2 viral variants, not pharmacogenomic effects on the PK/PD of turnera_diffusa_leaf. |
| PGx | Bell_2024 | not_relevant | 0 | 0 | The paper discusses sickle cell disease and nutrition, with no mention of turnera_diffusa_leaf or any pharmacogenomic effects on its PK/PD parameters. |
| PGx | Bello_2018 | not_relevant | 0 | 0 | The paper discusses Newcastle Disease Virus diagnostics and vaccines in poultry, which is unrelated to the pharmacogenomics of turnera_diffusa_leaf. |
| popPK | Billard_1997 | irrelevant | 0 | 0 | no_text gate: only 131 chars of text extracted (&lt; 400) |
| PGx | Bonetti_2023 | not_relevant | 0 | 0 | The paper is a review on omics in sarcoma and does not report pharmacogenomic effects on PK/PD parameters for turnera_diffusa_leaf. |
| popPK | Bossley_2026 | irrelevant | 0 | 0 | The paper is an ecological study of hellgrammites and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Brown_2023 | irrelevant | 0 | 0 | The paper studies stair descent gait speed and safety, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Bruhn_2002 | irrelevant | 0 | 0 | The paper focuses on electroencephalographic signal processing for volatile anesthetics (isoflurane, etc.) and does not involve the drug turnera_diffusa_leaf. |
| popPK | Cardoso_2020 | irrelevant | 0 | 0 | The paper is a molecular biology study on the calcitonin receptor system in mussels and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Chakraborty_2026 | irrelevant | 0 | 0 | The paper is a materials science and ecotoxicology study on ZIF-8 (a metal-organic framework) in Daphnia magna, not a pharmacokinetic study of the drug turnera_diffusa_leaf. |
| popPK | Champion_2018 | irrelevant | 0 | 0 | The paper is an ecological study on fish habitat shifts due to climate change and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Chandrashekhar_1999 | irrelevant | 0 | 0 | The paper is a cardiology study examining cardiomyocyte contractile function in rats after ischemia-reperfusion and does not involve the drug turnera_diffusa_leaf or any pharmacokinetic parameters. |
| PGx | Chen_2021 | not_relevant | 0 | 0 | The paper reviews lncRNAs as pharmacological targets and biomarkers, containing no information regarding turnera_diffusa_leaf or pharmacogenomic effects on its PK/PD parameters. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of bone-targeted bortezomib, not turnera_diffusa_leaf. |
| popPK | Cheng_2023 | irrelevant | 0 | 0 | The paper is an epidemiological model of cholera transmission in Somalia and does not study the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Choi_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of remifentanil on EEG parameters, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Choi_2024 | irrelevant | 0 | 0 | The paper is a biomechanical study of aortic valve surgery in porcine roots and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| PGx | Clark_2021 | not_relevant | 0 | 0 | The paper discusses evolutionary genomics in clownfish, not pharmacogenomics or pharmacokinetics of a drug. |
| popPK | Cojocaru_2024 | irrelevant | 0 | 0 | The paper is a review of nanoparticle-based drug delivery systems in inhaled therapy and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Courtney_2020 | irrelevant | 0 | 0 | The paper investigates coral calcification rates in response to climate factors and is completely unrelated to the pharmacokinetics of turnera_diffusa_leaf. |
| PGx | Dajnowicz_2017 | not_relevant | 0 | 0 | The paper discusses the structural basis of enzyme catalysis for aspartate aminotransferase (AAT) and pyridoxal 5'-phosphate, unrelated to turnera_diffusa_leaf or pharmacogenomics. |
| popPK | Dalkıran_2026 | irrelevant | 0 | 0 | The paper is a cheminformatics study on molecular representation learning and does not contain pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Deikumah_2015 | irrelevant | 0 | 0 | The paper is an ecological study on the physiological condition of tropical birds and does not contain any pharmacokinetic data or parameters for *Turnera diffusa*. |
| popPK | Delaney_2016 | irrelevant | 0 | 0 | The paper is a sports science study on rugby league running intensities and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Deng_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of an SPIO-shRNA molecular probe in rabbits and mice, not the drug turnera_diffusa_leaf. |
| PGx | Dhayalan_2021 | not_relevant | 0 | 0 | The paper reviews genetic variants in the human insulin gene and their effect on diabetes pathophysiology, unrelated to the pharmacokinetics or pharmacodynamics of turnera_diffusa_leaf. |
| PGx | Dhayalan_2021_2 | not_relevant | 0 | 0 | The paper discusses human insulin gene (INS) mutations and diabetes mechanisms, not the pharmacogenomics of turnera_diffusa_leaf. |
| PGx | Dhuli_2023 | not_relevant | 0 | 0 | The paper discusses nutrigenomics and mineral deficiencies, and does not mention turnera_diffusa_leaf or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Dobashi_2026 | irrelevant | 0 | 0 | The paper studies medial meniscus extrusion in human runners after marathon running and contains no pharmacokinetic parameters or data for Turnera diffusa. |
| popPK | Dou_2025 | irrelevant | 0 | 0 | The paper is a radiogenomic study of breast cancer investigating the correlation between ultrasound parameters and immune gene expression; it does not involve the drug Turnera diffusa leaf or any pharmacokinetic analysis. |
| popPK | Dumas_2026 | irrelevant | 0 | 0 | The study characterizes the population pharmacokinetics of Immune Globulin Intravenous (IVIG) for the treatment of primary immune deficiency, not the pharmacokinetics of the drug turnera_diffusa_leaf. |
| PGx | Edwards_1993 | not_relevant | 0 | 0 | The paper describes the identification of an antibody epitope against CYP1A2 and its cross-species binding, and does not report pharmacogenomic effects on PK/PD for turnera_diffusa_leaf. |
| popPK | Egan_1996 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of remifentanil and alfentanil, not turnera_diffusa_leaf. |
| popPK | Einhäuser_2016 | irrelevant | 0 | 0 | The paper is about eye tracking and visual attention, not pharmacokinetics of turnera_diffusa_leaf. |
| PGx | El_2024 | not_relevant | 0 | 0 | The paper studies marine hydroids and nutrient effects, not pharmacogenomics of turnera_diffusa_leaf. |
| popPK | Eleveld_2017 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for remifentanil, not turnera_diffusa_leaf. |
| popPK | Epele_2022 | irrelevant | 0 | 0 | The paper discusses climatic threats to wetland macroinvertebrates and is unrelated to the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Fairchild_2002 | irrelevant | 0 | 0 | The study concerns the environmental fate of the herbicide metribuzin in pond mesocosms, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Farine_2022 | irrelevant | 0 | 0 | The paper is a methodological study on statistical hypothesis testing for animal social network data and contains no pharmacokinetic information for turnera_diffusa_leaf. |
| popPK | Feilke_2016 | irrelevant | 0 | 0 | The paper discusses statistical methods for DCE-MRI data and compartment models for contrast agent uptake, not the pharmacokinetics of the drug turnera_diffusa_leaf. |
| PGx | Fernández-Acosta_2023 | not_relevant | 0 | 0 | The paper studies nemorosone and cancer cells; it does not involve turnera_diffusa_leaf or pharmacogenomics. |
| popPK | Fischell_1986 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of vasomotion in rabbit aorta using phenylephrine and acetylcholine, with no data on the pharmacokinetics of turnera_diffusa_leaf. |
| PGx | Fitzpatrick_2025 | not_relevant | 0 | 0 | The paper is a review of child psychiatry genetics and does not mention turnera_diffusa_leaf or any specific PK/PD pharmacogenomic effects. |
| popPK | Fredston-Hermann_2020 | irrelevant | 0 | 0 | The paper is about marine fish range shifts and climate change, not pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Fujita_2009 | irrelevant | 0 | 0 | The study investigates the cell biology and signaling mechanisms of Imatinib mesylate (STI571) on Abelson kinase, not the pharmacokinetics of turnera_diffusa_leaf. |
| PGx | Fukushima_2014 | not_relevant | 0 | 0 | The paper is a review on computational tools for plant systems biology and does not discuss pharmacogenomics of Turner diffusa leaf. |
| popPK | Førde_2024 | irrelevant | 0 | 0 | The paper investigates the toxicity and immunological response of graphene nanomaterials in zebrafish and human cells, not the pharmacokinetics of the plant drug turnera_diffusa_leaf. |
| popPK | Gali_2020 | irrelevant | 0 | 0 | The paper describes the machinability of dental ceramics and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Gao_2017 | irrelevant | 0 | 0 | The paper is a hydrology study about watershed land cover changes and has no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Gao_2018 | irrelevant | 0 | 0 | The paper studies the toxicity of the fungicide tetramycin on a fungus, not the pharmacokinetics of turnera_diffusa_leaf. |
| PGx | Garcia-Rosa_2021 | not_relevant | 0 | 0 | The paper reviews genetic epilepsies and antiepileptic drugs, not the herbal supplement turnera_diffusa_leaf. |
| popPK | Gardner_2016 | irrelevant | 0 | 0 | The paper is a review discussing dogs as a model for cancer drug development and does not report any pharmacokinetic parameters for turnera_diffusa_leaf. |
| popPK | Ghayoor_2024 | irrelevant | 0 | 0 | This is an editorial about AI in pharmacokinetics and does not contain any quantitative PK data or specific parameters for turnera_diffusa_leaf. |
| popPK | Girombelli_2026 | irrelevant | 0 | 0 | The paper is a systematic review of EEG patterns during general anesthesia with propofol, remifentanil, and ketamine, and does not study turnera_diffusa_leaf or report any PK parameters for it. |
| PGx | Gomase_2008 | not_relevant | 0 | 0 | The text is a general overview of oncogenomics and does not mention turnera_diffusa_leaf or any specific pharmacogenomic effects. |
| popPK | Gordillo_2026 | irrelevant | 0 | 0 | The paper is an ecological study on desert toads and artificial water sites, containing no pharmacokinetic data or information regarding *Turnera diffusa* leaf. |
| PGx | Gregornik_2021 | not_relevant | 0 | 0 | The paper is a review on pediatric pharmacogenomics in general and does not discuss the specific botanical *Turnera diffusa* or its pharmacokinetic/pharmacodynamic parameters. |
| PGx | Greydanus_2026 | not_relevant | 0 | 0 | The paper reviews the genetics and pathology of Primary Ciliary Dyskinesia and does not contain any information regarding the pharmacokinetics or pharmacodynamics of *Turnera diffusa* leaf. |
| popPK | Gu_2015 | irrelevant | 0 | 0 | The paper describes a computational pharmacodynamic model for LPS-induced PGE2 production using compounds from Reduning Injection and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Guo_2026 | irrelevant | 0 | 0 | The paper is an environmental health study on lung function in children and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Haase_2023 | irrelevant | 0 | 0 | The paper describes forensic glass analysis and refractive index variability, which is unrelated to the pharmacokinetics of turnera_diffusa_leaf. |
| PGx | Hackett_2024 | not_relevant | 0 | 0 | The paper describes the structural orientation of the enzyme CYP19A1 in nanodiscs and is unrelated to the drug turnera_diffusa_leaf or any pharmacogenomic PK/PD effects. |
| popPK | Haese_2026 | irrelevant | 0 | 0 | The paper is a biomechanical study of tricuspid valve chordae tendineae and does not report pharmacokinetic parameters for turnera_diffusa_leaf. |
| popPK | Haidar_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remifentanil and esmolol in rats, not turnera_diffusa_leaf. |
| popPK | Han_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dexmedetomidine, not turnera_diffusa_leaf. |
| popPK | Handelsman_1988 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of gonadotropin-releasing hormone (GnRH) in sheep, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Hansen_1993 | irrelevant | 0 | 0 | The paper describes cellular calcium signaling mechanisms in airway epithelial cells and does not contain any pharmacokinetic data for Turnera diffusa leaf. |
| popPK | Harding_1988 | irrelevant | 0 | 0 | The paper investigates contractile responses of cardiac myocytes to isoproterenol and calcium, containing no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Hayes_2022 | irrelevant | 0 | 0 | The paper is a visual attention study unrelated to the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | He_2023 | irrelevant | 0 | 0 | The paper is about epidemic modeling in community networks and does not involve pharmacokinetics or the drug turnera_diffusa_leaf. |
| PGx | Hewett_2002 | not_relevant | 0 | 0 | The paper describes the PharmGKB database infrastructure and does not report any pharmacogenomic effects for Turnera diffusa. |
| popPK | Hirai_2002 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamic mechanism of indomethacin on CRTH2 receptors in vitro and does not involve turnera_diffusa_leaf or report any pharmacokinetic parameters. |
| popPK | Hong_2014 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of a synthetic glucokinase activator (compound 51) in mice, not turnera_diffusa_leaf. |
| popPK | Hosoya_2014 | irrelevant | 0 | 0 | no_text gate: only 98 chars of text extracted (&lt; 400) |
| popPK | Howie_2018 | irrelevant | 0 | 0 | The paper is an ecological study of mercury contamination in birds, not a pharmacokinetic study of turnera_diffusa_leaf. |
| popPK | Hu_2024 | irrelevant | 0 | 0 | The paper describes a deep learning model for predicting cancer drug responses and does not contain pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for vatiquinone, not turnera_diffusa_leaf. |
| popPK | Huang_1999 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamics of CGRP on cardiac contractility in rats and mice and does not study the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper describes a methodological framework for automated population PK model selection using simulated data, with no specific drug (turnera_diffusa_leaf) or quantitative disposition parameters for a specific substance reported. |
| popPK | Huang_2026_2 | irrelevant | 0 | 0 | The paper is an immunological study of necrotizing enterocolitis and contains no pharmacokinetic data or parameters for turnera_diffusa_leaf. |
| popPK | Hummell_2023 | irrelevant | 0 | 0 | The paper is an ecological study on white-footed mouse behavior and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| PGx | Hüls_2025 | not_relevant | 0 | 0 | The paper studies metabolic dysregulation in Alzheimer's disease brain tissue and does not involve the drug turnera_diffusa_leaf or its pharmacokinetics/pharmacodynamics. |
| popPK | Iftikhar_2018 | irrelevant | 0 | 0 | The paper is a clinical ophthalmology study measuring retinal sensitivity in retinitis pigmentosa patients and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Introna_2026 | irrelevant | 0 | 0 | The paper is a scoping review of TCI systems for sedatives (propofol, remifentanil, etc.) in the ICU and does not mention or report pharmacokinetic parameters for turnera_diffusa_leaf. |
| popPK | Javadi_2025 | irrelevant | 0 | 0 | The paper is about MRI image enhancement using adversarial training and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| PGx | Jiang_2026 | not_relevant | 0 | 0 | The paper is a review on vaccines for African Swine Fever and does not mention 'turnera_diffusa_leaf' or any pharmacogenomic effects. |
| popPK | Jin_2022 | irrelevant | 0 | 0 | The paper is a neuroscience study on visual cortex computations and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Jochumsen_2024 | irrelevant | 0 | 0 | The paper describes PET imaging of tumor perfusion using [15O]H2O and [18F]PSMA-1007 in prostate cancer and does not involve the drug turnera_diffusa_leaf. |
| popPK | Jones_1990 | irrelevant | 0 | 0 | no_text gate: only 121 chars of text extracted (&lt; 400) |
| popPK | Jones_2013 | irrelevant | 0 | 0 | The study investigates DCE-MRI parameters in breast cancer patients and does not involve the drug turnera_diffusa_leaf. |
| popPK | Juanpere_2013 | irrelevant | 0 | 0 | The paper is a diagnostic review of mediastinal masses and does not study turnera_diffusa_leaf pharmacokinetics. |
| popPK | Jääskeläinen_2003 | irrelevant | 0 | 0 | The paper reports EEG effects of sevoflurane and propofol, which are different drugs, and does not involve turnera_diffusa_leaf. |
| popPK | Kakorin_1996 | irrelevant | 0 | 0 | The paper studies the electro-optics of membrane electroporation in lipid bilayer vesicles and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Karakitsios_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of bedaquiline, not turnera_diffusa_leaf. |
| popPK | Kelso_2000 | irrelevant | 0 | 0 | The study is a mechanistic in vitro investigation of endothelin receptor subtypes on rabbit cardiomyocytes and does not involve the drug turnera_diffusa_leaf or pharmacokinetic parameters. |
| PGx | Kim_2017 | not_relevant | 0 | 0 | The paper investigates gene expression plasticity in response to temperature in sticklebacks, not the pharmacokinetics/pharmacodynamics of the plant turnera_diffusa_leaf. |
| popPK | Kim_2018 | irrelevant | 0 | 0 | The paper investigates risk factors for apical root resorption in orthodontic patients and does not contain any pharmacokinetic data or parameters for turnera_diffusa_leaf. |
| popPK | Klesse_2024 | irrelevant | 0 | 0 | The paper is a dendroecological study on European beech tree growth and climate change, containing no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Ko_2026 | irrelevant | 0 | 0 | The study investigates EEG and PPG indices in humans after exercise and sleep restriction; it does not contain any pharmacokinetic data for turnera_diffusa_leaf or any other drug. |
| popPK | Kobayashi_2023 | irrelevant | 0 | 0 | The paper is a dental materials study regarding the adaptation of glass-ceramic inlays and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Kong_2025 | irrelevant | 0 | 0 | The paper describes a general PK software framework (PKPy) and validates it using simulations and theophylline data; it does not contain pharmacokinetic data for turnera_diffusa_leaf. |
| PGx | Kotasidis_2014 | not_relevant | 0 | 0 | The paper is about PET image reconstruction and PSF measurement, containing no pharmacogenomic data or PK/PD parameters for turnera_diffusa_leaf. |
| popPK | Kravitz_2024 | irrelevant | 0 | 0 | The paper describes a mathematical epidemiology model for disease spread, not pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Krekels_2017 | irrelevant | 0 | 0 | The paper is a review on model-based approaches for drug dosing in special populations and does not contain any data or parameters for turnera_diffusa_leaf. |
| popPK | Kroboth_1988 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics and pharmacodynamics of alprazolam, not turnera_diffusa_leaf. |
| popPK | Kuffler_1975 | irrelevant | 0 | 0 | The paper describes iontophoretic mapping of acetylcholine sensitivity in skeletal muscle and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Kuizenga_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics/pharmacodynamics of anaesthetic drugs (propofol, sevoflurane, remifentanil), not turnera_diffusa_leaf. |
| popPK | Kumar_2024 | irrelevant | 0 | 0 | The paper is a review on enzymosomes and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| PGx | Kumar_2024_2 | not_relevant | 0 | 0 | The paper discusses general pharmacogenomics (CYP, VKORC1, etc.) for drugs like anticoagulants and statins, and makes no mention of Turnera diffusa leaf. |
| PGx | Kumar_2026 | not_relevant | 0 | 0 | The paper is a general review of genetics in gastroenterology and does not mention turnera_diffusa_leaf or any specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | Kurita_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remimazolam in pigs, not turnera_diffusa_leaf. |
| popPK | LaRue_2026 | irrelevant | 0 | 0 | The paper is a mechanical study of tricuspid valve leaflets and does not report any pharmacokinetic parameters for turnera_diffusa_leaf. |
| PGx | Labourier_2008 | not_relevant | 0 | 0 | The text describes a molecular diagnostics company's products and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Lal_2022 | not_relevant | 0 | 0 | The paper is a review on nutrigenomics and nutrient metabolism, and does not mention turnera_diffusa_leaf or any specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | Larsen_2001 | irrelevant | 0 | 0 | The study focuses on the evaluation of a modified Ussing chamber for measuring electrical parameters (SCC, conductance) in human duodenal biopsies and does not involve turnera_diffusa_leaf or pharmacokinetic modeling. |
| popPK | Latta_2017 | irrelevant | 0 | 0 | The paper is an ecological study on bird population trends in Costa Rica and contains no pharmacokinetic data or references to turnera_diffusa_leaf. |
| PGx | Le_2023 | not_relevant | 0 | 0 | The paper discusses mathematical modeling of coinfection dynamics in epidemiology and is unrelated to pharmacogenomics or turnera_diffusa_leaf. |
| popPK | Lee_2013 | irrelevant | 0 | 0 | The paper discusses the ecological effects of roads on plant communities and contains no pharmacokinetic data for Turnera diffusa. |
| PGx | Lei_2019 | not_relevant | 0 | 0 | The paper describes the tissue tropism and immune clearance mechanisms of Streptococcus pneumoniae, not the pharmacogenomics of *Turnera diffusa*. |
| popPK | Leppik_1994 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study on muscarinic receptor binding and does not involve the drug turnera_diffusa_leaf. |
| popPK | Lewis-Bevan_2025 | irrelevant | 0 | 0 | The paper is a behavioral ecology study on baboon sleep site selection and contains no pharmacokinetic data for Turnera diffusa leaf. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper studies perfusion imaging with [11C]-butanol in humans and does not involve the drug turnera_diffusa_leaf. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper is a technical guideline for non-clinical pharmacological research of TCM formulae and does not report specific pharmacokinetic parameters for turnera_diffusa_leaf. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper concerns mathematical modeling of epidemic disease transmission dynamics and contains no pharmacokinetic data for Turnera diffusa leaf or any other drug. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of remimazolam tosilate, not turnera_diffusa_leaf. |
| popPK | Liu_2006 | irrelevant | 0 | 0 | The paper concerns RF ablation physics and thermal modeling in agar phantoms, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper is a review of mass spectrometry imaging technology and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper is a review of hepatitis C virus treatments (DAAs) and does not mention turnera_diffusa_leaf or provide any pharmacokinetic data for it. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is a materials science review on bioinspired nanoreactors and does not contain pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Liu_2026_2 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for riluzole, not turnera_diffusa_leaf. |
| popPK | Liu_2026_3 | irrelevant | 0 | 0 | The paper is a computational study on structure-based drug design (molecular generation) and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| PGx | Lu_2020 | not_relevant | 0 | 0 | The paper discusses NCEH1 as a biomarker for pancreatic cancer prognosis, not the pharmacogenetics of turnera_diffusa_leaf. |
| popPK | Lu_2025 | irrelevant | 0 | 0 | The paper is a review of Large Language Models in drug discovery and contains no pharmacokinetic data for Turner diffusa leaf. |
| popPK | Maharaj_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remifentanil, not turnera_diffusa_leaf. |
| popPK | Marques_2024 | irrelevant | 0 | 0 | The paper is a general review on in silico approaches and precision medicine and does not contain any pharmacokinetic data or parameters for turnera_diffusa_leaf. |
| popPK | Martonosi_2022 | irrelevant | 0 | 0 | The paper is a clinical case report regarding a renal abscess in a pediatric patient and contains no pharmacokinetic data or parameters for turnera_diffusa_leaf. |
| popPK | Masuno_2006 | irrelevant | 0 | 0 | The paper investigates the structure-activity relationships of bastadin-5 analogues on Ca2+ channels, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Matos_2018 | irrelevant | 0 | 0 | The paper is an ophthalmology study regarding glaucoma and visual field defects, and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Matteo_1992 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of sufentanil in humans, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Matthews_2021 | irrelevant | 0 | 0 | The paper reports on the reproducibility of ultrasound measurements for abdominal aortic aneurysms and does not contain any pharmacokinetic data or parameters for Turnera diffusa leaf. |
| popPK | Mayer_2016 | irrelevant | 0 | 0 | The paper is an orthopedic study on femoroacetabular impingement and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Mazzei_2019 | irrelevant | 0 | 0 | no_text gate: only 90 chars of text extracted (&lt; 400) |
| popPK | McCarthy_2026 | irrelevant | 0 | 0 | The paper is a pharmacokinetic study of vancomycin, not turnera_diffusa_leaf. |
| popPK | McCoy_2026 | irrelevant | 0 | 0 | The paper is a review on AI in drug development and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | McGowan_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 18F-fluoromisonidazole (FMISO) in lung cancer patients, not turnera_diffusa_leaf. |
| popPK | McMahon_1996 | irrelevant | 0 | 0 | The study investigates cardiac contractile function in uraemic rats and does not involve the drug turnera_diffusa_leaf or any pharmacokinetic analysis. |
| popPK | McWilliams_2017 | irrelevant | 0 | 0 | The paper investigates magnetic nanoparticle-enhanced microwave hyperthermia and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Meng_2021 | irrelevant | 0 | 0 | The paper is a finite element analysis of dental restorative materials and does not involve the pharmacokinetics of turnera_diffusa_leaf. |
| PGx | Mickael_2024 | not_relevant | 0 | 0 | The paper focuses on using copy number variations to predict cancer metastasis origin, not on pharmacogenomics or the pharmacokinetics/pharmacodynamics of turnera_diffusa_leaf. |
| popPK | Miklos_2001 | irrelevant | 0 | 0 | The paper is a review on proteomics and functional medicine, containing no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Miller_2013 | irrelevant | 0 | 0 | The paper describes mathematical models for infectious disease spread (epidemiology) and does not contain pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Miller_2013_2 | irrelevant | 0 | 0 | The paper is a mathematical modeling study of SIR disease spread in contact networks and contains no pharmacokinetic data for Turner diffusa leaf. |
| popPK | Miller_2014 | irrelevant | 0 | 0 | The paper is a mathematical review of epidemic spread in networks and does not contain pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Miller_2017 | irrelevant | 0 | 0 | The paper is an epidemiological modeling study of HIV transmission dynamics and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Min_2024 | irrelevant | 0 | 0 | The paper is a radiomic study on NSCLC immunotherapy response and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Mirra_2022 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of propofol in pigs and contains no data for turnera_diffusa_leaf. |
| PGx | Mittal_2025 | not_relevant | 0 | 0 | The paper is a review on ontologies and precision medicine in neurodegenerative diseases and does not report any pharmacogenomic effects on PK or PD parameters for turnera_diffusa_leaf. |
| PGx | Miyahira_2025 | not_relevant | 0 | 0 | The paper is a report on the 31st Annual Prostate Cancer Foundation Scientific Retreat and does not discuss the drug turnera_diffusa_leaf or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Modi_1994 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of alfentanil in rabbits and does not involve turnera_diffusa_leaf. |
| PGx | Mohan_2023 | not_relevant | 0 | 0 | The paper discusses Vitamin D and PCOS, not the pharmacogenomics of turnera_diffusa_leaf. |
| popPK | Moore_1996 | irrelevant | 0 | 0 | The paper describes a photoaffinity labeling study of DNA polymerase I and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| PGx | Moran_2023 | not_relevant | 0 | 0 | The paper studies thermal and hydrological tolerance in Populus fremontii, not pharmacogenomics of turnera_diffusa_leaf. |
| popPK | Moreira_2017 | irrelevant | 0 | 0 | The paper studies the toxicity of pesticides (abamectin and difenoconazole) to a cladoceran, and contains no data for turnera_diffusa_leaf. |
| popPK | Morelli_2024 | irrelevant | 0 | 0 | The paper studies copper-based complexes for glioblastoma treatment and does not involve the drug turnera_diffusa_leaf or its pharmacokinetics. |
| PGx | Murray_1993 | not_relevant | 0 | 0 | The paper focuses on CYP1A2 levels and the activation of dietary carcinogens (PhIP, MeIQx), not on the pharmacokinetics or pharmacodynamics of turnera_diffusa_leaf. |
| popPK | Muthukrishnan_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for clazakizumab, not turnera_diffusa_leaf. |
| PGx | Namasivayam_2022 | not_relevant | 0 | 0 | The paper focuses on the development of pan-ABC transporter modulators for Alzheimer's disease and physicochemical properties, without any mention of Turner's diffuser leaf or pharmacogenomic effects on its PK/PD parameters. |
| PGx | Nasir_2021 | not_relevant | 0 | 0 | The paper investigates medulloblastoma metastasis and the TWIST1-ABCB1 axis, not the pharmacogenomics of turnera_diffusa_leaf. |
| popPK | Novak_2023 | irrelevant | 0 | 0 | The paper is a histopathological study on ulcerative colitis biopsy locations and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Oganian_2023 | irrelevant | 0 | 0 | The paper is a neuroscience study on speech perception and MEG neural activity, containing no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Olofsen_1999 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of sevoflurane and isoflurane, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Papadopoulos_2026 | irrelevant | 0 | 0 | The paper describes a visual neuroprosthetic simulation study and contains no pharmacokinetic data or parameters for turnera_diffusa_leaf. |
| popPK | Park_2021 | irrelevant | 0 | 0 | The paper is a structural biology study of citrate synthase from Hymenobacter sp. PAMC 26554 and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Parrondo_2025 | irrelevant | 0 | 0 | The paper reports on vector control trials for mosquitoes (Aedes albopictus) and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Patmore_1989 | irrelevant | 0 | 0 | The study investigates calcium antagonists in embryonic chick myocytes and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Pednekar_2024 | irrelevant | 0 | 0 | The paper is a study on cardiac MRI reconstruction techniques and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Perkins_2022 | irrelevant | 0 | 0 | The study focuses on the spray drift deposition and plant bioassay of the herbicides mesotrione and s-metolachlor, not the pharmacokinetics of Turnera diffusa leaf. |
| popPK | Pezzi_2017 | irrelevant | 0 | 0 | The paper is a radiation oncology study on non-small cell lung cancer and does not involve the drug turnera_diffusa_leaf or any pharmacokinetic parameters. |
| popPK | Phan_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and viral dynamics of AZD5582 in rhesus macaques, not turnera_diffusa_leaf. |
| popPK | Pirson_2026 | irrelevant | 0 | 0 | The paper is a study on PET tumor segmentation reproducibility in head and neck cancer and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Powell_1994 | irrelevant | 0 | 0 | The paper studies cocaine hepatotoxicity in mice and does not involve turnera_diffusa_leaf or its pharmacokinetics. |
| PGx | Priyanka_2025 | not_relevant | 0 | 0 | The text is a general review on precision therapeutics for Alzheimer's disease and does not report on turnera_diffusa_leaf or any specific pharmacokinetic/pharmacodynamic data for it. |
| popPK | Puisney-Dakhli_2023 | irrelevant | 0 | 0 | The study focuses on the toxicity of brake wear nanoparticles on airway epithelium and does not investigate the pharmacokinetics of turnera_diffusa_leaf. |
| PGx | R_2024 | not_relevant | 0 | 0 | The paper reviews genetic factors and precision medicine in cystic fibrosis; it does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of turnera_diffusa_leaf. |
| popPK | Rasmeehirun_2026 | irrelevant | 0 | 0 | The paper is a cardiology study on tricuspid repair and does not involve pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Rattana_2014 | irrelevant | 0 | 0 | The paper describes mathematical models of epidemic dynamics on networks, which is completely unrelated to the pharmacokinetics of Turnera diffusa leaf. |
| popPK | Rehberg_1999 | irrelevant | 0 | 0 | no_text gate: only 124 chars of text extracted (&lt; 400) |
| popPK | Rehberg_2004 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of sevoflurane using the H-reflex, and does not involve turnera_diffusa_leaf or report any pharmacokinetic parameters for it. |
| popPK | Richardson_2018 | irrelevant | 0 | 0 | The paper studies the climatic adaptation and seed transfer of big sagebrush (Artemisia tridentata) and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Richardson_2025 | irrelevant | 0 | 0 | The paper focuses on automated population pharmacokinetic modeling for unrelated drugs (ribociclib, camizestrant, osimertinib, olaparib, tezepelumab) and does not contain data or parameters for turnera_diffusa_leaf. |
| popPK | Saager_2018 | irrelevant | 0 | 0 | The paper is a radiobiology study on proton RBE in rat spinal cord and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Saini_2023 | irrelevant | 0 | 0 | The paper is a review of spanlastic drug delivery systems and does not contain pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Saraei_2025 | irrelevant | 0 | 0 | The paper is about wastewater treatment and removal of tetracycline using a nanocomposite, not pharmacokinetics of turnera_diffusa_leaf. |
| PGx | Saraiva_2020 | not_relevant | 0 | 0 | The paper reviews genetics in OCD and does not report a pharmacogenomic effect for turnera_diffusa_leaf. |
| popPK | Sato_2018 | irrelevant | 0 | 0 | The paper is a review of silica exposure and lung cancer risk, containing no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Satoh_2000 | irrelevant | 0 | 0 | The paper is an in vitro study of cardiac myocyte contractile phenotype and does not report pharmacokinetic parameters for turnera_diffusa_leaf. |
| popPK | Schneider_2025 | irrelevant | 0 | 0 | The paper focuses on pharmacokinetic and pharmacodynamic modeling of NSCLC therapeutics (e.g., bevacizumab, carboplatin) and contains no data for turnera_diffusa_leaf. |
| popPK | Schoemaker_2019 | irrelevant | 0 | 0 | The paper is a methodological study comparing software estimation algorithms using simulated data for a hypothetical drug, not a study on the pharmacokinetics of Turnera diffusa leaf. |
| popPK | Scott_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fentanyl and alfentanil, not turnera_diffusa_leaf. |
| popPK | Scott_1991 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of fentanyl and sufentanil (opioids) and does not involve turnera_diffusa_leaf or report its pharmacokinetic parameters. |
| popPK | Scuto_2024 | irrelevant | 0 | 0 | The paper is a review on hormetic nutrition and the gut-brain axis, with no mention of turnera_diffusa_leaf or its pharmacokinetic parameters. |
| popPK | Sen_2025 | irrelevant | 0 | 0 | The paper focuses on heavy metal removal mechanisms in biochars, not pharmacokinetics of turnera_diffusa_leaf. |
| PGx | Shakil_2023 | not_relevant | 0 | 0 | The paper focuses on in silico drug design for a bacterial enzyme inhibitor and does not involve the drug turnera_diffusa_leaf or any pharmacogenomic analysis. |
| popPK | Sharma_2022 | irrelevant | 0 | 0 | The paper is a review on antimicrobial peptides and multidrug resistance, containing no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Sherborne_2018 | irrelevant | 0 | 0 | The paper discusses mathematical models for epidemiology on networks and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Shi_2014 | irrelevant | 0 | 0 | The study focuses on the phytotoxicity and accumulation of copper oxide nanoparticles in a plant, which is unrelated to the pharmacokinetics of the drug turnera_diffusa_leaf. |
| popPK | Shkilev_2019 | irrelevant | 0 | 0 | The paper is about mathematical modeling of epidemic spread (non-Markovian edge-based compartmental modeling) and has no relation to the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Shu_2026 | irrelevant | 0 | 0 | The paper is a radiographic imaging study concerning shoulder X-ray quality and contains no pharmacokinetic data or mention of turnera_diffusa_leaf. |
| popPK | Simpson_2015 | irrelevant | 0 | 0 | The paper is about statistical modeling of fMRI brain networks in humans and has no relation to turnera_diffusa_leaf pharmacokinetics. |
| PGx | Singh_2023 | not_relevant | 0 | 0 | The paper is a general review of omics technologies in personalized medicine for metabolic disorders and does not mention turnera_diffusa_leaf or any specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | Sneyd_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of ORG 21465, not turnera_diffusa_leaf. |
| popPK | Son_2014 | irrelevant | 0 | 0 | The paper studies the cardiac effects of murrayafoline-A, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of vancomycin, not turnera_diffusa_leaf. |
| PGx | Spanakis_2023 | not_relevant | 0 | 0 | The paper discusses general athlete assessment and genetic profiling for sports performance, with no mention of turnera_diffusa_leaf or any specific pharmacogenomic effects on PK/PD parameters. |
| popPK | Stanski_1984 | irrelevant | 0 | 0 | The study is a pharmacodynamic analysis of thiopental, not a pharmacokinetic study of turnera_diffusa_leaf. |
| popPK | Stanski_1990 | irrelevant | 0 | 0 | The study is a population pharmacokinetic analysis of thiopental, not turnera_diffusa_leaf. |
| PGx | Stone_1987 | not_relevant | 0 | 0 | The paper is a symposium summary on nonhuman primate genetics and does not discuss pharmacokinetics or pharmacodynamics of turnera_diffusa_leaf. |
| PGx | Su_2016 | not_relevant | 0 | 0 | The paper reviews pharmacogenomics of severe cutaneous adverse reactions (SCARs) and does not discuss the PK/PD parameters of the specific herb 'turnera_diffusa_leaf'. |
| popPK | Sukstanskii_2002 | irrelevant | 0 | 0 | The paper discusses MR signal formation theory and restricted diffusion, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Sumiyoshi_2019 | irrelevant | 0 | 0 | The paper is a review of fMRI and anesthetic physiology in animal models and does not report pharmacokinetic parameters for turnera_diffusa_leaf. |
| popPK | Sun_2018 | irrelevant | 0 | 0 | The paper is a review on cancer drug resistance and computational modeling, containing no data for turnera_diffusa_leaf. |
| popPK | Sun_2019 | irrelevant | 0 | 0 | The paper is a methodological review on genetic sampling for pharmacogenomics and does not report any pharmacokinetic parameters for turnera_diffusa_leaf. |
| PGx | Sun_2019 | not_relevant | 0 | 0 | The paper is a methodological overview of genetic sampling techniques and does not report specific pharmacogenomic effects on any drug's PK/PD parameters. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | no_text gate: only 141 chars of text extracted (&lt; 400) |
| popPK | Svoboda_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of azaperone in piglets, not turnera_diffusa_leaf. |
| popPK | Swerdlow_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of thiopental, not turnera_diffusa_leaf. |
| popPK | Szeto_1994 | irrelevant | 0 | 0 | The study investigates the effects of an opioid agonist on fetal lamb EEG and does not involve the drug turnera_diffusa_leaf or its pharmacokinetics. |
| PGx | Tachikawa_2013 | not_relevant | 0 | 0 | The paper is a review of brain barrier transport systems and does not mention turnera_diffusa_leaf or any pharmacogenomic effects on its pharmacokinetics. |
| PGx | Tao_2022 | not_relevant | 0 | 0 | The paper investigates a genetic mutation in Alkaptonuria (a metabolic disorder) and does not involve the drug Turnera diffusa leaf or its pharmacokinetics/pharmacodynamics. |
| PGx | Tao_2023 | not_relevant | 0 | 0 | The study identifies lipid metabolism genes as biomarkers for allergic rhinitis and does not mention turnera_diffusa_leaf or any pharmacokinetic/pharmacodynamic interactions. |
| popPK | Tavares_2024 | irrelevant | 0 | 0 | The paper is an ecological study of West Nile virus landscape associations in sentinel chickens and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Temkin_2014 | irrelevant | 0 | 0 | The paper is a review of induced pluripotent stem cell technology in aquatic animals and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Tintori_2013 | irrelevant | 0 | 0 | The study is a computational/in vitro screening for HIV-1 entry inhibitors and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| PGx | Toader_2024 | not_relevant | 0 | 0 | The paper is a general review of neurodegenerative diseases and does not contain data on pharmacogenomic effects on PK/PD for turnera_diffusa_leaf. |
| popPK | Tripathi_2021 | irrelevant | 0 | 0 | The paper is about bioremediation of cadmium by microalgae and does not involve the drug turnera_diffusa_leaf or any pharmacokinetic parameters. |
| popPK | Trujillo_2024 | irrelevant | 0 | 0 | The paper is a phytochemical and in-vitro cytotoxicity study of Phaedranassa lehmannii alkaloids, not a pharmacokinetic study of turnera_diffusa_leaf. |
| popPK | Tsai_2025 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of topical vancomycin, not turnera_diffusa_leaf. |
| popPK | Tuckwell_2014 | irrelevant | 0 | 0 | The paper is a computational neuroscience study on serotonergic neurons and does not involve the drug turnera_diffusa_leaf or any pharmacokinetic parameters. |
| popPK | Umpiérrez_2026 | irrelevant | 0 | 0 | The study is about the pharmacokinetics of tacrolimus, not the drug turnera_diffusa_leaf. |
| popPK | Underwood_2018 | irrelevant | 0 | 0 | The paper analyzes radiographic lung-density changes in cancer patients to assess proton relative biological effectiveness (RBE) and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| PGx | Urquhart-Cronish_2024 | not_relevant | 0 | 0 | The paper discusses population genetics and ecology, with no mention of pharmacogenomics or the specific drug/compound turnera_diffusa_leaf. |
| popPK | Vafidis_2025 | irrelevant | 0 | 0 | The paper describes a recurrent neural network model for stimulus learning in the cortex and does not contain any pharmacokinetic data or parameters for turnera_diffusa_leaf. |
| PGx | Val-Laillet_2015 | not_relevant | 0 | 0 | The paper is a review on neuroimaging and neuromodulation for eating disorders and does not mention turnera_diffusa_leaf or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Van_1969 | irrelevant | 0 | 0 | The paper describes an assay method for neomycin, not a pharmacokinetic study of turnera_diffusa_leaf. |
| popPK | Van_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for the drug tobramycin, not turnera_diffusa_leaf. |
| popPK | Vescovo_1989 | irrelevant | 0 | 0 | The paper investigates cardiac contractile properties and myosin isoenzymes in rats, containing no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Vogel_2002 | irrelevant | 0 | 0 | The paper describes the characterization of a bacterial enzyme (ElaC) and contains no pharmacokinetic data for Turnera diffusa leaf. |
| PGx | Volpari_2020 | not_relevant | 0 | 0 | The paper is a conference summary on anticancer therapies and does not mention turnera_diffusa_leaf or any pharmacogenomic effects. |
| PGx | Wal_2025 | not_relevant | 0 | 0 | The paper reviews sirtuins in diabetic nephropathy and contains no mention of the drug 'turnera_diffusa_leaf' or its pharmacokinetics/pharmacodynamics. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study investigates the cellular mechanism of chrysosplenol-C on cardiac myocytes and does not involve turnera_diffusa_leaf or pharmacokinetic parameters. |
| PGx | Wang_2023 | not_relevant | 0 | 0 | The paper investigates population genetics and adaptation in the tree species Picea koraiensis, not the pharmacogenomics of the drug turnera_diffusa_leaf. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper describes a proteomics platform (DecryptE) for dose-response analysis in Jurkat cells and does not report pharmacokinetic parameters for turnera_diffusa_leaf. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is about a machine learning molecular representation model (qcGEM) and does not contain pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The paper is a mechanistic structural biology study of a monoclonal antibody (IV.3) and its receptor, with no pharmacokinetic data or mention of turnera_diffusa_leaf. |
| popPK | Weaving_2019 | irrelevant | 0 | 0 | The paper is about rugby match analysis and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Weber_2025 | irrelevant | 0 | 0 | The paper is an in vitro biomechanical study on orthodontic aligners and has no relation to the pharmacokinetics of turnera_diffusa_leaf. |
| PGx | Wee_2024 | not_relevant | 0 | 0 | The paper is a review of Primary Ciliary Dyskinesia and does not mention turnera_diffusa_leaf or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Wei_2023 | irrelevant | 0 | 0 | The paper is an ecological study on forest soil characteristics and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Weimar_1979 | irrelevant | 0 | 0 | The paper describes a wound healing study in rat corneas using mesodermal growth factor and does not involve the drug turnera_diffusa_leaf or any pharmacokinetic parameters. |
| popPK | Wertis_2026 | irrelevant | 0 | 0 | The paper is an ecological study on forest biomass and is completely unrelated to the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Williams_1984 | irrelevant | 0 | 0 | The paper is a review on vitamin and mineral supplements for athletes and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Wong_1992 | irrelevant | 0 | 0 | The paper studies guinea-pig lung contractility and is unrelated to the pharmacokinetics of turnera_diffusa_leaf. |
| PGx | Wright_2012 | not_relevant | 0 | 0 | The paper is a review of computational tools for eQTL analysis and does not report specific pharmacogenomic effects on PK/PD parameters for Turnera diffusa leaf. |
| popPK | Wu_2016 | irrelevant | 0 | 0 | The paper describes an in silico network-based method for predicting mechanism of action and does not contain pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Wu_2021 | irrelevant | 0 | 0 | The paper focuses on epidemic modeling and network science, not pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper describes a virtual screening method for drug-target interactions and does not contain any pharmacokinetic data for turnera_diffusa_leaf. |
| PGx | Wyatt_2012 | not_relevant | 0 | 0 | The text discusses the general field of pharmacogenetics for NSAIDs and does not mention 'turnera_diffusa_leaf' or specific gene variant effects on its PK/PD parameters. |
| PGx | Xie_2019 | not_relevant | 0 | 0 | The paper studies opioid-related gene polymorphisms and cancer pain, not the pharmacokinetics or pharmacodynamics of turnera_diffusa_leaf. |
| PGx | Xin_2019 | not_relevant | 0 | 0 | The paper is a general review of trends in herbgenomics and does not mention Turnera diffusa leaf or report specific pharmacogenomic effects on PK/PD parameters. |
| popPK | Xiong_2020 | irrelevant | 0 | 0 | The paper studies the crystal structure and fungicidal activity of pyraclostrobin, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Xu_2020 | irrelevant | 0 | 0 | The paper is a diagnostic imaging study on breast lesions using shear wave elastography and does not involve pharmacokinetics or the drug turnera_diffusa_leaf. |
| PGx | Xu_2023 | not_relevant | 0 | 0 | The paper does not report a pharmacogenomic effect on a PK or PD parameter of turnera_diffusa_leaf. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a review of AI/ML methods for pharmacokinetic modeling of drugs such as vancomycin, olanzapine, and antiepileptics, and does not contain any data for turnera_diffusa_leaf. |
| popPK | Xue_2021 | irrelevant | 0 | 0 | The paper investigates the photochemistry and anticancer activity of Osmium arene complexes, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Yan_2020 | irrelevant | 0 | 0 | The paper is a mathematical analysis of a disease spread network model (SIR) and contains no pharmacokinetic data for turnera_diffusa_leaf or any drug. |
| popPK | Yang_2006 | irrelevant | 0 | 0 | The paper studies the pharmacological mechanism of Urocortin II in rabbit myocytes and does not involve turnera_diffusa_leaf. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The paper focuses on shear wave elastography for breast lesion diagnosis and does not involve turnera_diffusa_leaf or any pharmacokinetic parameters. |
| PGx | Yin_2022 | not_relevant | 0 | 0 | The paper reviews MRI radiogenomics for breast tumor diagnosis and chemotherapy response prediction, not the pharmacogenomics of turnera_diffusa_leaf. |
| popPK | Yousief_2023 | irrelevant | 0 | 0 | The paper is a finite element analysis of dental veneer materials and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Yu_1998 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study on rat cardiomyocytes involving kappa-opioid and beta-adrenergic receptors, with no mention of turnera_diffusa_leaf or pharmacokinetic parameters. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | The paper describes a machine learning model for predicting hERG channel blockage (cardiotoxicity) and does not contain pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Zhang_2013 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Salvia miltiorrhiza (Danshensu) in rabbits, not for turnera_diffusa_leaf. |
| popPK | Zhang_2015 | irrelevant | 0 | 0 | The paper investigates the antifungal activity of phenazine-1-carboxamide against Botrytis cinerea, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper describes a statistical method (FastMix) for immunology/multi-omics data integration (vaccine studies) and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| PGx | Zhang_2025 | not_relevant | 0 | 0 | The paper is a bibliometric analysis of ALDH2 and cancer research; it does not report pharmacogenomic effects on PK/PD parameters for turnera_diffusa_leaf. |
| popPK | Zhao_2020 | irrelevant | 0 | 0 | The paper describes the structural characterization of melatonin as an inhibitor of the enzyme Notum and contains no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper investigates linguistic prosody and intonation in Mandarin Chinese, containing no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | The paper describes the design and antifungal activity of SDHI fungicides, not the pharmacokinetics of turnera_diffusa_leaf. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The paper describes a computational method for *de novo* drug design using diffusion models and contains no pharmacokinetic studies or data for turnera_diffusa_leaf. |
| PGx | Zhuang_2025 | not_relevant | 0 | 0 | The paper is a review on CRISPR-based SNP detection technologies and does not report pharmacogenomic effects on PK/PD parameters for turnera_diffusa_leaf. |
| PGx | Ztaou_2019 | not_relevant | 0 | 0 | The paper is a review of Parkinson's disease pathophysiology and does not mention the drug turnera_diffusa_leaf. |
| popPK | Zunker_2024 | irrelevant | 0 | 0 | The paper focuses on infectious disease transmission dynamics (SARS-CoV-2) and metapopulation modeling, containing no pharmacokinetic data for turnera_diffusa_leaf. |
| popPK | de_2024 | irrelevant | 0 | 0 | The paper describes optical instrument characterization and is unrelated to the pharmacokinetics of turnera_diffusa_leaf. |
| PGx | van_2018 | not_relevant | 0 | 0 | The paper describes a research network for tuberculosis and mentions pharmacogenomics as a topic, but it does not report any data on gene variants affecting the pharmacokinetics or pharmacodynamics of turnera_diffusa_leaf. |
| popPK | van_2020 | irrelevant | 0 | 0 | The paper concerns diffusion-weighted MRI and phasor transforms for glioblastoma, with no pharmacokinetic data for turnera_diffusa_leaf. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bturnera_diffusa_leaf%5D&amp;body=Drug%3A%20turnera_diffusa_leaf%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_turnera_diffusa_leaf%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 14:16 UTC</sub>
