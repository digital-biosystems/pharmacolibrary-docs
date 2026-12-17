<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Rehmannia glutinosa root&quot;}]"></div>

# Rehmannia glutinosa root

- **generic name:** Rehmannia glutinosa root
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14290](https://go.drugbank.com/drugs/DB14290) · **PubChem:** none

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
| 2026-12-14 18:04 | 7:49 | 0/0/0 | 0/0/0 | 0/0/0 | 241,117/9,527 | einfracz / qwen3.8-27b | 8 | 7/1 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 51 matched, 61 returned
- **screened:** 8  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_10 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ge_2023.pdf` | Ge X et al., Pharmacokinetics, Mass Balance, Tissue…, Current drug metabolism (2023) | popPK | 10 | [10.2174/1389200224666230705142901](https://doi.org/10.2174/1389200224666230705142901) | [37409552](https://pubmed.ncbi.nlm.nih.gov/37409552) | The study reports quantitative pharmacokinetic parameters (Tmax, t1/2) for catalpol, the main bioactive component of Rehmannia glutinosa, in rats. |
| `Deng_2016.pdf` | Deng ZJ et al., [Pharmacokinetic Effect of Acteoside in…, Zhong yao cai = Zhongyaocai… (2016) | popPK | 9 |  | [30080375](https://pubmed.ncbi.nlm.nih.gov/30080375) | The study reports the pharmacokinetics of acteoside (a major constituent of Rehmannia glutinosa root) in rats, but specific numeric parameter values (CL, V, t1/2) are described qualitatively (increased/prolonged) without explicit numbers in the provided text. |
| `Fei_2026.pdf` | Fei Q et al., [Pharmacokinetics of four characteristi…, Zhongguo Zhong yao za zhi =… (2026) | popPK | 9 | [10.19540/j.cnki.cjcmm.20251222.202](https://doi.org/10.19540/j.cnki.cjcmm.20251222.202) | [42392786](https://pubmed.ncbi.nlm.nih.gov/42392786) | The study reports PK parameters (CL, t1/2, etc.) for components of Rehmanniae Radix in rats, but the specific numeric values are not present in the provided text. |
| `Zhao_2015.pdf` | Zhao M et al., Comparative pharmacokinetics of catalpo…, Biomedical chromatography :… (2015) | popPK | 9 | [10.1002/bmc.3505](https://doi.org/10.1002/bmc.3505) | [26031219](https://pubmed.ncbi.nlm.nih.gov/26031219) | The study reports pharmacokinetics of major constituents (catalpol and acteoside) of Rehmannia glutinosa in rats, but the specific numeric parameter values are not present in the provided evidence. |
| `Zhao_2016.pdf` | Zhao M et al., Simultaneous determination of loganin,…, Journal of chromatography.… (2016) | popPK | 9 | [10.1016/j.jchromb.2015.12.020](https://doi.org/10.1016/j.jchromb.2015.12.020) | [26720701](https://pubmed.ncbi.nlm.nih.gov/26720701) | The paper describes a pharmacokinetic study of Rehmannia glutinosa components in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |
| `Ge_2027.pdf` | Ge S et al., Pharmacokinetic and Bioavailability Stu…, Biomedical chromatography :… (2027) | popPK | 8 | [10.1002/bmc.70668](https://doi.org/10.1002/bmc.70668) | [43057687](https://pubmed.ncbi.nlm.nih.gov/43057687) | The study reports PK parameters (clearance, bioavailability) for rehmapicrogenin, a constituent of Rehmannia glutinosa, in mice, but specific numeric values for CL, V, or t1/2 are not present in the provided text. |
| `Jeong_2020.pdf` | Jeong SH et al., Simultaneous determination of three iri…, Journal of separation scien… (2020) | popPK | 8 | [10.1002/jssc.202000809](https://doi.org/10.1002/jssc.202000809) | [32914932](https://pubmed.ncbi.nlm.nih.gov/32914932) | The study reports pharmacokinetic parameters (bioavailability, excretion) for Rehmannia glutinosa constituents in rats, but the specific numeric values are not present in the provided evidence. |
| `Behrendt_2017.pdf` | Behrendt P et al., Pentagalloylglucose, a highly bioavaila…, Antiviral research (2017) | pd | 4 | [10.1016/j.antiviral.2017.09.006](https://doi.org/10.1016/j.antiviral.2017.09.006) | [28923507](https://www.ncbi.nlm.nih.gov/pubmed/28923507) | metadata signals extractable PD data (IC50) |
| `Seong_2018.pdf` | Seong Eun J et al., Inhibitory potential of three Yin-tonif…, Journal of traditional Chin… (2018) | pd | 4 |  | [32186076](https://www.ncbi.nlm.nih.gov/pubmed/32186076) | metadata signals extractable PD data (IC50) |
| `Chen_2012.pdf` | Chen Y et al., Effect of a traditional Chinese medicin…, Xenobiotica; the fate of fo… (2012) | pgx | 8 | [10.3109/00498254.2011.644596](https://doi.org/10.3109/00498254.2011.644596) | [22208477](https://www.ncbi.nlm.nih.gov/pubmed/22208477) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |

<sub>queue written 2026-12-14 18:04 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Chen_2010 | not_relevant | 0 | 0 | The study investigates the effect of the drug (Liu wei di huang wan) on enzyme activities, not the effect of a gene variant on the drug's PK/PD. |
| PGx | Chen_2012 | not_relevant | 0 | 0 | The study investigates the effect of Liu Wei Di Huang Wan on CYP enzyme activities and does not report pharmacogenomic effects on the PK/PD of rehmannia_glutinosa_root. |
| popPK | Chen_2019 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on neuroprotection and proteasome activity, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Chen_2025 | irrelevant | 2 | 0 | The study focuses on the multi-component formula Baihe Dihuang Decoction rather than rehmannia_glutinosa_root as a single subject drug, and no specific numeric PK parameters are provided in the evidence. |
| popPK | Chen_2026 | irrelevant | 2 | 0 | The study analyzes the pharmacokinetics of specific constituents (e.g., rehmannioside A) from a multi-herb decoction (Baihe Dihuang Decoction) rather than rehmannia_glutinosa_root as the sole subject drug, and no numeric parameter values are provided in the evidence. |
| popPK | Chen_2026_2 | irrelevant | 0 | 0 | The paper is a narrative review discussing clinical trials of TCM in CKD and does not report any quantitative pharmacokinetic parameters for rehmannia_glutinosa_root. |
| popPK | Cheng_2019 | irrelevant | 0 | 0 | The paper is a review of the Liu-Wei-Di-Huang prescription, not a primary pharmacokinetic study of rehmannia_glutinosa_root, and no specific numeric PK parameters for the root are provided in the evidence. |
| popPK | Dai_2017 | irrelevant | 2 | 0 | The study focuses on the pharmacokinetics of the specific compound acteoside from Rehmannia leaves, not the root extract or the drug entity 'rehmannia_glutinosa_root' itself, and no numeric parameter values are provided in the text. |
| popPK | Deng_2016 | relevant | 9 | 2 | The study reports the pharmacokinetics of acteoside (a major constituent of Rehmannia glutinosa root) in rats, but specific numeric parameter values (CL, V, t1/2) are described qualitatively (increased/prolonged) without explicit numbers in the provided text. |
| popPK | Deng_2024 | irrelevant | 0 | 0 | The study investigates the anti-inflammatory and anti-pyroptotic mechanisms of a herbal formula in influenza infection, not the pharmacokinetics of rehmannia_glutinosa_root. |
| popPK | Fei_2026 | relevant | 9 | 2 | The study reports PK parameters (CL, t1/2, etc.) for components of Rehmanniae Radix in rats, but the specific numeric values are not present in the provided text. |
| popPK | Fu_2020 | irrelevant | 0 | 0 | The study focuses on the mechanism of Catalpol (a component of Rehmannia) reducing Triptolide-induced hepatotoxicity via enzyme regulation, not on the pharmacokinetic parameters of Rehmannia itself. |
| popPK | Ge_2027 | relevant | 8 | 2 | The study reports PK parameters (clearance, bioavailability) for rehmapicrogenin, a constituent of Rehmannia glutinosa, in mice, but specific numeric values for CL, V, or t1/2 are not present in the provided text. |
| popPK | Hsu_2014 | irrelevant | 0 | 0 | The study is a population-based epidemiological case-control analysis of kidney failure risk, not a pharmacokinetic study, and contains no PK parameters for Rehmannia glutinosa. |
| popPK | Hwang_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of paeoniflorin (a component of Paeonia lactiflora) in a mixture, not rehmannia_glutinosa_root as the subject drug. |
| popPK | Jeong_2020 | relevant | 8 | 0 | The study reports pharmacokinetic parameters (bioavailability, excretion) for Rehmannia glutinosa constituents in rats, but the specific numeric values are not present in the provided evidence. |
| popPK | Kang_2005 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic effects of Rehmannia glutinosa on renal function and gene expression in rats, not on its pharmacokinetic parameters. |
| popPK | Kou_2022 | irrelevant | 0 | 0 | The paper is a review of plant iridoids in depression and does not report pharmacokinetic parameters for rehmannia_glutinosa_root. |
| popPK | Lau_2013 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP3A4 inhibition and induction, not a pharmacokinetic study reporting disposition parameters for Rehmannia glutinosa. |
| popPK | Liang_2025 | irrelevant | 0 | 0 | The study focuses on pharmacodynamics, proteomics, and metabolomics mechanisms in T2DM rats, with no pharmacokinetic parameters (CL, V, ka, etc.) reported. |
| popPK | Limopasmanee_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of soy isoflavones (daidzein and genistein) in the presence of Liu Wei Di Huang Wan, not the pharmacokinetics of Rehmannia glutinosa root itself. |
| popPK | Liu_2017 | irrelevant | 2 | 0 | This is a review article that summarizes pharmacokinetic data qualitatively without providing specific quantitative parameter values (CL, V, ka, etc.) in the text. |
| popPK | Liu_2018 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of catalpol's effect on blood-brain barrier integrity, not a pharmacokinetic study of Rehmannia glutinosa root. |
| popPK | Luo_2026 | irrelevant | 0 | 0 | The paper is a review of traditional Chinese medicine for pediatric central precocious puberty and does not report pharmacokinetic parameters for rehmannia_glutinosa_root. |
| PGx | Seong_2018 | not_relevant | 0 | 0 | The paper investigates the inhibitory effects of herbal formulas on CYP450 and UGT enzymes in vitro, but does not report pharmacogenomic effects (gene variants) on PK/PD parameters for Rehmannia glutinosa root. |
| popPK | Song_2002 | irrelevant | 0 | 0 | The study reports pharmacological endpoints (death rate, anti-fatigue, etc.) rather than quantitative pharmacokinetic parameters (CL, V, ka) for Rehmannia glutinosa root. |
| popPK | Tomoda_1994 | irrelevant | 0 | 0 | The paper describes the isolation and structural characterization of polysaccharides from Rehmannia glutinosa and their immunological activity, but contains no pharmacokinetic data or disposition parameters. |
| popPK | Tomoda_1994_2 | irrelevant | 0 | 0 | The paper describes the structural characterization and biological activity of polysaccharides from Rehmannia glutinosa, but does not report any pharmacokinetic parameters. |
| popPK | Wang_2022 | irrelevant | 2 | 2 | The study reports pharmacokinetic parameters for catalpol, a specific active component of Rehmannia glutinosa, rather than the root extract itself, and the provided text lacks specific clearance or volume values. |
| popPK | Yao_2022 | irrelevant | 2 | 0 | The study analyzes a multi-herb formula (Tangshen) where Rehmannia is a component, not the subject drug, and no specific PK parameters for Rehmannia are provided in the evidence. |
| popPK | Ye_2025 | irrelevant | 0 | 0 | The paper is a systems genetics and preclinical efficacy study for Alzheimer's disease using Dang Gui and Dang Shen, with no pharmacokinetic data for rehmannia_glutinosa_root. |
| popPK | Yuan_2023 | irrelevant | 0 | 0 | The study focuses on the neuroprotective mechanism of the formula Liuwei Dihuang Pill in mice, not the pharmacokinetic parameters of rehmannia_glutinosa_root. |
| popPK | Zaaba_2023 | irrelevant | 0 | 0 | The study investigates the nephroprotective mechanisms of catalpol (a constituent) in a CKD model and does not report pharmacokinetic parameters (CL, V, ka, etc.) for Rehmannia glutinosa root. |
| popPK | Zhang_2013 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the Chinese herbal formula Liu Wei Di Huang Wan (specifically its marker compounds HMFA, loganin, and paeonol), not for the single herb Rehmannia glutinosa root. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of triptolide and wilforlide A (from Tripterygium wilfordii), with Rehmannia glutinosa acting only as a co-administered herb to modify the PK of the subject drug, not as the subject of PK analysis itself. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper is a review of the therapeutic mechanisms of catalpol and geniposide in neurodegenerative diseases, not a primary pharmacokinetic study of Rehmannia glutinosa root, and no quantitative PK parameters are provided in the evidence. |
| popPK | Zhang_2021_2 | irrelevant | 0 | 0 | The study focuses on gut microbiota and fecal metabolomics for renoprotection, not on the pharmacokinetic disposition parameters (CL, V, etc.) of Rehmanniae Radix Preparata. |
| popPK | Zhang_2022_2 | irrelevant | 0 | 0 | The paper is a review of loganin (a compound from Cornus officinalis), not a primary pharmacokinetic study of rehmannia_glutinosa_root, and no specific numeric PK parameters for the target drug are provided. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study investigates the mechanism of action of a traditional Chinese herbal formula (Di Huang Yi Zhi Fang) in Alzheimer's disease mice, not the pharmacokinetics of rehmannia_glutinosa_root. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is a review of acteoside (a compound found in Rehmannia glutinosa) and does not report original quantitative pharmacokinetic parameters for the root itself. |
| popPK | Zhao_2015 | relevant | 9 | 0 | The study reports pharmacokinetics of major constituents (catalpol and acteoside) of Rehmannia glutinosa in rats, but the specific numeric parameter values are not present in the provided evidence. |
| popPK | Zhao_2016 | relevant | 9 | 0 | The paper describes a pharmacokinetic study of Rehmannia glutinosa components in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |
| popPK | Zhu_2015 | irrelevant | 0 | 0 | The paper is a clinical trial on acupuncture for nephritis and does not involve rehmannia_glutinosa_root or pharmacokinetic modeling. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brehmannia_glutinosa_root%5D&amp;body=Drug%3A%20rehmannia_glutinosa_root%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rehmannia_glutinosa_root%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
