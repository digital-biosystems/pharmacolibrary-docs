<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Gambir&quot;}]"></div>

# Gambir

- **generic name:** Gambir
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14298](https://go.drugbank.com/drugs/DB14298) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Gambir">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Huang_2026_reference](drugs/drug_gambir/Gambir_Huang2026_reference.md) | — | 1-compartment (no model) | 0 | Huang Z et al., Automated model selection in population… (2026) | [10.21203/rs.3.rs-10420620/v1](https://doi.org/10.21203/rs.3.rs-10420620/v1) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Richardson_2025_estimated_value](drugs/drug_gambir/Gambir_Richardson2025_estimated_value.md) | — | 1-compartment (no model) | 0 | Richardson S et al., A machine learning approach to populati…, Communications medicine (2025) | [10.1038/s43856-025-01054-8](https://doi.org/10.1038/s43856-025-01054-8) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ expert_model](drugs/drug_gambir/Gambir_Richardson2025_expert_model.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ top_automatic_model](drugs/drug_gambir/Gambir_Richardson2025_top_automatic_model.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Schoemaker_2019_reference](drugs/drug_gambir/Gambir_Schoemaker2019_reference.md) | — | 1-compartment (no model) | 0 | Schoemaker R et al., Performance of the SAEM and FOCEI Algor…, CPT: pharmacometrics & syst… (2019) | [10.1002/psp4.12471](https://doi.org/10.1002/psp4.12471) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Gu_2015_PGE2](drugs/drug_gambir/pd_Gu_2015_PGE2.md) | lipopolysaccharide-induced production of prostaglandin E2 ← gambir · direct sigmoid Emax (Hill) effect | — | Gu J et al., Quantitative modeling of dose-response…, Journal of cheminformatics (2015) | [10.1186/s13321-015-0066-6](https://doi.org/10.1186/s13321-015-0066-6) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Wardana_2023_Cell_viability](drugs/drug_gambir/pd_Wardana_2023_Cell_viability.md) | Cell viability biomarker turnover ← G-NPs | — | Wardana AP et al., Nano Uncaria gambir as Chemopreventive…, International journal of na… (2023) | [10.2147/IJN.S403385](https://doi.org/10.2147/IJN.S403385) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Williams_1984_Hb](drugs/drug_gambir/pd_Williams_1984_Hb.md) | hemoglobin ← gambir · model not identified | — | Williams MH, Vitamin and mineral supplements to athl…, Clinics in sports medicine (1984) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Williams_1984_ergogenic_aids](drugs/drug_gambir/pd_Williams_1984_ergogenic_aids.md) | ergogenic aids ← gambir · model not identified | — | Williams MH, Vitamin and mineral supplements to athl…, Clinics in sports medicine (1984) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Williams_1984_physical_performance](drugs/drug_gambir/pd_Williams_1984_physical_performance.md) | physical performance ← gambir · model not identified | — | Williams MH, Vitamin and mineral supplements to athl…, Clinics in sports medicine (1984) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 14:02 | 4:48 | 0/5/0 | 5/0/0 | 0/0/0 | 1,670/216 | einfracz / qwen3.8-27b | 67 | 5/62 | 67/0 | 0 |

## Coverage

- **PubMed hits:** 1882 matched, 364 returned
- **screened:** 63  ·  **relevant:** 0
- **records:** 5  ·  extracted 0  ·  needs review 0  ·  rejected 5  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_35 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ali_2004.pdf` | Ali NN et al., Beta-adrenoceptor subtype dependence of…, Basic research in cardiology (2004) | pd | 5 | [10.1007/s00395-004-0484-5](https://doi.org/10.1007/s00395-004-0484-5) | [15365729](https://www.ncbi.nlm.nih.gov/pubmed/15365729) | metadata signals extractable PD data (EC50) |
| `Baars_2005.pdf` | Baars JH et al., Concentration-dependent suppression of…, British journal of anaesthe… (2005) | pd | 5 | [10.1093/bja/aei252](https://doi.org/10.1093/bja/aei252) | [16199415](https://www.ncbi.nlm.nih.gov/pubmed/16199415) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Bruhn_2000.pdf` | Bruhn J et al., Approximate entropy as an electroenceph…, Anesthesiology (2000) | pd | 5 | [10.1097/00000542-200003000-00016](https://doi.org/10.1097/00000542-200003000-00016) | [10719951](https://www.ncbi.nlm.nih.gov/pubmed/10719951) | metadata signals extractable PD data (effectcompartment) |
| `Choi_2011.pdf` | Choi BM et al., Temporal linear mode complexity as a su…, British journal of clinical… (2011) | pd | 5 | [10.1111/j.1365-2125.2011.03904.x](https://doi.org/10.1111/j.1365-2125.2011.03904.x) | [21223358](https://www.ncbi.nlm.nih.gov/pubmed/21223358) | metadata signals extractable PD data (sigmoid) |
| `Egan_1996.pdf` | Egan TD et al., Remifentanil versus alfentanil: compara…, Anesthesiology (1996) | pd | 5 | [10.1097/00000542-199604000-00009](https://doi.org/10.1097/00000542-199604000-00009) | [8638836](https://www.ncbi.nlm.nih.gov/pubmed/8638836) | metadata signals extractable PD data (effectcompartment) |
| `Haidar_1997.pdf` | Haidar SH et al., The pharmacokinetics and electroencepha…, Pharmaceutical research (1997) | pd | 5 | [10.1023/a:1012156502624](https://doi.org/10.1023/a:1012156502624) | [9453074](https://www.ncbi.nlm.nih.gov/pubmed/9453074) | metadata signals extractable PD data (sigmoid) |
| `Jones_1990.pdf` | Jones SM et al., Contraction of cardiac myocytes from no…, European journal of pharmac… (1990) | pd | 5 | [10.1016/0014-2999(90)94140-s](https://doi.org/10.1016/0014-2999(90)94140-s) | [1964904](https://www.ncbi.nlm.nih.gov/pubmed/1964904) | metadata signals extractable PD data (EC50) |
| `Jääskeläinen_2003.pdf` | Jääskeläinen SK et al., Sevoflurane is epileptogenic in healthy…, Neurology (2003) | pd | 5 | [10.1212/01.wnl.0000090565.15739.8d](https://doi.org/10.1212/01.wnl.0000090565.15739.8d) | [14581667](https://www.ncbi.nlm.nih.gov/pubmed/14581667) | metadata signals extractable PD data (EC50) |
| `Kroboth_1988.pdf` | Kroboth PD et al., Tolerance to alprazolam after intraveno…, Clinical pharmacology and t… (1988) | pd | 5 | [10.1038/clpt.1988.32](https://doi.org/10.1038/clpt.1988.32) | [3345619](https://www.ncbi.nlm.nih.gov/pubmed/3345619) | metadata signals extractable PD data (EC50) |
| `Modi_1994.pdf` | Modi NB et al., Application of a variable direction hys…, Journal of pharmaceutical s… (1994) | pd | 5 | [10.1002/jps.2600830317](https://doi.org/10.1002/jps.2600830317) | [8207680](https://www.ncbi.nlm.nih.gov/pubmed/8207680) | metadata signals extractable PD data (sigmoid) |
| `Billard_1997.pdf` | Billard V et al., A comparison of spectral edge, delta po…, Clinical pharmacology and t… (1997) | pd | 4 | [10.1016/S0009-9236(97)90181-8](https://doi.org/10.1016/S0009-9236(97)90181-8) | [9024173](https://www.ncbi.nlm.nih.gov/pubmed/9024173) | metadata signals extractable PD data (sigmoid) |
| `Gao_2018.pdf` | Gao Y et al., Toxicity and biochemical action of the…, Pesticide biochemistry and… (2018) | pd | 4 | [10.1016/j.pestbp.2018.02.012](https://doi.org/10.1016/j.pestbp.2018.02.012) | [29933993](https://www.ncbi.nlm.nih.gov/pubmed/29933993) | metadata signals extractable PD data (EC50) |
| `Hansen_1993.pdf` | Hansen M et al., Intercellular calcium signaling induced…, Journal of cell science (1993) | pd | 4 | [10.1242/jcs.106.4.995](https://doi.org/10.1242/jcs.106.4.995) | [8126116](https://www.ncbi.nlm.nih.gov/pubmed/8126116) | metadata signals extractable PD data (EC50) |
| `Harding_1988.pdf` | Harding SE et al., Contractile responses of isolated adult…, Journal of molecular and ce… (1988) | pd | 4 | [10.1016/s0022-2828(88)80121-4](https://doi.org/10.1016/s0022-2828(88)80121-4) | [3172250](https://www.ncbi.nlm.nih.gov/pubmed/3172250) | metadata signals extractable PD data (EC50) |
| `Kakorin_1996.pdf` | Kakorin S et al., Electro-optics of membrane electroporat…, Biophysical chemistry (1996) | pd | 4 | [10.1016/0301-4622(95)00090-9](https://doi.org/10.1016/0301-4622(95)00090-9) | [8679914](https://www.ncbi.nlm.nih.gov/pubmed/8679914) | metadata signals extractable PD data (Emax) |
| `Larsen_2001.pdf` | Larsen R et al., Novel modified Ussing chamber for the s…, Acta physiologica Scandinav… (2001) | pd | 4 | [10.1046/j.1365-201X.2001.00865.x](https://doi.org/10.1046/j.1365-201X.2001.00865.x) | [11683679](https://www.ncbi.nlm.nih.gov/pubmed/11683679) | metadata signals extractable PD data (EC50) |
| `Leppik_1994.pdf` | Leppik RA et al., Role of acidic amino acids in the allos…, Molecular pharmacology (1994) | pd | 4 |  | [8190113](https://www.ncbi.nlm.nih.gov/pubmed/8190113) | metadata signals extractable PD data (IC50) |
| `Liu_2026.pdf` | Liu W et al., Chemical components from Uncaria gambir…, Natural product research (2026) | pd | 4 | [10.1080/14786419.2026.2673228](https://doi.org/10.1080/14786419.2026.2673228) | [42176307](https://www.ncbi.nlm.nih.gov/pubmed/42176307) | metadata signals extractable PD data (IC50) |
| `Mazzei_2019.pdf` | Mazzei L et al., Inhibition Mechanism of Urease by Au(II…, ACS medicinal chemistry let… (2019) | pd | 4 | [10.1021/acsmedchemlett.8b00585](https://doi.org/10.1021/acsmedchemlett.8b00585) | [30996797](https://www.ncbi.nlm.nih.gov/pubmed/30996797) | metadata signals extractable PD data (IC50) |
| `McMahon_1996.pdf` | McMahon AC et al., Contractile dysfunction of isolated ven…, Experimental nephrology (1996) | pd | 4 |  | [8773476](https://www.ncbi.nlm.nih.gov/pubmed/8773476) | metadata signals extractable PD data (EC50) |
| `Moore_1996.pdf` | Moore BM et al., DNA polymerase photoprobe 2-[(4-azidoph…, Biochemistry (1996) | pd | 4 | [10.1021/bi952515m](https://doi.org/10.1021/bi952515m) | [8794744](https://www.ncbi.nlm.nih.gov/pubmed/8794744) | metadata signals extractable PD data (EC50) |
| `Olofsen_1999.pdf` | Olofsen E et al., The dynamic relationship between end-ti…, Anesthesiology (1999) | pd | 4 | [10.1097/00000542-199905000-00019](https://doi.org/10.1097/00000542-199905000-00019) | [10319783](https://www.ncbi.nlm.nih.gov/pubmed/10319783) | metadata signals extractable PD data (effectcompartment) |
| `Pezzi_2017.pdf` | Pezzi TA et al., Patterns and correlates of treatment fa…, Radiotherapy and oncology :… (2017) | pd | 4 | [10.1016/j.radonc.2017.09.018](https://doi.org/10.1016/j.radonc.2017.09.018) | [29054376](https://www.ncbi.nlm.nih.gov/pubmed/29054376) | metadata signals extractable PD data (sigmoid) |
| `Rehberg_1999.pdf` | Rehberg B et al., Comparative pharmacodynamic modeling of…, Anesthesiology (1999) | pd | 4 | [10.1097/00000542-199908000-00013](https://doi.org/10.1097/00000542-199908000-00013) | [10443602](https://www.ncbi.nlm.nih.gov/pubmed/10443602) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Rehberg_2004.pdf` | Rehberg B et al., Monitoring of immobility to noxious sti…, Anesthesiology (2004) | pd | 4 | [10.1097/00000542-200401000-00011](https://doi.org/10.1097/00000542-200401000-00011) | [14695723](https://www.ncbi.nlm.nih.gov/pubmed/14695723) | metadata signals extractable PD data (Pharmacodynamicmodel) |
| `Saeedi_2017.pdf` | Saeedi M et al., In vitro cholinesterase inhibitory acti…, Natural product research (2017) | pd | 4 | [10.1080/14786419.2017.1290620](https://doi.org/10.1080/14786419.2017.1290620) | [28278615](https://www.ncbi.nlm.nih.gov/pubmed/28278615) | metadata signals extractable PD data (IC50) |
| `Shi_2014.pdf` | Shi J et al., Phytotoxicity and accumulation of coppe…, Nanotoxicology (2014) | pd | 4 | [10.3109/17435390.2013.766768](https://doi.org/10.3109/17435390.2013.766768) | [23311584](https://www.ncbi.nlm.nih.gov/pubmed/23311584) | metadata signals extractable PD data (EC50) |
| `Stone_1988.pdf` | Stone DJ et al., Anesthetic action of opiates: correlati…, Anesthesia and analgesia (1988) | pd | 4 |  | [3382040](https://www.ncbi.nlm.nih.gov/pubmed/3382040) | metadata signals extractable PD data (IC50) |
| `Sun_2026.pdf` | Sun S et al., A Fe3+-Phenylalanine Coordinated 3D Net…, ACS applied materials & int… (2026) | pd | 4 | [10.1021/acsami.5c17623](https://doi.org/10.1021/acsami.5c17623) | [41486705](https://www.ncbi.nlm.nih.gov/pubmed/41486705) | metadata signals extractable PD data (EC50) |
| `Tripathi_2021.pdf` | Tripathi S et al., Elucidating the bioremediation mechanis…, Chemosphere (2021) | pd | 4 | [10.1016/j.chemosphere.2021.131196](https://doi.org/10.1016/j.chemosphere.2021.131196) | [34146883](https://www.ncbi.nlm.nih.gov/pubmed/34146883) | metadata signals extractable PD data (IC50) |
| `Xiong_2020.pdf` | Xiong H et al., Fungicidal Effect of Pyraclostrobin aga…, Journal of agricultural and… (2020) | pd | 4 | [10.1021/acs.jafc.0c04908](https://doi.org/10.1021/acs.jafc.0c04908) | [32857513](https://www.ncbi.nlm.nih.gov/pubmed/32857513) | metadata signals extractable PD data (EC50) |
| `Tachikawa_2013.pdf` | Tachikawa M et al., [Multi-disciplinary research approaches…, Brain and nerve = Shinkei k… (2013) | pgx | 8 |  | [23399670](https://www.ncbi.nlm.nih.gov/pubmed/23399670) | metadata signals extractable PGX data (SLC7A5, PK/PD-context) |
| `Al-Mohizea_2015.pdf` | Al-Mohizea AM et al., Pharmacokinetic interaction of Acacia c…, Journal of traditional Chin… (2015) | pgx | 7 | [10.1016/s0254-6272(15)30144-8](https://doi.org/10.1016/s0254-6272(15)30144-8) | [26591691](https://www.ncbi.nlm.nih.gov/pubmed/26591691) | metadata signals extractable PGX data (CYP1A, PK/PD-context) |
| `Kumar_2024.pdf` | Kumar P et al., Harnessing Pharmacogenomics for Persona…, Zhongguo ying yong sheng li… (2024) | pgx | 5 | [10.62958/j.cjap.2024.035](https://doi.org/10.62958/j.cjap.2024.035) | [39647853](https://www.ncbi.nlm.nih.gov/pubmed/39647853) | metadata signals extractable PGX data (CYP2C9) |
| `Xie_2019.pdf` | Xie GL et al., [Effect of opioid-related gene polymorp…, Zhonghua yi xue za zhi (2019) | pgx | 5 | [10.3760/cma.j.issn.0376-2491.2019.47.009](https://doi.org/10.3760/cma.j.issn.0376-2491.2019.47.009) | [31874497](https://www.ncbi.nlm.nih.gov/pubmed/31874497) | metadata signals extractable PGX data (ABCB1) |

<sub>queue written 2026-12-14 14:02 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abdel-Latif_2024 | not_relevant | 0 | 0 | The paper is a roadmap/strategy for a national pharmacogenetics program and does not report specific pharmacokinetic or pharmacodynamic effects of gene variants on gambir. |
| PGx | Abu-Absi_2010 | not_relevant | 0 | 0 | The paper focuses on bioprocess engineering for monoclonal antibodies and does not discuss the pharmacogenomics or pharmacokinetics of gambir. |
| popPK | Acosta-Tovar_2025 | irrelevant | 0 | 0 | The paper is an epidemiological study on infectious disease transmission models and does not report any pharmacokinetic parameters for gambir. |
| popPK | Adeagbo_2026 | irrelevant | 0 | 0 | The paper is a conference summary report for the 2025 Pharmacometrics Africa Conference and does not contain any pharmacokinetic data, studies, or parameters for gambir. |
| popPK | Adekeye_2026 | irrelevant | 0 | 0 | The paper is a developmental biology study on myosin light chain genes in zebrafish and contains no pharmacokinetic data or parameters for gambir. |
| PGx | Afzal_2025 | not_relevant | 0 | 0 | The study investigates lidocaine, not gambir. |
| popPK | Ahmed_2020 | irrelevant | 0 | 0 | The paper studies rosuvastatin nanocarriers and does not contain any data for the drug gambir. |
| popPK | Ait-Oudhia_2017 | irrelevant | 0 | 0 | The paper is a review of systems pharmacology models for antibody-based drugs and does not contain any data for gambir. |
| popPK | Akl_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Atorvastatin Calcium, not gambir. |
| PGx | Al-Mohizea_2015 | not_relevant | 0 | 0 | The paper studies drug-drug interaction with Acacia catechu, not a pharmacogenomic effect on gambir. |
| popPK | Ali_2004 | irrelevant | 0 | 0 | The study investigates beta-adrenoceptor pharmacology in mouse embryonic stem cell-derived cardiomyocytes and does not involve the drug gambir or its pharmacokinetics. |
| PGx | Ali_2024 | not_relevant | 0 | 0 | The paper reviews treatments and formulations for atopic dermatitis and does not mention the drug gambir or any pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Amewu_2021 | irrelevant | 0 | 0 | The paper is a review of heterocyclic anticancer compounds and does not contain any pharmacokinetic data for gambir. |
| popPK | Amirav_1993 | irrelevant | 0 | 0 | The study investigates airway constriction in pigs using methacholine and does not involve the drug gambir or its pharmacokinetics. |
| popPK | Ampong_2018 | irrelevant | 0 | 0 | The paper is a review on depression and pharmacogenetics and does not contain any pharmacokinetic data for gambir. |
| PGx | Ampong_2018 | not_relevant | 0 | 0 | The text discusses pharmacogenomics in general for antidepressants and does not mention gambir or any specific pharmacokinetic/pharmacodynamic parameters for that drug. |
| popPK | Aoun_2025 | irrelevant | 0 | 0 | The paper is a study of equine gait kinetics and shoe configuration, containing no pharmacokinetic data for gambir. |
| popPK | Araikum_1996 | irrelevant | 0 | 0 | The study reports hepatobiliary kinetics of technetium-99m-IDA analogs (diagnostic radiotracers), not pharmacokinetic parameters for the drug gambir. |
| popPK | Augustinsson_2025 | irrelevant | 0 | 0 | The paper is a study on anesthetic depth monitoring (EEG) in pediatric cardiac surgery and does not report pharmacokinetic parameters for the drug gambir. |
| popPK | Baars_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of sevoflurane in humans, not the drug gambir. |
| PGx | Bahmanyar_2022 | not_relevant | 0 | 0 | The paper discusses CAR-NK cell therapy for melanoma and does not mention the drug gambir or pharmacogenomic effects on its PK/PD. |
| popPK | Ballif_2024 | irrelevant | 0 | 0 | The paper presents a compartmental model of ovarian follicle development in mice, not a pharmacokinetic study of the drug gambir. |
| popPK | Barnard_2018 | irrelevant | 0 | 0 | The paper describes an SIR epidemic model on a network and does not involve the drug gambir or any pharmacokinetic parameters. |
| popPK | Bass_2021 | irrelevant | 0 | 0 | The paper describes a statistical method for gene expression analysis and does not contain any pharmacokinetic data for gambir. |
| popPK | Bastiaens_1992 | irrelevant | 0 | 0 | The paper studies lipoamide dehydrogenase from bacteria and contains no data regarding the drug gambir. |
| PGx | Bbosa_2024 | not_relevant | 0 | 0 | The paper discusses SARS-CoV-2 variant genotyping in Uganda and has no connection to gambir or its pharmacokinetic/pharmacodynamic properties. |
| PGx | Bell_2024 | not_relevant | 0 | 0 | The paper reviews Sickle Cell Disease management and nutrition, and does not report pharmacogenomic effects on the PK/PD of gambir. |
| popPK | Billard_1997 | irrelevant | 0 | 0 | no_text gate: only 131 chars of text extracted (&lt; 400) |
| popPK | Bossley_2026 | irrelevant | 0 | 0 | The paper is an ecological study on hellgrammites (insects) and contains no pharmacokinetic data for gambir. |
| popPK | Brown_2023 | irrelevant | 0 | 0 | The paper investigates stair descent gait speed in a real-world setting and contains no pharmacokinetic data for gambir. |
| popPK | Bruhn_2000 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of desflurane (an anesthetic) and does not involve the drug gambir. |
| popPK | Bruhn_2002 | irrelevant | 0 | 0 | The paper focuses on EEG signal processing for volatile anaesthetics and does not involve the drug gambir or report its pharmacokinetic parameters. |
| popPK | Cardoso_2020 | irrelevant | 0 | 0 | The paper is a molecular biology study on calcitonin receptors in mussels and does not involve the drug gambir or any pharmacokinetic parameters. |
| popPK | Chakraborty_2026 | irrelevant | 0 | 0 | The paper studies the transformation and ecotoxicity of the metal-organic framework ZIF-8 in Daphnia magna, not the pharmacokinetics of the drug gambir. |
| popPK | Champion_2018 | irrelevant | 0 | 0 | The paper discusses oceanographic habitat shifts in fish using citizen science data and is completely unrelated to the pharmacokinetics of gambir. |
| popPK | Chandrashekhar_1999 | irrelevant | 0 | 0 | The paper is a study of cardiomyocyte contractile function in rats and does not mention gambir or any pharmacokinetic parameters. |
| popPK | Chen_2003 | irrelevant | 0 | 0 | The study investigates the toxicity of hexavalent chromium on microalgae and does not involve the drug gambir or pharmacokinetic parameters. |
| PGx | Chen_2021 | not_relevant | 0 | 0 | The paper is a review of long non-coding RNAs as drug targets and does not mention gambir or pharmacogenomic effects on its PK/PD. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper reports the isolation and anti-inflammatory activity of phenethoxy derivatives from a fungus, containing no pharmacokinetic data for gambir. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of bone-targeted bortezomib, not gambir. |
| popPK | Choi_2011 | irrelevant | 0 | 0 | no_text gate: only 136 chars of text extracted (&lt; 400) |
| popPK | Choi_2024 | irrelevant | 0 | 0 | The paper describes an ex vivo study on aortic valve repair in porcine roots and does not involve the drug gambir or pharmacokinetics. |
| PGx | Clark_2021 | not_relevant | 0 | 0 | The paper studies the evolutionary genomics of clownfish, not human pharmacogenomics or drug pharmacokinetics. |
| popPK | Cojocaru_2024 | irrelevant | 0 | 0 | The paper is a review of nanoparticle-based drug delivery systems in inhaled therapy and does not report pharmacokinetic parameters for gambir. |
| popPK | Courtney_2020 | irrelevant | 0 | 0 | The paper is a marine biology study regarding coral calcification and ocean oscillations, containing no information on the drug gambir or its pharmacokinetics. |
| PGx | Dajnowicz_2017 | not_relevant | 0 | 0 | The paper discusses the catalytic mechanism of aspartate aminotransferase and PLP cofactor activation via hydrogen bonding networks, not the pharmacogenomics of the drug gambir. |
| popPK | Dalkıran_2026 | irrelevant | 0 | 0 | The paper is a computational chemistry study on molecular representation learning (MoCL-GAT) and does not report pharmacokinetic parameters for gambir. |
| popPK | Deikumah_2015 | irrelevant | 0 | 0 | The paper is an ecological study on the physiological condition of birds and contains no pharmacokinetic data for gambir. |
| popPK | Delaney_2016 | irrelevant | 0 | 0 | The paper reports on running intensities and metabolic power in rugby league players, containing no pharmacokinetic data for gambir or any other drug. |
| PGx | Dhayalan_2021 | not_relevant | 0 | 0 | The paper discusses genetic mutations in the insulin gene related to diabetes pathophysiology, not the pharmacokinetics or pharmacodynamics of the compound gambir. |
| PGx | Dhuli_2023 | not_relevant | 0 | 0 | The paper discusses nutrigenomics and mineral deficiencies, not pharmacogenomics or pharmacokinetics/pharmacodynamics of gambir. |
| popPK | Dobashi_2026 | irrelevant | 0 | 0 | The study investigates meniscal extrusion in runners and does not contain any pharmacokinetic data for gambir. |
| popPK | Dou_2025 | irrelevant | 0 | 0 | The study investigates the correlation between breast cancer ultrasound characteristics and immune-related gene expression (radiogenomics) and does not involve the pharmacokinetics of the drug gambir. |
| popPK | Dumas_2026 | irrelevant | 0 | 0 | The study characterizes the pharmacokinetics of Intravenous Immunoglobulin G (IVIG), not gambir. |
| PGx | Edwards_1993 | not_relevant | 0 | 0 | The paper characterizes an antibody binding to CYP1A2 across various species and does not report any pharmacogenomic effects of gene variants on the pharmacokinetics or pharmacodynamics of the drug gambir. |
| popPK | Egan_1996 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of remifentanil and alfentanil, not gambir. |
| popPK | Einhäuser_2016 | irrelevant | 0 | 0 | The paper investigates eye-tracking and visual attention mechanisms in natural scene viewing, and contains no pharmacokinetic data or mention of the drug gambir. |
| PGx | El_2024 | not_relevant | 0 | 0 | The paper studies marine hydroids and does not mention the drug gambir or human pharmacogenomics. |
| popPK | Eleveld_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remifentanil, not gambir. |
| popPK | Epele_2022 | irrelevant | 0 | 0 | The paper is an ecological study on wetland macroinvertebrate diversity and climate change, unrelated to gambir pharmacokinetics. |
| popPK | Esterio_2007 | irrelevant | 0 | 0 | The paper describes fungicide resistance in a fungal pathogen and contains no pharmacokinetic data for gambir. |
| popPK | Fairchild_2002 | irrelevant | 0 | 0 | The paper studies the environmental fate of the herbicide metribuzin, not the pharmacokinetics of gambir. |
| popPK | Farine_2022 | irrelevant | 0 | 0 | The paper describes statistical methods for animal social network data and contains no pharmacokinetic data for gambir. |
| popPK | Feilke_2016 | irrelevant | 0 | 0 | The paper is a statistical methods study using DCE-MRI data for tumor imaging and does not involve the drug gambir. |
| PGx | Fernández-Acosta_2023 | not_relevant | 0 | 0 | The paper investigates nemorosone's mechanism of ferroptosis and does not mention gambir or pharmacogenomic effects. |
| popPK | Fischell_1986 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasomotion in rabbit aorta using phenylephrine and acetylcholine, with no mention of gambir or pharmacokinetic parameters. |
| PGx | Fitzpatrick_2025 | not_relevant | 0 | 0 | The paper is a review on child psychiatry genetics and does not mention gambir or specific pharmacokinetic/pharmacodynamic effects of gene variants on this drug. |
| popPK | Fredston-Hermann_2020 | irrelevant | 0 | 0 | The paper is an ecological study on marine fish range shifts and contains no pharmacokinetic data or parameters for gambir. |
| popPK | Fujita_2009 | irrelevant | 0 | 0 | The paper studies Imatinib mesylate (STI571) and its effect on Abelson kinase in fibroblast cells, not the pharmacokinetics of gambir. |
| PGx | Fukushima_2014 | not_relevant | 0 | 0 | The paper is a review of computational tools for plant systems biology and does not discuss pharmacogenomics or PK/PD parameters for gambir. |
| popPK | Førde_2024 | irrelevant | 0 | 0 | The paper investigates the toxicity of graphene nanomaterials in zebrafish and cell lines, not the pharmacokinetics of the drug gambir. |
| popPK | Gali_2020 | irrelevant | 0 | 0 | The paper is an in vitro study on the machinability of dental ceramics (zirconia-toughened mica glass), not a pharmacokinetic study of gambir. |
| popPK | Gao_2017 | irrelevant | 0 | 0 | The paper is a hydrological simulation study on watershed management and has no relation to the pharmacokinetics of gambir. |
| popPK | Gao_2018 | irrelevant | 0 | 0 | The paper investigates the antifungal activity of tetramycin on *Colletotrichum scovillei* and contains no data regarding the pharmacokinetics of gambir. |
| PGx | Garcia-Rosa_2021 | not_relevant | 0 | 0 | The paper reviews pharmacogenomics in epilepsy and does not involve the drug gambir. |
| popPK | Ghasemzadeh_2026 | irrelevant | 0 | 0 | The paper discusses laryngeal spatial segmentation in medical imaging and does not contain any pharmacokinetic data or information related to the drug gambir. |
| popPK | Ghayoor_2024 | irrelevant | 0 | 0 | The paper is an editorial about AI in pharmacokinetics and does not contain data for the drug gambir. |
| popPK | Ghayur_2007 | irrelevant | 0 | 0 | The paper reports in-vitro pharmacodynamic data (EC50, muscle contractility) for betel nut extract, not pharmacokinetic disposition parameters for gambir. |
| popPK | Girombelli_2026 | irrelevant | 0 | 0 | The paper is a systematic review regarding EEG patterns during anesthesia with propofol, remifentanil, and ketamine, and does not contain pharmacokinetic data for gambir. |
| PGx | Gomase_2008 | not_relevant | 0 | 0 | The text is a general introduction to oncogenomics and pharmacogenomics in cancer, with no specific data regarding gambir or any specific drug PK/PD parameters. |
| popPK | González-Chávez_2014 | irrelevant | 0 | 0 | The study investigates arsenic localization in mycorrhizal fungi and contains no pharmacokinetic data for the drug gambir. |
| popPK | Gordillo_2026 | irrelevant | 0 | 0 | The paper is an ecological study on desert toad habitat use and contains no pharmacokinetic data for the drug gambir. |
| PGx | Gregornik_2021 | not_relevant | 0 | 0 | The paper is a white paper on pediatric pharmacogenomics and does not report any specific pharmacokinetic or pharmacodynamic effects of gene variants on the drug gambir. |
| popPK | Grey_2006 | irrelevant | 0 | 0 | The paper studies the fluorescence emission properties of polyfluorene copolymers (F8BT), which is unrelated to the pharmacokinetics of the drug gambir. |
| PGx | Greydanus_2026 | not_relevant | 0 | 0 | The paper discusses primary ciliary dyskinesia, a genetic disorder, and does not mention gambir or its pharmacokinetics/pharmacodynamics. |
| popPK | Gu_2015 | irrelevant | 0 | 0 | The paper describes a computational model for dose-response and drug combinations in a pathway network, with no mention of gambir or any pharmacokinetic parameters. |
| popPK | Guleria_2011 | irrelevant | 0 | 0 | The paper reports antioxidant activity and DNA protection assays for Acacia catechu extracts, not pharmacokinetic parameters for gambir. |
| popPK | Guo_2026 | irrelevant | 0 | 0 | The paper is a longitudinal cohort study on lung function in children near the Salton Sea and contains no pharmacokinetic data or parameters for the drug gambir. |
| PGx | Hackett_2024 | not_relevant | 0 | 0 | The paper investigates the structural orientation of the enzyme CYP19A1 in nanodiscs and does not mention the drug gambir or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Haese_2026 | irrelevant | 0 | 0 | The study investigates the biomechanical properties of tricuspid valve chordae tendineae and does not involve the drug gambir or any pharmacokinetic parameters. |
| popPK | Haidar_1997 | irrelevant | 0 | 0 | The study examines the pharmacokinetics of remifentanil and esmolol in rats, not gambir. |
| popPK | Han_2023 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of dexmedetomidine, not gambir. |
| popPK | Handelsman_1988 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of gonadotropin-releasing hormone (GnRH) in sheep and does not involve the drug gambir. |
| popPK | Hansen_1993 | irrelevant | 0 | 0 | The paper studies intercellular calcium signaling in airway epithelial cells and does not involve the drug gambir or pharmacokinetic modeling. |
| popPK | Harding_1988 | irrelevant | 0 | 0 | This is an in-vitro cardiac myocyte contractility study that does not involve the drug gambir or any pharmacokinetic analysis. |
| popPK | Hayes_2022 | irrelevant | 0 | 0 | The paper is a study on visual attention and scene processing, not a pharmacokinetic study of gambir. |
| popPK | He_2023 | irrelevant | 0 | 0 | The paper focuses on a mathematical epidemiological model for epidemic spread in community networks and contains no pharmacokinetic data for gambir. |
| PGx | Hewett_2002 | not_relevant | 0 | 0 | The paper describes the PharmGKB database infrastructure and does not report specific pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of gambir. |
| popPK | Hirai_2002 | irrelevant | 0 | 0 | The paper studies the mechanistic effects of indomethacin on CRTH2 receptors and does not involve the drug gambir or any pharmacokinetic modeling. |
| popPK | Hong_2014 | irrelevant | 0 | 0 | The paper studies a glucokinase disruptor in mice, not the pharmacokinetics of gambir. |
| popPK | Hong_2018 | irrelevant | 0 | 0 | The paper investigates antibacterial and antioxidant properties of tropical plants and does not study the pharmacokinetics of gambir. |
| popPK | Hosoya_2014 | irrelevant | 0 | 0 | no_text gate: only 98 chars of text extracted (&lt; 400) |
| popPK | Howie_2018 | irrelevant | 0 | 0 | The paper is an ecological study on mercury contamination in birds and does not involve the drug gambir or pharmacokinetic modeling. |
| popPK | Hu_2024 | irrelevant | 0 | 0 | The paper describes a deep learning model for predicting cancer drug responses and does not contain any pharmacokinetic data for gambir. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for vatiquinone (PTC743), not gambir. |
| popPK | Huang_1999 | irrelevant | 0 | 0 | The study investigates the mechanism of action of calcitonin gene-related peptide (CGRP) on ventricular myocytes and does not involve the drug gambir or pharmacokinetic analysis. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper describes a computational framework for automated population pharmacokinetic modeling using simulated data and does not report pharmacokinetic parameters for the drug gambir. |
| popPK | Hummell_2023 | irrelevant | 0 | 0 | The paper is an ecological study on white-footed mice habitat selection and has nothing to do with pharmacokinetics of gambir. |
| PGx | Hüls_2025 | not_relevant | 0 | 0 | The study analyzes brain metabolomics in Alzheimer's disease and mentions APOE epsilon 4 status, but it does not involve the drug gambir or report pharmacokinetic/pharmacodynamic parameters for any drug. |
| popPK | Iftikhar_2018 | irrelevant | 0 | 0 | The paper is a study on retinitis pigmentosa progression using microperimetry and does not involve gambir or any pharmacokinetic parameters. |
| popPK | Introna_2026 | irrelevant | 0 | 0 | The paper is a scoping review on target-controlled infusion in the ICU and does not mention or report pharmacokinetic data for the drug gambir. |
| popPK | Javadi_2025 | irrelevant | 0 | 0 | The paper is about MRI image enhancement using adversarial training and contains no pharmacokinetic data for gambir. |
| PGx | Jiang_2026 | not_relevant | 0 | 0 | The text is a review of live-attenuated vaccines against African Swine Fever and does not mention pharmacogenomics or the drug gambir. |
| popPK | Jijón_2017 | irrelevant | 0 | 0 | The paper is a mathematical modeling study on infectious disease prevention (measles) and does not contain any pharmacokinetic data or parameters for gambir. |
| popPK | Jin_2022 | irrelevant | 0 | 0 | The paper discusses neural computations in the primary visual cortex and contains no pharmacokinetic data or mention of the drug gambir. |
| popPK | Jochumsen_2024 | irrelevant | 0 | 0 | The study focuses on [15O]H2O PET perfusion imaging in prostate cancer and does not investigate the pharmacokinetics of the drug gambir. |
| popPK | Johnson_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remifentanil in pigs, not gambir. |
| popPK | Jones_1990 | irrelevant | 0 | 0 | no_text gate: only 121 chars of text extracted (&lt; 400) |
| popPK | Jones_2013 | irrelevant | 0 | 0 | The paper is an MRI imaging study of breast cancer stroma and contains no pharmacokinetic data for the drug gambir. |
| popPK | Juanpere_2013 | irrelevant | 0 | 0 | The paper is a review of radiological diagnosis of mediastinal masses and contains no pharmacokinetic data for gambir. |
| popPK | Jääskeläinen_2003 | irrelevant | 0 | 0 | The paper studies the EEG effects of sevoflurane and propofol in humans and does not involve the drug gambir. |
| popPK | Kakorin_1996 | irrelevant | 0 | 0 | The paper is a biophysical study of lipid bilayer electroporation and contains no pharmacokinetic data for gambir. |
| popPK | Karakitsios_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bedaquiline, not gambir. |
| popPK | Kelso_2000 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of endothelin-1 in rabbit cardiomyocytes and does not involve the drug gambir or pharmacokinetic parameters. |
| popPK | Kembro_2014 | irrelevant | 0 | 0 | The paper discusses a computational model of mitochondrial energetic-redox dynamics and does not involve the drug gambir or any pharmacokinetic parameters. |
| PGx | Kim_2017 | not_relevant | 0 | 0 | The paper studies temperature-induced phenotypic plasticity in sticklebacks and is unrelated to the pharmacology of gambir. |
| popPK | Kim_2018 | irrelevant | 0 | 0 | The paper is an orthodontic study on apical root resorption and does not contain any pharmacokinetic data for gambir. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper is a software architecture evaluation for digital phenotyping and contains no pharmacokinetic data or mention of the drug gambir. |
| popPK | Klesse_2024 | irrelevant | 0 | 0 | The paper is a dendrochronological study of European beech tree growth and climate response, containing no pharmacokinetic data for gambir. |
| popPK | Ko_2026 | irrelevant | 0 | 0 | The study investigates EEG and PPG indices related to sleep restriction and exercise, containing no pharmacokinetic data for gambir or any drug. |
| popPK | Kobayashi_2023 | irrelevant | 0 | 0 | The paper is a dental materials study evaluating the fit of glass-ceramic inlays and contains no pharmacokinetic data for gambir. |
| popPK | Kollepara_2026 | irrelevant | 0 | 0 | The paper is a mathematical epidemiology study on generation intervals in infectious disease networks and does not contain any pharmacokinetic data for the drug gambir. |
| popPK | Konečná_2015 | irrelevant | 0 | 0 | The study investigates the effect of chewing betel nut on salivary cortisol measurement, not the pharmacokinetics of gambir. |
| popPK | Kong_2025 | irrelevant | 0 | 0 | The paper describes a Python PK framework (PKPy) and validates it using simulation studies and a Theophylline dataset, not a study of the drug gambir. |
| PGx | Kotasidis_2014 | not_relevant | 0 | 0 | The paper describes PET image reconstruction techniques for isotope-specific point spread functions and does not involve pharmacogenomics, PK/PD parameters, or the drug gambir. |
| popPK | Kravitz_2024 | irrelevant | 0 | 0 | The paper describes a mathematical epidemiological model for disease spread and contains no pharmacokinetic data for gambir. |
| popPK | Kroboth_1988 | irrelevant | 0 | 0 | The study investigates alprazolam, not gambir. |
| popPK | Kuffler_1975 | irrelevant | 0 | 0 | The paper describes iontophoretic mapping of acetylcholine sensitivity in skeletal muscle and does not involve the drug gambir or pharmacokinetic parameters. |
| popPK | Kuizenga_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of anaesthetic agents (propofol, sevoflurane) in humans and does not involve gambir. |
| popPK | Kumar_2024 | irrelevant | 0 | 0 | The paper is a review on enzymosomes and does not report any pharmacokinetic parameters for gambir. |
| PGx | Kumar_2024_2 | not_relevant | 0 | 0 | The paper discusses general pharmacogenomics for common drugs (statins, anticoagulants) and does not mention the specific drug 'gambir' or any associated PK/PD parameters. |
| PGx | Kumar_2026 | not_relevant | 0 | 0 | The paper is a general review on genetics in gastroenterology and does not mention the drug gambir or any specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | LaRue_2026 | irrelevant | 0 | 0 | The study investigates the biomechanics of the tricuspid valve in porcine hearts and does not involve the pharmacokinetics of gambir. |
| PGx | Labourier_2008 | not_relevant | 0 | 0 | The text is a company profile for Asuragen and contains no information regarding gambir or pharmacogenomic effects on its PK/PD parameters. |
| PGx | Lal_2022 | not_relevant | 0 | 0 | The paper is a general review of nutrigenomics and does not report pharmacogenomic effects on PK/PD parameters for gambir. |
| popPK | Larsen_2001 | irrelevant | 0 | 0 | no_text gate: only 100 chars of text extracted (&lt; 400) |
| popPK | Latta_2017 | irrelevant | 0 | 0 | The paper is an ornithological study on bird population trends in Costa Rican forests and contains no pharmacokinetic data for gambir. |
| PGx | Le_2023 | not_relevant | 0 | 0 | The paper deals with mathematical modeling of multi-strain coinfection dynamics in epidemiology and contains no information regarding pharmacogenomics or gambir. |
| popPK | Lee_2013 | irrelevant | 0 | 0 | The paper is a study on plant ecology and calcareous grasslands, unrelated to pharmacokinetics or the drug gambir. |
| PGx | Lei_2019 | not_relevant | 0 | 0 | The paper investigates the tissue tropism of Group A Streptococcus in mouse models and is unrelated to the pharmacogenomics of gambir. |
| popPK | Leppik_1994 | irrelevant | 0 | 0 | The paper is an in-vitro receptor binding study on gallamine, not a pharmacokinetic study of gambir. |
| popPK | Lewis-Bevan_2025 | irrelevant | 0 | 0 | The paper is a behavioral ecology study on baboon sleep site selection and contains no pharmacokinetic data for gambir. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study investigates total-body perfusion imaging using the tracer [11C]-butanol, not the pharmacokinetics of the drug gambir. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper is a technical guideline for non-clinical pharmacological research of Traditional Chinese Medicine (TCM) formulae and does not report specific pharmacokinetic parameters for the drug gambir. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study focuses on EEG markers of anesthetic state transitions during propofol anesthesia and contains no pharmacokinetic data for gambir. |
| popPK | Li_2026_2 | irrelevant | 0 | 0 | The paper studies radiotherapy setup errors in head-and-neck cancer patients and does not mention gambir or any pharmacokinetic parameters. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for remimazolam, not gambir. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper is a review of mass spectrometry imaging technology and does not contain any pharmacokinetic data for gambir. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper is a review of hepatitis C virus treatments (DAAs) and does not mention gambir or provide any pharmacokinetic data for it. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | This is a review on materials science (nanoreactors) and does not contain any pharmacokinetic data for gambir. |
| popPK | Liu_2026_2 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for riluzole, not gambir. |
| popPK | Liu_2026_3 | irrelevant | 0 | 0 | This is a computational study on AI-based molecule generation (DrugRPG) and contains no pharmacokinetic data or parameters for gambir. |
| popPK | Liu_2026_4 | irrelevant | 0 | 0 | The paper describes the isolation of compounds from *Uncaria gambir* and their in vitro bioactivities (phosphatase inhibition and vasodilation), but does not contain any pharmacokinetic studies or quantitative disposition parameters for the plant or its compounds. |
| PGx | Lu_2020 | not_relevant | 0 | 0 | The paper discusses a prognostic biomarker for pancreatic cancer and does not mention the drug gambir or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Lu_2025 | irrelevant | 0 | 0 | The paper is a review of Large Language Models in drug discovery and contains no pharmacokinetic data for gambir. |
| popPK | Maharaj_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remifentanil, not gambir. |
| popPK | Mansano_2020 | irrelevant | 0 | 0 | The paper investigates the toxicity of pesticides (carbofuran and diuron) to invertebrates and does not involve gambir or its pharmacokinetics. |
| popPK | Marques_2024 | irrelevant | 0 | 0 | The paper is a review of in silico approaches for precision medicine and does not contain any pharmacokinetic data or parameters for gambir. |
| popPK | Marqués_2018 | irrelevant | 0 | 0 | The paper is an ecological study on Scots pine forest productivity and climate change, unrelated to the pharmacokinetics of the drug gambir. |
| popPK | Martonosi_2022 | irrelevant | 0 | 0 | The paper is a case report about a renal abscess in a pediatric patient and does not involve the drug gambir or any pharmacokinetic modeling. |
| popPK | Masuno_2006 | irrelevant | 0 | 0 | The paper studies bastadin-5 analogues and their effect on Ca2+ channels, not the pharmacokinetics of gambir. |
| popPK | Matos_2018 | irrelevant | 0 | 0 | The paper is a glaucoma study investigating optic disc and visual field parameters in humans, containing no pharmacokinetic data for gambir. |
| popPK | Matteo_1992 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of sufentanil in humans and does not involve the drug gambir. |
| popPK | Matthews_2021 | irrelevant | 0 | 0 | The study investigates the reproducibility of ultrasound measurements for abdominal aortic aneurysm diameter and contains no pharmacokinetic data for gambir. |
| popPK | Mazzei_2019 | irrelevant | 0 | 0 | no_text gate: only 90 chars of text extracted (&lt; 400) |
| popPK | McCarthy_2026 | irrelevant | 0 | 0 | The study evaluates pharmacokinetic models for vancomycin, not gambir. |
| popPK | McCoy_2026 | irrelevant | 0 | 0 | The paper is a review on agentic AI in drug development and does not report any pharmacokinetic parameters or data for the drug gambir. |
| popPK | McGowan_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the radiotracer 18F-fluoromisonidazole (FMISO) in lung cancer, not the drug gambir. |
| popPK | McMahon_1996 | irrelevant | 0 | 0 | The paper studies cardiac myocyte contractile function in rats with uremia and does not contain any pharmacokinetic data or mention of gambir. |
| popPK | Meng_2021 | irrelevant | 0 | 0 | The paper is a 3D finite element analysis of endocrown restorative materials and contains no pharmacokinetic data for gambir or any drug. |
| PGx | Mickael_2024 | not_relevant | 0 | 0 | The paper discusses using copy number variation data to predict cancer metastasis origin, which is unrelated to the pharmacokinetics or pharmacodynamics of gambir. |
| popPK | Miklos_2001 | irrelevant | 0 | 0 | The paper is a proteomics review that does not discuss gambir or any pharmacokinetic parameters. |
| popPK | Miller_2013 | irrelevant | 0 | 0 | The paper describes mathematical models for infectious disease spread (SIR models) and contains no pharmacokinetic data for the drug gambir. |
| popPK | Miller_2014 | irrelevant | 0 | 0 | The paper discusses mathematical models for infectious disease spread in networks and does not contain any pharmacokinetic data for gambir. |
| popPK | Miller_2017 | irrelevant | 0 | 0 | The paper is an epidemiological modeling study of HIV transmission dynamics and does not contain pharmacokinetic data for gambir. |
| popPK | Min_2024 | irrelevant | 0 | 0 | The paper is a radiomic study predicting immunotherapy response in NSCLC patients and contains no pharmacokinetic data for gambir. |
| popPK | Mirra_2022 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of propofol in pigs, not the pharmacokinetics of gambir. |
| PGx | Mittal_2025 | not_relevant | 0 | 0 | The paper reviews ontologies in neurodegenerative diseases and does not mention the drug gambir or specific pharmacogenomic effects on PK/PD parameters. |
| PGx | Miyahira_2025 | not_relevant | 0 | 0 | The paper is a conference summary on prostate cancer and contains no data on pharmacogenomics or PK/PD parameters. |
| popPK | Modi_1994 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of alfentanil in rabbits and does not involve gambir. |
| PGx | Mohan_2023 | not_relevant | 0 | 0 | The paper is a review on Vitamin D and PCOS, discussing VDR polymorphisms and metabolic outcomes, but does not mention gambir or its pharmacokinetics/pharmacodynamics. |
| popPK | Moore_1996 | irrelevant | 0 | 0 | The paper describes in vitro biochemistry of a DNA polymerase photoprobe and contains no pharmacokinetic data for gambir. |
| PGx | Moran_2023 | not_relevant | 0 | 0 | The paper studies thermal and hydrological tolerance in trees, not the pharmacogenomics of gambir. |
| popPK | Morelli_2024 | irrelevant | 0 | 0 | The paper describes copper-based complexes for glioblastoma treatment and does not involve the drug gambir or any pharmacokinetic parameters. |
| PGx | Murray_1993 | not_relevant | 0 | 0 | The paper discusses CYP1A2 expression and carcinogen activation, not the pharmacokinetics or pharmacodynamics of gambir. |
| popPK | Muthukrishnan_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for clazakizumab, not gambir. |
| popPK | Nakashima_2026 | irrelevant | 0 | 0 | The study evaluates photon-counting CT reconstruction protocols for carotid artery stents and contains no data on the pharmacokinetics of gambir or any other drug. |
| PGx | Namasivayam_2022 | not_relevant | 0 | 0 | The paper focuses on physicochemical properties of ABC transporter modulators for Alzheimer's disease and does not report pharmacogenomic effects on gambir PK/PD. |
| PGx | Nasir_2021 | not_relevant | 0 | 0 | The paper investigates the role of ABCB1 and TWIST1 in medulloblastoma metastasis and mentions vardenafil as an inhibitor, but it does not study the drug gambir nor report pharmacogenomic effects on the PK/PD of gambir. |
| popPK | Novak_2023 | irrelevant | 0 | 0 | The paper investigates biopsy location in ulcerative colitis and does not contain pharmacokinetic data for gambir. |
| PGx | Nuchtavorn_2020 | not_relevant | 0 | 0 | The paper describes an analytical method for measuring CYP3A4 activity using a paper-based device, not a pharmacogenomic study of a specific drug like gambir. |
| popPK | Oganian_2023 | irrelevant | 0 | 0 | The paper is a neuroscience study on speech perception and MEG signals, containing no pharmacokinetic data for gambir. |
| popPK | Olofsen_1999 | irrelevant | 0 | 0 | The study analyzes the pharmacodynamics of sevoflurane and isoflurane, not the pharmacokinetics of gambir. |
| popPK | Olofsen_2002 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of sevoflurane and remifentanil, not the pharmacokinetics of gambir. |
| popPK | Park_2021 | irrelevant | 0 | 0 | The paper describes the structural basis of citrate synthase enzyme activation and is unrelated to the pharmacokinetics of the drug gambir. |
| popPK | Patmore_1989 | irrelevant | 0 | 0 | The paper studies the effects of calcium antagonists on embryonic chick myocytes and does not involve the drug gambir or its pharmacokinetics. |
| popPK | Pednekar_2024 | irrelevant | 0 | 0 | The paper is a cardiac MRI imaging study and does not involve the drug gambir or pharmacokinetic parameters. |
| popPK | Perkins_2022 | irrelevant | 0 | 0 | The study investigates the spray drift and ecological effects of herbicides (mesotrione and s-metolochlor), not the pharmacokinetics of gambir. |
| popPK | Pezzi_2017 | irrelevant | 0 | 0 | The paper is a radiation oncology study on non-small cell lung cancer and does not involve the drug gambir or pharmacokinetic parameters. |
| popPK | Phan_2026 | irrelevant | 0 | 0 | The study models the pharmacokinetics and dynamics of AZD5582 in macaques, not gambir. |
| popPK | Pirson_2026 | irrelevant | 0 | 0 | The paper focuses on PET tumor segmentation methods in head and neck cancer and contains no pharmacokinetic data for gambir. |
| popPK | Powell_1994 | irrelevant | 0 | 0 | The study investigates cocaine hepatotoxicity in mice and does not involve the drug gambir or its pharmacokinetics. |
| PGx | Priyanka_2025 | not_relevant | 0 | 0 | The text discusses precision therapeutics for Alzheimer's disease in general and does not mention the drug gambir or any specific pharmacogenomic effects on PK/PD parameters. |
| PGx | R_2024 | not_relevant | 0 | 0 | The paper is a review on cystic fibrosis and does not mention the drug gambir. |
| popPK | Rasmeehirun_2026 | irrelevant | 0 | 0 | The paper is a study on hemodynamics and echocardiography after transcatheter tricuspid repair and does not involve the drug gambir or any pharmacokinetic modeling. |
| popPK | Rattana_2014 | irrelevant | 0 | 0 | The paper discusses epidemiological network models and has no content related to the pharmacokinetics of gambir. |
| popPK | Rehberg_1999 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of isoflurane, sevoflurane, and desflurane, not gambir. |
| popPK | Rehberg_2004 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of sevoflurane anesthesia and has no relation to the drug gambir. |
| popPK | Richardson_2018 | irrelevant | 0 | 0 | The paper is a study on big sagebrush seed transfer and climate adaptation, unrelated to the pharmacokinetics of gambir. |
| popPK | Richardson_2025 | irrelevant | 0 | 0 | The paper describes a machine learning framework for popPK automation using datasets for ribociclib, camizestrant, osimertinib, olaparib, and tezepelumab, with no mention or data for the drug gambir. |
| popPK | Saager_2018 | irrelevant | 0 | 0 | The paper investigates proton radiation biology (RBE) in rat spinal cord and does not involve the drug gambir or pharmacokinetic parameters. |
| popPK | Saeedi_2017 | irrelevant | 0 | 0 | The study is an in vitro pharmacological evaluation of cholinesterase inhibitory activity, not a pharmacokinetic study, and does not report disposition parameters for gambir. |
| popPK | Saini_2023 | irrelevant | 0 | 0 | The paper is a review of spanlastic drug delivery systems and does not report pharmacokinetic parameters for gambir. |
| PGx | Sami_2025 | not_relevant | 0 | 0 | The paper is a review on precision medicine for hypertension and does not mention gambir or any pharmacokinetic/pharmacodynamic parameters for it. |
| popPK | Saraei_2025 | irrelevant | 0 | 0 | The paper describes a nanocomposite for wastewater treatment of tetracycline and antibiotic resistance genes; it is not a pharmacokinetic study of the drug gambir. |
| PGx | Saraiva_2020 | not_relevant | 0 | 0 | The paper reviews the genetics of obsessive-compulsive disorder and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of gambir. |
| popPK | Satoh_2000 | irrelevant | 0 | 0 | The study focuses on the contractile phenotype of cardiac myocytes in vitro and does not report pharmacokinetic parameters for the drug gambir. |
| popPK | Sawasdichai_2023 | irrelevant | 0 | 0 | The paper is a protocol for a clinical trial studying antibody responses to mosquito bites and contains no pharmacokinetic data for the drug gambir. |
| popPK | Schneider_2025 | irrelevant | 0 | 0 | The paper studies pharmacokinetics of chemotherapeutic agents (bevacizumab, carboplatin, etc.) in lung cancer, not the drug gambir. |
| popPK | Schoemaker_2019 | irrelevant | 0 | 0 | The paper is a methodological benchmarking study comparing software tools (nlmixr, Monolix, NONMEM) using simulated data and does not report pharmacokinetic parameters for the specific drug gambir. |
| popPK | Scott_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fentanyl and alfentanil, not gambir. |
| popPK | Scott_1991 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of fentanyl and sufentanil, not the pharmacokinetics of gambir. |
| popPK | Scuto_2024 | irrelevant | 0 | 0 | The paper is a review on hormetic nutrition and the gut-brain axis, and does not contain any pharmacokinetic data or parameters for gambir. |
| popPK | Sen_2025 | irrelevant | 0 | 0 | The paper discusses heavy metal removal by biochar adsorbents and contains no information regarding the drug gambir or pharmacokinetics. |
| PGx | Shakil_2023 | not_relevant | 0 | 0 | The paper focuses on in silico drug design and molecular dynamics simulations for a bacterial enzyme inhibitor, not the pharmacogenomics of gambir. |
| popPK | Sharma_2022 | irrelevant | 0 | 0 | The paper is a review on antimicrobial peptides and multidrug resistance, containing no pharmacokinetic data for gambir. |
| popPK | Sherborne_2018 | irrelevant | 0 | 0 | The paper is about mathematical modeling of epidemics on networks and does not contain any pharmacokinetic data or information regarding gambir. |
| popPK | Shi_2014 | irrelevant | 0 | 0 | The paper investigates the phytotoxicity and accumulation of copper oxide nanoparticles in plants, which is unrelated to the pharmacokinetics of gambir. |
| popPK | Shkilev_2019 | irrelevant | 0 | 0 | The paper discusses mathematical modeling of epidemic disease spread (non-Markovian edge-based compartmental modeling) and is unrelated to the pharmacokinetics of the drug gambir. |
| popPK | Silva_2026 | irrelevant | 0 | 0 | The paper is an ecotoxicological study on marine copepods exposed to cigarette butts and does not involve the drug gambir or pharmacokinetic analysis. |
| popPK | Simpson_2015 | irrelevant | 0 | 0 | The paper is a neuroimaging study on whole-brain network modeling and contains no data or parameters related to the pharmacokinetics of gambir. |
| PGx | Singh_2023 | not_relevant | 0 | 0 | The paper is a general review on omics technologies for metabolic disorders and does not mention gambir or specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | Sneyd_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ORG 21465 (a steroid anaesthetic), not gambir. |
| popPK | Solomon_2016 | irrelevant | 0 | 0 | The paper is an imaging study on CT reconstruction algorithms for lesions and contains no pharmacokinetic data or parameters for gambir. |
| popPK | Son_2014 | irrelevant | 0 | 0 | The study investigates the electrophysiological effects of murrayafoline-A in rat myocytes, not the pharmacokinetics of gambir. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The paper is a review of the pharmacokinetics of vancomycin in hematological malignancy patients and contains no data for the drug gambir. |
| PGx | Spanakis_2023 | not_relevant | 0 | 0 | The paper discusses general athletic assessment and genotyping for sports performance, and does not mention the drug gambir or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | Stanski_1984 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of thiopental, not the pharmacokinetics of gambir. |
| popPK | Stanski_1990 | irrelevant | 0 | 0 | The paper is a pharmacokinetic study of thiopental, not gambir. |
| popPK | Stemberger_2026 | irrelevant | 0 | 0 | The study analyzes brain functional connectivity in preterm infants and does not involve the drug gambir or pharmacokinetic parameters. |
| popPK | Stević_2026 | irrelevant | 0 | 0 | The study is about wheat grain yield estimation using multispectral sensors and contains no pharmacokinetic data for gambir. |
| popPK | Stewart_2025 | irrelevant | 0 | 0 | The paper is an ecological study on tick behavior and heat stimuli, unrelated to the pharmacokinetics of gambir. |
| PGx | Stone_1987 | not_relevant | 0 | 0 | The paper is a symposium summary on nonhuman primate genetics and does not discuss the pharmacokinetics or pharmacodynamics of gambir. |
| popPK | Stone_1988 | irrelevant | 0 | 0 | The paper discusses the anesthetic action of opiates and does not mention gambir or provide any pharmacokinetic parameters for it. |
| PGx | Su_2016 | not_relevant | 0 | 0 | The paper discusses severe cutaneous adverse reactions (SCARs) and genetic biomarkers for various drugs, but does not mention gambir or provide any PK/PD data for it. |
| popPK | Sukstanskii_2002 | irrelevant | 0 | 0 | The paper is a theoretical study on magnetic resonance imaging (MRI) signal formation and restricted diffusion, not a pharmacokinetic study of the drug gambir. |
| popPK | Sukstanskii_2003 | irrelevant | 0 | 0 | The paper is a theoretical study on magnetic resonance imaging signal physics and does not involve the drug gambir or pharmacokinetics. |
| popPK | Sumiyoshi_2019 | irrelevant | 0 | 0 | The paper is a review of fMRI in animal models and does not study the pharmacokinetics of gambir. |
| popPK | Sun_2018 | irrelevant | 0 | 0 | The paper is a review on mathematical modeling of cancer drug resistance and does not contain any pharmacokinetic data for gambir. |
| PGx | Sun_2019 | not_relevant | 0 | 0 | This is a methodological paper comparing genetic sampling techniques and contains no specific data on gambir or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | no_text gate: only 141 chars of text extracted (&lt; 400) |
| popPK | Sungpradit_2025 | irrelevant | 0 | 0 | The study investigates the in vitro anthelmintic effects of plant extracts on parasites, not the pharmacokinetics of gambir. |
| popPK | Swerdlow_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of thiopental, not gambir. |
| popPK | Szeto_1994 | irrelevant | 0 | 0 | The study investigates the effects of an opioid agonist on fetal lamb EEG and does not involve the drug gambir or its pharmacokinetics. |
| PGx | Tachikawa_2013 | not_relevant | 0 | 0 | The paper is a review on blood-brain barrier transport systems and does not report any pharmacogenomic effect on a PK or PD parameter for gambir. |
| popPK | Tanović_2010 | irrelevant | 0 | 0 | The paper reports fungicide resistance in a fungus and contains no pharmacokinetic data for gambir. |
| PGx | Tao_2022 | not_relevant | 0 | 0 | The paper investigates a genetic mutation in HGD causing Alkaptonuria (a metabolic disorder), not the pharmacokinetics or pharmacodynamics of the drug gambir. |
| PGx | Tao_2023 | not_relevant | 0 | 0 | The paper identifies diagnostic gene biomarkers for allergic rhinitis and does not involve the drug gambir or any pharmacokinetic/pharmacodynamic pharmacogenomic analysis. |
| popPK | Tavares_2024 | irrelevant | 0 | 0 | The paper is a landscape ecology study on West Nile Virus in chickens and contains no pharmacokinetic data for gambir. |
| popPK | Temkin_2014 | irrelevant | 0 | 0 | The paper is a review of induced pluripotent stem cell technology in aquatic animals and contains no pharmacokinetic data for gambir. |
| popPK | Thomas_2021 | irrelevant | 0 | 0 | The paper investigates stair descent safety and visual properties in adults, containing no pharmacokinetic data for gambir. |
| popPK | Tintori_2013 | irrelevant | 0 | 0 | The paper describes computational drug discovery for HIV-1 gp120 inhibitors and contains no pharmacokinetic data or mention of the drug gambir. |
| PGx | Toader_2024 | not_relevant | 0 | 0 | The paper is a general review on neurodegeneration and does not discuss gambir or specific pharmacogenomic effects on PK/PD parameters. |
| popPK | Tripathi_2021 | irrelevant | 0 | 0 | The paper is about bioremediation of cadmium by microalgae and does not involve the drug gambir or any pharmacokinetic parameters. |
| popPK | Trujillo_2024 | irrelevant | 0 | 0 | The paper is a phytochemical and cytotoxicity study of plant alkaloids in Phaedranassa lehmannii, not a pharmacokinetic study of the drug gambir. |
| popPK | Tuckwell_2014 | irrelevant | 0 | 0 | The paper is a computational study of serotonergic neuron spike generation and does not involve the drug gambir or its pharmacokinetics. |
| popPK | Umpiérrez_2026 | irrelevant | 0 | 0 | The study investigates pharmacokinetic parameters for tacrolimus, not gambir. |
| popPK | Underwood_2018 | irrelevant | 0 | 0 | The study focuses on proton radiation therapy efficacy and relative biological effectiveness (RBE) for lung toxicity, containing no pharmacokinetic data for gambir or any other drug. |
| popPK | Urban_2026 | irrelevant | 0 | 0 | The paper studies cortisol pharmacokinetics, not gambir. |
| PGx | Urquhart-Cronish_2024 | not_relevant | 0 | 0 | The paper discusses evolutionary biology and range expansion models, unrelated to pharmacogenomics or gambir. |
| PGx | Val-Laillet_2015 | not_relevant | 0 | 0 | The paper discusses neuroimaging and neuromodulation for eating disorders and obesity, with no mention of gambir or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | Valenzuela_2026 | irrelevant | 0 | 0 | The paper describes an EEG hyperscanning study of inter-brain synchrony and contains no pharmacokinetic data for gambir. |
| popPK | Van_1969 | irrelevant | 0 | 0 | The paper describes an assay method for neomycin, not a pharmacokinetic study of gambir. |
| popPK | Van_2004 | irrelevant | 0 | 0 | The paper focuses on modeling inter-individual differences in fatigue and performance due to sleep loss, containing no pharmacokinetic data for gambir or any drug. |
| popPK | Van_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for tobramycin, not gambir. |
| popPK | Vanden_2024 | irrelevant | 0 | 0 | The paper is a diffusion MRI study in multiple sclerosis and does not involve the drug gambir or its pharmacokinetics. |
| popPK | Vescovo_1989 | irrelevant | 0 | 0 | The paper investigates cardiac contractility and myosin isoenzymes in rat myocytes, unrelated to the pharmacokinetics of gambir. |
| popPK | Vogel_2002 | irrelevant | 0 | 0 | The paper is a structural and enzymatic study of a phosphodiesterase gene and contains no pharmacokinetic data for gambir. |
| PGx | Volpari_2020 | not_relevant | 0 | 0 | The paper is a conference summary of anticancer therapies and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of gambir. |
| popPK | Wahl_2017 | irrelevant | 0 | 0 | The paper focuses on patient-reported outcome measures in rheumatoid arthritis and contains no pharmacokinetic data for gambir. |
| PGx | Wal_2025 | not_relevant | 0 | 0 | The paper reviews sirtuins in diabetic nephropathy and does not mention gambir or its pharmacokinetics/pharmacodynamics. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper studies the mechanism of action of chrysosplenol-C in rat cardiomyocytes and does not report pharmacokinetic parameters for gambir. |
| PGx | Wang_2023 | not_relevant | 0 | 0 | The paper focuses on the population genetics and environmental adaptation of the tree species Picea koraiensis, not on the pharmacokinetics or pharmacodynamics of gambir or any drug. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper describes a proteomics platform (DecryptE) for dose-response analysis in Jurkat cells and does not report pharmacokinetic parameters for gambir. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is about a molecular representation model (qcGEM) for drug discovery and does not contain any pharmacokinetic data for gambir. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The paper describes the structural mechanism of a monoclonal antibody binding to a receptor and does not contain any pharmacokinetic data for gambir. |
| popPK | Wang_2026_3 | irrelevant | 0 | 0 | The paper is an epidemiological study on congenital heart defects and environmental factors, containing no pharmacokinetic data for gambir. |
| popPK | Wardana_2023 | irrelevant | 0 | 0 | The paper focuses on the physicochemical characterization and anti-cancer efficacy (cytotoxicity/chemoprevention) of gambir nanoparticles, reporting no pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| popPK | Weaving_2019 | irrelevant | 0 | 0 | The paper analyzes locomotor demands and collision frequencies in professional rugby league players and contains no pharmacokinetic data for gambir. |
| popPK | Weber_2025 | irrelevant | 0 | 0 | The paper is an in vitro biomechanical study on dental aligners and contains no pharmacokinetic data for gambir. |
| PGx | Wee_2024 | not_relevant | 0 | 0 | The paper is a review of Primary Ciliary Dyskinesia and does not mention the drug gambir or any pharmacogenomic effects. |
| popPK | Wei_2023 | irrelevant | 0 | 0 | The paper is an ecological study on forest soil characteristics and contains no pharmacokinetic data for gambir. |
| popPK | Weimar_1979 | irrelevant | 0 | 0 | The paper describes a wound healing study in rat corneas using mesodermal growth factor and does not involve the drug gambir or any pharmacokinetic analysis. |
| popPK | Wertis_2026 | irrelevant | 0 | 0 | The paper is an ecological study on forest biomass and climate, containing no pharmacokinetic data for gambir. |
| popPK | Williams_1984 | irrelevant | 0 | 0 | The paper is a review on vitamin and mineral supplements for athletes and does not contain any pharmacokinetic data for gambir. |
| popPK | Williams_2025 | irrelevant | 0 | 0 | The paper is a socio-economic study on women's empowerment and contains no pharmacokinetic data for gambir. |
| popPK | Wong_1992 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological and histological analysis of guinea-pig lung tissue and does not involve the drug gambir or any pharmacokinetic parameters. |
| PGx | Wright_2012 | not_relevant | 0 | 0 | The paper is a review of computational tools for eQTL analysis and does not report specific pharmacokinetic or pharmacodynamic effects of gene variants on the drug gambir. |
| popPK | Wu_2016 | irrelevant | 0 | 0 | The paper describes an in silico computational method for predicting drug mechanisms of action and does not report any pharmacokinetic parameters for gambir. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper describes a virtual screening method and validates compounds against RORγt, with no mention of gambir or its pharmacokinetics. |
| PGx | Wyatt_2012 | not_relevant | 0 | 0 | The paper discusses pharmacogenetics of NSAIDs and contains no information regarding the herb gambir. |
| PGx | Xie_2019 | not_relevant | 0 | 0 | The paper investigates pharmacogenomics of opioids, not gambir. |
| PGx | Xin_2019 | not_relevant | 0 | 0 | The paper is a broad review of trends in herbgenomics and does not report specific pharmacogenomic effects on PK/PD parameters for gambir. |
| popPK | Xiong_2020 | irrelevant | 0 | 0 | The paper studies the fungicidal mechanism and crystal structure of Pyraclostrobin in fungi, not the pharmacokinetics of gambir. |
| PGx | Xu_2023 | not_relevant | 0 | 0 | The paper reports in-silico drug sensitivity for gastric cancer subtypes, not a pharmacogenomic effect on a PK/PD parameter of gambir. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a review of AI and pharmacokinetics for drugs like vancomycin and lacosamide; it does not mention or report pharmacokinetic parameters for the drug gambir. |
| popPK | Xue-Mei_2020 | irrelevant | 0 | 0 | The paper is a textual review of the origin and efficacy of the Tibetan medicine "Shengdeng" and does not contain any pharmacokinetic data or quantitative disposition parameters for gambir. |
| popPK | Yamashita_2026 | irrelevant | 0 | 0 | The paper discusses radiation exposure dosimetry in cardiologists and does not involve the drug gambir or its pharmacokinetics. |
| popPK | Yang_2006 | irrelevant | 0 | 0 | The paper studies the cardiovascular effects of urocortin II in rabbit cardiomyocytes and is unrelated to the pharmacokinetics of gambir. |
| popPK | Yang_2011 | irrelevant | 0 | 0 | The paper describes the cellular mechanism of urocortin 2 on mouse myocytes and contains no pharmacokinetic data or mention of gambir. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The paper investigates breast elastography for diagnosis and contains no pharmacokinetic data for gambir. |
| PGx | Yin_2022 | not_relevant | 0 | 0 | The paper is a review on MRI radiogenomics for breast tumor diagnosis and chemotherapy response prediction, containing no data on pharmacokinetics or pharmacodynamics of gambir. |
| popPK | Yousief_2023 | irrelevant | 0 | 0 | The paper is a finite element analysis study of dental veneers and contains no pharmacokinetic data for gambir. |
| popPK | Yuan_2019 | irrelevant | 0 | 0 | The paper is a phytochemical study on flavonoids from Areca catechu (betel nut) and does not involve the drug gambir or any pharmacokinetic parameters. |
| popPK | Zhang_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Salvia miltiorrhiza (Danshensu) in rabbits, not gambir. |
| popPK | Zhang_2015 | irrelevant | 0 | 0 | The paper is a plant pathology study on the antifungal effects of phenazine-1-carboxamide, containing no pharmacokinetic data for gambir. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper describes a bioinformatics pipeline (FastMix) for immunology and multi-omics data analysis, not a pharmacokinetic study of the drug gambir. |
| PGx | Zhang_2025 | not_relevant | 0 | 0 | The paper is a bibliometric analysis of ALDH2 research in cancer and does not study pharmacogenomic effects on a drug's PK or PD. |
| popPK | Zhao_2020 | irrelevant | 0 | 0 | The paper describes the structural characterization of melatonin as an inhibitor of the enzyme Notum and contains no pharmacokinetic data for gambir. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper concerns phonetics and intonation in Mandarin Chinese and contains no pharmacokinetic data for gambir. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on SDHI fungicides and does not report pharmacokinetic parameters for gambir. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The paper describes a deep learning model for de novo molecular generation and does not contain pharmacokinetic data for the drug gambir. |
| PGx | Zhuang_2025 | not_relevant | 0 | 0 | The paper is a review of CRISPR-based SNP detection technologies and does not report pharmacokinetic or pharmacodynamic effects of genes on the drug gambir. |
| PGx | Ztaou_2019 | not_relevant | 0 | 0 | The paper is a review on the neurobiology of Parkinson's disease and cholinergic interneurons, with no mention of the drug gambir or specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | de_2024 | irrelevant | 0 | 0 | The paper discusses optical instrument characterization and is unrelated to the pharmacokinetics of gambir. |
| PGx | van_2018 | not_relevant | 0 | 0 | The paper is a conference proceedings on tuberculosis research infrastructure and does not report on gambir or specific pharmacokinetic/pharmacodynamic effects of gene variants. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgambir%5D&amp;body=Drug%3A%20gambir%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gambir%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 09:39 UTC</sub>
