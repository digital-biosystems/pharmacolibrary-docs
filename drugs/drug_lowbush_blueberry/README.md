<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lowbush blueberry&quot;}]"></div>

# Lowbush blueberry

- **generic name:** Lowbush blueberry
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14229](https://go.drugbank.com/drugs/DB14229) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Vaccinium_angustifolium">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span> | [Kheawfu_2022_3H_muscimol](drugs/drug_lowbush_blueberry/pd_Kheawfu_2022_3H_muscimol.md) | [3H]muscimol binding ← CO · direct sigmoid Emax (Hill) effect | — | Kheawfu K et al., Elucidating Pathway and Anesthetic Mech…, Pharmaceutics (2022) | [10.3390/pharmaceutics14050919](https://doi.org/10.3390/pharmaceutics14050919) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 13:42 | 45:50 | 0/0/0 | 1/0/0 | 0/0/0 | 1,550,485/47,931 | einfracz / qwen3.8-27b | 55 | 32/22 | 55/0 | 0 |

## Coverage

- **PubMed hits:** 6649 matched, 341 returned
- **screened:** 39  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_42 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ahmed_2016.pdf` | Ahmed MA et al., A model-based approach to assess the ex…, British journal of clinical… (2016) | pd | 5 | [10.1111/bcp.12897](https://doi.org/10.1111/bcp.12897) | [26836218](https://www.ncbi.nlm.nih.gov/pubmed/26836218) | metadata signals extractable PD data (exposure-response) |
| `Cha_2012.pdf` | Cha ES et al., Paraquat application and respiratory he…, Occupational and environmen… (2012) | pd | 5 | [10.1136/oemed-2011-100244](https://doi.org/10.1136/oemed-2011-100244) | [22213838](https://www.ncbi.nlm.nih.gov/pubmed/22213838) | metadata signals extractable PD data (exposure-response) |
| `Dement_1991.pdf` | Dement JM, Carcinogenicity of chrysotile asbestos:…, Cell biology and toxicology (1991) | pd | 5 | [10.1007/BF00121330](https://doi.org/10.1007/BF00121330) | [1647260](https://www.ncbi.nlm.nih.gov/pubmed/1647260) | metadata signals extractable PD data (exposure-response) |
| `Johnston_2017.pdf` | Johnston CU et al., Embryonic exposure to model naphthenic…, Chemosphere (2017) | pd | 5 | [10.1016/j.chemosphere.2016.11.156](https://doi.org/10.1016/j.chemosphere.2016.11.156) | [27932040](https://www.ncbi.nlm.nih.gov/pubmed/27932040) | metadata signals extractable PD data (EC50) |
| `Panek_1985.pdf` | Panek RL et al., Modification of sympathetic neuronal fu…, The Journal of pharmacology… (1985) | pd | 5 |  | [4009483](https://www.ncbi.nlm.nih.gov/pubmed/4009483) | metadata signals extractable PD data (EC50) |
| `Slager_2009.pdf` | Slager RE et al., Rhinitis associated with pesticide expo…, Occupational and environmen… (2009) | pd | 5 | [10.1136/oem.2008.041798](https://doi.org/10.1136/oem.2008.041798) | [19289390](https://www.ncbi.nlm.nih.gov/pubmed/19289390) | metadata signals extractable PD data (exposure-response) |
| `Stenzel_2022.pdf` | Stenzel MR et al., Exposure Group Development in Support o…, Annals of work exposures an… (2022) | pd | 5 | [10.1093/annweh/wxab093](https://doi.org/10.1093/annweh/wxab093) | [35390128](https://www.ncbi.nlm.nih.gov/pubmed/35390128) | metadata signals extractable PD data (exposure-response) |
| `Tiselius_2017.pdf` | Tiselius P et al., Toxicity of treated bilge water: The ne…, Marine pollution bulletin (2017) | pd | 5 | [10.1016/j.marpolbul.2016.11.010](https://doi.org/10.1016/j.marpolbul.2016.11.010) | [27855954](https://www.ncbi.nlm.nih.gov/pubmed/27855954) | metadata signals extractable PD data (EC50) |
| `Turcotte_2011.pdf` | Turcotte D et al., Measuring the toxicity of alkyl-phenant…, Environmental toxicology an… (2011) | pd | 5 | [10.1002/etc.404](https://doi.org/10.1002/etc.404) | [21072839](https://www.ncbi.nlm.nih.gov/pubmed/21072839) | metadata signals extractable PD data (EC50) |
| `Amakran_2024.pdf` | Amakran A et al., Chemical Composition, Antifungal, Antio…, Chemistry & biodiversity (2024) | pd | 4 | [10.1002/cbdv.202300563](https://doi.org/10.1002/cbdv.202300563) | [38880770](https://www.ncbi.nlm.nih.gov/pubmed/38880770) | metadata signals extractable PD data (IC50) |
| `Brosnan_2007.pdf` | Brosnan RJ et al., Ammonia has anesthetic properties, Anesthesia and analgesia (2007) | pd | 4 | [10.1213/01.ane.0000264072.97705.0f](https://doi.org/10.1213/01.ane.0000264072.97705.0f) | [17513636](https://www.ncbi.nlm.nih.gov/pubmed/17513636) | metadata signals extractable PD data (EC50) |
| `Caboni_2013.pdf` | Caboni P et al., Nematicidal activity of mint aqueous ex…, Journal of agricultural and… (2013) | pd | 4 | [10.1021/jf403684h](https://doi.org/10.1021/jf403684h) | [24050256](https://www.ncbi.nlm.nih.gov/pubmed/24050256) | metadata signals extractable PD data (EC50) |
| `Caboni_2015.pdf` | Caboni P et al., Nematicidal activity of furanocoumarins…, Pest management science (2015) | pd | 4 | [10.1002/ps.3890](https://doi.org/10.1002/ps.3890) | [25157855](https://www.ncbi.nlm.nih.gov/pubmed/25157855) | metadata signals extractable PD data (EC50) |
| `Campisi_2016.pdf` | Campisi T et al., Chemical and ecotoxicological propertie…, Ecotoxicology and environme… (2016) | pd | 4 | [10.1016/j.ecoenv.2016.05.027](https://doi.org/10.1016/j.ecoenv.2016.05.027) | [27285282](https://www.ncbi.nlm.nih.gov/pubmed/27285282) | metadata signals extractable PD data (EC50) |
| `Chin_1990.pdf` | Chin JP et al., Effect of long-term administration of t…, Clinical and experimental p… (1990) | pd | 4 | [10.1111/j.1440-1681.1990.tb01271.x](https://doi.org/10.1111/j.1440-1681.1990.tb01271.x) | [2176938](https://www.ncbi.nlm.nih.gov/pubmed/2176938) | metadata signals extractable PD data (EC50) |
| `Cui_2023.pdf` | Cui K et al., Antifungal activity of Ligusticum chuan…, Pest management science (2023) | pd | 4 | [10.1002/ps.7751](https://doi.org/10.1002/ps.7751) | [37656744](https://www.ncbi.nlm.nih.gov/pubmed/37656744) | metadata signals extractable PD data (EC50) |
| `DellAgli_2006.pdf` | Dell'Agli M et al., Minor components of olive oil modulate…, Journal of agricultural and… (2006) | pd | 4 | [10.1021/jf0529161](https://doi.org/10.1021/jf0529161) | [16637682](https://www.ncbi.nlm.nih.gov/pubmed/16637682) | metadata signals extractable PD data (IC50) |
| `Ding_2023.pdf` | Ding Y et al., A pH-Responsive Essential Oil Delivery…, Journal of agricultural and… (2023) | pd | 4 | [10.1021/acs.jafc.3c04299](https://doi.org/10.1021/acs.jafc.3c04299) | [37966131](https://www.ncbi.nlm.nih.gov/pubmed/37966131) | metadata signals extractable PD data (EC50) |
| `Fujimoto_1988.pdf` | Fujimoto S et al., Altered vascular beta adrenoceptor-medi…, The Journal of pharmacology… (1988) | pd | 4 |  | [2831351](https://www.ncbi.nlm.nih.gov/pubmed/2831351) | metadata signals extractable PD data (EC50) |
| `Galo_1975.pdf` | Galo MG et al., Kinetic changes of the erythrocyte (Mg2…, The Journal of biological c… (1975) | pd | 4 |  | [125751](https://www.ncbi.nlm.nih.gov/pubmed/125751) | metadata signals extractable PD data (sigmoid) |
| `García_1995.pdf` | García E et al., Resistance to atracurium in rats with e…, Acta anaesthesiologica Scan… (1995) | pd | 4 | [10.1111/j.1399-6576.1995.tb04221.x](https://doi.org/10.1111/j.1399-6576.1995.tb04221.x) | [8607301](https://www.ncbi.nlm.nih.gov/pubmed/8607301) | metadata signals extractable PD data (sigmoid) |
| `Guo_2014.pdf` | Guo J et al., Comparison of subarachnoid anesthetic e…, International journal of cl… (2014) | pd | 4 |  | [25674241](https://www.ncbi.nlm.nih.gov/pubmed/25674241) | metadata signals extractable PD data (EC50) |
| `Hammami_2016.pdf` | Hammami S et al., Volatile Profile of Herniaria fontanesi…, Journal of chromatographic… (2016) | pd | 4 | [10.1093/chromsci/bmv158](https://doi.org/10.1093/chromsci/bmv158) | [26538491](https://www.ncbi.nlm.nih.gov/pubmed/26538491) | metadata signals extractable PD data (IC50) |
| `Kang_2016.pdf` | Kang HJ et al., Physico-chemical properties and toxicit…, Journal of hazardous materi… (2016) | pd | 4 | [10.1016/j.jhazmat.2016.03.051](https://doi.org/10.1016/j.jhazmat.2016.03.051) | [27037474](https://www.ncbi.nlm.nih.gov/pubmed/27037474) | metadata signals extractable PD data (EC50) |
| `Kim_2015.pdf` | Kim DY et al., Chrysanthemum boreale Makino essential…, Natural product research (2015) | pd | 4 | [10.1080/14786419.2014.952231](https://doi.org/10.1080/14786419.2014.952231) | [25167931](https://www.ncbi.nlm.nih.gov/pubmed/25167931) | metadata signals extractable PD data (EC50) |
| `MacLeod_1994.pdf` | MacLeod DC et al., Effect of dietary polyunsaturated fatty…, Journal of cardiovascular p… (1994) | pd | 4 | [10.1097/00005344-199401000-00012](https://doi.org/10.1097/00005344-199401000-00012) | [7511742](https://www.ncbi.nlm.nih.gov/pubmed/7511742) | metadata signals extractable PD data (EC50) |
| `Menezes_2019.pdf` | Menezes PMN et al., Spasmolytic and antidiarrheal activitie…, Natural product research (2019) | pd | 4 | [10.1080/14786419.2018.1457665](https://doi.org/10.1080/14786419.2018.1457665) | [29614872](https://www.ncbi.nlm.nih.gov/pubmed/29614872) | metadata signals extractable PD data (EC50) |
| `Meng_2016.pdf` | Meng H et al., Evaluation of DEET and eight essential…, Experimental & applied acar… (2016) | pd | 4 | [10.1007/s10493-015-9994-0](https://doi.org/10.1007/s10493-015-9994-0) | [26590930](https://www.ncbi.nlm.nih.gov/pubmed/26590930) | metadata signals extractable PD data (EC50) |
| `Pérez-Rosés_2016.pdf` | Pérez-Rosés R et al., Biological and Nonbiological Antioxidan…, Journal of agricultural and… (2016) | pd | 4 | [10.1021/acs.jafc.6b00986](https://doi.org/10.1021/acs.jafc.6b00986) | [27214068](https://www.ncbi.nlm.nih.gov/pubmed/27214068) | metadata signals extractable PD data (IC50) |
| `Rundle_2018.pdf` | Rundle KI et al., Oil Sands Derived Naphthenic Acids Are…, Environmental science & tec… (2018) | pd | 4 | [10.1021/acs.est.8b02638](https://doi.org/10.1021/acs.est.8b02638) | [30102860](https://www.ncbi.nlm.nih.gov/pubmed/30102860) | metadata signals extractable PD data (EC50) |
| `Salah_2002.pdf` | Salah AM et al., Inhibition of intestinal motility by me…, Phytotherapy research : PTR (2002) | pd | 4 | [10.1002/ptr.846](https://doi.org/10.1002/ptr.846) | [12164279](https://www.ncbi.nlm.nih.gov/pubmed/12164279) | metadata signals extractable PD data (IC50) |
| `Sherry_1984.pdf` | Sherry JP, The impact of oil and oil-dispersant mi…, The Science of the total en… (1984) | pd | 4 | [10.1016/0048-9697(84)90060-3](https://doi.org/10.1016/0048-9697(84)90060-3) | [6719105](https://www.ncbi.nlm.nih.gov/pubmed/6719105) | metadata signals extractable PD data (EC50) |
| `Sivakumar_2021.pdf` | Sivakumar L et al., Root essential oil of Chrysopogon zizan…, Zeitschrift fur Naturforsch… (2021) | pd | 4 | [10.1515/znc-2020-0143](https://doi.org/10.1515/znc-2020-0143) | [33048838](https://www.ncbi.nlm.nih.gov/pubmed/33048838) | metadata signals extractable PD data (Emax) |
| `Soltana_2016.pdf` | Soltana H et al., Characterization of fig achenes' oil of…, Food chemistry (2016) | pd | 4 | [10.1016/j.foodchem.2015.10.053](https://doi.org/10.1016/j.foodchem.2015.10.053) | [26593597](https://www.ncbi.nlm.nih.gov/pubmed/26593597) | metadata signals extractable PD data (IC50) |
| `Swigert_2015.pdf` | Swigert JP et al., Aquatic hazard assessment of a commerci…, Chemosphere (2015) | pd | 4 | [10.1016/j.chemosphere.2014.10.052](https://doi.org/10.1016/j.chemosphere.2014.10.052) | [25434270](https://www.ncbi.nlm.nih.gov/pubmed/25434270) | metadata signals extractable PD data (EC50) |
| `Takano_1990.pdf` | Takano M et al., Selective modulation of the ATP-sensiti…, Naunyn-Schmiedeberg's archi… (1990) | pd | 4 | [10.1007/BF00169050](https://doi.org/10.1007/BF00169050) | [2151053](https://www.ncbi.nlm.nih.gov/pubmed/2151053) | metadata signals extractable PD data (EC50) |
| `Tomiyama_1995.pdf` | Tomiyama K et al., Wortmannin, a specific phosphatidylinos…, Biochemical and biophysical… (1995) | pd | 4 | [10.1006/bbrc.1995.1965](https://doi.org/10.1006/bbrc.1995.1965) | [7541986](https://www.ncbi.nlm.nih.gov/pubmed/7541986) | metadata signals extractable PD data (IC50) |
| `Won_2006.pdf` | Won A et al., Hypothermia decreases ethanol MAC in ra…, Journal of anesthesia (2006) | pd | 4 | [10.1007/s00540-006-0412-y](https://doi.org/10.1007/s00540-006-0412-y) | [16897251](https://www.ncbi.nlm.nih.gov/pubmed/16897251) | metadata signals extractable PD data (EC50) |
| `Załuski_2015.pdf` | Załuski D et al., Variation in phytochemicals and bioacti…, Natural product research (2015) | pd | 4 | [10.1080/14786419.2014.1002091](https://doi.org/10.1080/14786419.2014.1002091) | [25605044](https://www.ncbi.nlm.nih.gov/pubmed/25605044) | metadata signals extractable PD data (EC50) |
| `Zhao_2026.pdf` | Zhao Z et al., Antifungal Activity and Biochemical Cha…, Plant disease (2026) | pd | 4 | [10.1094/PDIS-10-25-2055-RE](https://doi.org/10.1094/PDIS-10-25-2055-RE) | [42458852](https://www.ncbi.nlm.nih.gov/pubmed/42458852) | metadata signals extractable PD data (EC50) |
| `Wiederkehr_2025.pdf` | Wiederkehr RS et al., A capillary-driven microfluidic device…, Biomedical microdevices (2025) | pgx | 5 | [10.1007/s10544-025-00745-2](https://doi.org/10.1007/s10544-025-00745-2) | [40140106](https://www.ncbi.nlm.nih.gov/pubmed/40140106) | metadata signals extractable PGX data (CyP2C19*2) |
| `Yeo_2025.pdf` | Yeo M et al., Deep phenotyping of patients with citri…, Molecular genetics and meta… (2025) | pgx | 5 | [10.1016/j.ymgme.2025.109215](https://doi.org/10.1016/j.ymgme.2025.109215) | [40780027](https://www.ncbi.nlm.nih.gov/pubmed/40780027) | metadata signals extractable PGX data (SLC25A13) |

<sub>queue written 2026-12-12 13:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abutaima_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of prednisolone in rats with co-administration of black seed oil, not lowbush_blueberry. |
| popPK | Ackermann_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 5-aminolaevulinic acid (ALA) and its porphyrin metabolites in hamsters and humans, not lowbush blueberry. |
| popPK | Agarwal_2001 | irrelevant | 0 | 0 | The paper studies bioactive compounds from ginger (Zingiber officinale) for insect and antifungal activity, unrelated to lowbush blueberry pharmacokinetics. |
| PGx | Agarwal_2024 | not_relevant | 0 | 0 | The paper studies a drug formulation (phospholipid complex) and an inhibitor (piperine) to enhance bioavailability, but does not report pharmacogenomic effects (gene variants/genotypes) on PK/PD parameters. |
| popPK | Aguila_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Copaifera duckei oleoresin diterpenes in rats, not for lowbush_blueberry. |
| popPK | Ahmed_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Lorenzo's oil (erucic/oleic acid) for the treatment of adrenoleukodystrophy, not lowbush_blueberry. |
| popPK | Ahn_2022 | irrelevant | 0 | 0 | The paper describes a microfluidic platform for microbial growth and signaling, containing no pharmacokinetic data or information regarding lowbush_blueberry. |
| PGx | Ali_2025 | not_relevant | 0 | 0 | The paper discusses drug delivery and activity for diabetes, not pharmacogenomics or lowbush_blueberry. |
| popPK | Alves-Soares_2022 | irrelevant | 0 | 0 | The paper studies the anti-inflammatory effects of Hyptis crenata essential oil in mice and contains no pharmacokinetic data for lowbush blueberry. |
| popPK | Amakran_2024 | irrelevant | 0 | 0 | The study focuses on the chemical composition and in-vitro biological activities of Thymus capitatus essential oil, not the pharmacokinetics of lowbush blueberry. |
| popPK | Amalfitano_2026 | irrelevant | 0 | 0 | The study measures the anesthetic-sparing effect of cannabidiol (reduction in sevoflurane MAC) and does not report pharmacokinetic disposition parameters (CL, V, etc.) for lowbush blueberry, which is not even the subject drug. |
| popPK | Aminzare_2022 | irrelevant | 0 | 0 | The paper investigates the effect of Ziziphora tenuior essential oil on beef sausage quality and contains no pharmacokinetic data for lowbush blueberry. |
| popPK | Arslan_2021 | irrelevant | 0 | 0 | The paper studies the cytotoxic effects of Salvia syriaca essential oil, not the pharmacokinetics of lowbush_blueberry. |
| PGx | Asberg_2003 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions between cyclosporin and lipid-lowering drugs, not pharmacogenomic effects on lowbush_blueberry. |
| PGx | Asgarshamsi_2023 | not_relevant | 0 | 0 | The paper focuses on the theoretical metabolic prediction of Oleocanthal (an olive oil component), not a pharmacogenomic effect on a lowbush blueberry parameter. |
| popPK | Auxtero_2021 | irrelevant | 0 | 0 | The paper is a review of herbal-drug interactions and does not contain pharmacokinetic parameters for lowbush_blueberry. |
| popPK | Avila-Prado_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Vitamin A, not lowbush_blueberry. |
| popPK | Azmanis_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of posaconazole in falcons, not lowbush_blueberry. |
| popPK | Bagherifar_2019 | irrelevant | 0 | 0 | The paper studies the essential oil composition and antioxidant properties of the plant Ferulago angulata, not the pharmacokinetics of lowbush blueberry. |
| popPK | Bai_2023 | irrelevant | 0 | 0 | The study evaluates the herbicidal activity of garlic essential oil on barnyard grass and rice, containing no pharmacokinetic data for lowbush blueberry. |
| popPK | Balakumar_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rosuvastatin calcium, not lowbush_blueberry. |
| popPK | Baldin_2018 | irrelevant | 0 | 0 | The study focuses on rumen fatty acid biohydrogenation kinetics in cattle, not the pharmacokinetics of lowbush blueberry. |
| popPK | Barrett_2003 | irrelevant | 0 | 0 | The paper is a review of lipoprotein metabolism and nutritional interventions; it does not study the drug lowbush_blueberry or report its pharmacokinetic parameters. |
| popPK | Barthelmebs_1993 | irrelevant | 0 | 0 | The paper studies the renal vascular effects of cyclosporine A in rats and contains no pharmacokinetic data for lowbush blueberry. |
| popPK | Bastos_2010 | irrelevant | 0 | 0 | The study investigates the cardiovascular effects of citronellol in rats and does not report pharmacokinetic parameters for lowbush_blueberry. |
| popPK | Bates_1975 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of griseofulvin in rats, not lowbush_blueberry. |
| popPK | Belury_2021 | irrelevant | 0 | 0 | The paper is a clinical study on fatty acid markers in breast cancer patients and does not involve the drug lowbush_blueberry or any pharmacokinetic modeling. |
| popPK | Berntssen_2020 | irrelevant | 0 | 0 | The study focuses on the toxicokinetics of the pesticide pirimiphos-methyl in Atlantic salmon, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Bertschinger_2004 | irrelevant | 0 | 0 | The paper describes an in vitro method for directed evolution of proteins and has no content related to lowbush_blueberry pharmacokinetics. |
| PGx | Boronat_2019 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on tyrosol bioconversion to hydroxytyrosol and cardiovascular endpoints, but does not involve the drug lowbush_blueberry. |
| popPK | Bouhouch_2014 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of iodine, not the subject drug lowbush_blueberry. |
| popPK | Boulais_2018 | irrelevant | 0 | 0 | The paper is a toxicity study on Eastern oysters exposed to oil-contaminated sediment and does not involve the drug lowbush_blueberry or any pharmacokinetic parameters. |
| popPK | Bradford_2017 | irrelevant | 0 | 0 | The paper is a microbiology study on oil sands reclamation and contains no pharmacokinetic data for lowbush_blueberry. |
| popPK | Braga_2026 | irrelevant | 0 | 0 | The paper studies the anthelmintic activity of Ocimum micranthum essential oil against Haemonchus contortus, not the pharmacokinetics of lowbush_blueberry. |
| PGx | Bray_2001 | not_relevant | 0 | 0 | The study investigates the mechanism of retinol's potentiation of acetaminophen hepatotoxicity in mice, but does not report a pharmacogenomic effect (gene variant/genotype/phenotype) on a PK/PD parameter for lowbush_blueberry. |
| PGx | Brayboy_2018 | not_relevant | 0 | 0 | The paper investigates hormonal modulation of drug transporter expression in mouse ovaries, not pharmacogenomic effects on the PK/PD of lowbush blueberry. |
| popPK | Brosnan_2007 | irrelevant | 0 | 0 | The paper studies the anesthetic properties of ammonia and contains no pharmacokinetic data for lowbush_blueberry. |
| popPK | Brstilo_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cannabidiol (CBD) in children, not lowbush_blueberry. |
| popPK | Brynildsen_2016 | irrelevant | 0 | 0 | The paper studies nicotine pharmacodynamics and dependence in rats, and does not report any pharmacokinetic parameters for lowbush_blueberry. |
| popPK | Bråtveit_2009 | irrelevant | 0 | 0 | The paper is an occupational hygiene study modeling oil mist/vapor concentrations in drilling environments and does not involve the drug lowbush_blueberry or pharmacokinetics. |
| PGx | Buijs_2023 | not_relevant | 0 | 0 | The paper studies the effect of CBD oil on tamoxifen pharmacokinetics and does not involve lowbush blueberry. |
| popPK | Burstyn_2008 | irrelevant | 0 | 0 | The paper concerns sulfur dioxide (SO2) air pollution exposure modeling, not the pharmacokinetics of lowbush blueberry. |
| PGx | Buttet_2016 | not_relevant | 0 | 0 | The paper discusses metabolic syndrome and lipid sensing in mice, not the pharmacogenomics of lowbush_blueberry. |
| popPK | Caboni_2013 | irrelevant | 0 | 0 | no_text gate: only 98 chars of text extracted (&lt; 400) |
| popPK | Caboni_2015 | irrelevant | 0 | 0 | The paper investigates the nematicidal activity of parsley furanocoumarins and does not contain any pharmacokinetic data for lowbush_blueberry. |
| popPK | Cagno_2017 | irrelevant | 0 | 0 | The study is an in vitro investigation of the antiviral activity of *Salvia desoleana* essential oil against HSV-2 and does not involve *lowbush_blueberry* or any pharmacokinetic parameters. |
| popPK | Campisi_2016 | irrelevant | 0 | 0 | The paper is an ecotoxicological study on bio-oils, not a pharmacokinetic study of lowbush blueberry. |
| popPK | Carls_2015 | irrelevant | 0 | 0 | The paper focuses on the weathering and bioavailability of oil PAHs in mussels, not the pharmacokinetics of lowbush blueberry. |
| PGx | Castro_2023 | not_relevant | 0 | 0 | The paper reviews medium-chain fatty acids for Alzheimer's disease, not the pharmacokinetics or pharmacodynamics of lowbush_blueberry. |
| PGx | Chaikam_2019 | not_relevant | 0 | 0 | The paper discusses maize breeding technology and has no connection to lowbush blueberry or pharmacogenomics. |
| PGx | Chang_2018 | not_relevant | 0 | 0 | The drug studied is magnolol, not lowbush_blueberry. |
| PGx | Chen_2023 | not_relevant | 0 | 0 | The paper investigates stem cells in guinea pig sclera and contains no information about pharmacogenomics, lowbush_blueberry, or PK/PD parameters. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper focuses on bioremediation of petroleum hydrocarbons in soil, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper focuses on the formulation of curcumin and algal oil emulsions and does not study lowbush_blueberry or report any pharmacokinetic parameters. |
| popPK | Chin_1990 | irrelevant | 0 | 0 | The study examines the effects of testosterone oenanthate on sympathetic neurotransmission in rats, not the pharmacokinetics of lowbush blueberry. |
| PGx | Christensen_2024 | not_relevant | 0 | 0 | The paper studies folate supplementation in mice, not the pharmacokinetics or pharmacodynamics of lowbush blueberry. |
| PGx | Claassen_1995 | not_relevant | 0 | 0 | The paper studies the effect of dietary fatty acids (GLA/EPA) on bone metabolism in rats and contains no mention of lowbush blueberry, pharmacogenetics, or specific pharmacokinetic parameters. |
| popPK | Clementino-Neto_2016 | irrelevant | 0 | 0 | The paper investigates the pharmacological and toxicological effects of Solanum paniculatum (a plant extract), not the pharmacokinetics of the drug lowbush_blueberry. |
| PGx | Cole_2010 | not_relevant | 0 | 0 | This is a review regarding the pharmacological effects of the fatty acid DHA on Alzheimer's disease, and it does not mention or discuss the drug 'lowbush_blueberry' at all. |
| popPK | Croteau_1982 | irrelevant | 0 | 0 | The paper studies the metabolic compartmentation of l-menthone in peppermint leaves, which is unrelated to the pharmacokinetics of the lowbush_blueberry. |
| popPK | Cruz-Hurtado_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the fungicide vinclozolin and its metabolites, not lowbush_blueberry. |
| PGx | Cui_2021 | not_relevant | 0 | 0 | The paper investigates the genetics of seed coat color in sesame, not a pharmacogenomic effect on a PK/PD parameter of the drug lowbush blueberry. |
| popPK | Cui_2023 | irrelevant | 0 | 0 | no_text gate: only 132 chars of text extracted (&lt; 400) |
| PGx | Dagnelie_1994 | not_relevant | 0 | 0 | The study examines the effect of fish oil on cancer cachexia and metabolism in rats, and does not investigate the impact of gene variants on the pharmacokinetics or pharmacodynamics of lowbush_blueberry. |
| popPK | Dai_2016 | irrelevant | 0 | 0 | The paper focuses on environmental health and air pollution (PM2.5) effects on inflammation markers, not pharmacokinetics of lowbush_blueberry. |
| popPK | Davidson_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetics for ropivacaine, not lowbush_blueberry. |
| popPK | Della_2022 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of cannabidiol (CBD) in dogs, not lowbush_blueberry. |
| PGx | Desrosiers_2018 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of artemisinin in Caco-2 cells and does not involve any gene variants, genotypes, or phenotypes. |
| popPK | Devappa_2012 | irrelevant | 0 | 0 | The paper studies the toxicity of Jatropha curcas phorbol esters in aquatic organisms and microorganisms, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Ding_2023 | irrelevant | 0 | 0 | The paper describes a delivery system for the plant essential oil citral to treat fungal diseases and does not contain pharmacokinetic data for lowbush blueberry. |
| popPK | Dobričić_2017 | irrelevant | 0 | 0 | The paper focuses on the anti-inflammatory activity and computer-aided design of glucocorticoids, containing no pharmacokinetic data for lowbush_blueberry. |
| PGx | Dong_2025 | not_relevant | 0 | 0 | The paper studies gene function in soybean, not pharmacogenomics of blueberry. |
| popPK | Dos_2018 | irrelevant | 0 | 0 | The study investigates the antiparasitic activity of Piper tuberculatum essential oil and does not involve the drug lowbush_blueberry or its pharmacokinetics. |
| popPK | Dos_2025 | irrelevant | 0 | 0 | The study investigates Eucalyptus essential oils, not lowbush_blueberry, and focuses on in vitro anticoagulant activity rather than population pharmacokinetic parameters. |
| popPK | Du_2023 | irrelevant | 0 | 0 | The study focuses on the in vitro antioxidant activities of dihydromyricetin derivatives and does not contain any pharmacokinetic parameters for lowbush blueberry. |
| popPK | Dumandan_2022 | irrelevant | 0 | 0 | The study analyzes phytosterols and triterpenoids from Pili (Canarium ovatum) pulp oil for antioxidant and antibacterial properties, unrelated to lowbush blueberry pharmacokinetics. |
| PGx | Duszka_2017 | not_relevant | 0 | 0 | The paper reports the impact of a PPARγ knockout on lipid metabolism in mice but does not concern 'lowbush_blueberry' or any pharmacogenomic effect on the PK/PD of the blueberry itself. |
| popPK | Dyson_2022 | irrelevant | 0 | 0 | The paper is an ecological study on duck nest-site selection and contains no pharmacokinetic data for lowbush_blueberry. |
| popPK | El-Say_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of valsartan, not lowbush_blueberry. |
| PGx | Eppard_1993 | not_relevant | 0 | 0 | The paper studies pharmacokinetics of bovine growth hormone variants in cows, not the pharmacogenomics of lowbush blueberry. |
| PGx | Fallah_2025 | not_relevant | 0 | 0 | The paper studies EGCG's effect on glioblastoma stemness markers, not the pharmacokinetics or pharmacodynamics of lowbush blueberry. |
| popPK | Faria_2024 | irrelevant | 0 | 0 | The paper investigates the nematicidal activity of lemongrass essential oils (citral/geraniol) and contains no pharmacokinetic data for lowbush_blueberry. |
| PGx | Feng_2024 | not_relevant | 0 | 0 | The paper studies the effects of quercetin on lipid accumulation in chicken hepatocytes and does not involve lowbush_blueberry or pharmacogenomic analysis of its PK/PD parameters. |
| popPK | Feng_2025 | irrelevant | 0 | 0 | The paper is a plant pathology study identifying the fungal pathogen causing canker in Idesia polycarpa and testing fungicides, containing no pharmacokinetic data for lowbush blueberry. |
| popPK | Ferreira_2015 | irrelevant | 0 | 0 | The paper is an ecotoxicological study of wastewater effects on soil mesofauna and contains no pharmacokinetic data for lowbush_blueberry. |
| popPK | Fortier_2023 | irrelevant | 0 | 0 | The paper describes an MRI technique for measuring tissue oxygenation in fat phantoms and contains no pharmacokinetic data for lowbush_blueberry. |
| popPK | Fraga_2020 | irrelevant | 0 | 0 | The paper describes the physical and catalytic properties of an immobilized lipase enzyme, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Fujimoto_1988 | irrelevant | 0 | 0 | The paper studies beta-adrenoceptor-mediated vascular relaxation in rats and does not involve the drug lowbush_blueberry or its pharmacokinetics. |
| popPK | Fukushima_2022 | irrelevant | 0 | 0 | The study concerns the pharmacokinetics of soybean oil-based intravenous lipid emulsion and triglycerides, not lowbush_blueberry. |
| popPK | Gabbay_2012 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of omega-3 fatty acids in Tourette's disorder and contains no pharmacokinetic data for lowbush_blueberry. |
| PGx | Galinousky_2020 | not_relevant | 0 | 0 | The paper investigates gene expression and fiber quality in flax plants, which is unrelated to pharmacogenomics or pharmacokinetic/pharmacodynamic parameters of lowbush_blueberry. |
| popPK | Gallagher_2010 | irrelevant | 0 | 0 | The paper investigates quantitative magnetic resonance fat measurements and contains no pharmacokinetic data for lowbush_blueberry. |
| popPK | Galo_1975 | irrelevant | 0 | 0 | The paper describes enzyme kinetics (ATPase activity) in rats and does not report pharmacokinetic parameters for lowbush_blueberry. |
| popPK | Gao_2015 | irrelevant | 0 | 0 | The study investigates the antioxidant and metabolic effects of a combination of vitamin C, green tea polyphenols, and grape seed extract, not the pharmacokinetics of lowbush blueberry. |
| popPK | García-Caballero_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for GDNF (glial cell line-derived neurotrophic factor) in rabbits, not for lowbush_blueberry. |
| popPK | García_1995 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of atracurium in rats, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Gjesteland_2019 | irrelevant | 0 | 0 | The paper studies the evaporation of benzene from crude oil into seawater, not the pharmacokinetics of lowbush blueberry. |
| popPK | Grandjean_2014 | irrelevant | 0 | 0 | The study investigates the in vitro hepatic uptake of Pitavastatin, which is not the subject drug lowbush_blueberry. |
| popPK | Green_2016 | irrelevant | 0 | 0 | The study analyzes pharmacokinetics of retinol and β-carotene (Vitamin A) in humans, not lowbush_blueberry. |
| popPK | Green_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for β-carotene and retinol, not the subject drug lowbush_blueberry. |
| popPK | Guedes-da-Silva_2016 | irrelevant | 0 | 0 | The paper describes the pharmacological activity of arylimidamides against Trypanosoma cruzi and does not involve lowbush_blueberry or report its pharmacokinetic parameters. |
| popPK | Guo_2014 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of volatile anesthetics (halothane, isoflurane, enflurane, sevoflurane) in rats and does not involve lowbush_blueberry. |
| PGx | Gurjar_2018 | not_relevant | 0 | 0 | The paper investigates the effect of pharmaceutical excipients on P-glycoprotein activity (using digoxin) and does not involve the drug lowbush_blueberry or any pharmacogenomic analysis. |
| popPK | Gutsche_1980 | irrelevant | 0 | 0 | The study focuses on aldosterone and ion transport in rat proximal tubules, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Handwerger_2005 | irrelevant | 0 | 0 | The paper studies the physical structure of nuclear organelles in Xenopus oocytes and does not involve pharmacokinetics or the drug lowbush_blueberry. |
| popPK | Harris_2022 | irrelevant | 0 | 0 | The paper is an environmental study on microparticle contamination in the Salish Sea and does not involve the drug lowbush_blueberry or pharmacokinetic modeling. |
| PGx | Harrison_2024 | not_relevant | 0 | 0 | The paper studies the effect of parenteral nutrition emulsions on CYP3A4 activity in liver organoids and does not involve lowbush_blueberry or pharmacogenomic effects. |
| PGx | Heintz_2020 | not_relevant | 0 | 0 | The paper studies the effect of Cyp2b genotype on diet-induced liver disease and metabolic markers (ALT, AST, weight, triglycerides) in mice, not the pharmacokinetic or pharmacodynamic parameters of lowbush blueberry. |
| PGx | Hilscher_1969 | not_relevant | 0 | 0 | The paper discusses toxicity of fusel oil components on E. coli and does not involve lowbush_blueberry or pharmacogenomics. |
| PGx | Hooker_2023 | not_relevant | 0 | 0 | The paper focuses on soybean seed protein content and gene expression, not pharmacogenomics of lowbush blueberry. |
| PGx | Hooker_2025 | not_relevant | 0 | 0 | The paper analyzes soybean gene expression in different environments, not the pharmacogenomics of lowbush blueberry PK/PD parameters. |
| popPK | Hu_2017 | irrelevant | 0 | 0 | The paper is a review of Patchouli alcohol, not lowbush_blueberry, and contains no pharmacokinetic data for the target drug. |
| popPK | Hua_2020 | irrelevant | 0 | 0 | The paper is a randomized controlled trial on fish oil and exercise for type 2 diabetes, containing no pharmacokinetic data for lowbush_blueberry. |
| popPK | Huang_2021 | irrelevant | 0 | 0 | The paper studies the antifungal activity of Artemisia essential oils against mango pathogens, unrelated to lowbush_blueberry pharmacokinetics. |
| popPK | Hudspith_2014 | irrelevant | 0 | 0 | The paper is a study on peatland fire ecology and charcoal reflectance, not a pharmacokinetic study of lowbush blueberry. |
| popPK | Incardona_2024 | irrelevant | 0 | 0 | The paper studies the toxicology and toxicokinetics of polycyclic aromatic compounds (phenanthrenes) in fish, not the pharmacokinetics of lowbush blueberry. |
| popPK | Jauregizar_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lerisetron in rats, not lowbush_blueberry. |
| popPK | Jelsema_2019 | irrelevant | 0 | 0 | The paper is about spatial statistical modeling of oil spill data and contains no pharmacokinetic information for lowbush_blueberry. |
| popPK | Jenkins_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for piperonyl butoxide (PBO) in mice, not for the target drug lowbush_blueberry. |
| popPK | Jochum_2017 | irrelevant | 0 | 0 | The paper is an ecological study on invertebrate feeding rates and does not involve pharmacokinetics or the drug lowbush blueberry. |
| popPK | Johnston_2017 | irrelevant | 0 | 0 | no_text gate: only 107 chars of text extracted (&lt; 400) |
| popPK | Kang_2016 | irrelevant | 0 | 0 | The paper studies alkylated polycyclic aromatic hydrocarbons, not the drug lowbush_blueberry, and contains no pharmacokinetic parameters. |
| popPK | Karabagias_2024 | irrelevant | 0 | 0 | The paper describes active food packaging films and pork meat preservation, containing no pharmacokinetic data for lowbush_blueberry or any drug. |
| popPK | Kelley_1998 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of Vitamin A in rats, not the drug lowbush_blueberry. |
| PGx | Khan_2017 | not_relevant | 0 | 0 | The paper concerns lipid metabolism in the salmon louse and does not report pharmacogenomic effects on the PK or PD of lowbush blueberry. |
| popPK | Kheawfu_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and mechanism of clove oil (eugenol) in zebrafish and rats, not lowbush_blueberry. |
| popPK | Kim_2015 | irrelevant | 0 | 0 | The paper investigates the biological effects of Chrysanthemum boreale essential oil on keratinocytes and is unrelated to the pharmacokinetics of lowbush_blueberry. |
| PGx | Kim_2018 | not_relevant | 0 | 0 | The paper studies human cystic fibrosis and ivacaftor, not lowbush_blueberry. |
| PGx | Kostrzewski_2017 | not_relevant | 0 | 0 | The paper describes an in vitro model of liver disease and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of lowbush blueberry. |
| PGx | Krakowska_2015 | not_relevant | 0 | 0 | The paper describes the detection of adulterated diesel fuel using gas chromatography and is unrelated to pharmacogenomics or lowbush blueberry. |
| PGx | Krause_1985 | not_relevant | 0 | 0 | The paper studies the pharmacodynamic effects of gemfibrozil on lipoproteins in rats and does not involve lowbush_blueberry or pharmacogenomics. |
| popPK | Kuhathasan_2022 | irrelevant | 0 | 0 | The paper studies the clinical efficacy of cannabis for insomnia, not the pharmacokinetics of lowbush blueberry. |
| PGx | Kutanzi_2020 | not_relevant | 0 | 0 | The paper studies the interaction between Cannabidiol and Methylsulfonylmethane in mice, not the pharmacogenomics of lowbush_blueberry. |
| popPK | Lai_1991 | irrelevant | 0 | 0 | The paper studies triglyceride kinetics in rats and does not involve lowbush_blueberry or its pharmacokinetics. |
| PGx | Lai_2022 | not_relevant | 0 | 0 | The paper studies the effect of nutrients on cancer cells, not a pharmacogenomic effect on the PK/PD of lowbush_blueberry. |
| popPK | Law_1995 | irrelevant | 0 | 0 | The study investigates the toxicity of an oil dispersant on prawn eggs and contains no pharmacokinetic data for lowbush_blueberry. |
| popPK | Li_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of artemisinin derivatives in rats, not lowbush_blueberry. |
| popPK | Li_2013 | irrelevant | 0 | 0 | The study assesses acute toxicity of pesticide surfactants on Daphnia magna and does not involve the drug lowbush_blueberry or pharmacokinetic parameters. |
| popPK | Li_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of exenatide in diabetic rats, not lowbush blueberry. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study investigates the postharvest quality and fungal resistance of red grapes using carvacrol, which is unrelated to the pharmacokinetics of lowbush blueberry. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper studies the antiviral activity of Myrtus communis essential oil in vitro and does not mention lowbush_blueberry or any pharmacokinetic parameters for it. |
| popPK | Liau_2015 | irrelevant | 0 | 0 | The study focuses on oral vaccine delivery systems and the release of a model protein (FITC-ovalbumin) in vitro, with no pharmacokinetic data for lowbush_blueberry. |
| popPK | Lira_2011 | irrelevant | 0 | 0 | The paper studies the toxicity of barium and cadmium in a marine nematode, unrelated to lowbush_blueberry pharmacokinetics. |
| popPK | Liu_2006 | irrelevant | 0 | 0 | The paper is a biophysical study on RF ablation using agar phantoms and is unrelated to the pharmacokinetics of lowbush_blueberry. |
| PGx | Liu_2024 | not_relevant | 0 | 0 | The paper concerns rapeseed breeding and environmental adaptation, not pharmacogenomics or lowbush blueberry. |
| PGx | Liu_2024_2 | not_relevant | 0 | 0 | The paper describes a genetic case report for adrenomyeloneuropathy (ABCD1 mutation) and has no connection to lowbush_blueberry. |
| popPK | Lopez-Teros_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Vitamin A (retinol) derived from Moringa oleifera, not lowbush blueberry. |
| popPK | Lu_2017 | irrelevant | 0 | 0 | The paper describes the engineering of artificial cell structures using polymer microcapsules and bacteria, and contains no pharmacokinetic data or mention of lowbush_blueberry. |
| popPK | Ma_2019 | irrelevant | 0 | 0 | The paper describes the cloning and pharmacological characterization of a tyramine receptor in the diamondback moth (Plutella xylostella), containing no pharmacokinetic data for lowbush_blueberry. |
| popPK | MacLeod_1994 | irrelevant | 0 | 0 | no_text gate: only 110 chars of text extracted (&lt; 400) |
| popPK | Macedo_2015 | irrelevant | 0 | 0 | The paper studies the anthelmintic efficacy of Cymbopogon citratus against Haemonchus contortus in gerbils and contains no pharmacokinetic data for lowbush_blueberry. |
| popPK | Maghsoodi_2025 | irrelevant | 0 | 0 | The paper investigates the antifungal effects of Ferula gummosa essential oil on Botrytis species in strawberries, containing no pharmacokinetic data for lowbush blueberry. |
| PGx | Magige_2017 | not_relevant | 0 | 0 | The paper describes the traditional and commercial use of ostrich products in Tanzania and has no relation to pharmacogenomics or lowbush blueberry. |
| popPK | Manfra_2017 | irrelevant | 0 | 0 | The paper focuses on ecotoxicity and regulatory procedures for oil dispersants, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Mattei_2017 | irrelevant | 0 | 0 | The paper is an epidemiological study on diet quality scores and cardiometabolic risk factors, with no pharmacokinetic data for lowbush_blueberry. |
| popPK | Maughan_1985 | irrelevant | 0 | 0 | The study investigates mineral concentrations in frog muscle and contains no data for lowbush_blueberry. |
| popPK | McClean_2012 | irrelevant | 0 | 0 | The paper focuses on polycyclic aromatic compounds (PACs) and urinary biomarkers in asphalt workers, with no mention of lowbush blueberry or its pharmacokinetics. |
| popPK | Meng_2003 | irrelevant | 0 | 0 | The paper focuses on the preparation of microcapsules containing bovine hemoglobin and does not report pharmacokinetic parameters for lowbush_blueberry. |
| popPK | Meng_2016 | irrelevant | 0 | 0 | The paper evaluates essential oils and DEET for tick repellency and contains no pharmacokinetic data for lowbush blueberry. |
| popPK | Meng_2026 | irrelevant | 0 | 0 | The paper is a materials science study on fabricating pollen-like microparticles from polyvinyl alcohol and does not involve the drug lowbush_blueberry or any pharmacokinetic parameters. |
| PGx | Miettinen_1994 | not_relevant | 0 | 0 | The paper investigates dietary sitostanol effects on cholesterol in humans, not the pharmacokinetics or pharmacodynamics of lowbush_blueberry. |
| popPK | Migotto_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of C6 ceramide in rats, not lowbush blueberry. |
| popPK | Minarikova_2015 | irrelevant | 0 | 0 | The paper describes an MRI spectroscopy method for quantifying choline in breast cancer patients and does not contain any pharmacokinetic data for lowbush blueberry. |
| popPK | Mischley_2026 | irrelevant | 0 | 0 | The paper is a clinical epidemiology study on Parkinson's Disease symptoms and complementary therapy use, containing no pharmacokinetic data for lowbush_blueberry. |
| PGx | Mohan_1991 | not_relevant | 0 | 0 | The paper studies metabolic effects of dietary oils in rats and contains no information regarding lowbush_blueberry or pharmacogenomic effects on its PK/PD parameters. |
| PGx | Mohyeldin_2016 | not_relevant | 0 | 0 | The paper describes the pharmacological activity of a c-Met inhibitor in breast cancer cells and does not involve lowbush blueberry or any pharmacogenomic analysis. |
| popPK | Moldovan_2017 | irrelevant | 0 | 0 | The study is a phytochemical analysis of *Rudbeckia triloba* (chemical composition and antioxidant activity) and does not involve lowbush blueberry or pharmacokinetic modeling. |
| PGx | Mondal_2023 | not_relevant | 0 | 0 | The paper studies lavender oil, not lowbush_blueberry, and focuses on CYP inhibition rather than pharmacogenomic effects. |
| popPK | Morgan_1983 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a fluorescent cholesterol analog (cholesta-5,7,9-trien-3 beta-ol), not lowbush_blueberry. |
| popPK | Morris_2023 | irrelevant | 0 | 0 | The paper is a retrospective clinical review of medicinal cannabis use and does not report any pharmacokinetic parameters for lowbush blueberry. |
| popPK | Mosley_2023 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of THC and CBD in Tourette syndrome and does not report pharmacokinetic parameters for lowbush_blueberry. |
| popPK | Moussallem_2026 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of a propolis-containing formulation for wound healing and contains no pharmacokinetic data for lowbush blueberry. |
| popPK | Murphy_2022 | irrelevant | 0 | 0 | The paper is a dietary intervention study regarding Mediterranean diet adherence and cardiometabolic outcomes, with no pharmacokinetic data for lowbush_blueberry. |
| popPK | Mustafa_2021 | irrelevant | 0 | 0 | The paper describes the physicochemical characterization and fungicidal activity of hexaconazole micelles, containing no pharmacokinetic data for lowbush_blueberry. |
| PGx | Na_2016 | not_relevant | 0 | 0 | The paper studies a mouse model of hepatic steatosis involving the Nr1d1 gene and diet, unrelated to lowbush_blueberry pharmacokinetics or pharmacodynamics. |
| PGx | Nachnani_2024 | not_relevant | 0 | 0 | The paper reviews drug-drug interactions of cannabinoids and does not involve the drug 'lowbush_blueberry' or pharmacogenomic effects on its parameters. |
| popPK | Nalini_1995 | irrelevant | 0 | 0 | The study investigates the neuropharmacological effects of Celastrus oil on rats and does not involve the drug lowbush_blueberry or any pharmacokinetic parameters. |
| PGx | Ndlovu_2024 | not_relevant | 0 | 0 | The paper reports on genetic mapping of grain quality traits in maize, not the pharmacogenomics of lowbush_blueberry. |
| PGx | Niture_2024 | not_relevant | 0 | 0 | The paper studies the toxic effects of ethyltoluenes on liver cells and does not report pharmacogenomic effects on a drug's PK/PD parameters. |
| popPK | Nordborg_2018 | irrelevant | 0 | 0 | The paper investigates the toxicity of petroleum hydrocarbons on coral larvae and contains no pharmacokinetic data for the drug lowbush_blueberry. |
| popPK | Norris_2024 | irrelevant | 0 | 0 | The study investigates the repellency and toxicity of benzaldehydes against mosquitoes, not the pharmacokinetics of lowbush_blueberry. |
| PGx | Nouri_2025 | not_relevant | 0 | 0 | The paper studies liver fibrosis in an HCC model and has no relation to lowbush_blueberry or pharmacogenomics. |
| popPK | Novotny_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of beta-carotene, not lowbush blueberry. |
| popPK | Novotny_2010 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for phylloquinone (Vitamin K) from kale, not for the subject drug lowbush_blueberry. |
| popPK | Ntalli_2011 | irrelevant | 0 | 0 | The paper studies nematicidal activity of plant extracts and contains no pharmacokinetic data for lowbush blueberry. |
| popPK | OKeefe_2015 | irrelevant | 0 | 0 | The paper describes the production of recombinant cyanovirin-N in soybean seeds and is completely unrelated to the pharmacokinetics of lowbush_blueberry. |
| popPK | Ohkawara_2010 | irrelevant | 0 | 0 | The study is a pharmacological investigation of TRPV1 activation by essential oils and contains no pharmacokinetic data for lowbush blueberry. |
| PGx | Oi_1994 | not_relevant | 0 | 0 | The paper discusses hepatocellular carcinoma treatment and contains no information on lowbush_blueberry or pharmacogenomic effects. |
| popPK | Paiva_1984 | irrelevant | 0 | 0 | The study investigates the metabolism of 5-hydroxytryptamine (serotonin) in dog saphenous veins, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Panek_1985 | irrelevant | 0 | 0 | The paper studies sympathetic neuronal function and norepinephrine release in rat tail arteries following dietary lipid changes, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Parikh_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of omega-3 fatty acids (EPA and DHA), not the subject drug lowbush_blueberry. |
| PGx | Park_2023 | not_relevant | 0 | 0 | The study investigates QTLs for seed protein content in soybean, which is unrelated to pharmacogenomics or the PK/PD of lowbush_blueberry. |
| popPK | Park_2025 | irrelevant | 0 | 0 | The study evaluates antimicrobial and antioxidant properties of basil essential oil, not the pharmacokinetics of lowbush blueberry. |
| popPK | Pauluhn_2008 | irrelevant | 0 | 0 | The study focuses on the immunological and inflammatory mechanisms of an asthma model in rats exposed to MDI, containing no pharmacokinetic data for lowbush blueberry. |
| popPK | Pikula_2019 | irrelevant | 0 | 0 | The paper is an aquatic toxicity study of biodiesel on microalgae and does not contain any pharmacokinetic data for lowbush_blueberry. |
| popPK | Pokimica_2026 | irrelevant | 0 | 0 | The study investigates gene-diet interactions and fatty acid profiles in breast cancer survivors, and does not involve the drug lowbush_blueberry or its pharmacokinetics. |
| popPK | Prokofeva_2014 | irrelevant | 0 | 0 | The paper investigates the cytotoxic effects of disulphides on endothelial cells and does not involve lowbush_blueberry or its pharmacokinetics. |
| popPK | Qi_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Shuxiong tablet constituents (e.g., ferulic acid, hydroxysafflor yellow A) in rats, not lowbush_blueberry. |
| popPK | Quarfordt_1973 | irrelevant | 0 | 0 | The study concerns cholesterol and bile acid kinetics, not the pharmacokinetics of lowbush blueberry. |
| popPK | Ravuri_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ketoprofen in dogs, not for lowbush_blueberry. |
| PGx | Ren_2025 | not_relevant | 0 | 0 | The study investigates the neurobiological mechanism of lavender in mice and does not involve lowbush blueberry or pharmacogenomic effects on PK/PD parameters. |
| PGx | Reymond_1988 | not_relevant | 0 | 0 | The paper investigates the effect of lipid vehicles on ciclosporin absorption in rats, not the pharmacogenomic effects on lowbush blueberry. |
| popPK | Roach_2012 | irrelevant | 0 | 0 | The paper studies phorbol esters from Jatropha curcas, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Robert_2020 | irrelevant | 0 | 0 | The paper studies rapeseed lecithin and alpha-linolenic acid in rats, not lowbush_blueberry pharmacokinetics. |
| PGx | Rodolfi_2019 | not_relevant | 0 | 0 | The paper analyzes the chemical profile of hop cones based on growing location, not a pharmacogenomic effect on the PK/PD of a drug. |
| popPK | Rohatagi_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ipriflavone, not lowbush_blueberry. |
| popPK | Rosarior_2021 | irrelevant | 0 | 0 | The paper investigates the antimicrobial and antioxidant properties of clove extract and is unrelated to the pharmacokinetics of lowbush_blueberry. |
| popPK | Rundle_2018 | irrelevant | 0 | 0 | no_text gate: only 114 chars of text extracted (&lt; 400) |
| popPK | Ryan_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of polychlorinated dibenzofurans (PCDFs) and polychlorinated biphenyls (PCBs), not lowbush_blueberry. |
| PGx | Safe_2016 | not_relevant | 0 | 0 | The paper discusses TCDD toxicity in mice, not the pharmacokinetics or pharmacodynamics of lowbush_blueberry. |
| PGx | Samanta_2019 | not_relevant | 0 | 0 | The paper discusses cannabidiol in epilepsy and contains no information regarding lowbush_blueberry. |
| popPK | Santos_2023 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of menthofuran in rodents and contains no pharmacokinetic data for lowbush_blueberry. |
| popPK | Saxena_1989 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of benzyl chloride in rats, not lowbush blueberry. |
| popPK | Scheurlen_1993 | irrelevant | 0 | 0 | The study investigates the effects of fish oil on platelet aggregation in humans and does not report any pharmacokinetic parameters for lowbush_blueberry. |
| popPK | Scott_1995 | irrelevant | 0 | 0 | The paper describes an MRI technique for imaging RF current density in a rat phantom/tissue and does not report pharmacokinetic parameters for lowbush_blueberry. |
| popPK | Serrano-Rodríguez_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabigerol (CBG) in horses, not lowbush_blueberry. |
| popPK | Shah_2010 | irrelevant | 0 | 0 | The paper studies Alstonia scholaris, not lowbush_blueberry, and does not report PK parameters. |
| popPK | Shareef_2014 | irrelevant | 0 | 0 | The paper studies the pharmacological activity of Operculina turpethum, not the pharmacokinetics of lowbush_blueberry. |
| PGx | Shen_2017 | not_relevant | 0 | 0 | The paper discusses recombination rates in cotton genetics and is unrelated to pharmacogenomics or lowbush blueberry. |
| popPK | Sherry_1984 | irrelevant | 0 | 0 | The paper studies the ecological impact of oil and dispersants on fungi in freshwater ponds and contains no pharmacokinetic data for lowbush_blueberry. |
| popPK | Shin_2011 | irrelevant | 0 | 0 | The paper describes a device for subcutaneous infusion and does not contain any pharmacokinetic data for lowbush_blueberry. |
| popPK | Shinto_2024 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of omega-3 PUFAs on white matter lesions and does not report pharmacokinetic parameters for lowbush_blueberry. |
| popPK | Sikorski_2023 | irrelevant | 0 | 0 | The paper is a systematic review of dietary consumption trends in 47 countries and contains no pharmacokinetic data for lowbush blueberry. |
| popPK | Sivakumar_2021 | irrelevant | 0 | 0 | no_text gate: only 103 chars of text extracted (&lt; 400) |
| PGx | Song_2023 | not_relevant | 0 | 0 | The paper studies the effect of dietary cholesterol on steroid biosynthesis in fish, which is unrelated to lowbush_blueberry or pharmacogenomics. |
| popPK | Sousa_2023 | irrelevant | 0 | 0 | The paper reports in-vitro bioactive properties (antioxidant, antimicrobial) of oilseed cake extracts and contains no pharmacokinetic data or mention of lowbush blueberry. |
| popPK | Souza_2016 | irrelevant | 0 | 0 | The paper focuses on the chemical composition and in vitro biological activities of Pereskia aculeata, with no mention of lowbush_blueberry or pharmacokinetic parameters. |
| popPK | Spréa_2024 | irrelevant | 0 | 0 | The study evaluates essential oils from Lamiaceae plants (oregano, rosemary, sage, thyme) for in vitro bioactivities and does not involve lowbush blueberry or pharmacokinetic analysis. |
| popPK | Staats_1991 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of xenobiotics (methylene chloride, chloroform, etc.) in rats, not lowbush blueberry. |
| popPK | Steinsvåg_2006 | irrelevant | 0 | 0 | The paper reports exposure to hydrocarbon contaminants in an occupational setting, not pharmacokinetic parameters for lowbush blueberry. |
| popPK | Stephan_1995 | irrelevant | 0 | 0 | The paper studies the effects of cyclosporine A on renal vascular reactivity in rats and does not report any pharmacokinetic parameters for lowbush_blueberry. |
| popPK | Swigert_2015 | irrelevant | 0 | 0 | The paper is an aquatic toxicity and hazard assessment study of naphthenic acids, not a pharmacokinetic study of lowbush_blueberry. |
| popPK | Sánchez_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabidiol (CBD) in horses, not the subject drug lowbush_blueberry. |
| popPK | Séguin_2022 | irrelevant | 0 | 0 | The study focuses on the toxicokinetics of polycyclic aromatic compounds and metals in mussels, not the pharmacokinetics of lowbush blueberry. |
| popPK | Takano_1990 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| popPK | Tamvapee_2022 | irrelevant | 0 | 0 | The paper investigates the effects of rice bran oil fatty acids on LoVo cells and does not involve lowbush blueberry or pharmacokinetic parameters. |
| popPK | Tan_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vitamin A (retinol) in neonatal rats, not lowbush_blueberry. |
| PGx | Tang_2026 | not_relevant | 0 | 0 | The paper reports on genetic editing in soybean, not a pharmacogenomic effect of a human gene variant on the PK/PD of the compound lowbush_blueberry. |
| popPK | Tavares_2015 | irrelevant | 0 | 0 | The paper studies Cymbopogon citratus (lemongrass) phytochemicals and is not a pharmacokinetic study of lowbush_blueberry. |
| popPK | Tiselius_2017 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on bilge water and provides no pharmacokinetic data for lowbush_blueberry. |
| popPK | Tjalvin_2015 | irrelevant | 0 | 0 | The paper is an epidemiological study on health complaints following a chemical explosion and does not report any pharmacokinetic parameters for lowbush blueberry. |
| popPK | Toyota_2017 | irrelevant | 0 | 0 | The study investigates the toxicity of a chemical dispersant on Daphnia magna, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Tran_2026 | irrelevant | 0 | 0 | The paper is a study protocol regarding almond protein supplementation in humans and does not report pharmacokinetic parameters for lowbush_blueberry. |
| popPK | Turcotte_2011 | irrelevant | 0 | 0 | The study focuses on the toxicity of alkyl-phenanthrenes to medaka fish, not the pharmacokinetics of lowbush blueberry. |
| popPK | Turner_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone undecanoate, not lowbush_blueberry. |
| popPK | Ulep_2019 | irrelevant | 0 | 0 | The paper describes a Loop-mediated isothermal amplification (LAMP) method for bacterial detection and contains no pharmacokinetic data for lowbush_blueberry. |
| popPK | Upadhyay_2019 | irrelevant | 0 | 0 | The paper studies the insecticidal efficacy of Melissa officinalis essential oil, not the pharmacokinetics of lowbush blueberry. |
| popPK | Urasaki_2020 | irrelevant | 0 | 0 | The paper studies the pharmacodynamic effects of cannabidiol (CBD) on cell signaling, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Wan_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Mahuang Decoction components in rats, not lowbush_blueberry. |
| popPK | Wang_2008 | irrelevant | 0 | 0 | The study investigates the antiinflammatory activity of Lindera erythrocarpa, not the pharmacokinetics of lowbush blueberry. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The paper describes the physical chemistry of liquid crystalline droplets and does not involve pharmacokinetics or the drug lowbush_blueberry. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial properties of Janus nanofibers and contains no pharmacokinetic data for lowbush_blueberry. |
| popPK | Watts_2006 | irrelevant | 0 | 0 | The paper is a review on lipoprotein kinetics related to metabolic syndrome and does not study the drug lowbush_blueberry. |
| PGx | Weekes_1986 | not_relevant | 0 | 0 | The paper studies the effects of dietary oil on lipid metabolism and insulin release in rats, with no mention of lowbush_blueberry or any pharmacogenomic effect on a PK/PD parameter. |
| PGx | Wiederkehr_2025 | not_relevant | 0 | 0 | The paper describes a microfluidic device for multiplex PCR and does not report any pharmacokinetic or pharmacodynamic parameters for lowbush_blueberry. |
| popPK | Wiltse_2025 | irrelevant | 0 | 0 | The paper assesses the toxicity and economics of oil and gas produced water, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Won_2006 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of ethanol in rats, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Xu_2021 | irrelevant | 0 | 0 | The paper describes an engineering method for separating medium-chain carboxylic acids from bioreactors and contains no data regarding the drug lowbush_blueberry or any pharmacokinetic parameters. |
| popPK | Xu_2021_2 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of toltrazuril in rabbits, which is a different drug than lowbush_blueberry. |
| PGx | Yang_2018 | not_relevant | 0 | 0 | The paper discusses hepatotoxicity of safrole in humans and does not report a pharmacogenomic effect on the PK/PD of lowbush_blueberry. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper studies the antioxidant properties and chemical composition of citrus essential oils, not the pharmacokinetics of lowbush_blueberry. |
| PGx | Yeo_2025 | not_relevant | 0 | 0 | The paper focuses on citrin deficiency in humans and does not report any pharmacogenomic data regarding lowbush_blueberry. |
| PGx | York_1984 | not_relevant | 0 | 0 | The paper focuses on pharmacogenomic toxicity of 3-methylcholanthrene in mice, not on lowbush_blueberry. |
| popPK | Yoshida_2017 | irrelevant | 0 | 0 | The paper describes a bacterial compartment in Rhodococcus erythropolis and is unrelated to the pharmacokinetics of lowbush blueberry. |
| PGx | Yoshioka_2018 | not_relevant | 0 | 0 | The study investigates hepatoprotective effects of kamebakaurin on acetaminophen toxicity in mice and does not involve lowbush_blueberry or any pharmacogenomic analysis. |
| popPK | You_2005 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of germacrone (a compound from zedoary turmeric oil) in rabbits, not lowbush_blueberry. |
| popPK | You_2008 | irrelevant | 0 | 0 | The paper describes airborne concentrations of volatile organic compounds in rural Canada and has no relation to lowbush blueberry pharmacokinetics. |
| popPK | Yu_2026 | irrelevant | 0 | 0 | The paper investigates olfactory habituation and stress responses in humans, containing no pharmacokinetic data for lowbush blueberry. |
| popPK | Yuan_2010 | irrelevant | 0 | 0 | The study investigates the transdermal delivery of lidocaine, not lowbush_blueberry. |
| PGx | Yuba_1995 | not_relevant | 0 | 0 | The paper analyzes the genetic basis of essential oil biosynthesis in Perilla frutescens, which is unrelated to lowbush blueberry or human pharmacokinetics/pharmacodynamics. |
| PGx | Yörük_2024 | not_relevant | 0 | 0 | The paper studies the antifungal effect of cumin seed oil on a fungus, which is not a pharmacogenomic study of lowbush blueberry. |
| popPK | Załuski_2015 | irrelevant | 0 | 0 | The study analyzes phytochemicals and bioactivity of Eleutherococcus species, not the pharmacokinetics of lowbush_blueberry. |
| popPK | Zhang_1997 | irrelevant | 0 | 0 | The study concerns the pharmacokinetics of hydroxycamptothecin (HCPT) nanoparticles, not lowbush_blueberry. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper analyzes fatal adverse events of drug combinations in a clinical database and does not discuss pharmacogenomic variations. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper describes a phytopathological study on soybean root rot caused by *Colletotrichum sojae* and fungicide sensitivity, containing no pharmacokinetic data for the drug lowbush_blueberry. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper describes the antifungal activity and biochemical characteristics of α-pinene against a fungus, containing no pharmacokinetic data for lowbush_blueberry. |
| popPK | Zheng_2019 | irrelevant | 0 | 0 | The paper studies the antifungal activity of plant essential oils on a fungus, which is unrelated to the pharmacokinetics of lowbush blueberry. |
| popPK | Zhou_2018 | irrelevant | 0 | 0 | The paper studies sesquiterpenoids from Pogostemon cablin, not the pharmacokinetics of lowbush_blueberry. |
| PGx | Zhou_2024 | not_relevant | 0 | 0 | The paper focuses on MAGL genes in upland cotton, not pharmacogenomics in humans. |
| popPK | da_2016 | irrelevant | 0 | 0 | The paper studies the antidiarrheal activity of Croton grewioides extract in mice and does not involve the drug lowbush_blueberry or any pharmacokinetic modeling. |
| PGx | de_2021 | not_relevant | 0 | 0 | The paper concerns casbene synthase in Jatropha curcas and is unrelated to lowbush blueberry pharmacogenomics or PK/PD parameters. |
| popPK | de_2025 | irrelevant | 0 | 0 | The paper is a materials science study on food packaging films derived from beetroot waste and does not involve the pharmacokinetics of lowbush blueberry. |
| popPK | Øverjordet_2018 | irrelevant | 0 | 0 | The study assesses toxicokinetics of crude oil components in Arctic copepods, not the pharmacokinetics of lowbush_blueberry. |
| PGx | Țicolea_2025 | not_relevant | 0 | 0 | The paper characterizes a plant extract (Artemisia alba) and reports no pharmacogenomic effects on lowbush blueberry. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blowbush_blueberry%5D&amp;body=Drug%3A%20lowbush_blueberry%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lowbush_blueberry%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
