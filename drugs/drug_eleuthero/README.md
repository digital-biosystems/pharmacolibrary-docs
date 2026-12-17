<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Eleuthero&quot;}]"></div>

# Eleuthero

- **generic name:** Eleuthero
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14303](https://go.drugbank.com/drugs/DB14303) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Eleutherococcus_senticosus">Wikipedia</a></small></p>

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
| 2026-12-14 13:57 | 5:47 | 0/0/0 | 0/0/0 | 0/0/0 | 6,175/589 | einfracz / qwen3.8-27b | 32 | 19/13 | 32/0 | 0 |

## Coverage

- **PubMed hits:** 971 matched, 360 returned
- **screened:** 29  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_32 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ali_2004.pdf` | Ali NN et al., Beta-adrenoceptor subtype dependence of…, Basic research in cardiology (2004) | pd | 5 | [10.1007/s00395-004-0484-5](https://doi.org/10.1007/s00395-004-0484-5) | [15365729](https://www.ncbi.nlm.nih.gov/pubmed/15365729) | metadata signals extractable PD data (EC50) |
| `Baars_2005.pdf` | Baars JH et al., Concentration-dependent suppression of…, British journal of anaesthe… (2005) | pd | 5 | [10.1093/bja/aei252](https://doi.org/10.1093/bja/aei252) | [16199415](https://www.ncbi.nlm.nih.gov/pubmed/16199415) | metadata signals extractable PD data (pharmacodynamicmodel) |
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
| `Tripathi_2021.pdf` | Tripathi S et al., Elucidating the bioremediation mechanis…, Chemosphere (2021) | pd | 4 | [10.1016/j.chemosphere.2021.131196](https://doi.org/10.1016/j.chemosphere.2021.131196) | [34146883](https://www.ncbi.nlm.nih.gov/pubmed/34146883) | metadata signals extractable PD data (IC50) |
| `Xiong_2020.pdf` | Xiong H et al., Fungicidal Effect of Pyraclostrobin aga…, Journal of agricultural and… (2020) | pd | 4 | [10.1021/acs.jafc.0c04908](https://doi.org/10.1021/acs.jafc.0c04908) | [32857513](https://www.ncbi.nlm.nih.gov/pubmed/32857513) | metadata signals extractable PD data (EC50) |
| `Tachikawa_2013.pdf` | Tachikawa M et al., [Multi-disciplinary research approaches…, Brain and nerve = Shinkei k… (2013) | pgx | 8 |  | [23399670](https://www.ncbi.nlm.nih.gov/pubmed/23399670) | metadata signals extractable PGX data (SLC7A5, PK/PD-context) |
| `Kumar_2024.pdf` | Kumar P et al., Harnessing Pharmacogenomics for Persona…, Zhongguo ying yong sheng li… (2024) | pgx | 5 | [10.62958/j.cjap.2024.035](https://doi.org/10.62958/j.cjap.2024.035) | [39647853](https://www.ncbi.nlm.nih.gov/pubmed/39647853) | metadata signals extractable PGX data (CYP2C9) |
| `Xie_2019.pdf` | Xie GL et al., [Effect of opioid-related gene polymorp…, Zhonghua yi xue za zhi (2019) | pgx | 5 | [10.3760/cma.j.issn.0376-2491.2019.47.009](https://doi.org/10.3760/cma.j.issn.0376-2491.2019.47.009) | [31874497](https://www.ncbi.nlm.nih.gov/pubmed/31874497) | metadata signals extractable PGX data (ABCB1) |

<sub>queue written 2026-12-14 13:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdel-Hafez_2018 | irrelevant | 0 | 0 | The study focuses on curcumin delivery and does not involve the drug eleuthero. |
| PGx | Abdel-Latif_2024 | not_relevant | 0 | 0 | The paper describes a national pharmacogenomics implementation strategy for cardiovascular medications and contains no information regarding eleuthero or specific pharmacokinetic/pharmacodynamic effects. |
| PGx | Abu-Absi_2010 | not_relevant | 0 | 0 | The paper describes process design space for monoclonal antibody manufacturing and is unrelated to eleuthero or pharmacogenomics. |
| popPK | Acosta-Tovar_2025 | irrelevant | 0 | 0 | The paper is an epidemiological study on infectious disease transmission models and does not contain any pharmacokinetic data for eleuthero. |
| popPK | Adeagbo_2026 | irrelevant | 0 | 0 | The paper is a conference summary regarding pharmacometrics in Africa and does not contain any pharmacokinetic data for eleuthero. |
| popPK | Adekeye_2026 | irrelevant | 0 | 0 | The study investigates the molecular genetics of muscle development in zebrafish and does not involve the drug eleuthero or pharmacokinetics. |
| PGx | Afzal_2025 | not_relevant | 0 | 0 | The paper studies the effect of CYP3A4 variants on lidocaine, not eleuthero. |
| popPK | Ait-Oudhia_2017 | irrelevant | 0 | 0 | The paper is a review on antibody-based drugs and systems pharmacology, with no mention of eleuthero or its pharmacokinetic parameters. |
| popPK | Akl_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Atorvastatin Calcium, not eleuthero. |
| PGx | Al-Dewik_2024 | not_relevant | 0 | 0 | The paper is a general review of precision medicine initiatives in Qatar and does not contain specific data on pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of eleuthero. |
| popPK | Albassam_2025 | irrelevant | 0 | 0 | The paper describes a PI3Kα inhibitor for colorectal cancer and does not involve the drug eleuthero or its pharmacokinetics. |
| popPK | Ali_2004 | irrelevant | 0 | 0 | The paper studies beta-adrenoceptor chronotropy in mouse embryonic stem cell-derived cardiomyocytes using isoprenaline and does not involve the drug eleuthero. |
| PGx | Ali_2024 | not_relevant | 0 | 0 | The paper reviews treatments for atopic dermatitis and does not mention eleuthero or any pharmacogenomic effects on its PK/PD. |
| popPK | Amewu_2021 | irrelevant | 0 | 0 | The paper is a review of heterocyclic anticancer compounds and does not contain pharmacokinetic data for eleuthero. |
| popPK | Amirav_1993 | irrelevant | 0 | 0 | The study investigates airway constriction in pigs using methacholine and CT imaging, and does not involve the drug eleuthero or its pharmacokinetics. |
| popPK | Ampong_2018 | irrelevant | 0 | 0 | The paper is a review on depression and pharmacogenetics and does not contain any pharmacokinetic data for eleuthero. |
| PGx | Ampong_2018 | not_relevant | 0 | 0 | The text discusses pharmacogenetics of antidepressants, not eleuthero. |
| popPK | Aoun_2025 | irrelevant | 0 | 0 | The paper is a biomechanical study on equine gait kinetics and shoeing effects, containing no pharmacokinetic data for eleuthero. |
| popPK | Araikum_1996 | irrelevant | 0 | 0 | The study examines the pharmacokinetics of technetium-99m-IDA analogs (diagnostic radiotracers), not the drug eleuthero. |
| popPK | Arung_2023 | irrelevant | 0 | 0 | The paper studies the biological activities of stingless bee propolis, not the pharmacokinetics of eleuthero. |
| popPK | Augustinsson_2025 | irrelevant | 0 | 0 | The paper is a study on EEG monitoring during pediatric cardiac surgery and does not involve the drug eleuthero or its pharmacokinetics. |
| popPK | Baars_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of sevoflurane, not eleuthero. |
| PGx | Bahmanyar_2022 | not_relevant | 0 | 0 | The paper discusses CAR-NK cell therapy for melanoma and does not mention eleuthero or pharmacogenomic effects on its PK/PD. |
| popPK | Ballif_2024 | irrelevant | 0 | 0 | The paper describes a compartmental model of ovarian follicle development in mice, not the pharmacokinetics of the drug eleuthero. |
| popPK | Barnard_2018 | irrelevant | 0 | 0 | The paper is a mathematical epidemiology model of SIR epidemics on networks and contains no pharmacokinetic data for eleuthero. |
| popPK | Bastiaens_1992 | irrelevant | 0 | 0 | The paper studies the conformational dynamics and energy transfer of lipoamide dehydrogenase from *Azotobacter vinelandii* using fluorescence spectroscopy and does not involve the drug eleuthero or any pharmacokinetic parameters. |
| PGx | Bbosa_2024 | not_relevant | 0 | 0 | The paper concerns SARS-CoV-2 variants and vaccine status, not pharmacogenomics of eleuthero. |
| PGx | Bell_2024 | not_relevant | 0 | 0 | The paper discusses sickle cell disease and nutrition, containing no data on eleuthero or pharmacogenomics. |
| popPK | Billard_1997 | irrelevant | 0 | 0 | The paper studies alfentanil, propofol, and midazolam, not eleuthero. |
| popPK | Bossley_2026 | irrelevant | 0 | 0 | The paper is a field ecology study on hellgrammite habitat relationships and contains no pharmacokinetic data for eleuthero. |
| popPK | Brown_2023 | irrelevant | 0 | 0 | The study investigates the impact of stair edge highlighters on gait speed and is not a pharmacokinetic study of eleuthero. |
| popPK | Bruhn_2000 | irrelevant | 0 | 0 | The study investigates EEG metrics for desflurane anesthesia and does not involve the drug eleuthero. |
| popPK | Calabrese_2003 | irrelevant | 0 | 0 | The paper is a review of hormetic dose-response relationships for chemotherapeutics and does not contain pharmacokinetic data for eleuthero. |
| popPK | Calabrese_2008 | irrelevant | 0 | 0 | The paper is a review of the hormesis concept in medicine and does not contain any pharmacokinetic data or parameters for eleuthero. |
| popPK | Calabrese_2023 | irrelevant | 0 | 0 | The paper is a commentary on the concept of hormesis and does not contain any pharmacokinetic data or parameters for eleuthero. |
| popPK | Cardoso_2020 | irrelevant | 0 | 0 | The paper investigates the calcitonin-like system and shell biomineralization in mussels, containing no data regarding the pharmacokinetics of eleuthero. |
| popPK | Champion_2018 | irrelevant | 0 | 0 | The paper is an ecological study on fish distribution shifts and contains no pharmacokinetic data for eleuthero. |
| popPK | Chandrashekhar_1999 | irrelevant | 0 | 0 | The study investigates cardiac contractile function in rat hearts and does not involve the drug eleuthero or any pharmacokinetic parameters. |
| popPK | Chen_2003 | irrelevant | 0 | 0 | The paper studies the toxic effects of hexavalent chromium on microalgae and contains no data on eleuthero pharmacokinetics. |
| PGx | Chen_2021 | not_relevant | 0 | 0 | The paper is a review of lncRNAs in disease and drug development, and does not report pharmacogenomic effects on eleuthero. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and effects of bone-targeted bortezomib, not eleuthero. |
| popPK | Cheng_2023 | irrelevant | 0 | 0 | The paper models cholera transmission on networks and is completely unrelated to the pharmacokinetics of eleuthero. |
| popPK | Choi_2011 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and EEG effects of remifentanil, not the pharmacokinetics of eleuthero. |
| popPK | Choi_2024 | irrelevant | 0 | 0 | The paper describes an ex vivo mechanical study of aortic valve repair in porcine roots and does not involve the drug eleuthero or any pharmacokinetic analysis. |
| popPK | Christen_2017 | irrelevant | 0 | 0 | The paper is a toxicology study on disinfectants in zebrafish, where "eleuthero" refers to the fish species Danio rerio (eleuthero), not the drug Eleutherococcus senticosus. |
| PGx | Clark_2021 | not_relevant | 0 | 0 | The paper discusses genomic selection in clownfish and is unrelated to the pharmacogenomics of eleuthero. |
| popPK | Cojocaru_2024 | irrelevant | 0 | 0 | The paper is a review of nanoparticle-based drug delivery systems in inhaled therapy and does not report pharmacokinetic parameters for eleuthero. |
| PGx | Dajnowicz_2017 | not_relevant | 0 | 0 | The paper discusses the structural biology and catalytic mechanism of aspartate aminotransferase (AAT) and its cofactor PLP, not the pharmacogenomics of eleuthero. |
| popPK | Dalkıran_2026 | irrelevant | 0 | 0 | The paper is a computational study on molecular representation learning and does not contain pharmacokinetic data for eleuthero. |
| popPK | Deikumah_2015 | irrelevant | 0 | 0 | The paper is an ecological study on the physiological condition of birds affected by land-use changes and contains no pharmacokinetic data for eleuthero. |
| popPK | Delaney_2016 | irrelevant | 0 | 0 | The paper analyzes GPS data for running intensities in rugby players and does not contain any pharmacokinetic data for eleuthero. |
| popPK | Deng_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of an SPIO-shRNA molecular probe, not the drug eleuthero. |
| PGx | Dhayalan_2021 | not_relevant | 0 | 0 | The paper discusses insulin gene variants and diabetes pathophysiology, not the pharmacokinetics or pharmacodynamics of eleuthero. |
| PGx | Dhuli_2023 | not_relevant | 0 | 0 | The paper discusses nutrigenomics related to mineral deficiencies and does not investigate the pharmacokinetics or pharmacodynamics of eleuthero. |
| popPK | Dobashi_2026 | irrelevant | 0 | 0 | The study investigates medial meniscus extrusion in runners and contains no pharmacokinetic data or analysis for the drug eleuthero. |
| popPK | Dou_2025 | irrelevant | 0 | 0 | The paper is a radiogenomics study on breast cancer correlating ultrasound parameters with immune genes, and does not involve the drug eleuthero or its pharmacokinetics. |
| popPK | Dumas_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Intravenous Immunoglobulin G (IVIG), not eleuthero. |
| PGx | Edwards_1993 | not_relevant | 0 | 0 | The paper describes an antibody binding to CYP1A2 and does not mention eleuthero or any pharmacogenomic effect on its parameters. |
| popPK | Egan_1996 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for remifentanil and alfentanil, not for eleuthero. |
| popPK | Einhäuser_2016 | irrelevant | 0 | 0 | The paper investigates human eye-fixation behavior in visual perception and contains no pharmacokinetic data or parameters for eleuthero. |
| PGx | El_2024 | not_relevant | 0 | 0 | The paper studies nutrient manipulation in marine hydroids and is unrelated to pharmacogenomics or eleuthero. |
| popPK | Eleveld_2017 | irrelevant | 0 | 0 | The paper describes a pharmacokinetic model for remifentanil, not eleuthero. |
| popPK | Epele_2022 | irrelevant | 0 | 0 | The paper is an ecological study on wetland macroinvertebrate diversity and climate change, unrelated to the pharmacokinetics of eleuthero. |
| popPK | Esterio_2007 | irrelevant | 0 | 0 | The paper reports fungicide resistance in Botrytis cinerea and contains no pharmacokinetic data for the drug eleuthero. |
| popPK | Farine_2022 | irrelevant | 0 | 0 | The paper is about statistical methods for animal social network data and has no relation to the pharmacokinetics of eleuthero. |
| popPK | Feilke_2016 | irrelevant | 0 | 0 | The paper focuses on statistical methods for DCE-MRI data analysis and does not study the drug eleuthero or report its pharmacokinetic parameters. |
| PGx | Fernández-Acosta_2023 | not_relevant | 0 | 0 | The paper studies nemorosone and ferroptosis in cancer cells, not the pharmacokinetics or pharmacodynamics of eleuthero, nor does it report pharmacogenomic effects. |
| popPK | Figlak_2021 | irrelevant | 0 | 0 | The paper investigates glycogen metabolism and the Cori cycle in human hair follicles and contains no pharmacokinetic data for eleuthero. |
| popPK | Fischell_1986 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasomotion in rabbit aorta using phenylephrine and acetylcholine, with no mention of eleuthero or pharmacokinetic parameters. |
| PGx | Fitzpatrick_2025 | not_relevant | 0 | 0 | This paper is a review on child psychiatry genetics and does not discuss eleuthero or pharmacokinetic/pharmacodynamic parameters. |
| popPK | Fredston-Hermann_2020 | irrelevant | 0 | 0 | The paper is an ecological study of marine fish range shifts due to climate change and contains no pharmacokinetic data or models for eleuthero. |
| PGx | Fukushima_2014 | not_relevant | 0 | 0 | The paper is a review on plant systems biology and computational tools, containing no data on human pharmacogenomics or eleuthero pharmacokinetics. |
| popPK | Førde_2024 | irrelevant | 0 | 0 | The paper investigates the toxicity and biocompatibility of graphene nanoparticles in zebrafish and cell lines, and does not involve the drug eleuthero. |
| popPK | Gali_2020 | irrelevant | 0 | 0 | The paper is an in-vitro materials science study on the machinability of dental ceramics (mica glass ceramics) and contains no pharmacokinetic data for eleuthero. |
| popPK | Gao_2017 | irrelevant | 0 | 0 | The paper studies hydrological changes in tropical watersheds using the Soil Water Assessment Tool and contains no pharmacokinetic data for eleuthero. |
| popPK | Gao_2018 | irrelevant | 0 | 0 | The paper investigates the antifungal activity of tetramycin, not the pharmacokinetics of eleuthero. |
| PGx | Garcia-Rosa_2021 | not_relevant | 0 | 0 | The paper reviews pharmacogenomics in epilepsy and does not mention eleuthero. |
| popPK | Ghasemzadeh_2026 | irrelevant | 0 | 0 | The paper is about laryngeal image segmentation and does not involve pharmacokinetics of eleuthero. |
| popPK | Ghayoor_2024 | irrelevant | 0 | 0 | This is an editorial about AI in pharmacokinetics and does not contain any data for eleuthero. |
| popPK | Girombelli_2026 | irrelevant | 0 | 0 | The paper is a systematic review on EEG patterns for anesthetic agents (propofol, remifentanil, ketamine) and does not involve the drug eleuthero. |
| PGx | Gomase_2008 | not_relevant | 0 | 0 | The text describes the general field of oncogenomics and drug discovery, with no specific data on gene variants affecting eleuthero pharmacokinetics or pharmacodynamics. |
| PGx | Granholm_1995 | not_relevant | 0 | 0 | The paper studies agouti alleles and thiol concentrations in mice, which is unrelated to the pharmacokinetics or pharmacodynamics of the drug eleuthero. |
| PGx | Gregornik_2021 | not_relevant | 0 | 0 | The paper is a review of pediatric pharmacogenomics and does not report on eleuthero or specific PK/PD parameters. |
| popPK | Grey_2006 | irrelevant | 0 | 0 | The paper studies the fluorescence emission properties of polyfluorene copolymers (F8BT) and contains no pharmacokinetic data for eleuthero. |
| PGx | Greydanus_2026 | not_relevant | 0 | 0 | The paper is a review of primary ciliary dyskinesia and contains no information about eleuthero or its pharmacokinetics/pharmacodynamics. |
| popPK | Gu_2015 | irrelevant | 0 | 0 | The paper focuses on in vitro pharmacodynamics and network modeling of compounds from Reduning Injection, not the pharmacokinetics of eleuthero. |
| popPK | Gupta_2022 | irrelevant | 0 | 0 | The paper discusses minoxidil, finasteride, and dutasteride for androgenetic alopecia and does not mention eleuthero. |
| popPK | Haase_2023 | irrelevant | 0 | 0 | The paper is a forensic study on glass refractive index variability and contains no pharmacokinetic data or mention of the drug eleuthero. |
| PGx | Hackett_2024 | not_relevant | 0 | 0 | The paper reports the structural orientation of CYP19A1 in nanodiscs and does not involve the drug eleuthero or pharmacogenomics. |
| popPK | Han_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for dexmedetomidine, not eleuthero. |
| popPK | Handelsman_1988 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of gonadotropin-releasing hormone (GnRH) in sheep, not the pharmacokinetics of eleuthero. |
| popPK | Hansen_1993 | irrelevant | 0 | 0 | The paper discusses cellular calcium signaling in airway epithelial cells and is unrelated to the pharmacokinetics of eleuthero. |
| popPK | Harding_1988 | irrelevant | 0 | 0 | The study is an in-vitro investigation of cardiac myocyte contractile responses to isoproterenol and calcium, not a pharmacokinetic study of eleuthero. |
| popPK | Harmon_1994 | irrelevant | 0 | 0 | The paper investigates the effects of 1,25-dihydroxyvitamin D3 on hair follicle growth and does not involve eleuthero or its pharmacokinetics. |
| popPK | Hayes_2022 | irrelevant | 0 | 0 | The paper is a vision science study about attention to visual scenes and contains no pharmacokinetic data for eleuthero or any drug. |
| popPK | He_2023 | irrelevant | 0 | 0 | The paper is an epidemiological modeling study regarding infectious disease transmission in communities and does not involve the drug eleuthero or pharmacokinetic parameters. |
| popPK | Hee_2024 | irrelevant | 0 | 0 | The paper studies hair growth rates in muskoxen and is unrelated to the pharmacokinetics of the drug eleuthero. |
| PGx | Henne_2024 | not_relevant | 0 | 0 | The paper studies hair growth agents (not eleuthero) and focuses on transcriptional response, not pharmacokinetic or pharmacodynamic PK/PD parameters of eleuthero. |
| PGx | Hewett_2002 | not_relevant | 0 | 0 | The paper is a general description of the PharmGKB database and does not report any specific pharmacogenomic studies or effects related to eleuthero. |
| popPK | Hirai_2002 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamic effect of indomethacin on CRTH2 receptors in in vitro cell assays and does not concern eleuthero. |
| popPK | Hong_2014 | irrelevant | 0 | 0 | The paper discusses glucokinase activators in mice and does not mention eleuthero or its pharmacokinetics. |
| popPK | Hosoya_2014 | irrelevant | 0 | 0 | no_text gate: only 98 chars of text extracted (&lt; 400) |
| popPK | Howie_2018 | irrelevant | 0 | 0 | The paper studies mercury contamination in birds and is not a pharmacokinetic study of eleuthero. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vatiquinone, not eleuthero. |
| popPK | Huang_1999 | irrelevant | 0 | 0 | The paper investigates the mechanism of action of CGRP on ventricular myocytes (calcium handling and contractility), not the pharmacokinetics of eleuthero. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper describes a methodological framework for automated population pharmacokinetic model selection using simulated datasets and does not report any pharmacokinetic parameters for the drug eleuthero. |
| popPK | Hummell_2023 | irrelevant | 0 | 0 | The paper is an ecological study of white-footed mice habitat selection and contains no pharmacokinetic data for eleuthero. |
| PGx | Hüls_2025 | not_relevant | 0 | 0 | The study is a brain metabolomics analysis in Alzheimer's disease and does not report pharmacokinetic or pharmacodynamic effects of eleuthero or any other drug. |
| popPK | Iftikhar_2018 | irrelevant | 0 | 0 | The paper is a clinical ophthalmology study on retinitis pigmentosa and does not involve the drug eleuthero or pharmacokinetic analysis. |
| popPK | Introna_2026 | irrelevant | 0 | 0 | The paper is a scoping review on Target-Controlled Infusion for ICU sedation and antibiotics, with no data or mention of eleuthero. |
| popPK | Jasim_2026 | irrelevant | 0 | 0 | The paper is an in vitro study on dental shade selection and lenses, containing no pharmacokinetic data for eleuthero. |
| popPK | Javadi_2025 | irrelevant | 0 | 0 | The paper is about MRI image enhancement using adversarial training and contains no pharmacokinetic data for eleuthero or any drug. |
| popPK | Jiang_2011 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of a multi-ingredient supplement on prostate cancer cells, containing no pharmacokinetic data for eleuthero. |
| PGx | Jiang_2026 | not_relevant | 0 | 0 | The paper discusses live-attenuated vaccines for African Swine Fever and does not relate to pharmacogenomics or eleuthero. |
| popPK | Jijón_2017 | irrelevant | 0 | 0 | The paper is a mathematical game-theoretic model of vaccine epidemiology for measles and does not involve the pharmacokinetics of the drug eleuthero. |
| popPK | Jin_2022 | irrelevant | 0 | 0 | The paper is a neuroscience study on visual cortex modeling and contains no data related to the pharmacokinetics of eleuthero. |
| popPK | Jochumsen_2024 | irrelevant | 0 | 0 | The study investigates tumor perfusion using [15O]H2O in prostate cancer patients and does not involve the drug eleuthero. |
| popPK | Johnson_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remifentanil, not eleuthero. |
| popPK | Jones_1990 | irrelevant | 0 | 0 | The paper is an in-vitro study on cardiac myocyte contractility and signaling pathways, containing no pharmacokinetic data for eleuthero. |
| popPK | Jones_2013 | irrelevant | 0 | 0 | The study investigates MRI imaging characteristics in breast cancer patients and does not involve the drug eleuthero or its pharmacokinetics. |
| popPK | Juanpere_2013 | irrelevant | 0 | 0 | The paper is a radiological review of mediastinal masses and contains no pharmacokinetic data for eleuthero. |
| popPK | Jääskeläinen_2003 | irrelevant | 0 | 0 | The paper investigates the EEG effects of sevoflurane and propofol, not eleuthero. |
| popPK | Kakorin_1996 | irrelevant | 0 | 0 | The paper studies membrane electroporation in lipid vesicles and does not involve the drug eleuthero or pharmacokinetics. |
| popPK | Karakitsios_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of bedaquiline, not eleuthero. |
| PGx | Kim_2017 | not_relevant | 0 | 0 | The paper studies the three-spined stickleback and climate change, not the pharmacogenomics of eleuthero. |
| popPK | Kim_2018 | irrelevant | 0 | 0 | The paper focuses on orthodontic root resorption risk factors and contains no pharmacokinetic data for eleuthero. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper describes a software architecture for digital phenotyping and contains no pharmacokinetic data for eleuthero or any drug. |
| popPK | Klesse_2024 | irrelevant | 0 | 0 | The paper is a forestry study on European beech tree growth and climate change, containing no data regarding eleuthero or its pharmacokinetics. |
| popPK | Kobayashi_2023 | irrelevant | 0 | 0 | The paper is a dental materials study on glass-ceramic inlays and does not involve the drug eleuthero or pharmacokinetic parameters. |
| popPK | Kollepara_2026 | irrelevant | 0 | 0 | The paper focuses on epidemiological SIR models and generation time distributions for infectious disease transmission, containing no pharmacokinetic data for eleuthero. |
| popPK | Kong_2025 | irrelevant | 0 | 0 | The paper describes a generic pharmacokinetic software framework (PKPy) validated on simulated data and Theophylline, with no mention or data for the drug eleuthero. |
| PGx | Kotasidis_2014 | not_relevant | 0 | 0 | The paper discusses PET imaging reconstruction physics and isotope-specific point spread functions, containing no information regarding pharmacogenomics or the drug eleuthero. |
| popPK | Kravitz_2024 | irrelevant | 0 | 0 | The paper is a mathematical framework for epidemiology and contains no pharmacokinetic data for eleuthero. |
| popPK | Krekels_2017 | irrelevant | 0 | 0 | The paper is a review on model-based approaches for special patient populations and does not contain any pharmacokinetic data for eleuthero. |
| popPK | Kroboth_1988 | irrelevant | 0 | 0 | The study focuses on alprazolam pharmacokinetics and pharmacodynamics, not eleuthero. |
| popPK | Kuffler_1975 | irrelevant | 0 | 0 | The paper describes iontophoretic mapping of acetylcholine sensitivity in skeletal muscle and does not involve the drug eleuthero or pharmacokinetic parameters. |
| popPK | Kuizenga_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propofol, sevoflurane, and remifentanil, not eleuthero. |
| popPK | Kumar_2024 | irrelevant | 0 | 0 | The paper is a review on enzymosomes and does not report pharmacokinetic parameters for eleuthero. |
| PGx | Kumar_2024_2 | not_relevant | 0 | 0 | The text does not mention eleuthero or provide specific PK/PD data for that drug. |
| PGx | Kumar_2026 | not_relevant | 0 | 0 | The paper is a general review of genetics and gene therapy in gastroenterology and does not mention eleuthero or its PK/PD parameters. |
| popPK | Kurita_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for remimazolam, not eleuthero. |
| PGx | Labourier_2008 | not_relevant | 0 | 0 | The text is a corporate profile of Asuragen Inc. focusing on molecular diagnostics and oncology, containing no information about eleuthero, pharmacokinetics, or pharmacodynamics. |
| PGx | Lal_2022 | not_relevant | 0 | 0 | The paper is a general review of nutrigenomics and nutrient sensing, with no mention of eleuthero or specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | Langasco_2019 | irrelevant | 0 | 0 | The paper studies genistein (a soy isoflavone) in an in-vitro cell line model, not the drug eleuthero. |
| popPK | Latta_2017 | irrelevant | 0 | 0 | The paper is a study of bird population trends in Costa Rican forests and contains no pharmacokinetic data for eleuthero. |
| PGx | Le_2023 | not_relevant | 0 | 0 | The paper discusses mathematical models of multi-strain coinfection dynamics in epidemiology and is unrelated to pharmacogenomics or eleuthero. |
| popPK | Lee_2013 | irrelevant | 0 | 0 | The paper studies the ecological impact of roads on plant communities in calcareous grasslands and contains no pharmacokinetic data for eleuthero or any other drug. |
| PGx | Lei_2019 | not_relevant | 0 | 0 | The paper investigates the immune response to Group A Streptococcus and is unrelated to the pharmacokinetics or pharmacodynamics of eleuthero. |
| popPK | Leppik_1994 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study on muscarinic receptors and gallamine, unrelated to the pharmacokinetics of eleuthero. |
| popPK | Lewis-Bevan_2025 | irrelevant | 0 | 0 | The paper is a behavioral study on baboon sleep site selection and contains no pharmacokinetic data or parameters for eleuthero. |
| popPK | Li_2009 | irrelevant | 0 | 0 | The paper models the biokinetics of uranium, not the pharmacokinetics of eleuthero. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper is a pharmacokinetic/perfusion study of the radiotracer [11C]-butanol, not the drug eleuthero. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper is a technical guideline for TCM research and does not report specific quantitative pharmacokinetic parameters for eleuthero. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper describes mathematical epidemic modeling frameworks and contains no pharmacokinetic data for eleuthero or any other drug. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of remimazolam, not eleuthero. |
| popPK | Liu_2006 | irrelevant | 0 | 0 | The paper focuses on RF ablation physics and thermal conductivity in agar phantoms, containing no pharmacokinetic data for eleuthero. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper is a review of mass spectrometry imaging technology and does not contain any pharmacokinetic data for eleuthero. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper is a review of hepatitis C antivirals (glecaprevir, sofosbuvir, etc.) and does not mention eleuthero or provide any pharmacokinetic data for it. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is a materials science review on nanoreactors and does not contain any pharmacokinetic data for eleuthero. |
| PGx | Lu_2020 | not_relevant | 0 | 0 | The paper analyzes NCEH1 as a prognostic biomarker in pancreatic cancer and does not mention the drug Eleuthero or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Lu_2025 | irrelevant | 0 | 0 | The paper is a review regarding the application of Large Language Models in drug discovery and does not contain any pharmacokinetic data for eleuthero. |
| popPK | Lv_2026 | irrelevant | 0 | 0 | The study focuses on symptom network dynamics in colorectal cancer patients and does not involve the drug eleuthero or any pharmacokinetic parameters. |
| popPK | Maharaj_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remifentanil, not eleuthero. |
| popPK | Mansano_2020 | irrelevant | 0 | 0 | The paper studies the toxicity of pesticides (carbofuran and diuron) to invertebrates, not the pharmacokinetics of eleuthero. |
| popPK | Marques_2024 | irrelevant | 0 | 0 | The paper is a review of in silico approaches in precision medicine and does not report pharmacokinetic parameters for eleuthero. |
| popPK | Marqués_2018 | irrelevant | 0 | 0 | The paper is a forestry study on Scots pine growth and climate change, unrelated to the pharmacokinetics of eleuthero. |
| popPK | Martonosi_2022 | irrelevant | 0 | 0 | The paper is a clinical case report regarding a renal abscess in a pediatric patient and contains no pharmacokinetic data for eleuthero. |
| popPK | Masuno_2006 | irrelevant | 0 | 0 | The paper focuses on the synthesis and structure-activity relationships of bastadin-5 analogues affecting Ca2+ channels, not the pharmacokinetics of eleuthero. |
| popPK | Matos_2018 | irrelevant | 0 | 0 | The paper is a study on glaucoma and visual field defects, not a pharmacokinetic study of eleuthero. |
| popPK | Matthews_2021 | irrelevant | 0 | 0 | The paper describes the reproducibility of ultrasound measurements for abdominal aortic aneurysm diameter and contains no pharmacokinetic data for eleuthero. |
| popPK | Mayer_2016 | irrelevant | 0 | 0 | The paper is an orthopedic study on femoroacetabular impingement and hip instability, containing no pharmacokinetic data for eleuthero. |
| popPK | Mazzei_2019 | irrelevant | 0 | 0 | no_text gate: only 90 chars of text extracted (&lt; 400) |
| popPK | McCarthy_2026 | irrelevant | 0 | 0 | The study focuses on vancomycin pharmacokinetics in pediatric patients, not eleuthero. |
| popPK | McCoy_2026 | irrelevant | 0 | 0 | The paper is a review regarding agentic AI in pharmacology and contains no pharmacokinetic data for eleuthero. |
| popPK | McGowan_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the radiotracer 18F-fluoromisonidazole (FMISO) in lung cancer, not the drug eleuthero. |
| popPK | McMahon_1996 | irrelevant | 0 | 0 | The paper investigates contractile dysfunction of isolated ventricular myocytes in rats with uraemia and does not involve the drug eleuthero or any pharmacokinetic modeling. |
| popPK | McWilliams_2017 | irrelevant | 0 | 0 | The paper investigates magnetic nanoparticles for microwave hyperthermia in phantoms and contains no pharmacokinetic data for eleuthero. |
| popPK | Meng_2021 | irrelevant | 0 | 0 | The paper is a finite element analysis of dental restorations and contains no pharmacokinetic data for eleuthero. |
| PGx | Mickael_2024 | not_relevant | 0 | 0 | The paper discusses using copy number variation and neural networks to predict cancer metastasis origin, which is unrelated to pharmacogenomics or the pharmacokinetics/pharmacodynamics of eleuthero. |
| popPK | Miklos_2001 | irrelevant | 0 | 0 | The paper is a review on proteomics and functional medicine, containing no pharmacokinetic data or parameters for eleuthero. |
| popPK | Miller_2013 | irrelevant | 0 | 0 | The paper focuses on mathematical modeling of infectious disease spread, not the pharmacokinetics of eleuthero. |
| popPK | Miller_2014 | irrelevant | 0 | 0 | The paper concerns epidemic spread in contact networks and contains no pharmacokinetic data for eleuthero. |
| popPK | Miller_2017 | irrelevant | 0 | 0 | The paper is a mathematical modeling study of HIV transmission dynamics in populations and does not contain any pharmacokinetic data for eleuthero. |
| popPK | Mirra_2022 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamics of propofol in pigs, not the pharmacokinetics of eleuthero. |
| PGx | Mittal_2025 | not_relevant | 0 | 0 | The paper is a review of ontologies in precision medicine for neurodegenerative diseases and does not contain pharmacogenomic or PK/PD data for eleuthero. |
| PGx | Miyahira_2025 | not_relevant | 0 | 0 | The paper is a report on a prostate cancer research conference and contains no mention of eleuthero, pharmacokinetics, or pharmacogenomics. |
| popPK | Modi_1994 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of alfentanil in rabbits and does not involve eleuthero or its pharmacokinetics. |
| PGx | Mohan_2023 | not_relevant | 0 | 0 | The paper is a review on Vitamin D and PCOS, and does not discuss the pharmacogenomics of Eleuthero. |
| popPK | Moore_1996 | irrelevant | 0 | 0 | The study concerns a DNA polymerase photoprobe and its binding to the Klenow fragment, and it does not involve the pharmacokinetics of the drug eleuthero. |
| PGx | Moran_2023 | not_relevant | 0 | 0 | The paper studies thermal and hydrological tolerance in Populus fremontii trees, not pharmacogenomics or eleuthero. |
| popPK | Moreira_2017 | irrelevant | 0 | 0 | no_text gate: only 126 chars of text extracted (&lt; 400) |
| popPK | Morelli_2024 | irrelevant | 0 | 0 | The paper studies copper-based complexes for glioblastoma treatment and does not involve the drug eleuthero or its pharmacokinetics. |
| PGx | Murray_1993 | not_relevant | 0 | 0 | The paper discusses CYP1A2 expression and its role in activating dietary carcinogens (PhIP, MeIQx), not the pharmacokinetics or pharmacodynamics of eleuthero. |
| popPK | Muthukrishnan_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of clazakizumab, not eleuthero. |
| popPK | Nakashima_2026 | irrelevant | 0 | 0 | The paper is a study on CT angiography reconstruction protocols for carotid artery stents and contains no pharmacokinetic data or parameters for eleuthero. |
| PGx | Namasivayam_2022 | not_relevant | 0 | 0 | The paper discusses pan-ABC transporter modulators for Alzheimer's disease and does not involve the drug eleuthero or pharmacogenomic effects. |
| PGx | Nasir_2021 | not_relevant | 0 | 0 | The paper investigates ABCB1 inhibition in medulloblastoma using vardenafil and does not involve the drug eleuthero or its pharmacokinetics/pharmacodynamics. |
| popPK | Novak_2023 | irrelevant | 0 | 0 | The paper is a histopathological study on biopsy location in ulcerative colitis and contains no pharmacokinetic data for eleuthero. |
| popPK | Oganian_2023 | irrelevant | 0 | 0 | The paper is a neuroscience study on speech perception and MEG, containing no pharmacokinetic data for eleuthero. |
| popPK | Olofsen_1999 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of inhalational anesthetics (sevoflurane and isoflurane) on EEG parameters and does not involve the drug eleuthero. |
| popPK | Olofsen_2002 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of sevoflurane and remifentanil, and does not investigate the drug eleuthero. |
| popPK | Papadopoulos_2026 | irrelevant | 0 | 0 | The paper describes a study on simulated phosphene vision and object recognition using neuroprosthetic algorithms, with no pharmacokinetic data for eleuthero. |
| popPK | Park_2021 | irrelevant | 0 | 0 | The paper is a structural biology study on a bacterial enzyme and does not involve the drug eleuthero or pharmacokinetics. |
| popPK | Parrondo_2025 | irrelevant | 0 | 0 | The paper describes a field trial for mosquito population control using the sterile insect technique and contains no pharmacokinetic data for eleuthero. |
| popPK | Patmore_1989 | irrelevant | 0 | 0 | The study investigates calcium antagonists in embryonic chick myocytes and does not involve the drug eleuthero or any pharmacokinetic analysis. |
| popPK | Pednekar_2024 | irrelevant | 0 | 0 | The paper is a cardiovascular imaging study evaluating cardiac MRI reconstruction techniques and contains no data for the drug eleuthero. |
| popPK | Perkins_2022 | irrelevant | 0 | 0 | The paper studies herbicide spray drift and plant bioassays, not the pharmacokinetics of eleuthero. |
| popPK | Pesce_2024 | irrelevant | 0 | 0 | The paper uses "eleuthero-embryos" (a developmental stage of fish) as a test system for thyroid endocrine disruption, not the drug eleuthero (Siberian ginseng). |
| popPK | Pezzi_2017 | irrelevant | 0 | 0 | The paper is a radiation oncology study on non-small cell lung cancer and does not involve the drug eleuthero or pharmacokinetic parameters. |
| popPK | Phan_2026 | irrelevant | 0 | 0 | The study focuses on viral dynamics and SIV reservoir reduction in macaques, not the pharmacokinetic parameters of eleuthero. |
| popPK | Popa-Lisseanu_2012 | irrelevant | 0 | 0 | The study is a stable isotope analysis for bat migration tracking and does not report pharmacokinetic parameters for eleuthero. |
| popPK | Potten_1993 | irrelevant | 0 | 0 | The paper describes radiation biology in mice and does not involve the drug eleuthero or pharmacokinetics. |
| PGx | Priyanka_2025 | not_relevant | 0 | 0 | The text discusses Alzheimer's disease therapeutics and does not mention eleuthero. |
| popPK | Puisney-Dakhli_2023 | irrelevant | 0 | 0 | The study investigates the cellular toxicity of brake wear nanoparticles in airway epithelium and does not involve the drug eleuthero or its pharmacokinetics. |
| popPK | Qian_2026 | irrelevant | 0 | 0 | The paper is an epidemiological modeling study regarding epidemic transmission and does not contain any pharmacokinetic data for eleuthero. |
| PGx | R_2024 | not_relevant | 0 | 0 | The paper discusses cystic fibrosis therapies and precision medicine but does not mention eleuthero or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | Ramelyte_2016 | irrelevant | 0 | 0 | The paper is a review of sonidegib for basal cell carcinoma and does not contain any pharmacokinetic data for eleuthero. |
| popPK | Rasmeehirun_2026 | irrelevant | 0 | 0 | The paper focuses on echocardiographic outcomes of transcatheter tricuspid repair and does not involve the drug eleuthero or any pharmacokinetic parameters. |
| popPK | Rattana_2014 | irrelevant | 0 | 0 | The paper discusses epidemic dynamics on weighted networks and contains no pharmacokinetic data for eleuthero or any drug. |
| popPK | Rehberg_1999 | irrelevant | 0 | 0 | The study investigates pharmacodynamics of volatile anesthetics (isoflurane, sevoflurane, desflurane) and does not involve eleuthero. |
| popPK | Rehberg_2004 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamics of sevoflurane on the H-reflex and does not study the drug eleuthero or its pharmacokinetics. |
| popPK | Richardson_2018 | irrelevant | 0 | 0 | The paper discusses climate-based seed transfer for big sagebrush (Artemisia tridentata) and contains no pharmacokinetic data for eleuthero. |
| popPK | Richardson_2025 | irrelevant | 0 | 0 | The paper describes a machine learning method for PK modeling using unspecified clinical datasets and does not study eleuthero or provide any parameters for it. |
| popPK | Saini_2023 | irrelevant | 0 | 0 | The paper is a review of spanlastic drug delivery systems and does not report pharmacokinetic parameters for eleuthero. |
| popPK | Saraei_2025 | irrelevant | 0 | 0 | The paper describes a nanocomposite for removing tetracycline and antibiotic resistance genes from wastewater and contains no pharmacokinetic data for eleuthero. |
| PGx | Saraiva_2020 | not_relevant | 0 | 0 | The paper is a review of OCD genetics and does not discuss eleuthero or specific pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Sato_2004 | irrelevant | 0 | 0 | The study investigates minoxidil's effect on mitochondrial KATP channels in guinea-pig myocytes and does not involve eleuthero or pharmacokinetic parameter estimation. |
| popPK | Sawasdichai_2023 | irrelevant | 0 | 0 | The paper is a protocol for an immunological study on mosquito bites and antibody responses, unrelated to the pharmacokinetics of eleuthero. |
| popPK | Schneider_2025 | irrelevant | 0 | 0 | The study focuses on mathematical modeling of tumor growth and response to anti-cancer therapeutics (bevacizumab, pemetrexed, cisplatin) and does not involve the drug eleuthero. |
| popPK | Schoemaker_2019 | irrelevant | 0 | 0 | The paper is a methodological simulation study comparing algorithms in nlmixr using simulated datasets, and does not report pharmacokinetic parameters for the specific drug eleuthero. |
| popPK | Scott_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fentanyl and alfentanil, not eleuthero. |
| popPK | Scott_1991 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of fentanyl and sufentanil, not the pharmacokinetics of eleuthero. |
| popPK | Scuto_2024 | irrelevant | 0 | 0 | The paper is a review on hormetic nutrition and the gut-brain axis, focusing on polyphenols and probiotics, with no mention of eleuthero or its pharmacokinetic parameters. |
| popPK | Sen_2025 | irrelevant | 0 | 0 | The study focuses on heavy metal adsorption mechanisms in biochar materials and does not involve the pharmacokinetics of eleuthero. |
| PGx | Shakil_2023 | not_relevant | 0 | 0 | The paper focuses on in silico antibiotic design against bacterial enzymes and contains no data on eleuthero, gene variants, or human pharmacogenomics. |
| popPK | Sharma_2022 | irrelevant | 0 | 0 | The paper is a review on antimicrobial peptides and multidrug resistance, containing no pharmacokinetic data for eleuthero. |
| popPK | Sherborne_2018 | irrelevant | 0 | 0 | The paper describes mathematical models for non-Markovian epidemics on networks and contains no pharmacokinetic data for eleuthero. |
| popPK | Shi_2014 | irrelevant | 0 | 0 | The paper investigates copper oxide nanoparticle phytotoxicity in plants, not the pharmacokinetics of eleuthero. |
| popPK | Shkilev_2019 | irrelevant | 0 | 0 | The paper describes epidemiological modeling methods and does not contain any pharmacokinetic data for eleuthero. |
| popPK | Shu_2026 | irrelevant | 0 | 0 | The study is a radiological imaging analysis of shoulder X-rays and contains no pharmacokinetic data for eleuthero or any other drug. |
| popPK | Silva_2026 | irrelevant | 0 | 0 | The study evaluates the toxicological and behavioral effects of cigarette butts on marine copepods and does not involve the drug eleuthero or its pharmacokinetics. |
| popPK | Simpson_2015 | irrelevant | 0 | 0 | The paper describes a statistical modeling framework for fMRI brain networks and does not involve the drug eleuthero or pharmacokinetics. |
| PGx | Singh_2023 | not_relevant | 0 | 0 | The paper is a general review of omics in metabolic disorders and does not mention eleuthero or specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | Sneyd_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of ORG 21465, not eleuthero. |
| popPK | Solomon_2016 | irrelevant | 0 | 0 | The paper investigates CT imaging features of liver lesions, lung nodules, and renal stones, and does not report pharmacokinetic parameters for eleuthero. |
| popPK | Son_2014 | irrelevant | 0 | 0 | The study investigates the electrophysiological effects of murrayafoline-A, a different compound, in rat ventricular myocytes and does not involve eleuthero. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The paper is a review of vancomycin pharmacokinetics in hematological malignancy patients and does not report data for the drug eleuthero. |
| PGx | Spanakis_2023 | not_relevant | 0 | 0 | The paper discusses general athletic assessment methods (telomeres, genotyping, metabolomics) and does not mention eleuthero or any specific pharmacokinetic/pharmacodynamic parameters. |
| popPK | Stanski_1984 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic modeling of thiopental, not the pharmacokinetics of eleuthero. |
| popPK | Stanski_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of thiopental, not eleuthero. |
| popPK | Stević_2026 | irrelevant | 0 | 0 | The paper is a study on wheat phenotyping using multispectral sensors and has no relation to the pharmacokinetics of eleuthero. |
| popPK | Stewart_2025 | irrelevant | 0 | 0 | The paper is a field study on tick behavior and sensory organs, containing no pharmacokinetic data for eleuthero. |
| PGx | Stone_1987 | not_relevant | 0 | 0 | The paper is a symposium summary on primate genetics and does not mention eleuthero or any specific pharmacogenomic effect on drug PK/PD. |
| popPK | Stone_1988 | irrelevant | 0 | 0 | The paper discusses the anesthetic action of opiates and does not involve the drug eleuthero or its pharmacokinetics. |
| PGx | Su_2016 | not_relevant | 0 | 0 | The paper reviews pharmacogenomics of severe cutaneous adverse reactions (SCARs) and does not mention eleuthero or its PK/PD parameters. |
| popPK | Sukstanskii_2002 | irrelevant | 0 | 0 | The paper discusses MR signal formation theory and restricted diffusion models, containing no pharmacokinetic data for eleuthero. |
| popPK | Sukstanskii_2003 | irrelevant | 0 | 0 | The paper discusses magnetic resonance imaging (MRI) signal physics and diffusion models, not the pharmacokinetics of the drug eleuthero. |
| popPK | Sumiyoshi_2019 | irrelevant | 0 | 0 | The paper is a review of functional MRI and anesthetic protocols in animal models and does not report pharmacokinetic parameters for eleuthero. |
| popPK | Sun_2018 | irrelevant | 0 | 0 | The paper is a review on mathematical modeling of cancer drug resistance and does not report pharmacokinetic parameters for eleuthero. |
| PGx | Sun_2019 | not_relevant | 0 | 0 | The paper is a methodological comparison of genetic sampling techniques for candidate-gene studies and does not report specific pharmacogenomic effects on eleuthero. |
| popPK | Svoboda_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of azaperone in pigs, not eleuthero. |
| popPK | Swerdlow_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of thiopental, not eleuthero. |
| popPK | Szeto_1994 | irrelevant | 0 | 0 | The study investigates the effects of an opioid agonist on fetal lamb EEG and does not involve the drug eleuthero or its pharmacokinetics. |
| popPK | Sáez_2025 | irrelevant | 0 | 0 | The study is a clinical trial of a food supplement for hair loss and does not contain pharmacokinetic data for eleuthero. |
| PGx | Tachikawa_2013 | not_relevant | 0 | 0 | The paper is a review on brain barrier transport systems and does not mention eleuthero, specific gene variants affecting its PK/PD, or pharmacogenomic data. |
| popPK | Tanović_2010 | irrelevant | 0 | 0 | The paper reports fungicide resistance in a fungus, which is unrelated to eleuthero pharmacokinetics. |
| popPK | Tantiyavarong_2024 | irrelevant | 0 | 0 | The study investigates LED light therapy for hair loss and does not report any pharmacokinetic parameters for eleuthero. |
| PGx | Tao_2022 | not_relevant | 0 | 0 | The paper discusses a mutation in the HGD gene causing Alkaptonuria, a metabolic disorder, and does not investigate pharmacogenomics related to the drug eleuthero. |
| PGx | Tao_2023 | not_relevant | 0 | 0 | The paper identifies lipid metabolism genes as diagnostic biomarkers for allergic rhinitis and does not investigate the pharmacokinetics or pharmacodynamics of eleuthero. |
| popPK | Tavares_2024 | irrelevant | 0 | 0 | The paper is an epidemiological study on West Nile Virus transmission in sentinel chickens, containing no data on eleuthero pharmacokinetics. |
| popPK | Thomas_2021 | irrelevant | 0 | 0 | The paper investigates stair descent safety and visual properties, containing no pharmacokinetic data for eleuthero or any drug. |
| popPK | Tintori_2013 | irrelevant | 0 | 0 | The study focuses on computational design of HIV-1 entry inhibitors and does not involve the drug eleuthero or its pharmacokinetics. |
| PGx | Tkemaladze_2023 | not_relevant | 0 | 0 | The paper describes MSMO1 deficiency as a genetic disorder and its treatment, but does not report on eleuthero or any pharmacogenomic effects on PK/PD parameters of eleuthero. |
| PGx | Toader_2024 | not_relevant | 0 | 0 | The paper is a review of neurodegenerative diseases and general therapeutic advances; it does not report specific pharmacogenomic effects on PK/PD parameters for eleuthero. |
| popPK | Tripathi_2021 | irrelevant | 0 | 0 | The paper is about bioremediation of cadmium by microalgae and does not involve the drug eleuthero or any pharmacokinetic parameters. |
| popPK | Trujillo_2024 | irrelevant | 0 | 0 | The paper studies alkaloids in the plant Phaedranassa lehmannii and their cytotoxicity, not the pharmacokinetics of the drug eleuthero. |
| popPK | Tsai_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vancomycin, not eleuthero. |
| popPK | Tuckwell_2014 | irrelevant | 0 | 0 | The paper describes a computational neurophysiological model of serotonergic neurons, not a pharmacokinetic study of eleuthero. |
| popPK | Umpiérrez_2026 | irrelevant | 0 | 0 | The study is about the pharmacokinetics of tacrolimus, not eleuthero. |
| popPK | Underwood_2018 | irrelevant | 0 | 0 | The study investigates proton relative biological effectiveness (RBE) in radiation therapy for chest-wall patients and contains no pharmacokinetic data for eleuthero. |
| popPK | Urban_2026 | irrelevant | 0 | 0 | The study focuses on cortisol pharmacokinetics in humans, not eleuthero. |
| PGx | Urquhart-Cronish_2024 | not_relevant | 0 | 0 | The paper discusses evolutionary range expansion and life history traits, not pharmacogenomics or eleuthero. |
| popPK | Vafidis_2025 | irrelevant | 0 | 0 | The paper describes a computational neuroscience model of stimulus-substitution learning in recurrent neural networks and does not contain pharmacokinetic data for eleuthero. |
| PGx | Val-Laillet_2015 | not_relevant | 0 | 0 | The paper reviews neuroimaging and neuromodulation for eating disorders and obesity; it does not discuss eleuthero or pharmacogenomics. |
| popPK | Van_2025 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of tobramycin, not eleuthero. |
| popPK | Vanden_2024 | irrelevant | 0 | 0 | The paper is a diffusion MRI study regarding multiple sclerosis microstructure and does not involve the drug eleuthero or any pharmacokinetic analysis. |
| popPK | Vescovo_1989 | irrelevant | 0 | 0 | The paper is a study on cardiac myocyte contractility in rats and does not involve the drug eleuthero or any pharmacokinetic analysis. |
| popPK | Vogel_2002 | irrelevant | 0 | 0 | The paper describes the enzymatic properties of the ElaC protein (a phosphodiesterase) and contains no pharmacokinetic data for the drug eleuthero. |
| PGx | Volpari_2020 | not_relevant | 0 | 0 | The paper is a summary of an anticancer conference and does not mention eleuthero or pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Wahl_2017 | irrelevant | 0 | 0 | The paper is a clinical study on patient-reported outcomes for rheumatoid arthritis and contains no pharmacokinetic data or parameters for eleuthero. |
| PGx | Wal_2025 | not_relevant | 0 | 0 | The paper is a review of sirtuins in diabetic nephropathy and does not involve the pharmacokinetics or pharmacodynamics of eleuthero. |
| PGx | Wang_2023 | not_relevant | 0 | 0 | The paper studies population genetics in Picea koraiensis (a tree species) and contains no information regarding eleuthero or pharmacogenomics. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study on environmental factors and congenital heart defects, not a pharmacokinetic study of eleuthero. |
| popPK | Weaving_2019 | irrelevant | 0 | 0 | The paper describes locomotor demands in rugby players and contains no pharmacokinetic data for eleuthero. |
| popPK | Weber_2025 | irrelevant | 0 | 0 | The paper is an in vitro biomechanical study on orthodontic aligners and has no relevance to the pharmacokinetics of eleuthero. |
| PGx | Wee_2024 | not_relevant | 0 | 0 | The paper is a review of Primary Ciliary Dyskinesia and does not mention eleuthero or its pharmacokinetics/pharmacodynamics. |
| popPK | Wei_2023 | irrelevant | 0 | 0 | The paper is an ecological study on forest soil nutrient status (C, N, P) and pH, not a pharmacokinetic study. |
| popPK | Wertis_2026 | irrelevant | 0 | 0 | The paper is an ecological study on forest biomass and does not contain pharmacokinetic data for eleuthero. |
| popPK | Williams_1984 | irrelevant | 0 | 0 | The paper is a review of vitamin and mineral supplements for athletes and does not contain any pharmacokinetic data for eleuthero. |
| popPK | Williams_2025 | irrelevant | 0 | 0 | The paper is a social science study on women's economic empowerment and contains no pharmacokinetic data or information regarding eleuthero. |
| popPK | Wong_1992 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological and histological examination of guinea-pig lung tissue regarding smooth muscle contraction, containing no pharmacokinetic data for eleuthero. |
| PGx | Wright_2012 | not_relevant | 0 | 0 | The paper is a review of computational tools for eQTL analysis and does not report any specific pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of eleuthero. |
| popPK | Wu_2016 | irrelevant | 0 | 0 | The paper describes a computational method for predicting chemical mechanism of action and does not contain pharmacokinetic data or parameters for eleuthero. |
| popPK | Wu_2021 | irrelevant | 0 | 0 | The paper discusses epidemiological modeling (SIR model) on networks and has no relation to the pharmacokinetics of eleuthero. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper describes a virtual screening method for RORγt and does not involve the drug eleuthero or any pharmacokinetic studies. |
| PGx | Wyatt_2012 | not_relevant | 0 | 0 | The paper discusses pharmacogenetics of NSAIDs and does not mention eleuthero. |
| PGx | Xie_2019 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of opioids, not eleuthero. |
| PGx | Xin_2019 | not_relevant | 0 | 0 | The paper is a general review of trends in herbgenomics for traditional Chinese medicine and does not report specific pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of eleuthero. |
| popPK | Xiong_2020 | irrelevant | 0 | 0 | The study investigates the fungicidal effect of pyraclostrobin on a fungus, which is unrelated to the pharmacokinetics of eleuthero. |
| popPK | Xu_2020 | irrelevant | 0 | 0 | The paper is a diagnostic study on breast cancer using shear wave elastography and contains no pharmacokinetic data for eleuthero. |
| PGx | Xu_2023 | not_relevant | 0 | 0 | The paper focuses on gastric cancer subtypes and mentions rutin in a pharmacogenomics context, but contains no information regarding the drug eleuthero or its PK/PD parameters. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a review of AI methods in pharmacokinetics focusing on antiepileptic drugs, with no data for eleuthero. |
| popPK | Yan_2020 | irrelevant | 0 | 0 | The paper describes a mathematical SIR network model for disease spread and contains no pharmacokinetic data or parameters for eleuthero. |
| popPK | Yang_2006 | irrelevant | 0 | 0 | The study investigates the cellular mechanisms of Urocortin II in rabbit ventricular myocytes and is unrelated to the pharmacokinetics of eleuthero. |
| popPK | Yang_2011 | irrelevant | 0 | 0 | The paper investigates the cellular mechanisms of urocortin 2 on mouse cardiomyocytes and contains no data regarding the pharmacokinetics of eleuthero. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The paper is a diagnostic imaging study on breast lesions using shear wave elastography and does not involve the pharmacokinetics of eleuthero. |
| PGx | Yin_2022 | not_relevant | 0 | 0 | The paper reviews MRI radiogenomics for breast cancer diagnosis and chemotherapy response prediction; it does not involve eleuthero or specific pharmacokinetic/pharmacodynamic pharmacogenomic effects of that drug. |
| popPK | Yodrabum_2026 | irrelevant | 0 | 0 | The paper is a surgical ergonomics study regarding suturing techniques and does not involve the drug eleuthero or any pharmacokinetic analysis. |
| popPK | Yousief_2023 | irrelevant | 0 | 0 | The paper is a finite element analysis of dental veneer materials and contains no pharmacokinetic data for eleuthero or any drug. |
| popPK | Yu_1998 | irrelevant | 0 | 0 | The paper studies receptor cross-talk in rat cardiomyocytes using an opioid agonist and norepinephrine, unrelated to the pharmacokinetics of eleuthero. |
| popPK | Yu_2026 | irrelevant | 0 | 0 | The paper is a cross-sectional epidemiological study on dietary lutein and glaucoma, unrelated to the pharmacokinetics of eleuthero. |
| popPK | Zhang_2015 | irrelevant | 0 | 0 | The paper investigates the antifungal mechanism of phenazine-1-carboxamide against Botrytis cinerea and contains no pharmacokinetic data for eleuthero. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper is a review of Dr. Giacomini's contributions to transporter science and does not contain any pharmacokinetic data for eleuthero. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper is a review of transporter science and does not report pharmacogenomic effects on eleuthero. |
| popPK | Zhang_2022_2 | irrelevant | 0 | 0 | The paper describes a computational tool for immunology data integration and contains no pharmacokinetic data for eleuthero. |
| PGx | Zhang_2025 | not_relevant | 0 | 0 | The paper is a bibliometric analysis of ALDH2 and cancer, unrelated to eleuthero pharmacogenomics. |
| popPK | Zhao_2020 | irrelevant | 0 | 0 | The paper describes the crystal structure of melatonin binding to the enzyme Notum and is unrelated to the pharmacokinetics of eleuthero. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The study focuses on network pharmacology and mechanism of action for insomnia in mice, not on quantitative pharmacokinetic parameters (CL, V, ka, etc.) for eleuthero. |
| popPK | Zhao_2026_2 | irrelevant | 0 | 0 | The paper is a study on linguistics (Mandarin Chinese intonation) and contains no pharmacokinetic data for eleuthero. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | The paper describes the design and antifungal activity of SDHI fungicides, not the pharmacokinetics of the drug eleuthero. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The paper describes a computational drug design model (ActivityDiff) and does not report any pharmacokinetic parameters for eleuthero. |
| PGx | Zhuang_2025 | not_relevant | 0 | 0 | The paper is a review of CRISPR-based SNP detection technologies and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of eleuthero. |
| PGx | Ztaou_2019 | not_relevant | 0 | 0 | The paper discusses cholinergic interneurons in Parkinson's disease pathophysiology and contains no pharmacogenomic or PK/PD data for eleuthero. |
| popPK | Zunker_2024 | irrelevant | 0 | 0 | The paper is an epidemiological model of SARS-CoV-2 transmission and does not involve the drug eleuthero or pharmacokinetic parameters. |
| popPK | de_2024 | irrelevant | 0 | 0 | The paper discusses optical instrument characterization and is unrelated to the pharmacokinetics of eleuthero. |
| PGx | van_2018 | not_relevant | 0 | 0 | The paper discusses tuberculosis research and general pharmacogenomics but does not report any effects on eleuthero. |
| popPK | van_2020 | irrelevant | 0 | 0 | The study focuses on MRI diffusion signal analysis and phasor transform methods, not the pharmacokinetics of eleuthero. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Beleuthero%5D&amp;body=Drug%3A%20eleuthero%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_eleuthero%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
