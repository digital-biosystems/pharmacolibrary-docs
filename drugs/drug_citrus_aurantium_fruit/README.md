<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Citrus aurantium fruit&quot;}]"></div>

# Citrus aurantium fruit

- **generic name:** Citrus aurantium fruit
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16598](https://go.drugbank.com/drugs/DB16598) · **PubChem:** none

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
| 2026-12-12 22:28 | 8:27 | 0/0/0 | 0/0/0 | 0/0/0 | 179,247/10,224 | einfracz / qwen3.8-27b | 7 | 2/5 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 52 matched, 53 returned
- **screened:** 7  ·  **relevant:** 4
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zhu_2020.pdf` | Zhu H et al., Simultaneous determination of eight bio…, Journal of separation scien… (2020) | popPK | 8 | [10.1002/jssc.201900670](https://doi.org/10.1002/jssc.201900670) | [31633862](https://pubmed.ncbi.nlm.nih.gov/31633862) | The paper describes a population/pharmacokinetic study in rats measuring constituents from Citrus aurantium (naringin, neohesperidin), but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| `Liu_2014.pdf` | Liu XY et al., [Effect of different compatibility of z…, Zhongguo Zhong yao za zhi =… (2014) | popPK | 6 |  | [25276981](https://pubmed.ncbi.nlm.nih.gov/25276981) | Study reports pharmacokinetic parameters for naringenin and hesperetin (constituents of Citrus aurantium) in rats, with quantitative changes in Cmax and AUC provided in the text, though absolute baseline values are not explicitly listed. |
| `Cao_2010.pdf` | Cao H et al., Pharmacokinetics-based elucidation on d…, Journal of ethnopharmacology (2010) | popPK | 5 | [10.1016/j.jep.2010.02.005](https://doi.org/10.1016/j.jep.2010.02.005) | [20184950](https://pubmed.ncbi.nlm.nih.gov/20184950) | The study reports PK parameters for constituents (naringenin, hesperetin) of Fructus Citrus Immaturus (citrus_aurantium_fruit) in a human pharmacokinetic study, but focuses on formula components rather than a compartmental model of the drug entity itself. |
| `Haller_2005.pdf` | Haller CA et al., Hemodynamic effects of ephedra-free wei…, The American journal of med… (2005) | popPK | 5 | [10.1016/j.amjmed.2005.02.034](https://doi.org/10.1016/j.amjmed.2005.02.034) | [16164886](https://pubmed.ncbi.nlm.nih.gov/16164886) | The study reports quantitative apparent pharmacokinetic parameters (CL/F, V/F, t1/2) for synephrine, the active component of Citrus aurantium, in humans. |
| `Terada_2019.pdf` | Terada Y et al., Human TRPA1 activation by terpenes deri…, Bioscience, biotechnology,… (2019) | pd | 4 | [10.1080/09168451.2019.1611405](https://doi.org/10.1080/09168451.2019.1611405) | [31072263](https://www.ncbi.nlm.nih.gov/pubmed/31072263) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-12 22:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bae_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tofacitinib, with Citrus aurantium (isosakuranetin) acting only as a co-administered hepatoprotective agent. |
| popPK | Berteina-Raboin_2025 | irrelevant | 0 | 0 | The paper is a review of fruit juice-induced drug interactions and does not report quantitative pharmacokinetic parameters for citrus_aurantium_fruit. |
| popPK | Campbell-Tofte_2011 | irrelevant | 0 | 0 | The study investigates the anti-diabetic efficacy and safety of a tea containing Citrus aurantium, but reports only clinical outcomes (glucose, HbA1c) and tissue fatty acid profiles, with no pharmacokinetic parameters for the drug. |
| popPK | Gong_2011 | irrelevant | 1 | 0 | The study reports pharmacokinetic parameters for rhein and emodin (components of Rheum officinale) rather than for Citrus aurantium fruit (zhishi), which is merely a co-administered ingredient. |
| popPK | Gutiérrez-Hellín_2018 | irrelevant | 0 | 0 | The study examines the effect of p-synephrine on fat oxidation rates during exercise and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Haller_2008 | irrelevant | 3 | 1 | While the study involves Citrus aurantium (synephrine) and human subjects, the extracted evidence does not contain quantitative pharmacokinetic parameter values (such as CL, V, or half-life), only qualitative statements that kinetics were unaffected by exercise. |
| popPK | Hengstmann_1978 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of synephrine (p-hydroxyephedrine), not citrus_aurantium_fruit (bitter orange) or its primary active constituents like synephrine in the context of the specific drug name provided, and clearly identifies the compound as synephrine, which is distinct from the requested drug entity in this specific context (often Citrus aurantium fruit extracts are studied for synephrine, but the drug name provided is the fruit extract, and this is a specific chemical compound study; however, even if synephrine is the main alkaloid, the prompt asks for 'citrus_aurantium_fruit' as the subject drug, and this is a study of the specific compound 3H-synephrine, not the fruit extract formulation, but more importantly, it is a study of synephrine, a different chemical entity than the fruit itself, though closely related. Let's look closer. The drug is 'citrus_aurantium_fruit'. The paper is about 'synephrine'. Synephrine is a component. Is it a PK study of the fruit? No, it's a study of the isolated alkaloid. Usually, if the drug of interest is the extract, a study of the isolated major alkaloid might be considered relevant if the extract is defined by that alkaloid, but strict interpretation of 'citrus_aurantium_fruit' vs 'synephrine' suggests they are different. Furthermore, the relevance score should be low if it's a different drug. Synephrine is a distinct chemical drug from the fruit extract. |
| PGx | Ishihara_2011 | not_relevant | 0 | 0 | The study investigates CYP3A inhibitory potency of processed fruit products but does not report pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The study focuses on the chemical interaction and clearance of 4-Hydroxynonenal by cyanidin-3-O-glucoside and synephrine, not the population pharmacokinetic parameters of citrus_aurantium_fruit. |
| popPK | Ke_2025 | irrelevant | 2 | 0 | The study investigates synephrine (a specific alkaloid), not the whole plant material citrus_aurantium_fruit, and no quantitative PK parameters (CL, V, etc.) are reported in the evidence. |
| popPK | Laratta_2026 | irrelevant | 0 | 0 | The paper focuses on dietary sources of betaines in plant foods and does not report pharmacokinetic parameters for citrus_aurantium_fruit. |
| popPK | Liang_2024 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study on the scavenging of dicarbonyl compounds and does not report pharmacokinetic parameters. |
| popPK | Lin_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tacrolimus in rats when co-administered with Citrus aurantium (Zhi Ke/Zhi Shi), making Citrus aurantium a modulator/comparator rather than the subject drug. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of magnolol and honokiol from *Magnolia officinalis* in a combination formula, not the PK parameters of *Citrus aurantium* fruit itself. |
| popPK | Nureye_2025 | irrelevant | 0 | 0 | The paper is a review of medicinal plants for hypertension and does not report population-pharmacokinetic parameters for citrus_aurantium_fruit. |
| popPK | Rahman_2026 | irrelevant | 0 | 0 | This is an in-silico study on phytochemicals from various plants, not a pharmacokinetic study of the drug Citrus aurantium fruit, and no PK parameters are reported. |
| popPK | Rodrigues_2013 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of amiodarone (the subject drug) and Citrus aurantium fruit is a co-administered herb causing an interaction, not the PK subject itself. |
| popPK | Saito_2005 | irrelevant | 0 | 0 | The paper is a review of grapefruit juice drug interactions and does not report pharmacokinetic parameters for citrus_aurantium_fruit (bitter orange). |
| popPK | Sezer_2025 | irrelevant | 0 | 0 | The paper is a review on green carbon dots and AI, with no mention of citrus_aurantium_fruit or its pharmacokinetics. |
| popPK | Shen_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Zhiqiao Gancao decoction (Citrus aurantium and Licorice), not specifically on the isolated drug *citrus_aurantium_fruit*, and does not report specific PK parameters for the fruit extract alone in the evidence. |
| popPK | Si-Qi_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of components in Zhizhu pill (e.g., Atractylenolide, Synephrine) in rats and does not investigate citrus_aurantium_fruit. |
| PGx | Stohs_2014 | not_relevant | 0 | 0 | The paper analyzes the chemical composition of an extract (furancoumarin levels) to assess potential for drug interactions, but it does not report a pharmacogenomic study where a human gene variant alters the PK or PD of Citrus aurantium fruit. |
| popPK | Sun_2011 | irrelevant | 0 | 0 | The study investigates the immunoregulatory and anti-inflammatory effects of a traditional Chinese medicine granule for chronic pharyngitis in rats and does not report pharmacokinetic parameters for citrus_aurantium_fruit. |
| popPK | Sun_2023 | irrelevant | 0 | 0 | The paper is a chemical analysis of stachydrine and synephrine content in citrus herbs, not a pharmacokinetic study of citrus_aurantium_fruit. |
| popPK | Terada_2019 | irrelevant | 0 | 0 | The paper describes the in vitro pharmacological activity of terpenes on TRPA1 channels and contains no pharmacokinetic data or quantitative disposition parameters for citrus_aurantium_fruit. |
| popPK | Ullah_2014 | irrelevant | 0 | 0 | The study is a pharmacological/toxicological investigation of renal protection and does not report pharmacokinetic parameters (CL, V, t1/2) for Citrus aurantium. |
| popPK | Vatsavai_2018 | irrelevant | 0 | 0 | The study examines p-synephrine and gliclazide, not citrus_aurantium_fruit. |
| popPK | Ventura_2018 | irrelevant | 0 | 0 | Citrus aurantium is administered as an herb to investigate its effect on the pharmacokinetics of lamotrigine (the subject drug), rather than being the subject of PK analysis itself. |
| popPK | Wang_2008 | irrelevant | 0 | 0 | The study is an in vitro mechanistic analysis of hydrolysis by fecal flora and does not report pharmacokinetic parameters (CL, V, etc.) for Citrus aurantium as a drug. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The study assesses nephroprotective effects (renal function markers) of Citrus aurantium and does not report any pharmacokinetic parameters (CL, V, Ka, t1/2) for the drug itself. |
| popPK | Xu_2018 | irrelevant | 0 | 0 | The study investigates pharmacokinetics of Mang-Guo-Zhi-Ke tablets (containing mango leaf extract and chlorpheniramine) in rats, not citrus_aurantium_fruit. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study investigates a multi-herb formula (Manshenkang granules) for renal fibrosis mechanisms, not the pharmacokinetics of citrus_aurantium_fruit as a single subject. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacological mechanisms of rhoifolin in treating herpes simplex virus encephalitis in mice and does not report any pharmacokinetic parameters for citrus_aurantium_fruit. |
| popPK | Yao_2022 | irrelevant | 3 | 0 | The study focuses on the pharmacokinetics of specific markers (e.g., morroniside, ginsenosides) from the Tangshen formula in rats, not on *Citrus aurantium* fruit or its specific constituents (like naringin) as the subject drug, and no quantitative PK parameters for *Citrus aurantium* are provided. |
| popPK | Zhang_2018 | relevant | 9 | 2 | The paper is a pharmacokinetic study of Fructus Aurantii (citrus_aurantium_fruit) in rats reporting NCA parameters (Tmax, Cmax, t1/2, AUC), but the specific numeric values are contained in Table 2 which is not provided in the evidence snippet. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper is a systems pharmacology/network pharmacology study of a TCM formula where Citrus aurantium is just one component; it reports no quantitative PK parameters (CL, V, ka, etc.) for the drug or its specific metabolites. |
| popPK | Zheng_2014 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of p-synephrine's receptor binding and agonist activity (EC50), not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Zhu_2020 | relevant | 8 | 0 | The paper describes a population/pharmacokinetic study in rats measuring constituents from Citrus aurantium (naringin, neohesperidin), but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcitrus_aurantium_fruit%5D&amp;body=Drug%3A%20citrus_aurantium_fruit%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_citrus_aurantium_fruit%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
