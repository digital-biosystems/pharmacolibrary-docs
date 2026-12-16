<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Goose&quot;}]"></div>

# Goose

- **generic name:** Goose
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10874](https://go.drugbank.com/drugs/DB10874) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Goose">Wikipedia</a></small></p>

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
| 2026-12-12 16:19 | 13:56 | 0/0/0 | 0/0/0 | 0/0/0 | 561,763/13,125 | einfracz / qwen3.8-27b | 17 | 13/4 | 17/0 | 0 |

## Coverage

- **PubMed hits:** 67 matched, 79 returned
- **screened:** 18  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sartini_2021_3.pdf` | Sartini I et al., Danofloxacin pharmacokinetics and tissu…, Research in veterinary scie… (2021) | popPK | 10 | [10.1016/j.rvsc.2021.01.017](https://doi.org/10.1016/j.rvsc.2021.01.017) | [33556838](https://pubmed.ncbi.nlm.nih.gov/33556838) | The subject drug is specified as 'goose', but the paper reports pharmacokinetics for danofloxacin. |

<sub>queue written 2026-12-12 16:19 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abu-Shmais_2025 | irrelevant | 0 | 0 | The paper describes the characterization of monoclonal antibodies against H5N1 influenza, not the pharmacokinetics of a drug named "goose" (the word "goose" appears only in a historical virus name A/goose/Guangdong). |
| popPK | Anderson_2022 | irrelevant | 0 | 0 | The paper is a parasitology study on avian schistosomes and swimmer's itch, not a pharmacokinetic study of the drug goose (which is a protein, not a small molecule drug in this context, and certainly not studied for PK here). |
| PGx | Asif_2026 | not_relevant | 0 | 0 | The study investigates nutritional effects on uric acid metabolism in animals and contains no information on human pharmacogenomics. |
| popPK | Bourdo_2024 | irrelevant | 1 | 0 | The study investigates the pharmacokinetics of tilmicosin in geese (the animal subject), not the drug goose (which is not a known pharmaceutical agent). |
| PGx | Bwala_2009 | not_relevant | 0 | 0 | The paper studies vaccine efficacy in chickens and does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters in geese. |
| popPK | Chen_2010 | irrelevant | 0 | 0 | The paper investigates the immunogenicity of a vaccine in geese, not the pharmacokinetics of a drug. |
| popPK | Chen_2015 | irrelevant | 0 | 0 | The study investigates the effect of flaxseed diet on egg yolk fatty acid profiles and antioxidant status in geese, not the pharmacokinetics of a drug. |
| popPK | Chen_2015_2 | irrelevant | 0 | 0 | The paper focuses on immunology (CD8α expression and antiviral cytokines) in goose cells, not on the pharmacokinetics of a drug named goose or any other agent. |
| PGx | Chen_2023 | not_relevant | 0 | 0 | The paper focuses on population genetics, domestication, and selection signatures in geese, reporting no pharmacokinetic or pharmacodynamic effects. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper reports on vaccine efficacy and virus clearance in ducks, not pharmacokinetic parameters for a drug named goose. |
| popPK | EFSA_2020 | irrelevant | 0 | 0 | The paper discusses risk assessment of nitrate and nitrite in animal feed, not the pharmacokinetics of the drug goose. |
| popPK | EFSA_2021 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment of hexabromocyclododecanes (HBCDDs) in food, not a pharmacokinetic study of the drug goose. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment of ergot alkaloids in animal feed, not a pharmacokinetic study of the drug "goose". |
| popPK | EFSA_2024_2 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment of tetrabromobisphenol A (TBBPA) and contains no pharmacokinetic data for the drug goose. |
| popPK | EFSA_2024_3 | irrelevant | 0 | 0 | The paper is a risk assessment of polybrominated diphenyl ethers (PBDEs) in food, not a pharmacokinetic study of the drug goose. |
| PGx | Gao_2022 | not_relevant | 0 | 0 | The study investigates genetic associations with natural reproductive traits and hormone levels in geese, not the pharmacokinetics or pharmacodynamics of a specific administered drug. |
| PGx | Gao_2023 | not_relevant | 0 | 0 | The paper investigates genetic associations with meat quality traits in geese, not the effect of genes on drug pharmacokinetics or pharmacodynamics. |
| PGx | Guo_2024 | not_relevant | 0 | 0 | The study describes host-virus interactions using RNA sequencing in goose cells, not pharmacogenomics or drug pharmacokinetics/dynamics. |
| popPK | Han_2026 | irrelevant | 0 | 0 | The paper describes a computational tool for protein structure prediction and contains no pharmacokinetic data for the drug goose. |
| popPK | Heinz_2009 | irrelevant | 0 | 0 | The paper is a toxicology study of methylmercury in bird embryos, not a pharmacokinetic study of the drug "goose" (which is not a drug). |
| PGx | Holtzman_2004 | not_relevant | 0 | 0 | The text is an interview about human genetics and medicine, containing no data on goose pharmacokinetics or pharmacodynamics. |
| PGx | Huang_2023 | not_relevant | 0 | 0 | This paper focuses on the effects of crossbreeding and sex on growth and meat quality in geese, not pharmacogenomics or drug PK/PD parameters. |
| popPK | Hytönen_2003 | irrelevant | 0 | 0 | The paper studies egg-white proteins (avidins) from geese, not the goose itself as a biological subject for drug pharmacokinetics. |
| PGx | Jia_2012 | not_relevant | 0 | 0 | The paper focuses on metabolic traits and growth in chickens (and transcript ID in geese), not on a pharmacogenomic effect of a drug. |
| popPK | Kheeree_2010 | irrelevant | 0 | 0 | The paper describes the biochemical properties and in vitro biological activities (hemagglutination, antifungal, cytotoxicity) of a plant lectin, not the pharmacokinetics of a drug named "goose". |
| popPK | Khidkhan_2022 | irrelevant | 0 | 0 | The study investigates the in vitro biotransformation of fipronil (a pesticide) in goose liver microsomes, not the pharmacokinetics of a drug named "goose". |
| popPK | Lawson_2019 | irrelevant | 0 | 0 | The paper is a linguistic study of the "GOOSE" vowel pronunciation in human speech, not a pharmacokinetic study of the drug "goose." |
| PGx | Lindpaintner_2015 | not_relevant | 0 | 0 | The paper discusses methodological frameworks for drug development and uses "goose" as a metaphor, not as the subject of pharmacogenomic study. |
| popPK | Liu_2002 | irrelevant | 0 | 0 | The study investigates in vitro enzyme inhibition and cytotoxicity of triclosan, not the pharmacokinetics of a drug called "goose" (the paper only mentions "goose" as a species source for the enzyme fatty acid synthase). |
| popPK | McNeilly_1978 | irrelevant | 0 | 0 | The paper describes a radioimmunoassay for prolactin in turkeys and other birds (including goose), but does not contain pharmacokinetic data (CL, V, etc.) for a drug. |
| PGx | Ouyang_2023 | not_relevant | 0 | 0 | The paper discusses genetic variants affecting egg production in geese, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review on the valorization of bioactives from marine animal by-products for cosmetics and contains no pharmacokinetic data for the drug goose. |
| popPK | Prudhomme_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bupivacaine, not the drug goose, even though the subjects are swan geese. |
| PGx | Qi_2026 | not_relevant | 0 | 0 | The paper describes genomic selection for growth and adaptation traits in geese, with no focus on pharmacokinetics, pharmacodynamics, or drug response. |
| PGx | Ren_2025 | not_relevant | 0 | 0 | The paper focuses on environmental adaptation and gene selection in geese, containing no pharmacogenomic data regarding drug pharmacokinetics or pharmacodynamics. |
| popPK | Sartini_2021 | irrelevant | 0 | 0 | The subject drug in the evidence is levofloxacin, not goose (which is the study subject/species). |
| popPK | Sartini_2021_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug doxycycline in geese, not the drug goose. |
| popPK | Sartini_2021_3 | irrelevant | 10 | 10 | The subject drug is specified as 'goose', but the paper reports pharmacokinetics for danofloxacin. |
| popPK | Sartini_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amoxicillin in geese, not the drug "goose". |
| popPK | Sartini_2022_2 | irrelevant | 0 | 0 | The study investigates acetaminophen pharmacokinetics in geese, not the pharmacokinetics of the drug "goose". |
| popPK | Sartini_2022_3 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug ivermectin in geese, not for the drug "goose". |
| popPK | Sartini_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tiamulin in geese, but goose is not the drug. |
| popPK | Scope_2021 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of exogenous creatinine (a marker for GFR) in various birds, not the drug "goose" (which is a biological organism, not a pharmaceutical agent). |
| popPK | Shi_2024 | irrelevant | 0 | 0 | The paper is about power grid protection using the "GOOSE" protocol (Generic Object-Oriented Substation Event) in electrical engineering, not the pharmacokinetics of the animal goose. |
| PGx | Song_2015 | not_relevant | 0 | 0 | The study investigates the association between a gene variant and a physiological trait (liver weight) in geese, not the pharmacokinetic or pharmacodynamic effect of a drug in humans. |
| popPK | Springborg_2016 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of naloxone in humans, and the word "goose" appears only in the context of "goose-flesh" (a sign of withdrawal), not as a drug subject. |
| popPK | Sundman-Engberg_1990 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of daunorubicin, doxorubicin, and ara-C, where "goose" is mentioned only as a staining agent (goose erythrocytes), not as the subject drug. |
| popPK | Tan_2024 | irrelevant | 0 | 0 | The paper describes the isolation and structure elucidation of a natural product (orfamide N) isolated from a goose feces sample, but it is not a pharmacokinetic study of the drug goose. |
| popPK | Tian_2024 | irrelevant | 0 | 0 | The paper is a computational benchmark for compound activity prediction (CARA) and does not report pharmacokinetic parameters for the drug goose or any other specific drug. |
| popPK | Tulloch_2017 | irrelevant | 0 | 0 | The paper is an ecological management study regarding Greylag Goose population dynamics and decision theory, containing no pharmacokinetic data. |
| PGx | Uhlířová_2019 | not_relevant | 0 | 0 | The study examines the influence of genotype on meat quality and fatty acid composition in geese, not on the pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Vyas_2006 | irrelevant | 0 | 0 | The study is a toxicological risk assessment evaluating the effects of diazinon on Canada geese, not a pharmacokinetic study of a drug named "goose." |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The study is a metabolomics analysis in rats regarding *Magnolia officinalis* and gastrointestinal motility, not a pharmacokinetic study of the drug 'goose' (and 'goose' appears only in a likely mistranslated phrase "glycine goose"). |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper is a network meta-analysis of dietary metabolizable energy levels on the production performance (growth, feed intake) of geese, not a pharmacokinetic study of a drug. |
| popPK | Wang_2025_2 | irrelevant | 0 | 0 | The paper is a computational study on molecular representation learning for ADMET property prediction and does not report pharmacokinetic parameters for a specific drug like goose. |
| PGx | Wang_2025_3 | not_relevant | 0 | 0 | The paper investigates the role of the IGF2BP2 gene in skeletal muscle development in geese, not the impact of genetic variants on the pharmacokinetics or pharmacodynamics of a specific drug. |
| PGx | Wang_2025_4 | not_relevant | 0 | 0 | The paper analyzes the role of the FST gene in muscle development in geese and does not involve drug pharmacokinetics or pharmacodynamics. |
| PGx | Xie_2026 | not_relevant | 0 | 0 | The paper reports a biological effect of an interferon treatment on viral infection, not a pharmacogenomic effect of a gene variant on a drug's PK/PD. |
| PGx | Ye_2025 | not_relevant | 0 | 0 | The study investigates the effect of a dietary supplement (lactulose) on uric acid levels and gut health in geese via transcriptomics, not the effect of genetic variants on the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Yin_2024 | not_relevant | 0 | 0 | The study investigates gut microbiota composition in geese and cranes and does not report pharmacokinetic or pharmacodynamic parameters of a specific drug. |
| popPK | Yu_2018 | irrelevant | 0 | 0 | The paper describes the isolation and biological activity (anti-cancer) of natural products from the fungus *Coniella fragariae*, with no pharmacokinetic data for goose or any other subject drug. |
| popPK | Yu_2019 | irrelevant | 0 | 0 | The paper is a natural product isolation study on fungi found in goose dung, not a pharmacokinetic study of the drug goose. |
| popPK | Yu_2019_2 | irrelevant | 0 | 0 | The paper is a study on natural products isolated from a fungus found in "goose dung," not a pharmacokinetic study of the drug "goose" (which is not a drug). |
| popPK | Zawilska_2004 | irrelevant | 0 | 0 | The paper describes in vitro receptor binding and signaling studies in goose cerebral cortex, not the pharmacokinetics of the drug goose. |
| PGx | Zhai_2025 | not_relevant | 0 | 0 | The paper investigates the role of the adenosine deaminase gene in virus replication, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Zhao_2025 | not_relevant | 0 | 0 | The study investigates the genetic basis of feather coloration in geese, not the pharmacokinetic or pharmacodynamic effects of a drug. |
| PGx | Zhao_2026 | not_relevant | 0 | 0 | The paper studies genetic associations with fatty liver traits in geese, not the effect of gene variants on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | The paper investigates the association between PM2.5 exposure and invasive pulmonary aspergillosis in humans, containing no pharmacokinetic data for goose. |
| PGx | Zhu_2026 | not_relevant | 0 | 0 | The paper describes the genomic structure and selection signatures of Xupu geese, reporting no pharmacokinetic or pharmacodynamic effects of any drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgoose%5D&amp;body=Drug%3A%20goose%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_goose%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
