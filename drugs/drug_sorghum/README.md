<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Sorghum&quot;}]"></div>

# Sorghum

- **generic name:** Sorghum
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17914](https://go.drugbank.com/drugs/DB17914) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Sorghum">Wikipedia</a></small></p>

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
| 2026-12-15 06:20 | 29:55 | 0/0/0 | 0/0/0 | 0/0/0 | 1,026,030/25,975 | einfracz / qwen3.8-27b | 27 | 12/15 | 27/0 | 0 |

## Coverage

- **PubMed hits:** 278 matched, 171 returned
- **screened:** 27  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_20 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Baderna_2015.pdf` | Baderna D et al., Acute phytotoxicity of seven metals alo…, Environmental research (2015) | pd | 5 | [10.1016/j.envres.2015.03.023](https://doi.org/10.1016/j.envres.2015.03.023) | [25841179](https://www.ncbi.nlm.nih.gov/pubmed/25841179) | metadata signals extractable PD data (IC50) |
| `Lee_1988.pdf` | Lee EH et al., Evaluation of ozone exposure indices in…, Environmental pollution (Ba… (1988) | pd | 5 | [10.1016/0269-7491(88)90024-3](https://doi.org/10.1016/0269-7491(88)90024-3) | [15092540](https://www.ncbi.nlm.nih.gov/pubmed/15092540) | metadata signals extractable PD data (exposure-response) |
| `An_2004.pdf` | An YJ, Soil ecotoxicity assessment using cadmi…, Environmental pollution (Ba… (2004) | pd | 4 | [10.1016/s0269-7491(03)00263-x](https://doi.org/10.1016/s0269-7491(03)00263-x) | [14553991](https://www.ncbi.nlm.nih.gov/pubmed/14553991) | metadata signals extractable PD data (EC50) |
| `An_2007.pdf` | An YJ et al., Decreased toxicity to terrestrial plant…, Environmental toxicology an… (2007) | pd | 4 | [10.1897/06-434r1.1](https://doi.org/10.1897/06-434r1.1) | [17702346](https://www.ncbi.nlm.nih.gov/pubmed/17702346) | metadata signals extractable PD data (EC50) |
| `Babatola_2021.pdf` | Babatola LJ et al., Effect of sieving on nutritional value,…, Journal of food biochemistry (2021) | pd | 4 | [10.1111/jfbc.13339](https://doi.org/10.1111/jfbc.13339) | [32578890](https://www.ncbi.nlm.nih.gov/pubmed/32578890) | metadata signals extractable PD data (IC50) |
| `Bona_2022.pdf` | Bona D et al., Hydrochar and hydrochar co-compost from…, Journal of environmental ma… (2022) | pd | 4 | [10.1016/j.jenvman.2022.114894](https://doi.org/10.1016/j.jenvman.2022.114894) | [35334400](https://www.ncbi.nlm.nih.gov/pubmed/35334400) | metadata signals extractable PD data (EC50) |
| `Castro_2022.pdf` | Castro MS et al., Differential Effects of Atrazine on Chl…, Environmental toxicology an… (2022) | pd | 4 | [10.1002/etc.5339](https://doi.org/10.1002/etc.5339) | [35394657](https://www.ncbi.nlm.nih.gov/pubmed/35394657) | metadata signals extractable PD data (EC50) |
| `Isidori_2005.pdf` | Isidori M et al., Model study on the effect of 15 phenoli…, Journal of agricultural and… (2005) | pd | 4 | [10.1021/jf0511695](https://doi.org/10.1021/jf0511695) | [16218695](https://www.ncbi.nlm.nih.gov/pubmed/16218695) | metadata signals extractable PD data (EC50) |
| `Jiang_2022.pdf` | Jiang Y et al., Pulse electric field assisted process f…, Food chemistry (2022) | pd | 4 | [10.1016/j.foodchem.2022.132304](https://doi.org/10.1016/j.foodchem.2022.132304) | [35168047](https://www.ncbi.nlm.nih.gov/pubmed/35168047) | metadata signals extractable PD data (IC50) |
| `Li_2026.pdf` | Li M et al., Discovery and Structural Basis of Zoled…, Plant, cell & environment (2026) | pd | 4 | [10.1111/pce.70920](https://doi.org/10.1111/pce.70920) | [42775658](https://www.ncbi.nlm.nih.gov/pubmed/42775658) | metadata signals extractable PD data (IC50) |
| `Majid_2022.pdf` | Majid A et al., Generation, characterization and molecu…, Food chemistry (2022) | pd | 4 | [10.1016/j.foodchem.2021.130888](https://doi.org/10.1016/j.foodchem.2021.130888) | [34474286](https://www.ncbi.nlm.nih.gov/pubmed/34474286) | metadata signals extractable PD data (IC50) |
| `Mazewski_2018.pdf` | Mazewski C et al., Comparison of the effect of chemical co…, Food chemistry (2018) | pd | 4 | [10.1016/j.foodchem.2017.09.086](https://doi.org/10.1016/j.foodchem.2017.09.086) | [29037704](https://www.ncbi.nlm.nih.gov/pubmed/29037704) | metadata signals extractable PD data (IC50) |
| `Ofosu_2021.pdf` | Ofosu FK et al., UHPLC-ESI-QTOF-MS/MS characterization,…, Food chemistry (2021) | pd | 4 | [10.1016/j.foodchem.2020.127788](https://doi.org/10.1016/j.foodchem.2020.127788) | [32795862](https://www.ncbi.nlm.nih.gov/pubmed/32795862) | metadata signals extractable PD data (IC50) |
| `Padilla_2008.pdf` | Padilla FC et al., [Polyphenol content and antioxidant act…, Archivos latinoamericanos d… (2008) | pd | 4 |  | [19137995](https://www.ncbi.nlm.nih.gov/pubmed/19137995) | metadata signals extractable PD data (EC50) |
| `Paes_2024.pdf` | Paes LT et al., Phenolic-rich extracts from toasted whi…, Food research international… (2024) | pd | 4 | [10.1016/j.foodres.2023.113739](https://doi.org/10.1016/j.foodres.2023.113739) | [38163694](https://www.ncbi.nlm.nih.gov/pubmed/38163694) | metadata signals extractable PD data (IC50) |
| `Singh_2024.pdf` | Singh PP et al., Assessment of Trachyspermum ammi essent…, Food chemistry (2024) | pd | 4 | [10.1016/j.foodchem.2024.138502](https://doi.org/10.1016/j.foodchem.2024.138502) | [38306909](https://www.ncbi.nlm.nih.gov/pubmed/38306909) | metadata signals extractable PD data (IC50) |
| `Wang_2015.pdf` | Wang D et al., Bioavailability-based estimation of phy…, Environmental science and p… (2015) | pd | 4 | [10.1007/s11356-014-3757-z](https://doi.org/10.1007/s11356-014-3757-z) | [25354440](https://www.ncbi.nlm.nih.gov/pubmed/25354440) | metadata signals extractable PD data (IC50) |
| `Zhang_2026.pdf` | Zhang L et al., Celastrol as a promising botanical anti…, Pest management science (2026) | pd | 4 | [10.1002/ps.71381](https://doi.org/10.1002/ps.71381) | [42875386](https://www.ncbi.nlm.nih.gov/pubmed/42875386) | metadata signals extractable PD data (EC50) |
| `Zhu_2018.pdf` | Zhu H et al., Germination of grass species in soil af…, International journal of ph… (2018) | pd | 4 | [10.1080/15226514.2017.1405376](https://doi.org/10.1080/15226514.2017.1405376) | [29688053](https://www.ncbi.nlm.nih.gov/pubmed/29688053) | metadata signals extractable PD data (EC50) |
| `Zuo_2023.pdf` | Zuo H et al., Nanobody-based magnetic chemiluminescen…, Talanta (2023) | pd | 4 | [10.1016/j.talanta.2023.124388](https://doi.org/10.1016/j.talanta.2023.124388) | [36921368](https://www.ncbi.nlm.nih.gov/pubmed/36921368) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 06:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abera_2025 | irrelevant | 0 | 0 | The paper is an agricultural study analyzing the impact of climate on sorghum crop yields in Ethiopia, not a pharmacokinetic study of a drug. |
| popPK | Agah_2017 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of anti-inflammatory effects of sorghum flavones, not a pharmacokinetic study of sorghum as a drug. |
| popPK | Akhter_1999 | irrelevant | 0 | 0 | The study investigates the effect of dexamethasone on macromolecular efflux induced by sorghum dust extract in hamsters, not the pharmacokinetics of sorghum as a drug. |
| popPK | Akiyama_2001 | irrelevant | 0 | 0 | The study investigates the chemiluminescence and antioxidant properties of cereal constituents (specifically gamma-oryzanol from rice) in vitro, and does not report any pharmacokinetic parameters for sorghum. |
| PGx | Alburaki_2018 | not_relevant | 0 | 0 | The paper studies honey bee health and pesticide exposure in agricultural landscapes, not the pharmacogenomics of sorghum. |
| popPK | An_2004 | irrelevant | 0 | 0 | The paper is an ecotoxicology study assessing cadmium toxicity in sorghum plants, not a pharmacokinetic study of sorghum as a drug. |
| popPK | An_2006 | irrelevant | 0 | 0 | The paper is a plant toxicity study assessing the effects of lead and copper on crop plants, not a pharmacokinetic study of a drug named sorghum. |
| popPK | An_2007 | irrelevant | 0 | 0 | The paper is a plant toxicity study where sorghum is a test organism, not a drug subject for pharmacokinetic analysis. |
| popPK | Ayirezang_2026 | irrelevant | 0 | 0 | The paper is a study on fungal mycelial growth on sorghum substrate, not a pharmacokinetic study of sorghum as a drug. |
| popPK | Babatola_2021 | irrelevant | 0 | 0 | no_text gate: only 136 chars of text extracted (&lt; 400) |
| popPK | Baderna_2015 | irrelevant | 0 | 0 | The study investigates the phytotoxicity of metals in sorghum seeds, not the pharmacokinetics of sorghum as a drug. |
| PGx | Baek_2019 | not_relevant | 0 | 0 | The paper studies plant genetics and herbicide detoxification in sorghum, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Bapurao_1978 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of leucine and vitamin B6 in humans, with sorghum mentioned only as a dietary staple associated with the condition, not as the subject drug. |
| PGx | Bernardino_2021 | not_relevant | 0 | 0 | The paper focuses on sorghum breeding and adaptation to soil conditions, not pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Biju_2026 | irrelevant | 0 | 0 | The paper is a review on bacterial endophytic metabolites and does not contain pharmacokinetic data for the drug sorghum. |
| popPK | Bona_2022 | irrelevant | 0 | 0 | The paper is a soil science study using *Sorghum bicolor* (a plant) as a bioassay subject for phytotoxicity, not a pharmacokinetic study of a drug named sorghum. |
| popPK | Booth_2015 | irrelevant | 0 | 0 | The paper is an ecological epidemiological study examining the association between agricultural crop density (including sorghum) and childhood cancer rates, not a pharmacokinetic study of sorghum as a drug. |
| PGx | Burgarella_2021 | not_relevant | 0 | 0 | The paper discusses the domestication of the crop sorghum (Sorghum bicolor), not the pharmacogenomics of a drug named sorghum. |
| popPK | Camargo_2008 | irrelevant | 0 | 0 | The paper describes the antiviral activity of a peptide isolated from Sorghum bicolor in vitro, not the pharmacokinetics of sorghum as a drug. |
| PGx | Caniato_2014 | not_relevant | 0 | 0 | The paper discusses aluminum tolerance in sorghum, which is a plant physiological trait, not a pharmacokinetic or pharmacodynamic parameter of a drug. |
| PGx | Carvalho_2015 | not_relevant | 0 | 0 | The paper discusses plant genetics and agronomy (sorghum aluminum tolerance), not human pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Castro_2022 | irrelevant | 0 | 0 | The paper studies the toxicity of the herbicide atrazine on algae, with sorghum mentioned only as a crop where the herbicide is used, not as the subject drug for pharmacokinetic analysis. |
| popPK | Cercamondi_2010 | irrelevant | 0 | 0 | The study investigates iron absorption and utilization from a sorghum-based meal, not the pharmacokinetics of sorghum as a drug. |
| popPK | Chang_2021 | irrelevant | 0 | 0 | The paper describes the isolation of polyketides from a fungus contaminating sorghum grain and their cytotoxicity in vitro, containing no pharmacokinetic data for sorghum. |
| PGx | Chen_2017 | not_relevant | 0 | 0 | The paper studies the fructokinase gene family in sugarcane (Saccharum) and its evolution/expression, not the pharmacogenomics of sorghum or any drug. |
| PGx | Chen_2020 | not_relevant | 0 | 0 | The paper studies the pharmacological effects of a herbal remedy in rats and does not report any pharmacogenomic effects on sorghum. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper is a plant pathology study on sorghum crop resilience to head smut using nanoparticles, not a pharmacokinetic study of a drug. |
| popPK | Chipili_2022 | irrelevant | 0 | 0 | The paper is a nutritional study on infant growth where sorghum is used as a placebo food, not a pharmacokinetic study of a drug. |
| PGx | Chopra_2017 | not_relevant | 0 | 0 | The paper investigates genetic associations with thermal stress tolerance in sorghum plants, not pharmacogenomic effects on drug pharmacokinetics or pharmacodynamics. |
| popPK | Dalal_2013 | irrelevant | 0 | 0 | The paper is a soil science study regarding organic carbon turnover and greenhouse gas emissions, not a pharmacokinetic study of the drug sorghum. |
| popPK | Deng_2025 | irrelevant | 0 | 0 | The paper studies fungicide resistance in a fungus (Colletotrichum sublineola) that infects sorghum, not the pharmacokinetics of sorghum as a drug. |
| PGx | Dhiman_2025 | not_relevant | 0 | 0 | The paper studies sorghum grain quality and seed development, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Djanaguiraman_2018 | irrelevant | 0 | 0 | The paper is a plant physiology study on sorghum (Sorghum bicolor) and does not involve the drug sorghum or any pharmacokinetic parameters. |
| PGx | Dong_2021 | not_relevant | 0 | 0 | The paper studies cadmium phytoremediation in sorghum plants, not the pharmacokinetics or pharmacodynamics of a drug in humans. |
| PGx | Dos_2021 | not_relevant | 0 | 0 | The paper studies the nutritional and glycemic effects of sorghum bread genotypes in humans, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Duhatschek_2025 | irrelevant | 0 | 0 | The paper studies forage sorghum as a feed crop (ruminal starch disappearance) and does not involve pharmacokinetics of a drug named sorghum. |
| popPK | Dweikat_2023 | irrelevant | 0 | 0 | The paper is a plant science study on herbicide resistance in sorghum (shattercane) and contains no pharmacokinetic data for a drug named sorghum. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper concerns the toxicology and exposure assessment of copper, not the pharmacokinetics of sorghum. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment of ergot alkaloids in animal feed, not a pharmacokinetic study of the drug sorghum. |
| popPK | EFSA_2025 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment of bromide, not a pharmacokinetic study of sorghum. |
| popPK | Echevarria_1994 | irrelevant | 0 | 0 | The paper investigates the in vitro enzymatic kinetics of phosphoenolpyruvate carboxylase from sorghum leaves, not the pharmacokinetics of sorghum as a drug. |
| PGx | El-Ganainy_2022 | not_relevant | 0 | 0 | The paper studies the effect of nanoparticles on sorghum plants and rat toxicity, not the pharmacogenomics of a drug in humans. |
| popPK | Fan_2009 | irrelevant | 0 | 0 | The study evaluates the antithrombotic and fibrinolytic activities of sorghum vinegar extract, not the pharmacokinetic parameters of sorghum itself. |
| popPK | Feng_2023 | irrelevant | 0 | 0 | The paper is a study on the design and herbicidal activity of novel picolinic acid compounds, where sorghum is only mentioned as a crop for selectivity testing, not as a subject for pharmacokinetic analysis. |
| PGx | Fu_2020 | not_relevant | 0 | 0 | The paper studies gene expression in sorghum plants in response to fungal infection, not the pharmacokinetics or pharmacodynamics of a drug in humans or animals. |
| popPK | Gafni_2025 | irrelevant | 0 | 0 | The paper studies weed control via electrocution and does not report pharmacokinetic parameters for sorghum. |
| popPK | Galyean_1993 | irrelevant | 0 | 0 | The study measures fecal output in lambs using an external marker (ytterbium) and sorghum is only a dietary component, not the subject drug for pharmacokinetic analysis. |
| popPK | Gangneux_2019 | irrelevant | 0 | 0 | no_text gate: only 297 chars of text extracted (&lt; 400) |
| popPK | Gao_1997 | irrelevant | 0 | 0 | The study investigates the mechanism of grain dust-induced tissue injury (neurogenic plasma exudation) and is not a pharmacokinetic study of sorghum as a drug. |
| popPK | Gao_1998 | irrelevant | 0 | 0 | The study investigates the physiological effect of sorghum dust on nasal mucosa permeability (clearance of a tracer), not the pharmacokinetic disposition of sorghum as a drug. |
| popPK | García_2017 | irrelevant | 0 | 0 | The paper is an analytical chemistry and ecotoxicology study on the insecticide bioallethrin, using sorghum (Sorghum bicolor) only as a non-target plant for germination toxicity tests, not as a drug subject for pharmacokinetic analysis. |
| popPK | Goessens_2024 | irrelevant | 0 | 0 | The paper is a systematic review protocol regarding dietary mycotoxin exposure and human health effects, not a pharmacokinetic study of the drug sorghum. |
| popPK | González-Naranjo_2015 | irrelevant | 0 | 0 | The study is an ecotoxicological assessment of pollutant toxicity on the plant *Sorghum bicolor*, not a pharmacokinetic study of a drug named sorghum. |
| PGx | González-Torralva_2024 | not_relevant | 0 | 0 | The paper concerns herbicide resistance in a weed species (Sorghum halepense), not the pharmacogenomics of a drug in humans. |
| popPK | Han_2020 | irrelevant | 0 | 0 | The paper investigates the in-vitro antioxidant and anti-melanogenic properties of Sorghum bicolor extracts, not its pharmacokinetics. |
| popPK | Han_2025 | irrelevant | 0 | 0 | The paper is a review of the pharmacological effects of wedelolactone, not a pharmacokinetic study of sorghum. |
| popPK | Hargrove_2011 | irrelevant | 0 | 0 | The study is an in-vitro enzyme inhibition assay of sorghum bran extracts, not a pharmacokinetic study of sorghum as a drug. |
| PGx | Hilley_2017 | not_relevant | 0 | 0 | The paper reports on the genetic basis of stem length in sorghum, not a pharmacogenomic effect on a PK/PD parameter of a drug. |
| popPK | Homeida_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ivermectin, with sorghum only serving as the source for the food and alcohol used in the co-administration test, not as the subject drug. |
| PGx | Hufnagel_2018 | not_relevant | 0 | 0 | The paper discusses sorghum genetics and aluminum tolerance, not pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Isidori_2005 | irrelevant | 0 | 0 | The study assesses the phytotoxicity of olive mill wastewater constituents on *Sorghum bicolor* seeds, not the pharmacokinetics of a drug named sorghum. |
| popPK | Jiang_2022 | irrelevant | 0 | 0 | The study is an in vitro food science analysis of sorghum peptides, not a pharmacokinetic study of a drug named sorghum. |
| popPK | Jiang_2022_2 | irrelevant | 0 | 0 | The paper investigates the extraction and physicochemical properties of sorghum-derived glutelin, not the pharmacokinetics of sorghum as a drug. |
| PGx | Katamreddy_2025 | not_relevant | 0 | 0 | The paper studies plant physiology and genetics in sorghum, not human pharmacogenomics or drug PK/PD parameters. |
| PGx | Kaur_2026 | not_relevant | 0 | 0 | The paper studies plant physiology and pest resistance in sorghum, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Kausar_2024 | irrelevant | 0 | 0 | The paper is an in silico and in vitro study on curcumin derivatives as insecticides against Helicoverpa armigera, not a pharmacokinetic study of sorghum. |
| PGx | Kawa_2021 | not_relevant | 0 | 0 | The paper studies plant genetics and growth in sorghum, not human pharmacogenomics or drug PK/PD parameters. |
| PGx | Khangura_2020 | not_relevant | 0 | 0 | The paper studies maize genetics and flowering time, not pharmacogenomics or sorghum pharmacokinetics. |
| PGx | Khlestkina_2016 | not_relevant | 0 | 0 | The paper discusses CRISPR/Cas9 genome editing in plant breeding and does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Knoll_2008 | not_relevant | 0 | 0 | The paper discusses marker-assisted selection for cold tolerance in sorghum, which is a plant breeding study, not a pharmacogenomic study of a drug's PK/PD parameters. |
| popPK | Krupa_1989 | irrelevant | 0 | 0 | The paper is a review of the effects of UV-B, CO2, and ozone on vegetation, not a pharmacokinetic study of the drug sorghum. |
| PGx | Kumari_2021 | not_relevant | 0 | 0 | The paper studies plant-pest interactions in sorghum, not human pharmacogenomics or drug PK/PD. |
| PGx | Lasky_2015 | not_relevant | 0 | 0 | The paper studies environmental adaptation in sorghum crops, not pharmacogenomics or drug PK/PD parameters. |
| popPK | Lee_1988 | irrelevant | 0 | 0 | The paper is an agricultural study on ozone exposure indices for crop loss in sorghum, not a pharmacokinetic study. |
| popPK | Lee_2014 | irrelevant | 0 | 0 | The study investigates the bioactive compounds and anti-cold-stress properties of sorghum distillery residue in tilapia, not the pharmacokinetics of sorghum as a drug. |
| PGx | Leiser_2014 | not_relevant | 0 | 0 | The paper studies sorghum crop genetics (aluminum tolerance and yield) and does not involve human pharmacogenomics or drug PK/PD parameters. |
| PGx | Li_2019 | not_relevant | 0 | 0 | The paper studies carbon metabolism and sugar accumulation in sorghum plants, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Li_2019_2 | not_relevant | 0 | 0 | The paper studies sorghum as a plant crop (bioenergy/sugar accumulation), not as a subject receiving a drug, and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a structural biology and herbicide discovery study focusing on zoledronic acid's mechanism of action in plants, not a pharmacokinetic study of sorghum. |
| PGx | Lin_2024 | not_relevant | 0 | 0 | The paper studies cadmium accumulation in sweet sorghum (a plant), not the pharmacokinetics or pharmacodynamics of a drug in humans or animals. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper is a plant pathology study on Pythium aristosporum causing rice seedling blight, with no pharmacokinetic data for the drug sorghum. |
| popPK | Liu_2022_2 | irrelevant | 0 | 0 | The paper is a plant physiology/herbicide study where sorghum is the test organism (plant), not the subject drug, and no pharmacokinetic parameters are reported. |
| PGx | Liu_2026 | not_relevant | 0 | 0 | The paper reviews CRISPR/Cas genome editing for abiotic stress tolerance in sugar crops and does not report pharmacogenomic effects on PK/PD parameters. |
| PGx | Liu_2026_2 | not_relevant | 0 | 0 | The paper focuses on the metabolomics and network pharmacology of bioactive compounds in Baijiu (an alcoholic beverage), not on the pharmacokinetics or pharmacodynamics of the drug sorghum. |
| PGx | Liu_2026_3 | not_relevant | 0 | 0 | The paper discusses plant biology and carotenoid biosynthesis in sorghum, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Liwarska-Bizukojc_2022 | irrelevant | 0 | 0 | The paper is a phytotoxicity study assessing the effects of plastics on plant growth, not a pharmacokinetic study of a drug. |
| popPK | Londjiringa_2026 | irrelevant | 0 | 0 | The paper is a study on fungal spore production and storage stability using sorghum as a substrate, not a pharmacokinetic study of sorghum as a drug. |
| PGx | Lu_2026 | not_relevant | 0 | 0 | The paper discusses sorghum grain biofortification and genetics, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Ma_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and herbicidal activity of HPPD inhibitors, with sorghum used only as a crop safety test subject, not as the subject drug for pharmacokinetic analysis. |
| popPK | Majid_2022 | irrelevant | 0 | 0 | The study investigates the in vitro DPP-4 inhibitory properties of sorghum-derived peptides, not the pharmacokinetics of sorghum as a drug. |
| popPK | Malik_2018 | irrelevant | 0 | 0 | The paper is an acute toxicology study on azo dyes using *Sorghum bicolor* (a plant) as a test organism, not a pharmacokinetic study of a drug named sorghum. |
| popPK | Mao_2018 | irrelevant | 0 | 0 | The paper describes the synthesis and biological evaluation of herbicides against the plant *Sorghum sudanense*, not the pharmacokinetics of a drug named sorghum. |
| popPK | Martins_2019 | irrelevant | 0 | 0 | The paper is a plant toxicology study assessing arsenic effects on sorghum growth, not a pharmacokinetic study of sorghum as a drug. |
| PGx | Maulana_2023 | not_relevant | 0 | 0 | The paper focuses on genomic prediction of agronomic traits in sorghum, not pharmacogenomics or drug PK/PD parameters. |
| popPK | Mazewski_2018 | irrelevant | 0 | 0 | no_text gate: only 208 chars of text extracted (&lt; 400) |
| PGx | Melo_2019 | not_relevant | 0 | 0 | The paper discusses sorghum genetics and aluminum tolerance, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Moon_2012 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of anticomplement activity of sorghum compounds, not a pharmacokinetic study. |
| PGx | Morris_2013 | not_relevant | 0 | 0 | The paper focuses on population genomics and GWAS of agroclimatic traits in sorghum, not pharmacogenomics or drug PK/PD parameters. |
| PGx | Muthamilarasan_2014 | not_relevant | 0 | 0 | The paper describes the development of genetic markers for foxtail millet and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Ofosu_2021 | irrelevant | 0 | 0 | The paper investigates the chemical composition and in-vitro antioxidant/antidiabetic properties of sorghum grains, not the pharmacokinetics of a drug named sorghum. |
| PGx | Ogden_2020 | not_relevant | 0 | 0 | The paper studies drought tolerance in sorghum plants, not the pharmacokinetics or pharmacodynamics of a drug in humans or animals. |
| popPK | Oikonomidis_2024 | irrelevant | 0 | 0 | The paper is an agricultural study on crop phenology and remote sensing, not a pharmacokinetic study of the drug sorghum. |
| popPK | Oleszczuk_2011 | irrelevant | 0 | 0 | The paper is an environmental toxicity study using sorghum as a test plant, not a pharmacokinetic study of sorghum as a drug. |
| popPK | Owumi_2022 | irrelevant | 0 | 0 | The paper investigates the cytotoxic and hepatoprotective effects of sorghum extracts, not the pharmacokinetics of the drug sorghum. |
| popPK | Padilla_2008 | irrelevant | 0 | 0 | The paper analyzes the polyphenol content and antioxidant activity of sorghum seeds in vitro, not the pharmacokinetics of sorghum as a drug. |
| popPK | Paes_2024 | irrelevant | 0 | 0 | no_text gate: only 198 chars of text extracted (&lt; 400) |
| popPK | Pandian_2021 | irrelevant | 0 | 0 | The paper studies herbicide resistance in the plant *Sorghum bicolor*, not the pharmacokinetics of a drug named sorghum. |
| PGx | Parvathaneni_2013 | not_relevant | 0 | 0 | The paper discusses a genetic variant affecting plant morphology (dwarfing) in pearl millet and sorghum, not a pharmacokinetic or pharmacodynamic parameter of a drug. |
| PGx | Parvathaneni_2017 | not_relevant | 0 | 0 | The paper discusses the evolutionary loss of introns in the ABCB1 gene in plants, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Peñuela_2025 | not_relevant | 0 | 0 | The paper investigates recombination patterns and k-mer analysis in plants, not pharmacogenomics or drug PK/PD parameters. |
| PGx | Pignon_2021 | not_relevant | 0 | 0 | The paper investigates the genetic basis of stomatal conductance and water use efficiency in sorghum, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Prom_2003 | irrelevant | 0 | 0 | The paper is a plant pathology study assessing fungicide efficacy against a fungus in sorghum crops, not a pharmacokinetic study of sorghum as a drug. |
| PGx | Qazi_2014 | not_relevant | 0 | 0 | The paper studies drought stress and sugar metabolism in sorghum plants, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Rajabi_2024 | not_relevant | 0 | 0 | The paper studies plant physiology and bacterial inoculation in sorghum, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Ramesh_2000 | irrelevant | 0 | 0 | The paper studies the biological activity of a sorghum component (beta-D-glucan) on macrophages and mice, not the pharmacokinetics of sorghum as a drug. |
| popPK | Sanchez_2014 | irrelevant | 0 | 0 | The paper is a study on rumen fermentation in cattle where sorghum is used as a feed substrate, not a pharmacokinetic study of sorghum as a drug. |
| PGx | Sapkota_2020 | not_relevant | 0 | 0 | The paper investigates genetic associations with starch content in sorghum, not pharmacogenomic effects on drug pharmacokinetics or pharmacodynamics. |
| popPK | Senevirathne_2021 | irrelevant | 0 | 0 | The paper reports in-vitro bioactivities (antiamylase, antiglycation) of sorghum extracts, not pharmacokinetic parameters. |
| PGx | Sharma_2026 | not_relevant | 0 | 0 | The paper is a review on the food processing (germination) of sorghum and its nutritional properties, not a pharmacogenomic study of a drug. |
| popPK | Shyam_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the herbicide 2,4-D in common waterhemp, not the drug sorghum. |
| popPK | Singh_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of albendazole in sheep, using sorghum only as a dietary component, not as the subject drug. |
| PGx | Singh_2023 | not_relevant | 0 | 0 | The paper studies plant physiology (sorghum) and copper toxicity, not human pharmacogenomics or drug PK/PD. |
| popPK | Singh_2024 | irrelevant | 0 | 0 | The study investigates the antifungal properties of essential oil on sorghum seeds, not the pharmacokinetics of sorghum as a drug. |
| popPK | Smith_2021 | irrelevant | 0 | 0 | The paper is an ecological risk assessment for the herbicide atrazine, where sorghum is mentioned only as a crop, and no pharmacokinetic parameters for sorghum are reported. |
| PGx | Somegowda_2022 | not_relevant | 0 | 0 | The paper focuses on agronomic and fodder quality traits in sorghum plants, not pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Sridhara_1995 | irrelevant | 0 | 0 | The paper is an immunological study on grass pollen allergens and cross-reactivity, not a pharmacokinetic study of the drug sorghum. |
| popPK | Stachowiak_2026 | irrelevant | 0 | 0 | The paper evaluates herbicidal activity of quaternary ammonium salts on plants (including *Sorghum bicolor* as a test species), not the pharmacokinetics of a drug named sorghum. |
| PGx | Stefanov_2023 | not_relevant | 0 | 0 | The paper studies the physiological effect of a chemical compound (sodium nitroprusside) on sorghum plants under salt stress, not the pharmacogenomics of a drug in humans or animals. |
| popPK | Sung_2001 | irrelevant | 0 | 0 | The paper describes a phytoremediation model for contaminants (TNT, chrysene) in Johnsongrass, not the pharmacokinetics of sorghum as a drug. |
| popPK | Tang_2025 | irrelevant | 0 | 0 | The paper is a plant breeding study on herbicide-resistant sorghum crops, not a pharmacokinetic study of a drug named sorghum. |
| PGx | Thirunavukkarasu_2013 | not_relevant | 0 | 0 | The paper studies transcriptomic responses to waterlogging stress in maize, not the pharmacokinetics or pharmacodynamics of sorghum. |
| PGx | Tian_2026 | not_relevant | 0 | 0 | The paper studies aluminum tolerance in sorghum plants, not the pharmacokinetics or pharmacodynamics of a drug in humans or animals. |
| PGx | Tripathi_2024 | not_relevant | 0 | 0 | The paper studies antimicrobial resistance in plant endophytes, not the pharmacokinetics or pharmacodynamics of sorghum. |
| popPK | Tseng_2016 | irrelevant | 0 | 0 | The study investigates the antiosteoporotic effects of velvet antlers in rats, with sorghum distillery residue serving only as a feed ingredient for the deer, not as a drug subject to pharmacokinetic analysis. |
| popPK | Ullah_2026 | irrelevant | 0 | 0 | The paper studies the phytochemical and pharmacological properties of the plant Fingerhuthia africana, not the pharmacokinetics of the drug sorghum. |
| popPK | Vogel_1989 | irrelevant | 0 | 0 | The study investigates the nutritional effects of sorghum silage on cattle forage intake and ruminal degradation, not the pharmacokinetics of sorghum as a drug. |
| popPK | Walton_1995 | irrelevant | 0 | 0 | The paper describes in vitro binding studies of a herbicide safener in plant tissues (maize and sorghum), not the pharmacokinetics of a drug. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The study measures phytotoxicity (IC50) of the herbicide imazaquin on sorghum plants, not the pharmacokinetics of sorghum as a drug. |
| popPK | Wei_2023 | irrelevant | 0 | 0 | The paper is a plant pathology study identifying a fungal pathogen (Fusarium thapsinum) of sorghum and testing biocontrol agents, containing no pharmacokinetic data for sorghum as a drug. |
| popPK | White_1997 | irrelevant | 0 | 0 | The paper is an archaeological study on stable isotope ratios in mummies, not a pharmacokinetic study of sorghum. |
| PGx | Xie_2019 | not_relevant | 0 | 0 | The paper studies plant genetics and ecology (bird feeding behavior in sorghum), not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Xu_2006 | irrelevant | 0 | 0 | The paper studies the enzyme phosphoenolpyruvate carboxylase (PEPC) from sorghum plants, not the pharmacokinetics of a drug named sorghum. |
| PGx | Xu_2026 | not_relevant | 0 | 0 | The paper studies sorghum (a plant) and dhurrin metabolism, not human pharmacogenomics or drug PK/PD parameters. |
| PGx | Yan_2018 | not_relevant | 0 | 0 | The paper describes genomic variation in sorghum plants for breeding purposes, not pharmacogenomic effects on drug pharmacokinetics or pharmacodynamics. |
| PGx | Zanewich_2020 | not_relevant | 0 | 0 | The paper discusses plant physiology (gibberellins and heterosis) in crops, not human pharmacogenomics or drug pharmacokinetics. |
| popPK | Zasada_2013 | irrelevant | 0 | 0 | The paper is a plant pathology study on nematode host status and hatching stimulants, not a pharmacokinetic study of sorghum. |
| popPK | Zeng_2026 | irrelevant | 0 | 0 | The paper is about agricultural machinery design and does not contain any pharmacokinetic data for sorghum. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper is a plant pathology study evaluating biocontrol agents for sorghum anthracnose, not a pharmacokinetic study of a drug. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper studies the antifungal efficacy of celastrol against a fungus affecting sorghum crops, not the pharmacokinetics of sorghum as a drug. |
| popPK | Zhao_2023 | irrelevant | 0 | 0 | The paper is a plant pathology study identifying a fungal pathogen (Colletotrichum fructicola) on sorghum and testing phytochemical fungicides; it contains no pharmacokinetic data for sorghum as a drug. |
| popPK | Zhu_2018 | irrelevant | 0 | 0 | The paper is an ecological study on the germination of grass species (including *Sorghum halepense*) in oil-contaminated soil, not a pharmacokinetic study of a drug named sorghum. |
| PGx | Zhu_2019 | not_relevant | 0 | 0 | The paper is a review of proanthocyanidins in cereals and does not report pharmacogenomic effects on sorghum pharmacokinetics or pharmacodynamics. |
| popPK | Zhu_2021 | irrelevant | 0 | 0 | The paper is a plant physiology study on photosynthesis in sorghum plants, not a pharmacokinetic study of a drug. |
| popPK | Zuo_2023 | irrelevant | 0 | 0 | The paper describes an immunoassay for detecting ochratoxin A in sorghum, not the pharmacokinetics of sorghum as a drug. |
| popPK | Şahin_2025 | irrelevant | 0 | 0 | The paper is a review of flavonoids in neurodegenerative diseases and does not report pharmacokinetic parameters for sorghum. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsorghum%5D&amp;body=Drug%3A%20sorghum%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sorghum%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
