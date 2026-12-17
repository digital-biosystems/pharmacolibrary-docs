<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Panax notoginseng root&quot;}]"></div>

# Panax notoginseng root

- **generic name:** Panax notoginseng root
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14304](https://go.drugbank.com/drugs/DB14304) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Huang_2026_reference](drugs/drug_panax_notoginseng_root/PanaxNotoginsengRoot_Huang2026_reference.md) | — | 1-compartment (no model) | 0 | Huang Z et al., Automated model selection in population… (2026) | [10.21203/rs.3.rs-10420620/v1](https://doi.org/10.21203/rs.3.rs-10420620/v1) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Richardson_2025_reference](drugs/drug_panax_notoginseng_root/PanaxNotoginsengRoot_Richardson2025_reference.md) | — | 1-compartment (no model) | 0 | Richardson S et al., A machine learning approach to populati…, Communications medicine (2025) | [10.1038/s43856-025-01054-8](https://doi.org/10.1038/s43856-025-01054-8) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Schoemaker_2019_reference](drugs/drug_panax_notoginseng_root/PanaxNotoginsengRoot_Schoemaker2019_reference.md) | — | 1-compartment (no model) | 0 | Schoemaker R et al., Performance of the SAEM and FOCEI Algor…, CPT: pharmacometrics & syst… (2019) | [10.1002/psp4.12471](https://doi.org/10.1002/psp4.12471) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Meng_2021_MaxPS](drugs/drug_panax_notoginseng_root/pd_Meng_2021_MaxPS.md) | Maximum Principal Stress (MaxPS) biomarker turnover ← endogenous kinetics | — | Meng Q et al., Resistance fracture of minimally prepar…, Journal of materials scienc… (2021) | [10.1007/s10856-021-06610-x](https://doi.org/10.1007/s10856-021-06610-x) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Meng_2021_MinPS](drugs/drug_panax_notoginseng_root/pd_Meng_2021_MinPS.md) | Minimum Principal Stress (MinPS) biomarker turnover ← endogenous kinetics | — | Meng Q et al., Resistance fracture of minimally prepar…, Journal of materials scienc… (2021) | [10.1007/s10856-021-06610-x](https://doi.org/10.1007/s10856-021-06610-x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 14:18 | 5:17 | 0/3/0 | 2/0/0 | 0/0/0 | 8,674/809 | einfracz / qwen3.8-27b | 63 | 5/58 | 63/0 | 0 |

## Coverage

- **PubMed hits:** 1817 matched, 359 returned
- **screened:** 60  ·  **relevant:** 0
- **records:** 3  ·  extracted 0  ·  needs review 0  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_33 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ali_2004.pdf` | Ali NN et al., Beta-adrenoceptor subtype dependence of…, Basic research in cardiology (2004) | pd | 5 | [10.1007/s00395-004-0484-5](https://doi.org/10.1007/s00395-004-0484-5) | [15365729](https://www.ncbi.nlm.nih.gov/pubmed/15365729) | metadata signals extractable PD data (EC50) |
| `Baars_2005.pdf` | Baars JH et al., Concentration-dependent suppression of…, British journal of anaesthe… (2005) | pd | 5 | [10.1093/bja/aei252](https://doi.org/10.1093/bja/aei252) | [16199415](https://www.ncbi.nlm.nih.gov/pubmed/16199415) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Baars_2006.pdf` | Baars JH et al., Suppression of the human spinal H-refle…, Acta anaesthesiologica Scan… (2006) | pd | 5 | [10.1111/j.1399-6576.2006.00923.x](https://doi.org/10.1111/j.1399-6576.2006.00923.x) | [16430541](https://www.ncbi.nlm.nih.gov/pubmed/16430541) | metadata signals extractable PD data (PKPD) |
| `Bruhn_2000.pdf` | Bruhn J et al., Approximate entropy as an electroenceph…, Anesthesiology (2000) | pd | 5 | [10.1097/00000542-200003000-00016](https://doi.org/10.1097/00000542-200003000-00016) | [10719951](https://www.ncbi.nlm.nih.gov/pubmed/10719951) | metadata signals extractable PD data (effectcompartment) |
| `Choi_2011.pdf` | Choi BM et al., Temporal linear mode complexity as a su…, British journal of clinical… (2011) | pd | 5 | [10.1111/j.1365-2125.2011.03904.x](https://doi.org/10.1111/j.1365-2125.2011.03904.x) | [21223358](https://www.ncbi.nlm.nih.gov/pubmed/21223358) | metadata signals extractable PD data (sigmoid) |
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
| `Rehberg_1999.pdf` | Rehberg B et al., Comparative pharmacodynamic modeling of…, Anesthesiology (1999) | pd | 4 | [10.1097/00000542-199908000-00013](https://doi.org/10.1097/00000542-199908000-00013) | [10443602](https://www.ncbi.nlm.nih.gov/pubmed/10443602) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Rehberg_2004.pdf` | Rehberg B et al., Monitoring of immobility to noxious sti…, Anesthesiology (2004) | pd | 4 | [10.1097/00000542-200401000-00011](https://doi.org/10.1097/00000542-200401000-00011) | [14695723](https://www.ncbi.nlm.nih.gov/pubmed/14695723) | metadata signals extractable PD data (Pharmacodynamicmodel) |
| `Shi_2014.pdf` | Shi J et al., Phytotoxicity and accumulation of coppe…, Nanotoxicology (2014) | pd | 4 | [10.3109/17435390.2013.766768](https://doi.org/10.3109/17435390.2013.766768) | [23311584](https://www.ncbi.nlm.nih.gov/pubmed/23311584) | metadata signals extractable PD data (EC50) |
| `Stone_1988.pdf` | Stone DJ et al., Anesthetic action of opiates: correlati…, Anesthesia and analgesia (1988) | pd | 4 |  | [3382040](https://www.ncbi.nlm.nih.gov/pubmed/3382040) | metadata signals extractable PD data (IC50) |
| `Sun_2026.pdf` | Sun S et al., A Fe3+-Phenylalanine Coordinated 3D Net…, ACS applied materials & int… (2026) | pd | 4 | [10.1021/acsami.5c17623](https://doi.org/10.1021/acsami.5c17623) | [41486705](https://www.ncbi.nlm.nih.gov/pubmed/41486705) | metadata signals extractable PD data (EC50) |
| `Tripathi_2021.pdf` | Tripathi S et al., Elucidating the bioremediation mechanis…, Chemosphere (2021) | pd | 4 | [10.1016/j.chemosphere.2021.131196](https://doi.org/10.1016/j.chemosphere.2021.131196) | [34146883](https://www.ncbi.nlm.nih.gov/pubmed/34146883) | metadata signals extractable PD data (IC50) |
| `Xiong_2020.pdf` | Xiong H et al., Fungicidal Effect of Pyraclostrobin aga…, Journal of agricultural and… (2020) | pd | 4 | [10.1021/acs.jafc.0c04908](https://doi.org/10.1021/acs.jafc.0c04908) | [32857513](https://www.ncbi.nlm.nih.gov/pubmed/32857513) | metadata signals extractable PD data (EC50) |
| `Tachikawa_2013.pdf` | Tachikawa M et al., [Multi-disciplinary research approaches…, Brain and nerve = Shinkei k… (2013) | pgx | 8 |  | [23399670](https://www.ncbi.nlm.nih.gov/pubmed/23399670) | metadata signals extractable PGX data (SLC7A5, PK/PD-context) |
| `Kumar_2024.pdf` | Kumar P et al., Harnessing Pharmacogenomics for Persona…, Zhongguo ying yong sheng li… (2024) | pgx | 5 | [10.62958/j.cjap.2024.035](https://doi.org/10.62958/j.cjap.2024.035) | [39647853](https://www.ncbi.nlm.nih.gov/pubmed/39647853) | metadata signals extractable PGX data (CYP2C9) |
| `Xie_2019.pdf` | Xie GL et al., [Effect of opioid-related gene polymorp…, Zhonghua yi xue za zhi (2019) | pgx | 5 | [10.3760/cma.j.issn.0376-2491.2019.47.009](https://doi.org/10.3760/cma.j.issn.0376-2491.2019.47.009) | [31874497](https://www.ncbi.nlm.nih.gov/pubmed/31874497) | metadata signals extractable PGX data (ABCB1) |

<sub>queue written 2026-12-14 14:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abdel-Latif_2024 | not_relevant | 0 | 0 | The paper discusses a national pharmacogenomics strategy for cardiovascular medications and does not mention Panax notoginseng root or specific PK/PD effects of gene variants. |
| PGx | Abu-Absi_2010 | not_relevant | 0 | 0 | The paper describes biopharmaceutical manufacturing process optimization for monoclonal antibodies and contains no information on Panax notoginseng root, pharmacogenomics, or PK/PD parameters. |
| popPK | Acosta-Tovar_2025 | irrelevant | 0 | 0 | The paper describes epidemiological models for infectious disease transmission and contains no data on panax_notoginseng_root pharmacokinetics. |
| popPK | Adeagbo_2026 | irrelevant | 0 | 0 | The paper is a conference report on pharmacometrics in Africa and does not contain any data or parameters for panax_notoginseng_root. |
| popPK | Adekeye_2026 | irrelevant | 0 | 0 | The paper investigates muscle biology and sarcomere growth in zebrafish and contains no pharmacokinetic data for panax_notoginseng_root. |
| PGx | Afzal_2025 | not_relevant | 0 | 0 | The paper studies the effect of CYP3A4 polymorphisms on lidocaine, not Panax notoginseng root. |
| popPK | Ahmed_2020 | irrelevant | 0 | 0 | The paper studies the formulation of rosuvastatin nanoparticles and does not involve panax_notoginseng_root. |
| popPK | Ait-Oudhia_2017 | irrelevant | 0 | 0 | The paper is a review of systems pharmacology models for antibody-based drugs, not a PK study of panax_notoginseng_root. |
| popPK | Akl_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Atorvastatin Calcium, not panax_notoginseng_root. |
| PGx | Al-Dewik_2024 | not_relevant | 0 | 0 | The paper is a review of precision medicine initiatives in Qatar and does not report specific pharmacogenomic effects on panax_notoginseng_root. |
| popPK | Ali_2004 | irrelevant | 0 | 0 | The study investigates the chronotropic effects of beta-adrenergic agonists/antagonists on mouse embryonic stem cell-derived cardiomyocytes and does not involve panax_notoginseng_root or pharmacokinetic analysis. |
| PGx | Ali_2024 | not_relevant | 0 | 0 | The paper discusses general treatments for atopic dermatitis and does not mention panax_notoginseng_root or pharmacogenomics. |
| popPK | Amewu_2021 | irrelevant | 0 | 0 | The paper is a review of heterocyclic anticancer compounds and does not contain pharmacokinetic data for Panax notoginseng root. |
| popPK | Amirav_1993 | irrelevant | 0 | 0 | The study investigates airway constriction in pigs using methacholine and does not involve panax_notoginseng_root or pharmacokinetic parameters. |
| popPK | Ampong_2018 | irrelevant | 0 | 0 | The paper is a review on depression and pharmacogenetics and does not contain any pharmacokinetic data for Panax notoginseng root. |
| PGx | Ampong_2018 | not_relevant | 0 | 0 | The text discusses pharmacogenetics for depression (antidepressants) and does not mention Panax notoginseng root or any specific PK/PD parameters for it. |
| popPK | Aoun_2025 | irrelevant | 0 | 0 | The paper describes equine gait kinetics and shoe effects, containing no pharmacokinetic data or parameters for Panax notoginseng root. |
| popPK | Augustinsson_2025 | irrelevant | 0 | 0 | The paper studies EEG markers (burst suppression, spectral edge frequency) in pediatric cardiac surgery and contains no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Baars_2005 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and pharmacodynamics of sevoflurane in humans, not panax_notoginseng_root. |
| popPK | Baars_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of propofol, not panax_notoginseng_root. |
| PGx | Bahmanyar_2022 | not_relevant | 0 | 0 | The paper discusses CAR-NK cell therapy for melanoma and does not mention Panax notoginseng root or pharmacogenomic effects on PK/PD. |
| popPK | Ballif_2024 | irrelevant | 0 | 0 | The paper models ovarian follicle development in mice and contains no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Barnard_2018 | irrelevant | 0 | 0 | The paper describes an epidemiological SIR model on a network and contains no pharmacokinetic data or parameters for panax_notoginseng_root. |
| popPK | Bastiaens_1992 | irrelevant | 0 | 0 | The paper describes fluorescence studies of lipoamide dehydrogenase, which is unrelated to the pharmacokinetics of Panax notoginseng root. |
| PGx | Bbosa_2024 | not_relevant | 0 | 0 | The paper focuses on SARS-CoV-2 variant genotyping and has no connection to Panax notoginseng root pharmacokinetics or pharmacodynamics. |
| PGx | Bell_2024 | not_relevant | 0 | 0 | The paper discusses nutritional interventions and general management of sickle cell disease, with no mention of Panax notoginseng root or specific pharmacogenomic effects on PK/PD. |
| popPK | Billard_1997 | irrelevant | 0 | 0 | no_text gate: only 131 chars of text extracted (&lt; 400) |
| PGx | Bonetti_2023 | not_relevant | 0 | 0 | The paper is a review of omics in sarcoma and does not mention Panax notoginseng root or any specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | Bossley_2026 | irrelevant | 0 | 0 | The paper is an ecological study on hellgrammites (insects) and their habitat, completely unrelated to the pharmacokinetics of Panax notoginseng. |
| popPK | Brown_2023 | irrelevant | 0 | 0 | The paper studies the effect of visual contrast on stair descent gait speed and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Bruhn_2000 | irrelevant | 0 | 0 | no_text gate: only 112 chars of text extracted (&lt; 400) |
| popPK | Bruhn_2002 | irrelevant | 0 | 0 | The study focuses on electroencephalographic monitoring of volatile anesthetics and does not involve panax_notoginseng_root or its pharmacokinetics. |
| popPK | Cardoso_2020 | irrelevant | 0 | 0 | The paper is a molecular biology study on calcitonin receptors in mussels and contains no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Chakraborty_2026 | irrelevant | 0 | 0 | The paper investigates the environmental transformation and ecotoxicology of ZIF-8 (a metal-organic framework) in Daphnia magna, and does not involve panax_notoginseng_root. |
| popPK | Champion_2018 | irrelevant | 0 | 0 | The paper is about marine biology and climate change habitat shifts, not pharmacokinetics. |
| popPK | Chandrashekhar_1999 | irrelevant | 0 | 0 | The study investigates cardiac contractile function in rat hearts after ischemia-reperfusion and does not involve panax_notoginseng_root or any pharmacokinetic parameters. |
| popPK | Chen_2003 | irrelevant | 0 | 0 | The study examines the toxicity of hexavalent chromium on microalgae, which is unrelated to the pharmacokinetics of panax_notoginseng_root. |
| PGx | Chen_2021 | not_relevant | 0 | 0 | The paper is a review of long non-coding RNAs as drug targets and biomarkers, with no mention of Panax notoginseng root, its pharmacokinetics, or pharmacodynamics. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of bone-targeted bortezomib, not panax_notoginseng_root. |
| popPK | Cheng_2023 | irrelevant | 0 | 0 | The paper is about cholera transmission modeling in Somalia and does not involve pharmacokinetics or panax_notoginseng_root. |
| popPK | Choi_2011 | irrelevant | 0 | 0 | no_text gate: only 136 chars of text extracted (&lt; 400) |
| popPK | Choi_2024 | irrelevant | 0 | 0 | The study focuses on biomechanical valve repair and reports hemodynamic parameters, not pharmacokinetic data for panax_notoginseng_root. |
| PGx | Clark_2021 | not_relevant | 0 | 0 | The paper discusses evolutionary genomics in clownfish and is unrelated to pharmacogenomics or Panax notoginseng. |
| popPK | Cojocaru_2024 | irrelevant | 0 | 0 | The paper is a review of nanoparticle-based drug delivery systems in inhaled therapy and does not contain any pharmacokinetic data for Panax notoginseng root. |
| PGx | Dajnowicz_2017 | not_relevant | 0 | 0 | The paper focuses on the structural biology of aspartate aminotransferase and pyridoxal 5'-phosphate activation, with no mention of panax_notoginseng_root or pharmacogenomics. |
| popPK | Dalkıran_2026 | irrelevant | 0 | 0 | The paper describes a machine learning framework for molecular representation and contains no pharmacokinetic data or quantitative PK parameters for Panax notoginseng root. |
| popPK | Deikumah_2015 | irrelevant | 0 | 0 | The paper is an ecological study on the body condition of birds and does not involve pharmacokinetic data for panax_notoginseng_root. |
| popPK | Delaney_2016 | irrelevant | 0 | 0 | The paper describes match-play kinematics and energetic costs in rugby league players and contains no pharmacokinetic data or parameters for Panax notoginseng root. |
| popPK | Deng_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of an SPIO-shRNA molecular probe, not the drug panax_notoginseng_root. |
| PGx | Dhayalan_2021 | not_relevant | 0 | 0 | The paper discusses genetic variants in the human insulin gene causing diabetes due to protein misfolding and is unrelated to Panax notoginseng root pharmacokinetics. |
| PGx | Dhayalan_2021_2 | not_relevant | 0 | 0 | The paper discusses proinsulin folding and diabetes genetics, unrelated to Panax notoginseng root pharmacokinetics or pharmacodynamics. |
| PGx | Dhuli_2023 | not_relevant | 0 | 0 | The paper discusses nutrigenomics and SNPs related to mineral deficiencies, not pharmacogenomics of Panax notoginseng root. |
| popPK | Dou_2025 | irrelevant | 0 | 0 | The paper is a radiogenomic study of breast cancer focusing on ultrasound parameters and gene expression, and does not contain any pharmacokinetic data for panax_notoginseng_root. |
| popPK | Dumas_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for Intravenous Immunoglobulin G (IVIG), not panax_notoginseng_root. |
| PGx | Edwards_1993 | not_relevant | 0 | 0 | The paper describes the identification of an antibody epitope for CYP1A2 and its cross-species reactivity, containing no information regarding Panax notoginseng root or pharmacogenomic effects on its PK/PD parameters. |
| popPK | Egan_1996 | irrelevant | 0 | 0 | The study reports pharmacokinetics for remifentanil and alfentanil, not panax_notoginseng_root. |
| popPK | Einhäuser_2016 | irrelevant | 0 | 0 | The paper is a study on visual attention and fixation during scene viewing, not a pharmacokinetic study of Panax notoginseng root. |
| PGx | El_2024 | not_relevant | 0 | 0 | The paper studies marine hydroids and nutrient manipulation, not Panax notoginseng pharmacology or pharmacogenomics. |
| popPK | Eleveld_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of remifentanil, not panax_notoginseng_root. |
| popPK | Epele_2022 | irrelevant | 0 | 0 | The paper is an ecological study on wetland macroinvertebrate diversity and climate change, unrelated to the pharmacokinetics of Panax notoginseng root. |
| popPK | Esterio_2007 | irrelevant | 0 | 0 | The paper is a mycology study regarding fungicide resistance in *Botrytis cinerea* and contains no pharmacokinetic data for Panax notoginseng. |
| popPK | Fairchild_2002 | irrelevant | 0 | 0 | The paper studies the environmental fate of the herbicide metribuzin in mesocosms, not the pharmacokinetics of Panax notoginseng root. |
| popPK | Farine_2022 | irrelevant | 0 | 0 | The paper is a statistical methods study on animal social networks and contains no pharmacokinetic data or parameters for Panax notoginseng. |
| popPK | Feilke_2016 | irrelevant | 0 | 0 | The paper is a statistical method application to DCE-MRI data and does not study the pharmacokinetics of panax_notoginseng_root. |
| PGx | Fernández-Acosta_2023 | not_relevant | 0 | 0 | The paper studies nemorosone, not Panax notoginseng root, and does not report pharmacogenomic effects. |
| popPK | Fischell_1986 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of vasomotion in rabbit aorta using phenylephrine and acetylcholine, with no mention of panax_notoginseng_root or pharmacokinetic parameters. |
| PGx | Fitzpatrick_2025 | not_relevant | 0 | 0 | The paper is a review of child psychiatry genetics and does not mention Panax notoginseng or specific PK/PD pharmacogenomic parameters for it. |
| popPK | Fredston-Hermann_2020 | irrelevant | 0 | 0 | The paper is an ecological study on marine fish range shifts and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Fujita_2009 | irrelevant | 0 | 0 | The paper studies imatinib mesylate (STI571) and Abelson kinase signaling in cells, not the pharmacokinetics of Panax notoginseng root. |
| PGx | Fukushima_2014 | not_relevant | 0 | 0 | This is a review paper focused on computational tools for plant systems biology and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of Panax notoginseng root. |
| popPK | Førde_2024 | irrelevant | 0 | 0 | The paper is a toxicology study on graphene nanomaterials in zebrafish and cell lines, unrelated to the pharmacokinetics of Panax notoginseng root. |
| popPK | Gali_2020 | irrelevant | 0 | 0 | The paper is an in-vitro materials science study on the machinability of dental ceramics, not a pharmacokinetic study. |
| popPK | Gao_2017 | irrelevant | 0 | 0 | The paper is a hydrological simulation study of tropical watersheds and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Gao_2018 | irrelevant | 0 | 0 | The paper investigates the antifungal toxicity of tetramycin on a fungus, not the pharmacokinetics of panax_notoginseng_root. |
| PGx | Garcia-Rosa_2021 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics in the context of epilepsy and does not mention Panax notoginseng root. |
| popPK | Ghasemzadeh_2026 | irrelevant | 0 | 0 | The paper describes a framework for laryngeal spatial segmentation reliability and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Ghayoor_2024 | irrelevant | 0 | 0 | The paper is a general editorial about AI in pharmacokinetics and does not report quantitative PK parameters for panax_notoginseng_root. |
| popPK | Girombelli_2026 | irrelevant | 0 | 0 | The paper is a systematic review of EEG patterns associated with anesthetic agents (propofol, ketamine, remifentanil) and does not mention panax_notoginseng_root or provide any pharmacokinetic data for it. |
| PGx | Gomase_2008 | not_relevant | 0 | 0 | The text is a general overview of oncogenomics and does not report any specific pharmacogenomic effects on PK/PD parameters for Panax notoginseng root. |
| popPK | González-Chávez_2014 | irrelevant | 0 | 0 | The study investigates arsenic localization in fungi and has no relevance to the pharmacokinetics of Panax notoginseng root. |
| PGx | Gregornik_2021 | not_relevant | 0 | 0 | The paper is a general review of pediatric pharmacogenomics and does not mention panax_notoginseng_root or any specific pharmacokinetic/pharmacodynamic parameter for this drug. |
| popPK | Grey_2006 | irrelevant | 0 | 0 | The paper studies the photophysics of a polymer (F8BT) and has no relation to panax_notoginseng_root pharmacokinetics. |
| PGx | Greydanus_2026 | not_relevant | 0 | 0 | The paper is a review of Primary Ciliary Dyskinesia and does not mention Panax notoginseng root or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Gu_2015 | irrelevant | 0 | 0 | The paper describes a computational model for dose-response and molecular docking of compounds from Reduning Injection in cell lines, not a pharmacokinetic study of Panax notoginseng root. |
| PGx | Hackett_2024 | not_relevant | 0 | 0 | The paper studies the structural orientation of CYP19A1 in nanodiscs and does not involve panax_notoginseng_root or pharmacogenomic effects. |
| popPK | Haidar_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of remifentanil, not panax_notoginseng_root. |
| popPK | Han_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dexmedetomidine, not panax_notoginseng_root. |
| popPK | Handelsman_1988 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of gonadotropin-releasing hormone (GnRH) in sheep and does not involve panax_notoginseng_root. |
| popPK | Hansen_1993 | irrelevant | 0 | 0 | The paper describes cellular calcium signaling mechanisms in airway epithelial cells and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Harding_1988 | irrelevant | 0 | 0 | The paper describes in vitro cardiac myocyte contractile responses to isoproterenol and calcium, containing no pharmacokinetic data for Panax notoginseng root. |
| popPK | Hayes_2022 | irrelevant | 0 | 0 | The paper is a vision science study on scene inversion and attention, containing no pharmacokinetic data for panax_notoginseng_root. |
| popPK | He_2023 | irrelevant | 0 | 0 | The paper describes a compartmental model for infectious disease transmission (epidemics) and contains no pharmacokinetic data for Panax notoginseng root. |
| PGx | Hewett_2002 | not_relevant | 0 | 0 | The paper describes the PharmGKB database platform and contains no specific pharmacogenomic data for Panax notoginseng root. |
| popPK | Hirai_2002 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study regarding indomethacin and prostaglandin receptors, unrelated to the pharmacokinetics of Panax notoginseng root. |
| popPK | Hong_2014 | irrelevant | 0 | 0 | The paper studies a glucokinase disruptor in mice and does not involve panax_notoginseng_root. |
| popPK | Hosoya_2014 | irrelevant | 0 | 0 | no_text gate: only 98 chars of text extracted (&lt; 400) |
| popPK | Howie_2018 | irrelevant | 0 | 0 | The paper is an ecological study on mercury contamination in birds and is unrelated to the pharmacokinetics of Panax notoginseng root. |
| popPK | Hu_2024 | irrelevant | 0 | 0 | The paper describes a deep learning model for predicting cancer drug responses and does not contain pharmacokinetic data for Panax notoginseng root. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for vatiquinone (PTC743), not for panax_notoginseng_root. |
| popPK | Huang_1999 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics (positive inotropic effect) of CGRP on cardiac myocytes, not the pharmacokinetics of panax_notoginseng_root. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper describes a method for automating population pharmacokinetic modeling using simulated data and does not report any specific pharmacokinetic parameters or data for panax_notoginseng_root. |
| popPK | Hummell_2023 | irrelevant | 0 | 0 | The paper is a study on mouse habitat selection and territoriality, containing no pharmacokinetic data or drug information. |
| PGx | Hüls_2025 | not_relevant | 0 | 0 | The study focuses on brain metabolomics in Alzheimer's disease and mentions APOE4, but does not involve Panax notoginseng root or report pharmacokinetic/pharmacodynamic parameters. |
| popPK | Iftikhar_2018 | irrelevant | 0 | 0 | The paper studies retinitis pigmentosa progression via microperimetry and does not involve pharmacokinetic analysis of panax_notoginseng_root. |
| popPK | Introna_2026 | irrelevant | 0 | 0 | The paper is a scoping review on TCI for ICU sedatives/analgesics (e.g., propofol, midazolam, remifentanil) and does not mention panax_notoginseng_root or provide PK parameters for it. |
| popPK | Javadi_2025 | irrelevant | 0 | 0 | The paper investigates MRI image enhancement algorithms and contains no pharmacokinetic data or parameters for Panax notoginseng root. |
| PGx | Jiang_2026 | not_relevant | 0 | 0 | The paper discusses African Swine Fever vaccines and contains no information regarding Panax notoginseng root or pharmacogenomics. |
| popPK | Jijón_2017 | irrelevant | 0 | 0 | The paper is a mathematical epidemiology model concerning vaccination game theory and has no relation to the pharmacokinetics of Panax notoginseng root. |
| popPK | Jin_2022 | irrelevant | 0 | 0 | The paper is a computational neuroscience study on visual cortex modeling and contains no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Jochumsen_2024 | irrelevant | 0 | 0 | The study investigates [15O]H2O PET imaging for tumor perfusion in prostate cancer and does not involve the drug panax_notoginseng_root. |
| popPK | Jones_1990 | irrelevant | 0 | 0 | no_text gate: only 121 chars of text extracted (&lt; 400) |
| popPK | Jones_2013 | irrelevant | 0 | 0 | The study investigates DCE-MRI for breast cancer stroma and is unrelated to the pharmacokinetics of Panax notoginseng root. |
| popPK | Jääskeläinen_2003 | irrelevant | 0 | 0 | The study investigates the EEG effects of sevoflurane and propofol in healthy subjects, with no mention of panax_notoginseng_root. |
| popPK | Kakorin_1996 | irrelevant | 0 | 0 | The paper describes electro-optics of membrane electroporation and does not involve the drug panax_notoginseng_root. |
| popPK | Karakitsios_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for bedaquiline, not panax_notoginseng_root. |
| popPK | Kelso_2000 | irrelevant | 0 | 0 | The study investigates endothelin receptor-mediated contractility in rabbit cardiomyocytes and does not involve panax_notoginseng_root or its pharmacokinetics. |
| popPK | Kembro_2014 | irrelevant | 0 | 0 | The paper is a mechanistic computational study on mitochondrial redox dynamics and contains no data regarding the pharmacokinetics of panax_notoginseng_root. |
| PGx | Kim_2017 | not_relevant | 0 | 0 | The paper discusses ecological genetics and phenotypic plasticity in stickleback fish, not pharmacogenomics or Panax notoginseng. |
| popPK | Kim_2018 | irrelevant | 0 | 0 | The paper discusses orthodontic root resorption risk factors and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Klesse_2024 | irrelevant | 0 | 0 | The paper is a dendrochronological study modeling the climate-dependent growth of European beech trees and contains no pharmacokinetic data or parameters for Panax notoginseng. |
| popPK | Kobayashi_2023 | irrelevant | 0 | 0 | The paper is a dental materials study regarding CAD/CAM inlays and does not involve the pharmacokinetics of Panax notoginseng root. |
| popPK | Kong_2025 | irrelevant | 0 | 0 | The paper describes a software framework (PKPy) and validates it using simulations and Theophylline data, not Panax notoginseng root. |
| PGx | Kotasidis_2014 | not_relevant | 0 | 0 | The paper discusses PET image reconstruction and isotope physics, unrelated to pharmacogenomics or Panax notoginseng. |
| popPK | Kravitz_2024 | irrelevant | 0 | 0 | The paper describes a mathematical framework for epidemiology, not pharmacokinetics of panax_notoginseng_root. |
| popPK | Kroboth_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of alprazolam, not panax_notoginseng_root. |
| popPK | Kuffler_1975 | irrelevant | 0 | 0 | The paper is a physiological study on acetylcholine sensitivity in skeletal muscle and does not involve panax_notoginseng_root or pharmacokinetics. |
| popPK | Kuizenga_2018 | irrelevant | 0 | 0 | The study investigates neural inertia and the pharmacokinetics of anaesthetics (propofol, sevoflurane, remifentanil), not panax_notoginseng_root. |
| popPK | Kumar_2024 | irrelevant | 0 | 0 | The paper is a review on enzymosomes and does not report pharmacokinetic parameters for Panax notoginseng root. |
| PGx | Kumar_2024_2 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics for standard drugs (e.g., anticoagulants, statins) and does not mention Panax notoginseng root or its specific PK/PD parameters. |
| PGx | Kumar_2026 | not_relevant | 0 | 0 | The paper is a general review of genetics in gastroenterology and does not mention Panax notoginseng root or specific pharmacogenomic PK/PD effects. |
| popPK | Kurita_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remimazolam in pigs, not panax_notoginseng_root. |
| PGx | Labourier_2008 | not_relevant | 0 | 0 | The text describes the company Asuragen and its focus on molecular diagnostics and miRNA therapeutics, containing no information regarding panax_notoginseng_root or specific pharmacokinetic/pharmacodynamic parameter changes. |
| PGx | Lal_2022 | not_relevant | 0 | 0 | The paper is a general review of nutrigenomics and does not mention Panax notoginseng root or report any pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Larsen_2001 | irrelevant | 0 | 0 | The study is an in-vitro transport study of sugars and secretagogues in human intestinal biopsies and does not involve panax_notoginseng_root or report any pharmacokinetic parameters for it. |
| popPK | Latta_2017 | irrelevant | 0 | 0 | The paper is an ecological study of avian community trends in Costa Rica and contains no pharmacokinetic data for panax_notoginseng_root. |
| PGx | Le_2023 | not_relevant | 0 | 0 | The paper discusses ecological and epidemiological modeling of coinfection dynamics, which is unrelated to pharmacogenomics or panax_notoginseng_root. |
| PGx | Lei_2019 | not_relevant | 0 | 0 | The paper discusses host-pathogen interactions (neutrophil clearance of bacteria) and does not report pharmacogenomic effects on the PK/PD of Panax notoginseng root. |
| popPK | Leppik_1994 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study on muscarinic receptors and gallamine, unrelated to the pharmacokinetics of Panax notoginseng root. |
| popPK | Lewis-Bevan_2025 | irrelevant | 0 | 0 | The paper is a behavioral ecology study on baboon sleep site selection and contains no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study focuses on total-body perfusion imaging using [11C]-butanol and does not involve panax_notoginseng_root or its pharmacokinetics. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper is a technical guideline for non-clinical pharmacological research of TCM formulae and does not report specific pharmacokinetic parameters for Panax notoginseng root. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper discusses epidemic models and disease transmission, not pharmacokinetics of panax_notoginseng_root. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of remimazolam, not panax_notoginseng_root. |
| popPK | Liu_2006 | irrelevant | 0 | 0 | The paper studies radiofrequency ablation physics in agar phantoms and computer models, with no pharmacokinetic data for Panax notoginseng root. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper is a review of mass spectrometry imaging technology and does not contain pharmacokinetic data for Panax notoginseng root. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper is a review of hepatitis C virus treatments (DAAs) and does not mention panax_notoginseng_root or its pharmacokinetics. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is a review on biomimetic nanoreactors in materials science and does not report pharmacokinetic data for Panax notoginseng root. |
| popPK | Liu_2026_2 | irrelevant | 0 | 0 | The study is a population pharmacokinetic analysis of riluzole, not panax_notoginseng_root. |
| popPK | Liu_2026_3 | irrelevant | 0 | 0 | The paper describes a generative AI model for drug design and contains no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Lu_2011 | irrelevant | 0 | 0 | The paper describes a statistical method for gene regulatory network identification in yeast and does not contain any pharmacokinetic data for Panax notoginseng root. |
| PGx | Lu_2020 | not_relevant | 0 | 0 | The paper discusses NCEH1 as a prognostic biomarker for pancreatic cancer, not the pharmacogenomic effect of a drug on a PK/PD parameter of Panax Notoginseng Root. |
| popPK | Lu_2025 | irrelevant | 0 | 0 | This paper is a primer on Large Language Models in drug discovery and contains no pharmacokinetic data or parameters for Panax notoginseng root. |
| popPK | Lv_2026 | irrelevant | 0 | 0 | The paper is a clinical study on symptom networks in colorectal cancer patients and does not report any pharmacokinetic parameters for Panax notoginseng root. |
| popPK | Maharaj_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remifentanil, not Panax notoginseng root. |
| popPK | Mansano_2020 | irrelevant | 0 | 0 | The paper studies the toxicity of pesticides (carbofuran and diuron) to invertebrates and does not involve Panax notoginseng or pharmacokinetics. |
| popPK | Marques_2024 | irrelevant | 0 | 0 | The paper is a general review of in silico approaches and precision medicine, containing no specific data or models for panax_notoginseng_root. |
| popPK | Marqués_2018 | irrelevant | 0 | 0 | The paper is an ecological study on Scots pine forest productivity and climate change, with no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Martonosi_2022 | irrelevant | 0 | 0 | The paper is a clinical case report regarding a renal abscess and contains no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Masuno_2006 | irrelevant | 0 | 0 | The paper studies bastadin-5 analogues in a ryanodine binding assay and does not report pharmacokinetic parameters for panax_notoginseng_root. |
| popPK | Matos_2018 | irrelevant | 0 | 0 | The paper is an ophthalmology study on glaucoma visual fields and does not involve the drug Panax notoginseng root. |
| popPK | Matteo_1992 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of sufentanil in humans and does not involve panax_notoginseng_root. |
| popPK | Matthews_2021 | irrelevant | 0 | 0 | The paper investigates the reproducibility of ultrasound measurements for abdominal aortic aneurysms and does not study the pharmacokinetics of panax_notoginseng_root. |
| popPK | Mayer_2016 | irrelevant | 0 | 0 | The paper is a biomechanical study of femoroacetabular impingement and hip instability, with no relation to panax_notoginseng_root or pharmacokinetics. |
| popPK | Mazzei_2019 | irrelevant | 0 | 0 | no_text gate: only 90 chars of text extracted (&lt; 400) |
| popPK | McCarthy_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for vancomycin, not for panax_notoginseng_root. |
| popPK | McCoy_2026 | irrelevant | 0 | 0 | The paper is a review on AI in drug development and does not contain pharmacokinetic data for Panax notoginseng root. |
| popPK | McGowan_2017 | irrelevant | 0 | 0 | The paper studies the PET kinetics of the radiotracer 18F-fluoromisonidazole (FMISO) in lung cancer, not the pharmacokinetics of Panax notoginseng root. |
| popPK | McMahon_1996 | irrelevant | 0 | 0 | The paper investigates cardiac myocyte contractile dysfunction in rats with experimental uremia and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | McWilliams_2017 | irrelevant | 0 | 0 | The study investigates magnetic nanoparticle-enhanced microwave hyperthermia and does not contain pharmacokinetic data for Panax notoginseng root. |
| popPK | Meng_2021 | irrelevant | 0 | 0 | The paper is a finite element analysis of dental restorations and contains no pharmacokinetic data for panax_notoginseng_root. |
| PGx | Mickael_2024 | not_relevant | 0 | 0 | The paper focuses on using copy number variations to predict cancer metastasis origin, not on pharmacogenomics or PK/PD parameters of Panax notoginseng root. |
| popPK | Miklos_2001 | irrelevant | 0 | 0 | The paper is a review on proteomics and does not contain pharmacokinetic data for Panax notoginseng root. |
| popPK | Miller_2012 | irrelevant | 0 | 0 | The paper is about infectious disease modeling (SIR models) and does not contain any pharmacokinetic data for Panax notoginseng root. |
| popPK | Miller_2013 | irrelevant | 0 | 0 | The paper discusses SIR disease models in contact networks and does not contain any pharmacokinetic data for panax_notoginseng_root. |
| popPK | Miller_2014 | irrelevant | 0 | 0 | The paper is a mathematical modeling study on infectious disease spread in networks and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Miller_2017 | irrelevant | 0 | 0 | The paper is a mathematical model of HIV transmission dynamics in sexual networks, not a pharmacokinetic study of panax_notoginseng_root. |
| popPK | Mirra_2022 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of propofol in pigs and does not mention panax_notoginseng_root or report any PK parameters for it. |
| PGx | Mittal_2025 | not_relevant | 0 | 0 | The paper is a review on ontologies for neurodegenerative diseases and does not discuss pharmacogenomics for Panax notoginseng root. |
| PGx | Miyahira_2025 | not_relevant | 0 | 0 | The paper is a report on a prostate cancer scientific retreat and does not discuss the pharmacokinetics or pharmacodynamics of Panax notoginseng root. |
| popPK | Modi_1994 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of alfentanil in rabbits and does not involve panax_notoginseng_root. |
| PGx | Mohan_2023 | not_relevant | 0 | 0 | The paper discusses Vitamin D and PCOS, which is unrelated to panax_notoginseng_root or pharmacogenomics of that drug. |
| popPK | Moore_1996 | irrelevant | 0 | 0 | The paper is a biochemical study on DNA polymerase photoprobes in E. coli and does not involve panax_notoginseng_root or pharmacokinetics. |
| PGx | Moran_2023 | not_relevant | 0 | 0 | The paper studies the thermal and hydrological tolerance of a tree species (Populus fremontii) and has no relation to pharmacogenomics or Panax notoginseng. |
| popPK | Moreira_2017 | irrelevant | 0 | 0 | The study investigates the toxicity of pesticides (abamectin and difenoconazole) in aquatic invertebrates, not the pharmacokinetics of Panax notoginseng root. |
| popPK | Morelli_2024 | irrelevant | 0 | 0 | The paper describes copper-based complexes for glioblastoma treatment and contains no pharmacokinetic data for Panax notoginseng root. |
| PGx | Murray_1993 | not_relevant | 0 | 0 | The paper discusses CYP1A1 and CYP1A2 protein content and their role in activating a dietary carcinogen, not pharmacogenomic effects on the PK/PD parameters of panax_notoginseng_root. |
| popPK | Muthukrishnan_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for clazakizumab, not panax_notoginseng_root. |
| PGx | Namasivayam_2022 | not_relevant | 0 | 0 | The paper focuses on the physicochemistry of pan-ABC transporter modulators for Alzheimer's disease, not on pharmacogenomics of Panax notoginseng root. |
| PGx | Nasir_2021 | not_relevant | 0 | 0 | The paper studies medulloblastoma migration and the TWIST1-ABCB1 axis using vardenafil, with no mention of Panax notoginseng root. |
| popPK | Novak_2023 | irrelevant | 0 | 0 | The paper is a histopathological study of ulcerative colitis biopsy locations and contains no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Oganian_2023 | irrelevant | 0 | 0 | The paper is a neuroscience study on speech perception and MEG neural activity, containing no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Olofsen_1999 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of sevoflurane and isoflurane, not the pharmacokinetics of Panax notoginseng root. |
| popPK | Olofsen_2002 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of sevoflurane and remifentanil, not panax_notoginseng_root. |
| popPK | Papadopoulos_2026 | irrelevant | 0 | 0 | The paper is about visual neuroprosthetics and gaze-controlled segmentation, unrelated to pharmacokinetics. |
| popPK | Park_2021 | irrelevant | 0 | 0 | The paper reports the crystal structure and mechanism of a bacterial enzyme (citrate synthase), containing no pharmacokinetic data for Panax notoginseng root. |
| popPK | Parrondo_2025 | irrelevant | 0 | 0 | The paper describes a mosquito control field trial and does not involve the drug panax_notoginseng_root or its pharmacokinetics. |
| popPK | Patmore_1989 | irrelevant | 0 | 0 | The study investigates the effects of calcium antagonists on embryonic chick myocytes and does not involve panax_notoginseng_root or pharmacokinetic parameters. |
| popPK | Pednekar_2024 | irrelevant | 0 | 0 | The paper is about cardiac MRI reconstruction and contains no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Perkins_2022 | irrelevant | 0 | 0 | The study focuses on the spray drift of herbicides (mesotrione/s-metolachlor) and is unrelated to the pharmacokinetics of Panax notoginseng root. |
| popPK | Phan_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and viral dynamics of AZD5582 in macaques, not Panax notoginseng root. |
| popPK | Powell_1994 | irrelevant | 0 | 0 | The study investigates cocaine hepatotoxicity in mice and does not involve panax_notoginseng_root or its pharmacokinetics. |
| PGx | Priyanka_2025 | not_relevant | 0 | 0 | The paper discusses precision therapeutics for Alzheimer's disease and does not mention panax_notoginseng_root or its pharmacokinetics/pharmacodynamics. |
| popPK | Puisney-Dakhli_2023 | irrelevant | 0 | 0 | The study investigates the toxicity of brake wear nanoparticles on airway epithelium in vitro and does not involve panax_notoginseng_root. |
| popPK | Qian_2026 | irrelevant | 0 | 0 | The paper focuses on infectious disease epidemic modeling and age-structured contact networks, containing no pharmacokinetic data for panax_notoginseng_root. |
| PGx | R_2024 | not_relevant | 0 | 0 | The paper reviews precision medicine in cystic fibrosis and is entirely unrelated to Panax notoginseng root. |
| popPK | Rattana_2014 | irrelevant | 0 | 0 | The paper is a mathematical modeling study of epidemic dynamics on networks and contains no pharmacokinetic data or parameters for Panax notoginseng root. |
| popPK | Rehberg_1999 | irrelevant | 0 | 0 | The study is about isoflurane, sevoflurane, and desflurane, not panax_notoginseng_root. |
| popPK | Rehberg_2004 | irrelevant | 0 | 0 | The study focuses on sevoflurane anesthesia and does not involve panax_notoginseng_root. |
| popPK | Richardson_2025 | irrelevant | 0 | 0 | The paper describes a machine learning method for PK model automation using other drugs (ribociclib, camizestrant, etc.), and does not study panax_notoginseng_root. |
| popPK | Saager_2018 | irrelevant | 0 | 0 | The paper is a radiobiology study on proton RBE in rat spinal cord and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Saini_2023 | irrelevant | 0 | 0 | The paper is a review of spanlastic drug delivery systems and does not report pharmacokinetic parameters for Panax notoginseng root. |
| popPK | Saraei_2025 | irrelevant | 0 | 0 | The paper describes the adsorption and photocatalytic removal of tetracycline and antibiotic resistance genes from wastewater, and does not involve panax_notoginseng_root or any pharmacokinetic analysis. |
| PGx | Saraiva_2020 | not_relevant | 0 | 0 | The paper reviews the genetics of obsessive-compulsive disorder and does not report pharmacogenomic effects on the PK/PD of panax_notoginseng_root. |
| popPK | Sato_2018 | irrelevant | 0 | 0 | The paper is a review of silica exposure and lung cancer risk, containing no pharmacokinetic data for Panax notoginseng root. |
| popPK | Satoh_2000 | irrelevant | 0 | 0 | The paper is an in-vitro study on cardiac myocytes and does not involve panax_notoginseng_root or pharmacokinetic parameters. |
| popPK | Sawasdichai_2023 | irrelevant | 0 | 0 | The paper describes a protocol for studying antibody responses to mosquito antigens and has no relation to the pharmacokinetics of panax_notoginseng_root. |
| popPK | Schneider_2025 | irrelevant | 0 | 0 | The paper focuses on pharmacokinetic and pharmacodynamic modeling of chemotherapy and immunotherapy agents for non-small cell lung cancer and does not study Panax notoginseng root. |
| popPK | Schoemaker_2019 | irrelevant | 0 | 0 | This is a methodological study validating software algorithms (nlmixr, NONMEM, Monolix) using simulated data for a generic drug, not a pharmacokinetic study of Panax notoginseng root. |
| popPK | Scott_1987 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of fentanyl and alfentanil, not panax_notoginseng_root. |
| popPK | Scott_1991 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of fentanyl and sufentanil and does not involve panax_notoginseng_root. |
| popPK | Scuto_2024 | irrelevant | 0 | 0 | The paper is a review on hormetic nutrition and the gut-brain axis, and does not contain any pharmacokinetic data or parameters for Panax notoginseng root. |
| popPK | Sen_2025 | irrelevant | 0 | 0 | The paper is a materials science study on heavy metal adsorption by biochar and does not involve panax_notoginseng_root or pharmacokinetics. |
| PGx | Shakil_2023 | not_relevant | 0 | 0 | The paper describes in silico drug design for an antibiotic enzyme inhibitor and contains no information regarding panax_notoginseng_root or any pharmacogenomic effects. |
| popPK | Sharma_2022 | irrelevant | 0 | 0 | The paper is a review on antimicrobial peptides and multidrug resistance, containing no pharmacokinetic data for Panax notoginseng root. |
| popPK | Shi_2014 | irrelevant | 0 | 0 | The paper studies the phytotoxicity and accumulation of copper oxide nanoparticles in a plant (Elsholtzia splendens), not the pharmacokinetics of Panax notoginseng root. |
| popPK | Shu_2026 | irrelevant | 0 | 0 | The paper describes a radiographic imaging technique study for shoulder radiography and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Silva_2026 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on cigarette butts in copepods and does not involve panax_notoginseng_root or pharmacokinetics. |
| popPK | Simpson_2015 | irrelevant | 0 | 0 | The paper is about brain network modeling and does not mention panax_notoginseng_root or pharmacokinetics. |
| PGx | Singh_2023 | not_relevant | 0 | 0 | The paper is a review of omics technologies in metabolic disorders and does not mention Panax notoginseng root or specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | Sneyd_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ORG 21465 (etomidate), not Panax notoginseng root. |
| popPK | Solomon_2016 | irrelevant | 0 | 0 | The paper is a radiology study about CT imaging reconstruction algorithms for liver, lung, and renal lesions, not a pharmacokinetic study. |
| popPK | Son_2014 | irrelevant | 0 | 0 | The paper studies murrayafoline-A in rat ventricular myocytes (in vitro/mechanistic), not the pharmacokinetics of panax_notoginseng_root. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of Vancomycin, not Panax notoginseng root. |
| PGx | Spanakis_2023 | not_relevant | 0 | 0 | The paper discusses athlete assessment methods and does not report pharmacokinetic or pharmacodynamic parameters for Panax notoginseng root or any gene-drug interaction. |
| PGx | Sperl_2016 | not_relevant | 0 | 0 | The paper reports a clinical trial for Hepatitis C drugs (elbasvir/grazoprevir vs sofosbuvir/PR) and does not involve Panax notoginseng root or pharmacogenomic effects on its PK/PD. |
| popPK | Stanski_1984 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of thiopental, a different drug, and does not involve Panax notoginseng root. |
| popPK | Stanski_1990 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for thiopental, not panax_notoginseng_root. |
| popPK | Stemberger_2026 | irrelevant | 0 | 0 | The study is a neuroimaging analysis of preterm infants and does not involve pharmacokinetics of Panax notoginseng root. |
| popPK | Stević_2026 | irrelevant | 0 | 0 | The paper is about wheat yield estimation using multispectral sensors and has no relation to the pharmacokinetics of Panax notoginseng root. |
| popPK | Stewart_2025 | irrelevant | 0 | 0 | The paper is an ecological study on tick behavior and does not involve pharmacokinetics or panax_notoginseng_root. |
| PGx | Stone_1987 | not_relevant | 0 | 0 | The paper is a symposium summary on nonhuman primate genetics and does not mention Panax notoginseng or any specific drug PK/PD pharmacogenomic effects. |
| popPK | Stone_1988 | irrelevant | 0 | 0 | The paper discusses the anesthetic action of opiates and does not involve panax_notoginseng_root or its pharmacokinetics. |
| PGx | Su_2016 | not_relevant | 0 | 0 | The paper is a review on pharmacogenomics of severe cutaneous adverse reactions and does not study Panax notoginseng root. |
| popPK | Sukstanskii_2002 | irrelevant | 0 | 0 | The paper describes magnetic resonance imaging (MRI) signal formation theory and restricted diffusion, not the pharmacokinetics of panax_notoginseng_root. |
| popPK | Sumiyoshi_2019 | irrelevant | 0 | 0 | The paper is a review of fMRI and anesthetic physiology in animal models and does not report pharmacokinetic parameters for Panax notoginseng root. |
| popPK | Sun_2018 | irrelevant | 0 | 0 | The paper is a review on mathematical modeling of cancer drug resistance and does not contain pharmacokinetic data for Panax notoginseng root. |
| PGx | Sun_2019 | not_relevant | 0 | 0 | The paper is a methodological review of genetic sampling techniques and does not report any pharmacogenomic effects on PK/PD parameters for Panax notoginseng root or any other specific drug. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | no_text gate: only 141 chars of text extracted (&lt; 400) |
| popPK | Svoboda_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of azaperone in piglets, not panax_notoginseng_root. |
| popPK | Swerdlow_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of thiopental, not panax_notoginseng_root. |
| popPK | Szeto_1994 | irrelevant | 0 | 0 | The study investigates the effects of a delta-opioid agonist on fetal lamb EEG and does not involve panax_notoginseng_root or its pharmacokinetics. |
| PGx | Tachikawa_2013 | not_relevant | 0 | 0 | The paper is a review of blood-brain barrier transport systems and methods; it does not report pharmacogenomic effects on PK/PD parameters for panax_notoginseng_root. |
| popPK | Tanović_2010 | irrelevant | 0 | 0 | The paper reports on fungicide resistance in *Botrytis cinerea* and does not contain any pharmacokinetic data for *Panax notoginseng* root. |
| PGx | Tao_2022 | not_relevant | 0 | 0 | The paper discusses Alkaptonuria and HGD mutations, which are unrelated to the pharmacokinetics or pharmacodynamics of Panax notoginseng root. |
| PGx | Tao_2023 | not_relevant | 0 | 0 | The paper focuses on lipid metabolism genes and allergic rhinitis biomarkers, with no mention of Panax notoginseng root or pharmacokinetic/pharmacodynamic analysis. |
| popPK | Tavares_2024 | irrelevant | 0 | 0 | The paper focuses on the landscape ecology of West Nile Virus in chickens and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Temkin_2014 | irrelevant | 0 | 0 | The paper is a review of induced pluripotent stem cell technology in aquatic animals and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Thomas_2021 | irrelevant | 0 | 0 | The paper is a biomechanics study on stair safety and has no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Tintori_2013 | irrelevant | 0 | 0 | The paper describes computational and in-vitro studies on HIV-1 inhibitors and does not report pharmacokinetic parameters for panax_notoginseng_root. |
| PGx | Toader_2024 | not_relevant | 0 | 0 | The provided text is a general review on neurodegenerative diseases and does not contain specific pharmacogenomic data for Panax_notoginseng_root. |
| popPK | Tripathi_2021 | irrelevant | 0 | 0 | The paper studies cadmium bioremediation by microalgae and does not involve panax_notoginseng_root or pharmacokinetics. |
| popPK | Trujillo_2024 | irrelevant | 0 | 0 | The paper is a phytochemical and cytotoxicity study of *Phaedranassa lehmannii* alkaloids, not a pharmacokinetic study of *Panax notoginseng* root. |
| popPK | Tuckwell_2014 | irrelevant | 0 | 0 | The paper is a computational neuroscience study on serotonergic neurons and does not involve the pharmacokinetics of panax_notoginseng_root. |
| popPK | Uddin_2026 | irrelevant | 0 | 0 | The study focuses on snake skin microdermatoglyphics for species discrimination and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Umpiérrez_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of tacrolimus, not Panax notoginseng root. |
| popPK | Underwood_2018 | irrelevant | 0 | 0 | The paper concerns proton radiotherapy and radiation biology (RBE), not the pharmacokinetics of panax_notoginseng_root. |
| popPK | Urban_2026 | irrelevant | 0 | 0 | The paper concerns cortisol pharmacokinetics using AI models, not panax_notoginseng_root. |
| PGx | Urquhart-Cronish_2024 | not_relevant | 0 | 0 | The paper discusses evolutionary biology and range expansion, not pharmacogenomics of Panax notoginseng. |
| popPK | Vafidis_2025 | irrelevant | 0 | 0 | The paper describes a recurrent neural network model for learning and conditioning, containing no pharmacokinetic data for Panax notoginseng root. |
| PGx | Val-Laillet_2015 | not_relevant | 0 | 0 | The paper reviews neuroimaging and neuromodulation for eating disorders and contains no pharmacogenomic data on panax notoginseng root. |
| popPK | Valenzuela_2026 | irrelevant | 0 | 0 | The paper is a neuroimaging study on inter-brain synchrony and does not contain any pharmacokinetic data for panax_notoginseng_root. |
| popPK | Van_1969 | irrelevant | 0 | 0 | The paper describes an assay method for neomycin, not a pharmacokinetic study of panax_notoginseng_root. |
| popPK | Van_2004 | irrelevant | 0 | 0 | The paper discusses mathematical modeling of fatigue and sleep deprivation, not pharmacokinetics of Panax notoginseng root. |
| popPK | Van_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for tobramycin, not for the target drug panax_notoginseng_root. |
| popPK | Vanden_2024 | irrelevant | 0 | 0 | The paper is about diffusion MRI in multiple sclerosis and contains no pharmacokinetic data for Panax notoginseng root. |
| PGx | Verma_2025 | not_relevant | 0 | 0 | The paper is a review on Fusarium wilt resistance in garden pea and does not discuss pharmacogenomics or Panax notoginseng. |
| popPK | Vescovo_1989 | irrelevant | 0 | 0 | The paper investigates contractile properties of rat cardiac myocytes and is unrelated to the pharmacokinetics of Panax notoginseng root. |
| popPK | Vogel_2002 | irrelevant | 0 | 0 | The paper is a mechanistic enzymology study on the ElaC phosphodiesterase in E. coli and mammals, with no pharmacokinetic data for panax_notoginseng_root. |
| PGx | Volpari_2020 | not_relevant | 0 | 0 | The paper is a conference summary regarding anticancer therapies and does not mention Panax notoginseng root or any pharmacogenomic effects. |
| popPK | Wahl_2017 | irrelevant | 0 | 0 | The paper is a clinical study on patient-reported outcome measures in rheumatoid arthritis and contains no pharmacokinetic data for Panax notoginseng root. |
| PGx | Wal_2025 | not_relevant | 0 | 0 | The paper is a review on sirtuins and diabetic nephropathy and does not mention Panax notoginseng root or any pharmacokinetic/pharmacodynamic parameters of that drug. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study investigates the mechanistic effects of chrysosplenol-C on rat ventricular myocytes, not the pharmacokinetics of Panax notoginseng root. |
| PGx | Wang_2023 | not_relevant | 0 | 0 | The paper focuses on the population genomics and stress adaptation of the spruce tree (Picea koraiensis), not the pharmacogenomics of Panax notoginseng root. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper describes a proteomics platform (DecryptE) for dose-response analysis in Jurkat cells and does not report pharmacokinetic parameters for Panax notoginseng root. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is a computational chemistry study on molecular representation learning (qcGEM) and does not report any pharmacokinetic data for Panax notoginseng. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The paper describes mechanistic binding studies of a monoclonal antibody to FcγRIIa and does not involve panax_notoginseng_root or its pharmacokinetics. |
| popPK | Weaving_2019 | irrelevant | 0 | 0 | The paper is a sports science study on rugby league locomotor demands and contains no pharmacokinetic data for Panax notoginseng root. |
| PGx | Wee_2024 | not_relevant | 0 | 0 | The paper is a review of Primary Ciliary Dyskinesia and has no mention of Panax notoginseng root or its pharmacokinetics/pharmacodynamics. |
| popPK | Wei_2023 | irrelevant | 0 | 0 | The paper focuses on forest soil characteristics and nutrient dynamics in European landscapes, containing no data regarding the pharmacokinetics of Panax notoginseng root. |
| popPK | Weimar_1979 | irrelevant | 0 | 0 | The paper studies wound healing in rat corneas using mesodermal growth factor and does not involve panax_notoginseng_root or pharmacokinetic parameters. |
| popPK | Wertis_2026 | irrelevant | 0 | 0 | The paper is a study on forest ecology and biomass loss in temperate rainforests and contains no pharmacokinetic data for Panax notoginseng. |
| popPK | Williams_1984 | irrelevant | 0 | 0 | The paper is a review of vitamin and mineral supplements for athletes and does not contain any pharmacokinetic data for Panax notoginseng root. |
| popPK | Williams_2025 | irrelevant | 0 | 0 | The paper is a sociological study on women's economic empowerment indices and contains no pharmacokinetic data for Panax notoginseng root or any drug. |
| popPK | Wong_1992 | irrelevant | 0 | 0 | The paper is an in-vitro study on guinea-pig lung mechanics and contains no data related to the pharmacokinetics of panax_notoginseng_root. |
| PGx | Wright_2012 | not_relevant | 0 | 0 | The paper is a review of computational tools for eQTL analysis and does not contain any experimental data or specific findings regarding the pharmacokinetics or pharmacodynamics of Panax notoginseng root. |
| popPK | Wu_2015 | irrelevant | 0 | 0 | The study investigates the mechanism of chromium transformation and immobilization by arbuscular mycorrhizal fungi in a plant-soil system, which is unrelated to the pharmacokinetics of Panax notoginseng root. |
| popPK | Wu_2016 | irrelevant | 0 | 0 | The paper is an in-silico study on mechanism of action prediction and does not contain pharmacokinetic data for panax_notoginseng_root. |
| popPK | Wu_2021 | irrelevant | 0 | 0 | The paper concerns epidemic spreading models on networks, not pharmacokinetics of Panax notoginseng root. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper describes a virtual screening method for drug-target interactions and does not contain pharmacokinetic data for panax_notoginseng_root. |
| PGx | Wyatt_2012 | not_relevant | 0 | 0 | The paper discusses pharmacogenetics of NSAIDs, not Panax notoginseng root. |
| PGx | Xie_2019 | not_relevant | 0 | 0 | The paper investigates gene variants related to opioid tolerance, not the pharmacokinetic or pharmacodynamic effects of Panax notoginseng root. |
| PGx | Xin_2019 | not_relevant | 0 | 0 | The text is a general review of herbgenomics trends and history, containing no specific pharmacogenomic data or effect sizes for Panax notoginseng root. |
| popPK | Xiong_2020 | irrelevant | 0 | 0 | The study investigates the crystal structure and fungicidal effect of Pyraclostrobin on Botrytis cinerea, which is unrelated to the pharmacokinetics of Panax notoginseng root. |
| PGx | Xu_2023 | not_relevant | 0 | 0 | The paper focuses on gastric cancer subtypes and immunotherapy; Panax Notoginseng is not mentioned. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | This is a review of AI and pharmacokinetic modeling methods for various drugs (e.g., vancomycin, AEDs) and contains no data for panax_notoginseng_root. |
| popPK | Yan_2020 | irrelevant | 0 | 0 | The paper discusses SIR disease network models and mathematical dynamics, containing no pharmacokinetic data for Panax notoginseng root. |
| popPK | Yang_2006 | irrelevant | 0 | 0 | The study investigates the pharmacological mechanism of Urocortin II on rabbit cardiomyocytes and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Yang_2011 | irrelevant | 0 | 0 | The paper studies the cellular mechanism of urocortin 2 in mouse myocytes and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The paper is a diagnostic imaging study on breast lesions using shear wave elastography and contains no pharmacokinetic data or drug exposure to panax_notoginseng_root. |
| PGx | Yin_2022 | not_relevant | 0 | 0 | The paper discusses MRI radiogenomics and AI algorithms for breast cancer diagnosis and chemotherapy response prediction, not pharmacogenomic effects on PK/PD parameters of Panax notoginseng root. |
| popPK | Yodrabum_2026 | irrelevant | 0 | 0 | The paper describes a surgical suture technique study and does not contain any pharmacokinetic data for Panax notoginseng. |
| popPK | Yousief_2023 | irrelevant | 0 | 0 | The paper is a finite element analysis of dental veneers and is completely unrelated to the pharmacokinetics of Panax notoginseng root. |
| popPK | Yu_1998 | irrelevant | 0 | 0 | The study investigates receptor cross-talk in rat cardiomyocytes and does not involve the drug Panax notoginseng root or its pharmacokinetics. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | The paper describes a machine learning model for predicting hERG channel blockage (cardiotoxicity) and does not contain pharmacokinetic data for Panax notoginseng root. |
| PGx | Yuan_2021 | not_relevant | 0 | 0 | The paper describes a general bioinformatics framework (nQTL) for genotype-phenotype association and does not report specific pharmacokinetic or pharmacodynamic effects of genetic variants on Panax notoginseng root. |
| popPK | Zhang_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Salvia miltiorrhiza (Danshensu), not Panax notoginseng root. |
| popPK | Zhang_2015 | irrelevant | 0 | 0 | The paper studies the antifungal activity of phenazine-1-carboxamide against Botrytis cinerea, not the pharmacokinetics of Panax notoginseng root. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper describes a statistical method (FastMix) for multi-omics data integration in vaccine studies and contains no pharmacokinetic data for panax_notoginseng_root. |
| PGx | Zhang_2025 | not_relevant | 0 | 0 | The paper is a bibliometric analysis of ALDH2 and cancer, reporting no pharmacokinetic or pharmacodynamic effects for Panax notoginseng root. |
| popPK | Zhao_2020 | irrelevant | 0 | 0 | The paper describes the structural characterization of melatonin as an inhibitor of the enzyme Notum and contains no pharmacokinetic data for Panax notoginseng root. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper is a linguistic study on Mandarin Chinese intonation and contains no pharmacokinetic data for panax_notoginseng_root. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | The paper describes the design and antifungal activity of new SDHI fungicides, not the pharmacokinetics of Panax notoginseng root. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The paper describes a computational de novo drug design framework (ActivityDiff) and reports molecular generation and docking metrics, but contains no pharmacokinetic study or quantitative disposition parameters for panax_notoginseng_root. |
| PGx | Zhuang_2025 | not_relevant | 0 | 0 | The paper is a review of CRISPR-based SNP detection technologies and does not contain data on the pharmacokinetics or pharmacodynamics of Panax notoginseng root. |
| PGx | Ztaou_2019 | not_relevant | 0 | 0 | The paper reviews Parkinson's disease pathophysiology and does not mention Panax notoginseng or any pharmacogenomic effects. |
| popPK | Zunker_2024 | irrelevant | 0 | 0 | The paper describes an epidemiological metapopulation model for SARS-CoV-2 and contains no pharmacokinetic data for panax_notoginseng_root. |
| popPK | de_2024 | irrelevant | 0 | 0 | The paper discusses optical instrument characterization and is unrelated to pharmacokinetics or Panax notoginseng. |
| PGx | van_2018 | not_relevant | 0 | 0 | The paper is a general report on tuberculosis research capacity building and does not mention panax_notoginseng_root or report specific pharmacogenomic effects on its PK/PD. |
| popPK | van_2020 | irrelevant | 0 | 0 | The paper describes diffusion MRI analysis techniques in glioblastoma patients and contains no pharmacokinetic data for panax_notoginseng_root. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpanax_notoginseng_root%5D&amp;body=Drug%3A%20panax_notoginseng_root%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_panax_notoginseng_root%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 12:29 UTC</sub>
