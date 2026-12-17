<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Epimedium grandiflorum top&quot;}]"></div>

# Epimedium grandiflorum top

- **generic name:** Epimedium grandiflorum top
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14301](https://go.drugbank.com/drugs/DB14301) · **PubChem:** none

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
| 2026-12-14 14:06 | 3:54 | 0/0/0 | 0/0/0 | 0/0/0 | 3,036/324 | einfracz / qwen3.8-27b | 29 | 4/25 | 29/0 | 0 |

## Coverage

- **PubMed hits:** 878 matched, 356 returned
- **screened:** 26  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_36 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ali_2004.pdf` | Ali NN et al., Beta-adrenoceptor subtype dependence of…, Basic research in cardiology (2004) | pd | 5 | [10.1007/s00395-004-0484-5](https://doi.org/10.1007/s00395-004-0484-5) | [15365729](https://www.ncbi.nlm.nih.gov/pubmed/15365729) | metadata signals extractable PD data (EC50) |
| `Baars_2005.pdf` | Baars JH et al., Concentration-dependent suppression of…, British journal of anaesthe… (2005) | pd | 5 | [10.1093/bja/aei252](https://doi.org/10.1093/bja/aei252) | [16199415](https://www.ncbi.nlm.nih.gov/pubmed/16199415) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Baars_2006.pdf` | Baars JH et al., Suppression of the human spinal H-refle…, Acta anaesthesiologica Scan… (2006) | pd | 5 | [10.1111/j.1399-6576.2006.00923.x](https://doi.org/10.1111/j.1399-6576.2006.00923.x) | [16430541](https://www.ncbi.nlm.nih.gov/pubmed/16430541) | metadata signals extractable PD data (PKPD) |
| `Bruhn_2000.pdf` | Bruhn J et al., Approximate entropy as an electroenceph…, Anesthesiology (2000) | pd | 5 | [10.1097/00000542-200003000-00016](https://doi.org/10.1097/00000542-200003000-00016) | [10719951](https://www.ncbi.nlm.nih.gov/pubmed/10719951) | metadata signals extractable PD data (effectcompartment) |
| `Egan_1996.pdf` | Egan TD et al., Remifentanil versus alfentanil: compara…, Anesthesiology (1996) | pd | 5 | [10.1097/00000542-199604000-00009](https://doi.org/10.1097/00000542-199604000-00009) | [8638836](https://www.ncbi.nlm.nih.gov/pubmed/8638836) | metadata signals extractable PD data (effectcompartment) |
| `Jones_1990.pdf` | Jones SM et al., Contraction of cardiac myocytes from no…, European journal of pharmac… (1990) | pd | 5 | [10.1016/0014-2999(90)94140-s](https://doi.org/10.1016/0014-2999(90)94140-s) | [1964904](https://www.ncbi.nlm.nih.gov/pubmed/1964904) | metadata signals extractable PD data (EC50) |
| `Jääskeläinen_2003.pdf` | Jääskeläinen SK et al., Sevoflurane is epileptogenic in healthy…, Neurology (2003) | pd | 5 | [10.1212/01.wnl.0000090565.15739.8d](https://doi.org/10.1212/01.wnl.0000090565.15739.8d) | [14581667](https://www.ncbi.nlm.nih.gov/pubmed/14581667) | metadata signals extractable PD data (EC50) |
| `Kroboth_1988.pdf` | Kroboth PD et al., Tolerance to alprazolam after intraveno…, Clinical pharmacology and t… (1988) | pd | 5 | [10.1038/clpt.1988.32](https://doi.org/10.1038/clpt.1988.32) | [3345619](https://www.ncbi.nlm.nih.gov/pubmed/3345619) | metadata signals extractable PD data (EC50) |
| `Modi_1994.pdf` | Modi NB et al., Application of a variable direction hys…, Journal of pharmaceutical s… (1994) | pd | 5 | [10.1002/jps.2600830317](https://doi.org/10.1002/jps.2600830317) | [8207680](https://www.ncbi.nlm.nih.gov/pubmed/8207680) | metadata signals extractable PD data (sigmoid) |
| `Moreira_2017.pdf` | Moreira RA et al., Toxicity of abamectin and difenoconazol…, Aquatic toxicology (Amsterd… (2017) | pd | 5 | [10.1016/j.aquatox.2017.02.001](https://doi.org/10.1016/j.aquatox.2017.02.001) | [28187361](https://www.ncbi.nlm.nih.gov/pubmed/28187361) | metadata signals extractable PD data (EC50) |
| `Stanski_1990.pdf` | Stanski DR et al., Population pharmacokinetics and pharmac…, Anesthesiology (1990) | pd | 5 | [10.1097/00000542-199003000-00003](https://doi.org/10.1097/00000542-199003000-00003) | [2310020](https://www.ncbi.nlm.nih.gov/pubmed/2310020) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Wang_2026.pdf` | Wang X et al., How prenatal residential greenness link…, Ecotoxicology and environme… (2026) | pd | 5 | [10.1016/j.ecoenv.2026.121023](https://doi.org/10.1016/j.ecoenv.2026.121023) | [43014220](https://www.ncbi.nlm.nih.gov/pubmed/43014220) | metadata signals extractable PD data (exposure-response) |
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
| `Olofsen_2002.pdf` | Olofsen E et al., The influence of remifentanil on the dy…, Anesthesiology (2002) | pd | 4 | [10.1097/00000542-200203000-00009](https://doi.org/10.1097/00000542-200203000-00009) | [11873028](https://www.ncbi.nlm.nih.gov/pubmed/11873028) | metadata signals extractable PD data (effectcompartment) |
| `Pezzi_2017.pdf` | Pezzi TA et al., Patterns and correlates of treatment fa…, Radiotherapy and oncology :… (2017) | pd | 4 | [10.1016/j.radonc.2017.09.018](https://doi.org/10.1016/j.radonc.2017.09.018) | [29054376](https://www.ncbi.nlm.nih.gov/pubmed/29054376) | metadata signals extractable PD data (sigmoid) |
| `Rehberg_1999.pdf` | Rehberg B et al., Comparative pharmacodynamic modeling of…, Anesthesiology (1999) | pd | 4 | [10.1097/00000542-199908000-00013](https://doi.org/10.1097/00000542-199908000-00013) | [10443602](https://www.ncbi.nlm.nih.gov/pubmed/10443602) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Rehberg_2004.pdf` | Rehberg B et al., Monitoring of immobility to noxious sti…, Anesthesiology (2004) | pd | 4 | [10.1097/00000542-200401000-00011](https://doi.org/10.1097/00000542-200401000-00011) | [14695723](https://www.ncbi.nlm.nih.gov/pubmed/14695723) | metadata signals extractable PD data (Pharmacodynamicmodel) |
| `Shi_2014.pdf` | Shi J et al., Phytotoxicity and accumulation of coppe…, Nanotoxicology (2014) | pd | 4 | [10.3109/17435390.2013.766768](https://doi.org/10.3109/17435390.2013.766768) | [23311584](https://www.ncbi.nlm.nih.gov/pubmed/23311584) | metadata signals extractable PD data (EC50) |
| `Stone_1988.pdf` | Stone DJ et al., Anesthetic action of opiates: correlati…, Anesthesia and analgesia (1988) | pd | 4 |  | [3382040](https://www.ncbi.nlm.nih.gov/pubmed/3382040) | metadata signals extractable PD data (IC50) |
| `Sun_2026.pdf` | Sun S et al., A Fe3+-Phenylalanine Coordinated 3D Net…, ACS applied materials & int… (2026) | pd | 4 | [10.1021/acsami.5c17623](https://doi.org/10.1021/acsami.5c17623) | [41486705](https://www.ncbi.nlm.nih.gov/pubmed/41486705) | metadata signals extractable PD data (EC50) |
| `Tripathi_2021.pdf` | Tripathi S et al., Elucidating the bioremediation mechanis…, Chemosphere (2021) | pd | 4 | [10.1016/j.chemosphere.2021.131196](https://doi.org/10.1016/j.chemosphere.2021.131196) | [34146883](https://www.ncbi.nlm.nih.gov/pubmed/34146883) | metadata signals extractable PD data (IC50) |
| `Xiong_2020.pdf` | Xiong H et al., Fungicidal Effect of Pyraclostrobin aga…, Journal of agricultural and… (2020) | pd | 4 | [10.1021/acs.jafc.0c04908](https://doi.org/10.1021/acs.jafc.0c04908) | [32857513](https://www.ncbi.nlm.nih.gov/pubmed/32857513) | metadata signals extractable PD data (EC50) |
| `Xu_2026.pdf` | Xu Y et al., From mid to late pregnancy changes in g…, Placenta (2026) | pd | 4 | [10.1016/j.placenta.2026.11.013](https://doi.org/10.1016/j.placenta.2026.11.013) | [43072209](https://www.ncbi.nlm.nih.gov/pubmed/43072209) | metadata signals extractable PD data (Emax) |
| `Tachikawa_2013.pdf` | Tachikawa M et al., [Multi-disciplinary research approaches…, Brain and nerve = Shinkei k… (2013) | pgx | 8 |  | [23399670](https://www.ncbi.nlm.nih.gov/pubmed/23399670) | metadata signals extractable PGX data (SLC7A5, PK/PD-context) |
| `Kumar_2024.pdf` | Kumar P et al., Harnessing Pharmacogenomics for Persona…, Zhongguo ying yong sheng li… (2024) | pgx | 5 | [10.62958/j.cjap.2024.035](https://doi.org/10.62958/j.cjap.2024.035) | [39647853](https://www.ncbi.nlm.nih.gov/pubmed/39647853) | metadata signals extractable PGX data (CYP2C9) |
| `Xie_2019.pdf` | Xie GL et al., [Effect of opioid-related gene polymorp…, Zhonghua yi xue za zhi (2019) | pgx | 5 | [10.3760/cma.j.issn.0376-2491.2019.47.009](https://doi.org/10.3760/cma.j.issn.0376-2491.2019.47.009) | [31874497](https://www.ncbi.nlm.nih.gov/pubmed/31874497) | metadata signals extractable PGX data (ABCB1) |

<sub>queue written 2026-12-14 14:06 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abdel-Latif_2024 | not_relevant | 0 | 0 | The paper discusses the strategic implementation of pharmacogenetics in Qatar and focuses on cardiovascular medications, with no mention of epimedium_grandiflorum_top. |
| PGx | Abu-Absi_2010 | not_relevant | 0 | 0 | The paper discusses biopharmaceutical manufacturing of monoclonal antibodies, not pharmacogenomics or the drug Epimedium grandiflorum. |
| popPK | Acosta-Tovar_2025 | irrelevant | 0 | 0 | The paper concerns epidemiological SIR models for infectious disease transmission and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Adeagbo_2026 | irrelevant | 0 | 0 | The paper is a conference report on pharmacometrics capacity in Africa and does not contain any pharmacokinetic data or parameters for Epimedium grandiflorum. |
| popPK | Adekeye_2026 | irrelevant | 0 | 0 | The paper is a developmental biology study on zebrafish muscle structure and does not involve the drug epimedium_grandiflorum_top or any pharmacokinetic analysis. |
| PGx | Afzal_2025 | not_relevant | 0 | 0 | The paper reports on the pharmacogenomics of lidocaine, not epimedium_grandiflorum_top. |
| popPK | Ahmed_2020 | irrelevant | 0 | 0 | The study focuses on rosuvastatin nanoparticles and does not involve epimedium_grandiflorum_top. |
| popPK | Ait-Oudhia_2017 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetic models for antibody-based drugs and does not involve the subject drug epimedium_grandiflorum_top. |
| popPK | Akl_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Atorvastatin Calcium, not epimedium_grandiflorum_top. |
| PGx | Al-Dewik_2024 | not_relevant | 0 | 0 | The text is a general review of precision medicine in maternal and neonatal health in Qatar and does not report specific pharmacogenomic effects on PK/PD parameters for epimedium_grandiflorum_top. |
| popPK | Ali_2004 | irrelevant | 0 | 0 | The paper investigates beta-adrenoceptor pharmacology in mouse cardiomyocytes and does not involve epimedium_grandiflorum_top or any pharmacokinetic parameters. |
| PGx | Ali_2024 | not_relevant | 0 | 0 | The paper is a review of treatments for atopic dermatitis and does not report pharmacogenomic effects on PK/PD parameters for Epimedium grandiflorum. |
| popPK | Amewu_2021 | irrelevant | 0 | 0 | The paper is a review of heterocyclic anticancer compounds and does not contain pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Amirav_1993 | irrelevant | 0 | 0 | The study investigates airway constriction in pigs using methacholine and is unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Ampong_2018 | irrelevant | 0 | 0 | The paper is a review on depression and pharmacogenetics and does not contain any pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Ampong_2018 | not_relevant | 0 | 0 | The text discusses pharmacogenomics of antidepressants in general and does not mention *Epimedium grandiflorum* (top) or specific gene-drug interactions for this substance. |
| popPK | Aoun_2025 | irrelevant | 0 | 0 | The paper is a biomechanical study on equine gait kinetics and shoe effects, containing no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Araikum_1996 | irrelevant | 0 | 0 | The study investigates the hepatobiliary kinetics of technetium-99m-IDA (a radiotracer) and does not involve the drug epimedium_grandiflorum_top. |
| popPK | Augustinsson_2025 | irrelevant | 0 | 0 | The paper is an observational study on EEG monitoring and anesthetic depth in pediatric cardiac surgery, not a pharmacokinetic study of epimedium_grandiflorum_top. |
| popPK | Baars_2005 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamics of sevoflurane on F-waves in humans and does not involve epimedium_grandiflorum_top or its pharmacokinetics. |
| popPK | Baars_2006 | irrelevant | 0 | 0 | no_text gate: only 77 chars of text extracted (&lt; 400) |
| PGx | Bahmanyar_2022 | not_relevant | 0 | 0 | The paper discusses CAR-NK cell immunotherapy for melanoma and does not mention Epimedium grandiflorum or its pharmacokinetics/pharmacodynamics. |
| popPK | Ballif_2024 | irrelevant | 0 | 0 | The paper describes a compartmental model of ovarian follicle development in mice and does not involve the drug epimedium_grandiflorum_top. |
| popPK | Barnard_2018 | irrelevant | 0 | 0 | The paper describes an epidemiological model for disease spread on multiplex networks and does not contain any pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Bass_2021 | irrelevant | 0 | 0 | The paper describes a statistical method for gene expression analysis and does not contain any pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Bastiaens_1992 | irrelevant | 0 | 0 | The study investigates the conformational dynamics of lipoamide dehydrogenase from Azotobacter vinelandii, which is unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| PGx | Bbosa_2024 | not_relevant | 0 | 0 | The paper discusses SARS-CoV-2 variants in Uganda and does not contain any information regarding epimedium_grandiflorum_top or pharmacogenomic effects on PK/PD parameters. |
| PGx | Bell_2024 | not_relevant | 0 | 0 | The paper focuses on nutritional interventions and general management of sickle cell disease, with no mention of epimedium_grandiflorum_top or pharmacogenomic effects on its PK/PD. |
| popPK | Billard_1997 | irrelevant | 0 | 0 | no_text gate: only 131 chars of text extracted (&lt; 400) |
| PGx | Bonetti_2023 | not_relevant | 0 | 0 | The paper is a review of omics in sarcoma and does not mention epimedium_grandiflorum_top or any specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | Bossley_2026 | irrelevant | 0 | 0 | The paper is an ecological study on the hellgrammite insect habitat, not a pharmacokinetic study of Epimedium grandiflorum. |
| popPK | Brown_2023 | irrelevant | 0 | 0 | The paper discusses stair descent gait speed and safety, not the pharmacokinetics of Epimedium grandiflorum top. |
| popPK | Bruhn_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of desflurane, not epimedium_grandiflorum_top. |
| popPK | Cardoso_2020 | irrelevant | 0 | 0 | The paper is a mechanistic study of calcitonin receptors and biomineralization in mussels, containing no data on the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Chakraborty_2026 | irrelevant | 0 | 0 | The paper studies the environmental fate and toxicity of ZIF-8 (a metal-organic framework) in Daphnia magna, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Champion_2018 | irrelevant | 0 | 0 | The paper is an ecological study on marine fish habitat shifts using citizen science data and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Chandrashekhar_1999 | irrelevant | 0 | 0 | The study investigates cardiac contractile function in rat cardiomyocytes after ischemia-reperfusion and does not report pharmacokinetic parameters for epimedium_grandiflorum_top. |
| popPK | Chen_2003 | irrelevant | 0 | 0 | The paper studies the toxicity of chromium on microalgae and does not involve epimedium_grandiflorum_top or any pharmacokinetic parameters. |
| PGx | Chen_2021 | not_relevant | 0 | 0 | The paper is a review on long non-coding RNAs as drug targets and does not mention Epimedium grandiflorum or any pharmacogenomic effects. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of bone-targeted bortezomib, not epimedium_grandiflorum_top. |
| popPK | Cheng_2023 | irrelevant | 0 | 0 | The paper is an epidemiological modeling study of cholera transmission and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Choi_2011 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of remifentanil in humans, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Choi_2024 | irrelevant | 0 | 0 | The paper describes an ex vivo mechanical study of aortic valve replacement in porcine roots and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Clark_2021 | not_relevant | 0 | 0 | The paper reports on the genomic signatures of spatially divergent selection in yellowtail clownfish, unrelated to pharmacogenomics or the drug epimedium_grandiflorum_top. |
| popPK | Cojocaru_2024 | irrelevant | 0 | 0 | The paper is a review of nanoparticle-based drug delivery systems in inhaled therapy and does not report pharmacokinetic parameters for epimedium_grandiflorum_top. |
| popPK | Courtney_2020 | irrelevant | 0 | 0 | The paper describes coral calcification responses to climate factors and is unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| PGx | Dajnowicz_2017 | not_relevant | 0 | 0 | The paper investigates the structural biology of aspartate aminotransferase and PLP cofactor activation, which is unrelated to the pharmacokinetics or pharmacodynamics of epimedium_grandiflorum_top. |
| popPK | Dalkıran_2026 | irrelevant | 0 | 0 | The paper is a machine learning methodology study for molecular representation and does not report any pharmacokinetic parameters for Epimedium grandiflorum top. |
| popPK | Deikumah_2015 | irrelevant | 0 | 0 | The paper is an ecological study on bird body condition and stress levels, unrelated to epimedium_grandiflorum_top pharmacokinetics. |
| popPK | Delaney_2016 | irrelevant | 0 | 0 | The study analyzes running intensities in rugby league players and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Deng_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of an SPIO-shRNA molecular probe, not the drug epimedium_grandiflorum_top. |
| PGx | Dhayalan_2021 | not_relevant | 0 | 0 | The paper discusses insulin gene variants and diabetes pathophysiology, unrelated to the pharmacokinetics or pharmacodynamics of epimedium_grandiflorum_top. |
| PGx | Dhayalan_2021_2 | not_relevant | 0 | 0 | The paper discusses insulin gene mutations and proinsulin folding mechanisms, unrelated to the pharmacokinetics or pharmacodynamics of epimedium_grandiflorum_top. |
| PGx | Dhuli_2023 | not_relevant | 0 | 0 | The paper reviews SNPs associated with mineral deficiencies and does not mention epimedium_grandiflorum_top or any pharmacokinetic/pharmacodynamic parameters for this substance. |
| popPK | Dou_2025 | irrelevant | 0 | 0 | The paper is a radiogenomic study of breast cancer and does not involve the drug epimedium_grandiflorum_top or any pharmacokinetic parameters. |
| popPK | Dumas_2026 | irrelevant | 0 | 0 | The study concerns the pharmacokinetics of Immunoglobulin G (IVIG), not epimedium_grandiflorum_top. |
| PGx | Edwards_1993 | not_relevant | 0 | 0 | The paper focuses on identifying an antibody epitope for CYP1A2 and its cross-species binding, and does not investigate epimedium_grandiflorum_top or any pharmacogenomic effect on its PK/PD parameters. |
| popPK | Egan_1996 | irrelevant | 0 | 0 | no_text gate: only 114 chars of text extracted (&lt; 400) |
| popPK | Einhäuser_2016 | irrelevant | 0 | 0 | The paper is an ophthalmology/psychology study on gaze behavior and attention in humans, unrelated to pharmacokinetics. |
| PGx | El_2024 | not_relevant | 0 | 0 | The paper studies the physiological effects of nutrient manipulation on a colonial marine hydroid, not the pharmacogenomics of *Epimedium grandiflorum*. |
| popPK | Eleveld_2017 | irrelevant | 0 | 0 | The study is a pharmacokinetic analysis of remifentanil, not epimedium_grandiflorum_top. |
| popPK | Epele_2022 | irrelevant | 0 | 0 | The paper is about wetland macroinvertebrate ecology and climate change, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Esterio_2007 | irrelevant | 0 | 0 | The paper reports on fungicide resistance in a fungus (Botrytis cinerea) and is unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Fairchild_2002 | irrelevant | 0 | 0 | The paper studies the herbicide metribuzin in aquatic mesocosms, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Farine_2022 | irrelevant | 0 | 0 | The paper is a methodological study on statistical permutation tests for social network data and contains no pharmacokinetic information for epimedium_grandiflorum_top. |
| popPK | Feilke_2016 | irrelevant | 0 | 0 | The paper focuses on statistical methods for DCE-MRI data analysis and does not involve the drug epimedium_grandiflorum_top or its pharmacokinetic parameters. |
| PGx | Fernández-Acosta_2023 | not_relevant | 0 | 0 | The paper focuses on the molecular mechanism of nemorosone (a mitochondrial uncoupler/ferroptosis inducer), not epimedium_grandiflorum_top, and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Fischell_1986 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamics/mechanistic study on rabbit aorta vasomotion and does not report pharmacokinetic parameters for epimedium_grandiflorum_top. |
| PGx | Fitzpatrick_2025 | not_relevant | 0 | 0 | The paper is a review on child psychiatry genetics and does not mention the specific drug or report pharmacogenomic effects on its PK/PD parameters. |
| popPK | Fredston-Hermann_2020 | irrelevant | 0 | 0 | The paper is an ecological study on marine fish range shifts and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Fukushima_2014 | not_relevant | 0 | 0 | The paper is a review on plant systems biology and computational tools, and contains no pharmacogenomic data for the specified drug. |
| popPK | Førde_2024 | irrelevant | 0 | 0 | The paper investigates the toxicity of graphene in zebrafish and cell lines, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Gali_2020 | irrelevant | 0 | 0 | The paper studies the machinability of dental ceramics (zirconia-toughened mica glass ceramics) and is completely unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Gao_2018 | irrelevant | 0 | 0 | The paper studies the toxicity of the antibiotic fungicide tetramycin on the fungus Colletotrichum scovillei, not the pharmacokinetics of epimedium_grandiflorum_top. |
| PGx | Garcia-Rosa_2021 | not_relevant | 0 | 0 | The paper is a general review of genetic epilepsies and pharmacogenomics, containing no specific data on the drug 'epimedium_grandiflorum_top'. |
| popPK | Gardner_2016 | irrelevant | 0 | 0 | The paper is a review discussing dogs as a model for cancer drug development and does not report any pharmacokinetic parameters for epimedium_grandiflorum_top. |
| popPK | Ghayoor_2024 | irrelevant | 0 | 0 | The paper is an editorial on AI in pharmacokinetics and contains no quantitative PK parameters or data for epimedium_grandiflorum_top. |
| popPK | Girombelli_2026 | irrelevant | 0 | 0 | The paper is a systematic review on EEG patterns associated with anesthetic agents (ketamine, propofol, remifentanil) and contains no data or parameters for epimedium_grandiflorum_top. |
| PGx | Gomase_2008 | not_relevant | 0 | 0 | The paper is a general review of oncogenomics and does not report pharmacogenomic effects for the specific drug epimedium_grandiflorum_top. |
| popPK | Gordillo_2026 | irrelevant | 0 | 0 | The paper is an ecological study of desert toads and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Gregornik_2021 | not_relevant | 0 | 0 | The paper is a general review of pediatric pharmacogenomics and does not contain data on epimedium_grandiflorum_top. |
| popPK | Grey_2006 | irrelevant | 0 | 0 | The paper is a physics/chemistry study on polymer fluorescence properties and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Greydanus_2026 | not_relevant | 0 | 0 | The paper is a review of primary ciliary dyskinesia and does not mention Epimedium grandiflorum top or its pharmacokinetics/pharmacodynamics. |
| popPK | Gu_2015 | irrelevant | 0 | 0 | The paper focuses on in-vitro dose-response modeling of compounds from Reduning Injection, not the pharmacokinetics of Epimedium grandiflorum. |
| popPK | Guo_2026 | irrelevant | 0 | 0 | The study focuses on lung function development in children and is completely unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Haase_2023 | irrelevant | 0 | 0 | The paper is a forensic science study on glass refractive index variability and contains no pharmacokinetic data for epimedium_grandiflorum_top or any other drug. |
| PGx | Hackett_2024 | not_relevant | 0 | 0 | The paper describes the structural orientation of the CYP19A1 enzyme in nanodiscs and does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of the plant *Epimedium grandiflorum*. |
| popPK | Haese_2026 | irrelevant | 0 | 0 | The paper concerns the anatomical and mechanical properties of tricuspid valve chordae tendineae in humans, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Han_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dexmedetomidine, not epimedium_grandiflorum_top. |
| popPK | Handelsman_1988 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of gonadotropin-releasing hormone (GnRH) in sheep and does not involve the drug epimedium_grandiflorum_top. |
| popPK | Hansen_1993 | irrelevant | 0 | 0 | The paper studies cellular calcium signaling mechanisms in airway epithelial cells and contains no pharmacokinetic data for Epimedium grandiflorum. |
| popPK | Harding_1988 | irrelevant | 0 | 0 | The paper studies cardiac myocyte contractile responses to isoproterenol and calcium, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Hayes_2022 | irrelevant | 0 | 0 | The paper is about visual attention and scene processing, not pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | He_2023 | irrelevant | 0 | 0 | The paper is about epidemic compartmental modeling in community networks, not pharmacokinetics. |
| PGx | Hewett_2002 | not_relevant | 0 | 0 | The text describes the PharmGKB database infrastructure and does not report specific pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of Epimedium grandiflorum. |
| popPK | Hirai_2002 | irrelevant | 0 | 0 | The paper investigates the pharmacological mechanism of indomethacin on CRTH2 receptors, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Hong_2014 | irrelevant | 0 | 0 | The study focuses on glucokinase disruptors in mice and does not involve the subject drug epimedium_grandiflorum_top. |
| popPK | Hosoya_2014 | irrelevant | 0 | 0 | no_text gate: only 98 chars of text extracted (&lt; 400) |
| popPK | Howie_2018 | irrelevant | 0 | 0 | The paper studies mercury contamination in birds and is unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Hu_2024 | irrelevant | 0 | 0 | The paper describes a deep learning model for predicting cancer drug responses and does not contain pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The study characterizes the population pharmacokinetics of vatiquinone, not epimedium_grandiflorum_top. |
| popPK | Huang_1999 | irrelevant | 0 | 0 | The paper studies the inotropic effects of CGRP on ventricular myocytes and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper describes a methodological framework for automated PopPK modeling using simulated datasets and does not report pharmacokinetic parameters for epimedium_grandiflorum_top or any specific drug subject. |
| popPK | Hummell_2023 | irrelevant | 0 | 0 | The paper is an ecology study on white-footed mice habitat selection and contains no pharmacokinetic data or drug administration. |
| PGx | Hüls_2025 | not_relevant | 0 | 0 | The paper discusses metabolic changes in Alzheimer's disease and APOE4 effects on metabolites, not the pharmacokinetics or pharmacodynamics of Epimedium grandiflorum top. |
| popPK | Iftikhar_2018 | irrelevant | 0 | 0 | The study is an ophthalmological investigation of retinitis pigmentosa progression and does not involve epimedium_grandiflorum_top or any pharmacokinetic analysis. |
| popPK | Introna_2026 | irrelevant | 0 | 0 | The paper is a scoping review of Target-Controlled Infusion systems in ICU settings focusing on anesthetics and antibiotics (e.g., propofol, vancomycin), with no mention or data regarding epimedium_grandiflorum_top. |
| popPK | Javadi_2025 | irrelevant | 0 | 0 | The paper is about MRI image enhancement and adversarial training, containing no pharmacokinetic data or information regarding epimedium_grandiflorum_top. |
| PGx | Jiang_2026 | not_relevant | 0 | 0 | The paper reviews African swine fever vaccines and does not discuss pharmacogenomics or pharmacokinetics/pharmacodynamics of epimedium_grandiflorum_top. |
| popPK | Jin_2022 | irrelevant | 0 | 0 | The paper is a computational neuroscience study on visual cortex neurons and has no content regarding the pharmacokinetics of Epimedium grandiflorum. |
| popPK | Jochumsen_2024 | irrelevant | 0 | 0 | The paper describes tumor perfusion imaging using [15O]H2O PET in prostate cancer and does not study the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Johnson_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remifentanil in pigs, not epimedium_grandiflorum_top. |
| popPK | Jones_1990 | irrelevant | 0 | 0 | The paper studies cardiac myocyte contraction in rats, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Jones_2013 | irrelevant | 0 | 0 | The study is about MRI imaging of breast cancer and has no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Juanpere_2013 | irrelevant | 0 | 0 | The paper is a radiology review regarding mediastinal masses and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Jääskeläinen_2003 | irrelevant | 0 | 0 | The study investigates the epileptogenic effects of sevoflurane and propofol on EEG in humans and does not involve the drug epimedium_grandiflorum_top. |
| popPK | Kakorin_1996 | irrelevant | 0 | 0 | The paper discusses electroporation in lipid vesicles and is unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Karakitsios_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of bedaquiline (an anti-tuberculosis drug) and does not involve epimedium_grandiflorum_top or any of its metabolites. |
| popPK | Kelso_2000 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro analysis of endothelin receptor subtypes in rabbit cardiomyocytes and does not involve the drug epimedium_grandiflorum_top or pharmacokinetic parameters. |
| PGx | Kim_2017 | not_relevant | 0 | 0 | The paper studies evolutionary biology in sticklebacks, not pharmacogenomics of Epimedium grandiflorum top. |
| popPK | Kim_2018 | irrelevant | 0 | 0 | The paper discusses orthodontic treatment and root resorption, which is completely unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper is a software engineering study regarding digital phenotyping on mobile devices and contains no pharmacokinetic data for Epimedium grandiflorum top. |
| popPK | Klesse_2024 | irrelevant | 0 | 0 | The paper is a dendrochronological study of European beech tree growth and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Ko_2026 | irrelevant | 0 | 0 | The paper is a study on physiological responses (EEG/PPG) to sleep restriction and exercise, containing no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Kobayashi_2023 | irrelevant | 0 | 0 | The paper is a dental materials study regarding glass-ceramic inlays and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Kollepara_2026 | irrelevant | 0 | 0 | The paper discusses mathematical modeling of infectious disease generation times on networks, not pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Kong_2025 | irrelevant | 0 | 0 | The paper describes a software tool (PKPy) and uses theophylline and simulations for validation, containing no pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Kotasidis_2014 | not_relevant | 0 | 0 | The paper concerns PET image reconstruction and point spread functions, unrelated to pharmacogenomics or epimedium_grandiflorum_top. |
| popPK | Kravitz_2024 | irrelevant | 0 | 0 | The paper describes a mathematical framework for epidemiology and does not contain any pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Krekels_2017 | irrelevant | 0 | 0 | The paper is a review on model-based approaches for drug dosing in special populations and does not contain any pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Kroboth_1988 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and tolerance of alprazolam, not epimedium_grandiflorum_top. |
| popPK | Kuffler_1975 | irrelevant | 0 | 0 | The paper is a physiological study on acetylcholine sensitivity in skeletal muscle and does not involve the drug epimedium_grandiflorum_top or pharmacokinetic parameters. |
| popPK | Kuizenga_2018 | irrelevant | 0 | 0 | The study focuses on neural inertia using propofol and sevoflurane, and does not involve epimedium_grandiflorum_top or any of its metabolites. |
| popPK | Kumar_2024 | irrelevant | 0 | 0 | The paper is a review on enzymosomes and does not report pharmacokinetic parameters for epimedium_grandiflorum_top. |
| PGx | Kumar_2024_2 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics for anticoagulants and statins, and does not mention Epimedium grandiflorum top or any specific pharmacokinetic parameters for this drug. |
| PGx | Kumar_2026 | not_relevant | 0 | 0 | The paper is a general review on genetics in gastroenterology and does not contain specific pharmacogenomic data for the drug epimedium_grandiflorum_top. |
| popPK | Kurita_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remimazolam, not epimedium_grandiflorum_top. |
| popPK | LaRue_2026 | irrelevant | 0 | 0 | The study is a biomechanical analysis of tricuspid valve strain in porcine hearts and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Labourier_2008 | not_relevant | 0 | 0 | The text describes the corporate profile and diagnostic products of Asuragen, Inc. and does not mention epimedium_grandiflorum_top or any pharmacogenomic effects on its PK/PD parameters. |
| PGx | Lal_2022 | not_relevant | 0 | 0 | The paper is a general review on nutrigenomics and nutrient sensing, containing no data on pharmacokinetic or pharmacodynamic effects of epimedium_grandiflorum_top. |
| popPK | Langasco_2019 | irrelevant | 0 | 0 | The study focuses on genistein (a soy isoflavone) and its delivery via transfersomes, not epimedium_grandiflorum_top. |
| popPK | Larsen_2001 | irrelevant | 0 | 0 | The paper describes a modified Ussing chamber for studying transport in human biopsies and does not involve epimedium_grandiflorum_top or its pharmacokinetics. |
| popPK | Latta_2017 | irrelevant | 0 | 0 | The paper is an ecological study of bird populations in Costa Rica and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Le_2023 | not_relevant | 0 | 0 | The paper discusses mathematical modeling of coinfection dynamics in ecology/epidemiology and does not involve pharmacogenomics or Epimedium grandiflorum. |
| popPK | Lee_2013 | irrelevant | 0 | 0 | The paper focuses on ecological impacts of roads on plant communities and does not contain any pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Lei_2019 | not_relevant | 0 | 0 | The paper investigates the immune response to Streptococcal infection and does not involve the drug Epimedium grandiflorum or pharmacogenomics. |
| popPK | Leppik_1994 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study on muscarinic receptors and gallamine, unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Lewis-Bevan_2025 | irrelevant | 0 | 0 | The paper is a behavioral ecology study on baboon sleep site selection and contains no pharmacokinetic data or mention of epimedium_grandiflorum_top. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of [11C]-butanol for perfusion imaging and does not involve epimedium_grandiflorum_top. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper is a technical guideline for TCM research and does not report specific quantitative pharmacokinetic parameters for epimedium_grandiflorum_top. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper describes mathematical models for disease epidemic transmission and does not involve pharmacokinetics of Epimedium grandiflorum. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper studies remimazolam, not epimedium_grandiflorum_top. |
| popPK | Liu_2006 | irrelevant | 0 | 0 | The paper concerns RF ablation thermal dynamics in agar phantoms and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper is a review of mass spectrometry imaging technology and does not contain pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper is a review of hepatitis C antivirals (glecaprevir, sofosbuvir, etc.) and does not mention epimedium_grandiflorum_top or provide any pharmacokinetic data for it. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is a review on bioinspired nanoreactors and does not contain pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Lu_2011 | irrelevant | 0 | 0 | The paper describes a statistical method for gene regulatory network identification in yeast and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Lu_2020 | not_relevant | 0 | 0 | The paper discusses NCEH1 as a prognostic biomarker for pancreatic cancer and does not mention epimedium_grandiflorum_top or any pharmacokinetic/pharmacodynamic effects of that drug. |
| popPK | Lu_2025 | irrelevant | 0 | 0 | The paper is a review on Large Language Models and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Maharaj_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remifentanil, not epimedium_grandiflorum_top. |
| popPK | Mansano_2020 | irrelevant | 0 | 0 | The paper evaluates the toxicity of pesticides (carbofuran and diuron) to invertebrates, which is unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Marques_2024 | irrelevant | 0 | 0 | This is a general review of in silico approaches in precision medicine and does not report specific pharmacokinetic parameters for epimedium_grandiflorum_top. |
| popPK | Martonosi_2022 | irrelevant | 0 | 0 | The paper is a clinical case report regarding a renal abscess and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Masuno_2006 | irrelevant | 0 | 0 | The paper studies bastadin-5 analogues and their effect on RyR1/FKBP12 complexes, unrelated to epimedium_grandiflorum_top pharmacokinetics. |
| popPK | Matos_2018 | irrelevant | 0 | 0 | The paper is an ophthalmology study regarding glaucoma and visual fields, unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Matteo_1992 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of sufentanil in humans and does not involve epimedium_grandiflorum_top. |
| popPK | Matthews_2021 | irrelevant | 0 | 0 | The paper investigates the reproducibility of ultrasound measurements for abdominal aortic aneurysms and does not involve the drug epimedium_grandiflorum_top or pharmacokinetics. |
| popPK | Mazzei_2019 | irrelevant | 0 | 0 | no_text gate: only 90 chars of text extracted (&lt; 400) |
| popPK | McCarthy_2026 | irrelevant | 0 | 0 | The study focuses on vancomycin pharmacokinetics in pediatric patients, not epimedium_grandiflorum_top. |
| popPK | McCoy_2026 | irrelevant | 0 | 0 | The paper is a review on the impact of Agentic AI on scientific workflows and contains no pharmacokinetic data or parameters for epimedium_grandiflorum_top. |
| popPK | McGowan_2017 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of 18F-fluoromisonidazole (FMISO) in lung cancer patients, not epimedium_grandiflorum_top. |
| popPK | McMahon_1996 | irrelevant | 0 | 0 | The study investigates cardiac contractile function in rats and does not mention epimedium_grandiflorum_top or report any pharmacokinetic parameters. |
| popPK | McWilliams_2017 | irrelevant | 0 | 0 | The paper investigates magnetic nanoparticles for microwave hyperthermia and does not study the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Meng_2021 | irrelevant | 0 | 0 | The paper is a 3D finite element analysis of dental restorative materials and does not contain any pharmacokinetic data for Epimedium grandiflorum. |
| PGx | Mickael_2024 | not_relevant | 0 | 0 | The paper concerns predicting cancer metastasis origin using genomic data and neural networks, with no relation to the pharmacogenomics of the specified drug. |
| popPK | Miklos_2001 | irrelevant | 0 | 0 | The paper is a review on proteomics and functional genomics and does not contain any pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Miller_2013 | irrelevant | 0 | 0 | The paper is a mathematical modeling study of infectious disease spread using network theory and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Miller_2014 | irrelevant | 0 | 0 | The paper discusses mathematical models for infectious disease spread in networks and does not contain any pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Miller_2017 | irrelevant | 0 | 0 | The paper discusses mathematical models of HIV transmission dynamics regarding sexual concurrency, containing no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Min_2024 | irrelevant | 0 | 0 | The paper is a radiomic study on NSCLC immunotherapy response and does not involve the drug epimedium_grandiflorum_top or any pharmacokinetic parameters. |
| popPK | Mirra_2022 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of propofol in pigs and does not involve epimedium_grandiflorum_top. |
| PGx | Mittal_2025 | not_relevant | 0 | 0 | The paper is a review on ontologies for neurodegenerative diseases and contains no information regarding epimedium_grandiflorum_top or its pharmacokinetics. |
| PGx | Miyahira_2025 | not_relevant | 0 | 0 | The paper is a conference report for the Prostate Cancer Foundation and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of epimedium_grandiflorum_top. |
| popPK | Modi_1994 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics and pharmacodynamics of alfentanil in rabbits, not epimedium_grandiflorum_top. |
| PGx | Mohan_2023 | not_relevant | 0 | 0 | The paper is a review on Vitamin D and PCOS, unrelated to epimedium_grandiflorum_top or its pharmacogenomics. |
| popPK | Moore_1996 | irrelevant | 0 | 0 | The paper describes a photoaffinity labeling study of DNA polymerase I Klenow fragment in E. coli and contains no pharmacokinetic data for Epimedium grandiflorum. |
| PGx | Moran_2023 | not_relevant | 0 | 0 | The paper investigates thermal and hydrological tolerance in *Populus fremontii* (a tree species), not pharmacogenomics or pharmacokinetics of *Epimedium grandiflorum*. |
| popPK | Moreira_2017 | irrelevant | 0 | 0 | The paper studies the toxicity of pesticides (abamectin and difenoconazole) to a cladoceran, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Morelli_2024 | irrelevant | 0 | 0 | The paper describes copper-based complexes for glioblastoma treatment and does not involve the drug epimedium_grandiflorum_top or its pharmacokinetics. |
| PGx | Murray_1993 | not_relevant | 0 | 0 | The paper does not study the pharmacokinetic or pharmacodynamic parameters of Epimedium grandiflorum top. |
| popPK | Muthukrishnan_2025 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of clazakizumab, not epimedium_grandiflorum_top. |
| popPK | Nakashima_2026 | irrelevant | 0 | 0 | The paper is a radiology study evaluating CT reconstruction parameters for carotid artery stents and contains no pharmacokinetic data or mention of epimedium_grandiflorum_top. |
| PGx | Namasivayam_2022 | not_relevant | 0 | 0 | The paper discusses ABC transporter modulators and Alzheimer's disease therapeutics, with no mention of Epimedium grandiflorum, pharmacogenomics, or genetic variants affecting PK/PD parameters. |
| PGx | Nasir_2021 | not_relevant | 0 | 0 | The paper investigates the mechanistic role of the ABCB1 gene in medulloblastoma metastasis and the effect of vardenafil, unrelated to the pharmacogenomics of epimedium_grandiflorum_top. |
| popPK | Novak_2023 | irrelevant | 0 | 0 | The study focuses on histological scoring in ulcerative colitis and does not involve pharmacokinetic modeling or parameters for epimedium_grandiflorum_top. |
| popPK | Oganian_2023 | irrelevant | 0 | 0 | The paper is a neuroscience study on speech perception and MEG, unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Olofsen_1999 | irrelevant | 0 | 0 | The paper analyzes the pharmacodynamics of sevoflurane and isoflurane, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Olofsen_2002 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of sevoflurane and remifentanil in humans, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Papadopoulos_2026 | irrelevant | 0 | 0 | The paper is a study on visual neuroprosthetics and object recognition, not a pharmacokinetic study of epimedium_grandiflorum_top. |
| popPK | Park_2021 | irrelevant | 0 | 0 | The paper describes the crystal structure and mechanism of a bacterial enzyme (citrate synthase) and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Patmore_1989 | irrelevant | 0 | 0 | The paper investigates calcium antagonists in embryonic chick myocytes and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Pednekar_2024 | irrelevant | 0 | 0 | The paper is a study on cardiac MRI reconstruction techniques and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Perkins_2022 | irrelevant | 0 | 0 | The paper studies spray drift of corn herbicides (mesotrione/s-metolochlor) and has nothing to do with epimedium_grandiflorum_top. |
| popPK | Pezzi_2017 | irrelevant | 0 | 0 | The paper is a radiation oncology study on non-small cell lung cancer and does not involve the drug epimedium_grandiflorum_top or any pharmacokinetic analysis. |
| popPK | Phan_2026 | irrelevant | 0 | 0 | The paper describes viral dynamic models for an HIV latency-reversing agent (AZD5582) in macaques and does not involve the drug epimedium_grandiflorum_top. |
| popPK | Powell_1994 | irrelevant | 0 | 0 | The paper studies cocaine hepatotoxicity in mice and does not involve epimedium_grandiflorum_top or its pharmacokinetics. |
| PGx | Priyanka_2025 | not_relevant | 0 | 0 | The paper is a review chapter on precision therapeutics for Alzheimer's disease and does not mention Epimedium grandiflorum or its pharmacokinetics/pharmacodynamics. |
| popPK | Puisney-Dakhli_2023 | irrelevant | 0 | 0 | The paper studies the effects of brake wear nanoparticles on airway epithelium in vitro and does not involve the drug epimedium_grandiflorum_top or any pharmacokinetic parameters. |
| PGx | R_2024 | not_relevant | 0 | 0 | The paper reviews cystic fibrosis genetics and therapies and does not mention epimedium_grandiflorum_top. |
| popPK | Rasmeehirun_2026 | irrelevant | 0 | 0 | The paper studies cardiac hemodynamics and echocardiography parameters in humans following tricuspid repair, with no mention of epimedium_grandiflorum_top or any pharmacokinetic modeling. |
| popPK | Rattana_2014 | irrelevant | 0 | 0 | The paper focuses on mathematical modeling of epidemic dynamics on networks, not pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Rehberg_1999 | irrelevant | 0 | 0 | The study investigates volatile anesthetics (isoflurane, sevoflurane, desflurane) and does not involve the drug epimedium_grandiflorum_top. |
| popPK | Rehberg_2004 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of sevoflurane and does not investigate the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Richardson_2018 | irrelevant | 0 | 0 | The paper is a study on the climatic adaptation of big sagebrush (Artemisia tridentata) and does not contain any pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Richardson_2025 | irrelevant | 0 | 0 | This is a methodology paper describing a machine learning framework for popPK modeling and does not report specific pharmacokinetic parameters for epimedium_grandiflorum_top. |
| popPK | Saager_2018 | irrelevant | 0 | 0 | The paper is a radiobiology study on proton RBE in rat spinal cord and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Saini_2023 | irrelevant | 0 | 0 | The paper is a review of spanlastic drug delivery systems and does not report pharmacokinetic parameters for epimedium_grandiflorum_top. |
| popPK | Saraei_2025 | irrelevant | 0 | 0 | The paper concerns the removal of tetracycline and antibiotic resistance genes by a nanocomposite, not the pharmacokinetics of epimedium_grandiflorum_top. |
| PGx | Saraiva_2020 | not_relevant | 0 | 0 | The paper reviews genetics of OCD and mentions pharmacogenetics generally, but does not report any specific PK/PD effects for epimedium_grandiflorum_top. |
| popPK | Sato_2018 | irrelevant | 0 | 0 | The paper is a review on silicosis and lung cancer and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Schneider_2025 | irrelevant | 0 | 0 | The paper focuses on mathematical modeling of NSCLC tumor response to bevacizumab and chemotherapy, containing no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Schoemaker_2019 | irrelevant | 0 | 0 | The paper is a methodological study comparing algorithms in nlmixr using simulated or generic dataset scenarios; it does not report pharmacokinetic parameters for epimedium_grandiflorum_top. |
| popPK | Scott_1987 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of fentanyl and alfentanil, not epimedium_grandiflorum_top. |
| popPK | Scott_1991 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of fentanyl and sufentanil, not epimedium_grandiflorum_top. |
| popPK | Scuto_2024 | irrelevant | 0 | 0 | The paper is a review on hormetic nutrition and the gut-brain axis, with no mention of epimedium_grandiflorum_top or any pharmacokinetic parameters. |
| popPK | Sen_2025 | irrelevant | 0 | 0 | The paper discusses heavy metal removal mechanisms by biochars and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Shakil_2023 | not_relevant | 0 | 0 | The paper focuses on molecular docking and dynamics of an inhibitor against bacterial CTXM-14 and does not report pharmacogenomic effects on the PK/PD of Epimedium grandiflorum. |
| popPK | Sharma_2022 | irrelevant | 0 | 0 | The paper is a review on antimicrobial peptides and multidrug resistance, containing no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Sherborne_2018 | irrelevant | 0 | 0 | The paper is about mathematical epidemiology models for disease spread on networks, not pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Shi_2014 | irrelevant | 0 | 0 | The paper is a plant toxicology study regarding copper oxide nanoparticles in *Elsholtzia splendens*, not a pharmacokinetic study of epimedium_grandiflorum_top. |
| popPK | Shkilev_2019 | irrelevant | 0 | 0 | The paper describes mathematical epidemic modeling methods and does not contain pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Shu_2026 | irrelevant | 0 | 0 | The paper is about radiography image quality and contains no pharmacokinetic data. |
| popPK | Silva_2026 | irrelevant | 0 | 0 | The paper is a toxicological study on marine copepods exposed to cigarette butt leachates and does not involve epimedium_grandiflorum_top or its pharmacokinetics. |
| popPK | Simpson_2015 | irrelevant | 0 | 0 | The paper describes a statistical framework for analyzing whole-brain fMRI network data and does not contain any pharmacokinetic information for Epimedium grandiflorum. |
| PGx | Singh_2023 | not_relevant | 0 | 0 | The paper is a general review of omics technologies in metabolic disorders and does not report pharmacogenomic effects on PK/PD for epimedium_grandiflorum_top. |
| popPK | Sneyd_1997 | irrelevant | 0 | 0 | The study investigates ORG 21465, not epimedium_grandiflorum_top. |
| popPK | Son_2014 | irrelevant | 0 | 0 | The paper investigates the cellular mechanism of murrayafoline-A (a different compound) on rat ventricular myocytes, not the pharmacokinetics of Epimedium grandiflorum top. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The paper is a review regarding the pharmacokinetics of vancomycin, not epimedium_grandiflorum_top. |
| PGx | Spanakis_2023 | not_relevant | 0 | 0 | The paper discusses athlete assessment and genotyping for performance and health but does not report pharmacogenomic effects on PK/PD parameters of Epimedium grandiflorum top. |
| popPK | Stanski_1984 | irrelevant | 0 | 0 | The paper studies thiopental pharmacodynamics and is unrelated to epimedium_grandiflorum_top. |
| popPK | Stanski_1990 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of thiopental, not epimedium_grandiflorum_top. |
| popPK | Stewart_2025 | irrelevant | 0 | 0 | The paper is an ecological field study on tick behavior and sensory organs, containing no pharmacokinetic data for epimedium_grandiflorum_top or any other drug. |
| PGx | Stone_1987 | not_relevant | 0 | 0 | The paper is a symposium summary on nonhuman primate genetics and does not discuss pharmacokinetics or pharmacodynamics of Epimedium grandiflorum. |
| popPK | Stone_1988 | irrelevant | 0 | 0 | The paper discusses the anesthetic action of opiates and does not involve the drug epimedium_grandiflorum_top. |
| PGx | Su_2016 | not_relevant | 0 | 0 | The paper reviews pharmacogenomics of severe cutaneous adverse reactions (SCARs) and does not mention Epimedium grandiflorum or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | Sukstanskii_2002 | irrelevant | 0 | 0 | The paper is a theoretical physics study on magnetic resonance signal formation and does not involve the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Sukstanskii_2003 | irrelevant | 0 | 0 | The paper is a theoretical physics study on MRI signal behavior and diffusion, with no pharmacokinetic data or mention of epimedium_grandiflorum_top. |
| popPK | Sumiyoshi_2019 | irrelevant | 0 | 0 | The paper is a review of fMRI and anesthetic physiology in animal models and does not report pharmacokinetic parameters for epimedium_grandiflorum_top. |
| popPK | Sun_2018 | irrelevant | 0 | 0 | The paper is a review on mathematical modeling of cancer drug resistance and does not contain pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Sun_2019 | irrelevant | 0 | 0 | The paper is a methodological review on genetic sampling for pharmacogenomics and does not report any pharmacokinetic parameters for epimedium_grandiflorum_top. |
| PGx | Sun_2019 | not_relevant | 0 | 0 | The paper is a methodological review comparing genetic sampling techniques for candidate-gene analysis and does not report specific pharmacogenomic effects on the PK/PD parameters of epimedium_grandiflorum_top. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | no_text gate: only 141 chars of text extracted (&lt; 400) |
| popPK | Svoboda_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of azaperone in piglets, not epimedium_grandiflorum_top. |
| popPK | Swerdlow_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of thiopental, not epimedium_grandiflorum_top. |
| popPK | Szeto_1994 | irrelevant | 0 | 0 | The study investigates the effects of a delta-opioid agonist on fetal lamb EEG and does not involve epimedium_grandiflorum_top or any pharmacokinetic parameters. |
| PGx | Tachikawa_2013 | not_relevant | 0 | 0 | The paper is a review of brain barrier transport systems and does not mention epimedium_grandiflorum_top or any specific pharmacogenomic interactions. |
| popPK | Tanović_2010 | irrelevant | 0 | 0 | The paper is a mycology study on fungicide resistance in Botrytis cinerea and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Tao_2022 | not_relevant | 0 | 0 | The paper discusses a genetic mutation causing Alkaptonuria and its impact on endogenous HGA metabolism, not the pharmacokinetics or pharmacodynamics of the herbal product Epimedium grandiflorum top. |
| PGx | Tao_2023 | not_relevant | 0 | 0 | The paper focuses on identifying lipid metabolism-related genes as diagnostic biomarkers for allergic rhinitis and does not mention epimedium_grandiflorum_top or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Tavares_2024 | irrelevant | 0 | 0 | The paper is an ecological study on West Nile virus in chickens and does not involve the drug epimedium_grandiflorum_top or pharmacokinetics. |
| popPK | Tintori_2013 | irrelevant | 0 | 0 | The paper is a computational/in vitro study on HIV-1 entry inhibitors and does not involve the drug epimedium_grandiflorum_top or any pharmacokinetic analysis. |
| PGx | Toader_2024 | not_relevant | 0 | 0 | The paper is a broad review of neurodegenerative diseases and does not report pharmacogenomic effects on the PK/PD of epimedium_grandiflorum_top. |
| popPK | Tripathi_2021 | irrelevant | 0 | 0 | The paper studies the bioremediation of cadmium by a microalga and does not involve the drug epimedium_grandiflorum_top or any pharmacokinetic parameters. |
| popPK | Trujillo_2024 | irrelevant | 0 | 0 | The paper studies alkaloids in Phaedranassa lehmannii and their cytotoxicity, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Tsai_2025 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of topical vancomycin, not epimedium_grandiflorum_top. |
| popPK | Tuckwell_2014 | irrelevant | 0 | 0 | The paper is a computational model of serotonergic neuron spike generation and does not involve the pharmacokinetics of epimedium_grandiflorum_top or any drug. |
| popPK | Umpiérrez_2026 | irrelevant | 0 | 0 | The study focuses on tacrolimus pharmacokinetics in kidney transplant recipients, not epimedium_grandiflorum_top. |
| popPK | Underwood_2018 | irrelevant | 0 | 0 | The paper discusses proton radiotherapy biological effectiveness in humans and does not involve the pharmacokinetics of epimedium_grandiflorum_top. |
| PGx | Urquhart-Cronish_2024 | not_relevant | 0 | 0 | The paper discusses evolutionary biology and range expansion, not pharmacogenomics of Epimedium grandiflorum. |
| popPK | Vafidis_2025 | irrelevant | 0 | 0 | The paper is a computational neuroscience study on neural networks and does not contain pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Val-Laillet_2015 | not_relevant | 0 | 0 | The paper reviews neuroimaging and neuromodulation for eating disorders and does not mention epimedium_grandiflorum_top or its pharmacokinetics/pharmacodynamics. |
| popPK | Van_1969 | irrelevant | 0 | 0 | The paper describes an assay method for neomycin, not a pharmacokinetic study of epimedium_grandiflorum_top. |
| popPK | Van_2025 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of tobramycin, not epimedium_grandiflorum_top. |
| popPK | Vanden_2024 | irrelevant | 0 | 0 | The paper is a neuroimaging study on multiple sclerosis diffusion models and does not involve the drug epimedium_grandiflorum_top or any pharmacokinetic analysis. |
| PGx | Verma_2025 | not_relevant | 0 | 0 | The paper is a review on Fusarium wilt resistance in garden pea and does not discuss pharmacogenomics or the drug epimedium_grandiflorum_top. |
| popPK | Vescovo_1989 | irrelevant | 0 | 0 | The paper investigates contractile abnormalities in isolated rat cardiomyocytes and does not involve the pharmacokinetics of Epimedium grandiflorum or any related drug. |
| popPK | Vogel_2002 | irrelevant | 0 | 0 | The paper investigates the enzymatic function of the ElaC protein in bacteria and mammals, unrelated to epimedium_grandiflorum_top pharmacokinetics. |
| PGx | Volpari_2020 | not_relevant | 0 | 0 | The paper is a general conference summary on anticancer therapy and contains no information regarding Epimedium grandiflorum top or specific pharmacogenomic PK/PD data. |
| PGx | Wal_2025 | not_relevant | 0 | 0 | The paper is a review on sirtuins in diabetic nephropathy and does not mention epimedium_grandiflorum_top or its PK/PD parameters. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study investigates the pharmacological mechanism of chrysosplenol-C on cardiac myocytes, not the pharmacokinetics of epimedium_grandiflorum_top. |
| PGx | Wang_2023 | not_relevant | 0 | 0 | The paper studies the population genetics and environmental adaptation of the tree species Picea koraiensis, not the pharmacogenomics of Epimedium grandiflorum. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper describes a proteomics platform (DecryptE) for dose-response analysis in Jurkat cells and does not report pharmacokinetic parameters for epimedium_grandiflorum_top. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study on congenital heart defects and air pollution, with no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Weaving_2019 | irrelevant | 0 | 0 | The paper is a sports science study on rugby locomotor demands and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Weber_2025 | irrelevant | 0 | 0 | The paper is an in vitro biomechanical study on dental aligners and contains no pharmacokinetic data or mention of epimedium_grandiflorum_top. |
| PGx | Wee_2024 | not_relevant | 0 | 0 | The paper is a review on Primary Ciliary Dyskinesia and does not mention epimedium_grandiflorum_top, pharmacogenomics, or PK/PD parameters. |
| popPK | Wei_2023 | irrelevant | 0 | 0 | The paper is about forest soil characteristics and has no relation to pharmacokinetics or epimedium_grandiflorum_top. |
| popPK | Weimar_1979 | irrelevant | 0 | 0 | The paper describes a wound healing study in rat corneas using mesodermal growth factor and does not involve the drug epimedium_grandiflorum_top or any pharmacokinetic analysis. |
| popPK | Wertis_2026 | irrelevant | 0 | 0 | The paper is about forest ecology and biomass, not pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Williams_1984 | irrelevant | 0 | 0 | The paper is a review on vitamin and mineral supplements for athletes and does not contain any pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Wong_1992 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological and histological study of guinea-pig lung tissue, unrelated to the pharmacokinetics of epimedium_grandiflorum_top. |
| PGx | Wright_2012 | not_relevant | 0 | 0 | The paper is a review of computational tools for eQTL analysis and does not report specific pharmacogenomic effects on PK/PD parameters for epimedium_grandiflorum_top. |
| popPK | Wu_2016 | irrelevant | 0 | 0 | The study is a computational/in-silico methods paper on predicting mechanism of action and does not report pharmacokinetic parameters for epimedium_grandiflorum_top. |
| popPK | Wu_2021 | irrelevant | 0 | 0 | The paper is about epidemic spreading models on networks, not pharmacokinetics of Epimedium grandiflorum. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper describes a virtual screening method and validates compounds against RORγt, with no mention of epimedium_grandiflorum_top or its pharmacokinetics. |
| PGx | Wyatt_2012 | not_relevant | 0 | 0 | The paper discusses NSAIDs in general and does not report pharmacogenomic effects for Epimedium grandiflorum top. |
| PGx | Xie_2019 | not_relevant | 0 | 0 | The paper investigates the effect of genetic polymorphisms on opioid tolerance, not on the pharmacokinetic or pharmacodynamic parameters of epimedium_grandiflorum_top. |
| PGx | Xin_2019 | not_relevant | 0 | 0 | The paper is a review on herbgenomics and does not report any specific pharmacogenomic effect on PK or PD parameters for Epimedium grandiflorum. |
| popPK | Xiong_2020 | irrelevant | 0 | 0 | The paper investigates the crystal structure and fungicidal effects of Pyraclostrobin on fungi, not the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Xu_2020 | irrelevant | 0 | 0 | The paper is a diagnostic imaging study on breast lesions using shear wave elastography and does not contain any pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Xu_2023 | not_relevant | 0 | 0 | The paper focuses on gastric cancer subtypes and predicts potential therapeutic agents (including rutin), but it does not study epimedium_grandiflorum_top, nor does it report pharmacogenomic effects on PK/PD parameters for that specific substance. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a review of AI methods for pharmacokinetics focusing on pediatric antiepileptic drugs (lacosamide, lamotrigine, oxcarbazepine) and does not contain data for epimedium_grandiflorum_top. |
| popPK | Xu_2026_2 | irrelevant | 0 | 0 | no_text gate: only 124 chars of text extracted (&lt; 400) |
| popPK | Yan_2020 | irrelevant | 0 | 0 | The paper is about mathematical modeling of SIR disease spread in networks and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Yang_2006 | irrelevant | 0 | 0 | The paper describes a cellular pharmacodynamics study on urocortin II in rabbit cardiomyocytes, not a pharmacokinetic study of epimedium_grandiflorum_top. |
| popPK | Yang_2011 | irrelevant | 0 | 0 | The paper studies the cellular mechanism of urocortin 2 in mouse cardiomyocytes and does not involve the pharmacokinetics of epimedium_grandiflorum_top. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The study investigates breast lesions using shear wave elastography and does not involve the drug Epimedium grandiflorum or any pharmacokinetic parameters. |
| PGx | Yin_2022 | not_relevant | 0 | 0 | The paper is a review on MRI radiogenomics for breast cancer diagnosis and chemotherapy prediction, unrelated to epimedium_grandiflorum_top. |
| popPK | Yousief_2023 | irrelevant | 0 | 0 | The paper is a finite element analysis study on dental veneers and does not report pharmacokinetic parameters for epimedium_grandiflorum_top. |
| popPK | Yu_1998 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of receptor interactions in rat cardiomyocytes and does not involve the drug Epimedium grandiflorum or pharmacokinetic parameter estimation. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | The paper describes a machine learning model for predicting hERG channel blockage (cardiotoxicity) and does not contain pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Zhang_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Danshensu (from Salvia miltiorrhiza) in rabbits, not epimedium_grandiflorum_top. |
| popPK | Zhang_2015 | irrelevant | 0 | 0 | The study investigates the antifungal activity of phenazine-1-carboxamide against Botrytis cinerea and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper describes a statistical method (FastMix) for multi-omics integration in hepatitis B vaccine studies and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| PGx | Zhang_2025 | not_relevant | 0 | 0 | The paper is a bibliometric analysis of ALDH2 and cancer, not a pharmacogenomic study of Epimedium grandiflorum top. |
| popPK | Zhao_2020 | irrelevant | 0 | 0 | The paper describes the structural characterization of melatonin as an inhibitor of the enzyme Notum and contains no pharmacokinetic data for epimedium_grandiflorum_top. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper is a linguistic study on Mandarin Chinese intonation and contains no pharmacokinetic data for Epimedium grandiflorum. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | The study focuses on the design and antifungal activity of SDHI fungicides, with no mention of epimedium_grandiflorum_top or its pharmacokinetics. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The paper is about a computational drug design model (ActivityDiff) and contains no pharmacokinetic data or studies for epimedium_grandiflorum_top. |
| PGx | Zhuang_2025 | not_relevant | 0 | 0 | The paper is a review of CRISPR-based SNP detection technologies and does not report any specific pharmacogenomic effects on PK or PD parameters for any drug. |
| PGx | Ztaou_2019 | not_relevant | 0 | 0 | The paper is a review on Parkinson's disease neurobiology and does not discuss the pharmacogenomics of epimedium_grandiflorum_top. |
| popPK | Zunker_2024 | irrelevant | 0 | 0 | The paper describes infectious disease transmission modeling (epidemiology) and contains no pharmacokinetic data or parameters for epimedium_grandiflorum_top. |
| popPK | de_2024 | irrelevant | 0 | 0 | The paper is about optical instrument characterization and has no relation to pharmacokinetics or epimedium_grandiflorum_top. |
| PGx | van_2018 | not_relevant | 0 | 0 | The paper is a proceedings report regarding TB research infrastructure and contains no data on epimedium_grandiflorum_top. |
| popPK | van_2020 | irrelevant | 0 | 0 | The paper describes an MRI image processing technique (phasor transform) for diffusion-weighted imaging and contains no pharmacokinetic data for epimedium_grandiflorum_top. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bepimedium_grandiflorum_top%5D&amp;body=Drug%3A%20epimedium_grandiflorum_top%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_epimedium_grandiflorum_top%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
