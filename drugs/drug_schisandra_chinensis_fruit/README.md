<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Schisandra chinensis fruit&quot;}]"></div>

# Schisandra chinensis fruit

- **generic name:** Schisandra chinensis fruit
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14325](https://go.drugbank.com/drugs/DB14325) · **PubChem:** none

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
| 2026-12-13 22:07 | 16:02 | 0/0/0 | 0/0/0 | 0/0/0 | 434,372/11,736 | einfracz / qwen3.8-27b | 14 | 1/13 | 14/0 | 0 |

## Coverage

- **PubMed hits:** 78 matched, 66 returned
- **screened:** 11  ·  **relevant:** 3
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_12 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kim_2014.pdf` | Kim YJ et al., Simultaneous determination of nine lign…, Journal of separation scien… (2014) | popPK | 10 | [10.1002/jssc.201400451](https://doi.org/10.1002/jssc.201400451) | [25113775](https://pubmed.ncbi.nlm.nih.gov/25113775) | The paper describes a pharmacokinetic study of Schisandra chinensis in rats, but the provided evidence contains only the abstract and method description without any specific numeric PK parameter values (CL, V, etc.). |
| `Xu_2008.pdf` | Xu M et al., Pharmacokinetic comparisons of schizand…, Journal of ethnopharmacology (2008) | popPK | 10 | [10.1016/j.jep.2007.10.016](https://doi.org/10.1016/j.jep.2007.10.016) | [18060709](https://pubmed.ncbi.nlm.nih.gov/18060709) | The study reports pharmacokinetic parameters for schizandrin (a major component of Schisandra chinensis fruit) in rats, but the specific numeric values are not present in the provided evidence text. |
| `Ding_2019.pdf` | Ding Z et al., Pharmacokinetics and liver uptake of th…, Journal of liposome research (2019) | popPK | 9 | [10.1080/08982104.2018.1430830](https://doi.org/10.1080/08982104.2018.1430830) | [30821573](https://pubmed.ncbi.nlm.nih.gov/30821573) | The study reports pharmacokinetic parameters (t1/2, AUC) for Schisandra lignans in rats, but the specific numeric values are not present in the provided evidence text. |
| `Guan_2011.pdf` | Guan J et al., [Pharmacokinetics and tissue distributi…, Zhong yao cai = Zhongyaocai… (2011) | popPK | 9 |  | [22500430](https://pubmed.ncbi.nlm.nih.gov/22500430) | The study reports quantitative PK parameters (Cmax, Tmax, AUC) and a single-compartment model for Schisandrin (a major constituent of Schisandra chinensis) in mice. |
| `Ji_2015.pdf` | Ji D et al., Effects of acupuncture at ST36 on pharm…, Acupuncture in medicine : j… (2015) | popPK | 9 | [10.1136/acupmed-2014-010622](https://doi.org/10.1136/acupmed-2014-010622) | [25712441](https://pubmed.ncbi.nlm.nih.gov/25712441) | The study reports pharmacokinetic parameters for Schisandra chinensis lignans in rats, but the specific numeric values are not present in the provided text, likely residing in tables or figures not included. |
| `Mao_2011.pdf` | Mao S et al., Rapid determination and pharmacokinetic…, Biomedical chromatography :… (2011) | popPK | 9 | [10.1002/bmc.1520](https://doi.org/10.1002/bmc.1520) | [20872910](https://pubmed.ncbi.nlm.nih.gov/20872910) | The paper describes a pharmacokinetic study of Schisandra chinensis lignans in rats, but the specific numeric parameter values are not present in the provided evidence text. |
| `Wei_2013_2.pdf` | Wei B et al., Development of a UFLC-MS/MS method for…, Journal of pharmaceutical a… (2013) | popPK | 9 | [10.1016/j.jpba.2013.01.029](https://doi.org/10.1016/j.jpba.2013.01.029) | [23416367](https://pubmed.ncbi.nlm.nih.gov/23416367) | The paper describes a pharmacokinetic study of Schisandra chinensis lignans in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |
| `Wu_2014.pdf` | Wu X et al., Comparative pharmacokinetics and tissue…, Biomedical chromatography :… (2014) | popPK | 9 | [10.1002/bmc.3122](https://doi.org/10.1002/bmc.3122) | [24474333](https://pubmed.ncbi.nlm.nih.gov/24474333) | The study reports quantitative PK parameters (AUC, Cmax, MRT, CL) for schisandra lignans in rats, but the specific numeric values are not present in the provided evidence text. |
| `Xu_2013.pdf` | Xu H et al., Gender-dependent pharmacokinetics of li…, Journal of ethnopharmacology (2013) | popPK | 9 | [10.1016/j.jep.2013.03.008](https://doi.org/10.1016/j.jep.2013.03.008) | [23501155](https://pubmed.ncbi.nlm.nih.gov/23501155) | The study reports quantitative PK parameters (t1/2, Cmax, AUC) for lignans in rats, but specific numeric values are not present in the provided text, only relative comparisons. |
| `Fu_2021.pdf` | Fu J et al., An integrated strategy using LC-MS/MS c…, Food & function (2021) | popPK | 8 | [10.1039/d1fo01682b](https://doi.org/10.1039/d1fo01682b) | [34606559](https://pubmed.ncbi.nlm.nih.gov/34606559) | The study reports pharmacokinetic parameters for Schisandra chinensis fruit lignans in rats, but the specific numeric values are not present in the provided evidence text. |
| `Wei_2013.pdf` | Wei B et al., UFLC-MS/MS method for simultaneous dete…, Journal of mass spectrometr… (2013) | popPK | 8 | [10.1002/jms.3176](https://doi.org/10.1002/jms.3176) | [23584938](https://pubmed.ncbi.nlm.nih.gov/23584938) | The study reports pharmacokinetic profiles of Schisandra chinensis lignans in rats, but the specific numeric parameter values are not present in the provided evidence. |
| `Zhou_2021.pdf` | Zhou Y et al., Pharmacokinetic and metabolomics approa…, Journal of chromatography.… (2021) | popPK | 8 | [10.1016/j.jchromb.2021.122859](https://doi.org/10.1016/j.jchromb.2021.122859) | [34274605](https://pubmed.ncbi.nlm.nih.gov/34274605) | The study reports a pharmacokinetic analysis of Schisandra chinensis lignans in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence text. |

<sub>queue written 2026-12-13 22:06 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Carrico_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and behavioral effects of nicotine from electronic cigarettes, not schisandra_chinensis_fruit. |
| popPK | Chang_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dictamnine (DIC) and the interaction with schisantherin A, not the PK parameters of schisandra_chinensis_fruit itself. |
| popPK | Chen_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clopidogrel and its metabolite, with Schisandra chinensis acting only as a component of a co-administered herbal preparation (DZSM) rather than the subject drug. |
| popPK | Deng_2024 | irrelevant | 0 | 0 | The study focuses on network pharmacology, transcriptomics, and mechanistic validation (histology, qPCR, Western blot) in rats, with no pharmacokinetic parameters (CL, V, ka, etc.) reported for Schisandra chinensis. |
| popPK | Ding_2019 | relevant | 9 | 0 | The study reports pharmacokinetic parameters (t1/2, AUC) for Schisandra lignans in rats, but the specific numeric values are not present in the provided evidence text. |
| popPK | Ehambarampillai_2025 | irrelevant | 2 | 0 | The paper is a comprehensive review of Schisandra chinensis lignans and does not report original quantitative pharmacokinetic parameter values (CL, V, etc.) in the provided evidence. |
| popPK | Fu_2021 | relevant | 8 | 0 | The study reports pharmacokinetic parameters for Schisandra chinensis fruit lignans in rats, but the specific numeric values are not present in the provided evidence text. |
| popPK | Gao_2023 | irrelevant | 2 | 0 | The study focuses on Schisandrol A (a metabolite/constituent) rather than the whole fruit, and no quantitative PK parameter values (CL, V, etc.) are present in the provided text. |
| popPK | He_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme and transporter regulation in HepG2 cells, not a pharmacokinetic study reporting quantitative disposition parameters for Schisandra chinensis. |
| popPK | Hong_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of toxic components from Psoraleae Fructus and Euodiae Fructus, with Schisandrae Chinensis Fructus serving only as a co-administered herb in the formula, and no PK parameters for Schisandra itself are reported. |
| popPK | Jeong_2017 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytotoxicity and apoptosis in cancer cells, not a pharmacokinetic study. |
| popPK | Jeyaraj_2026 | irrelevant | 2 | 0 | The paper is a review of drug metabolism and interactions for specific lignans (Schisandrol A/B) rather than a primary study reporting quantitative population-PK parameters for the fruit extract itself. |
| popPK | Ji_2015 | relevant | 9 | 2 | The study reports pharmacokinetic parameters for Schisandra chinensis lignans in rats, but the specific numeric values are not present in the provided text, likely residing in tables or figures not included. |
| popPK | Jin_2011 | irrelevant | 0 | 0 | The study investigates the effect of Schisandra sphenanthera (Wuzhi tablet) on the pharmacokinetics of paclitaxel, not the pharmacokinetics of Schisandra chinensis fruit itself. |
| popPK | Kim_2014 | relevant | 10 | 0 | The paper describes a pharmacokinetic study of Schisandra chinensis in rats, but the provided evidence contains only the abstract and method description without any specific numeric PK parameter values (CL, V, etc.). |
| popPK | Lai_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Cyclosporine A (CsA) in the presence of Schisandra chinensis extracts, not the pharmacokinetics of Schisandra chinensis itself. |
| PGx | Lan_2025 | not_relevant | 0 | 0 | The paper analyzes lipid profiles in raw vs. vinegar-processed Schisandra chinensis fruit and does not involve human pharmacogenomics or PK/PD parameters. |
| popPK | Li_2018_2 | irrelevant | 2 | 0 | The study focuses on Schisandrin B (a specific constituent) rather than the whole fruit, and the provided evidence contains no quantitative PK parameters (CL, V, t1/2), only a qualitative AUC ratio. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lamivudine, with Schisandra chinensis used only as a co-administered agent to test for interactions, not as the subject drug. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study is an in-vitro investigation of enzyme inhibition and anti-inflammatory properties, containing no pharmacokinetic data. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ginsenosides (ginseng) and the effect of Schisandra chinensis as a co-administered herb on their absorption, rather than reporting PK parameters for Schisandra chinensis itself. |
| popPK | Liang_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ginsenosides (from Panax Ginseng) and the effect of Schisandra Lignans Extract as a P-gp inhibitor, rather than reporting PK parameters for Schisandra Chinensis fruit itself. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper is a metabolomic profiling study of different plant parts of Schisandra chinensis and does not report any pharmacokinetic parameters. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper is a narrative review of bicyclol (a derivative of Schisandra chinensis) and does not report original quantitative pharmacokinetic parameters for Schisandra chinensis fruit itself. |
| popPK | Liu_2025_2 | irrelevant | 2 | 0 | This is a review article discussing the effects of acupuncture on drug pharmacokinetics, and while it mentions Schisandra chinensis lignans, it does not provide original quantitative PK parameter values (CL, V, etc.) for the drug itself as the primary subject. |
| popPK | Ma_2023 | irrelevant | 2 | 0 | The study focuses on the multi-component formula Dengzhan Shengmai, not Schisandra chinensis fruit as the sole subject, and no specific numeric PK parameters for Schisandra components are provided in the evidence. |
| popPK | Maideen_2021 | irrelevant | 0 | 0 | The paper is a review of beta-blocker interactions and mentions Schisandra chinensis only as a potential interacting herb, without providing any quantitative PK parameters for Schisandra itself. |
| popPK | Makino_2006 | irrelevant | 0 | 0 | The study investigates the effect of schisandra fruit on the pharmacokinetics of nifedipine (a probe drug), not the pharmacokinetic parameters of schisandra fruit itself. |
| popPK | Mao_2011 | relevant | 9 | 0 | The paper describes a pharmacokinetic study of Schisandra chinensis lignans in rats, but the specific numeric parameter values are not present in the provided evidence text. |
| popPK | Marro_2024 | irrelevant | 0 | 0 | The study investigates the effect of Schisandra chinensis extract on CYP enzyme activity and skatole concentrations in pigs, not the pharmacokinetic parameters (CL, V, etc.) of Schisandra chinensis fruit itself. |
| popPK | Mu_2006 | irrelevant | 0 | 0 | The study focuses on the mechanism of PXR activation and the effect of Schisandra on warfarin clearance, not on the pharmacokinetic parameters of Schisandra itself. |
| popPK | Nureye_2025 | irrelevant | 0 | 0 | The paper is a review of medicinal plants for hypertension in Ethiopia and does not contain pharmacokinetic data for Schisandra chinensis fruit. |
| popPK | Ouyang_2022 | irrelevant | 0 | 0 | The paper is a review of Shengmai San (a multi-herb formula) and does not report original quantitative pharmacokinetic parameters for Schisandra chinensis fruit as a single subject drug. |
| popPK | Pi_2012 | irrelevant | 0 | 0 | The study focuses on the correlation between lignan content and antioxidant activity (in vitro/organ assays), not pharmacokinetic parameters. |
| popPK | Prodromou_2024 | irrelevant | 0 | 0 | The study is an in-vitro hepatotoxicity assessment of olive oil formulations and does not involve schisandra_chinensis_fruit or report any pharmacokinetic parameters. |
| popPK | Qin_2014 | irrelevant | 0 | 0 | The study focuses on Schisandra sphenanthera (Wuzhi tablet), not Schisandra chinensis fruit, and reports AUC ratios rather than specific PK parameters for the target drug. |
| popPK | Ramírez-Carrillo_2026 | irrelevant | 0 | 0 | The paper is a review on the production and biological activities of lignans, not a pharmacokinetic study, and contains no quantitative PK parameters for schisandra_chinensis_fruit. |
| popPK | Su_2026 | irrelevant | 0 | 0 | The study focuses on the neuroprotective mechanism of Gomisin N in Parkinson's disease models and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for Schisandra chinensis fruit. |
| popPK | Terrasson_2026 | irrelevant | 0 | 0 | The paper is a review of the phytochemistry and bioactivity of the plant genus Beilschmiedia, not a pharmacokinetic study of Schisandra chinensis fruit. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper is a review of the pharmacological effects of schisandrin (a compound) and does not report quantitative pharmacokinetic parameters for the drug schisandra_chinensis_fruit. |
| popPK | Wei_2013 | relevant | 8 | 0 | The study reports pharmacokinetic profiles of Schisandra chinensis lignans in rats, but the specific numeric parameter values are not present in the provided evidence. |
| popPK | Wei_2013_2 | relevant | 9 | 0 | The paper describes a pharmacokinetic study of Schisandra chinensis lignans in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |
| popPK | Wu_2014 | relevant | 9 | 0 | The study reports quantitative PK parameters (AUC, Cmax, MRT, CL) for schisandra lignans in rats, but the specific numeric values are not present in the provided evidence text. |
| popPK | Wu_2018 | relevant | 9 | 2 | The study reports quantitative PK parameters (CLz/F, AUC, etc.) for Schisandra chinensis lignans in rats, but the specific numeric values are contained in Table 2 and Figure 2, which are not included in the provided evidence text. |
| popPK | Wu_2024 | irrelevant | 2 | 0 | The paper is a review of Schisandrol A (a constituent) and does not provide original quantitative pharmacokinetic parameter values for the drug schisandra_chinensis_fruit itself. |
| popPK | Xiao_2026 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of Alzheimer's disease markers and does not report pharmacokinetic parameters for schisandra_chinensis_fruit. |
| popPK | Xu_2008 | relevant | 10 | 0 | The study reports pharmacokinetic parameters for schizandrin (a major component of Schisandra chinensis fruit) in rats, but the specific numeric values are not present in the provided evidence text. |
| popPK | Xu_2013 | relevant | 9 | 2 | The study reports quantitative PK parameters (t1/2, Cmax, AUC) for lignans in rats, but specific numeric values are not present in the provided text, only relative comparisons. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a review of Gomisin A (a specific lignan) rather than the whole fruit, and it contains no original quantitative pharmacokinetic parameter values (CL, V, ka, etc.). |
| popPK | Xue_2013 | irrelevant | 0 | 0 | The study investigates the effect of Schisandra sphenanthera (Wuzhi tablet) on the pharmacokinetics of cyclosporin A, not the pharmacokinetics of Schisandra chinensis fruit itself. |
| popPK | Yadav_2025 | irrelevant | 0 | 0 | The paper is a review of the anticancer mechanisms of Schisandrin B (a metabolite/constituent) and does not report original quantitative pharmacokinetic parameters for Schisandra chinensis fruit. |
| popPK | Yang_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gastrodin from Tianma granules in rats, not schisandra_chinensis_fruit. |
| popPK | Yang_2022 | irrelevant | 2 | 0 | The paper is a comprehensive review of ethnopharmacology and pharmacokinetics, but the provided evidence contains no original quantitative PK parameter values (CL, V, ka, etc.) for Schisandra chinensis. |
| popPK | Yu_2018 | irrelevant | 0 | 0 | The study investigates the immunomodulatory effects of Schisandra polysaccharides in mice and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Yuandani_2021 | irrelevant | 0 | 0 | The paper is a review of Curcuma species (turmeric) immunomodulatory effects and does not contain pharmacokinetic data for Schisandra chinensis fruit. |
| popPK | Zhai_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cyclophosphamide and its metabolite DCCTX, and the CYP3A inhibition by Gomisin A, rather than the disposition parameters of Schisandra chinensis fruit itself. |
| popPK | Zhai_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclophosphamide (CTX) and its metabolites, not schisandra_chinensis_fruit, which is only used as a co-administered agent to test for herb-drug interactions. |
| popPK | Zhang_2021 | irrelevant | 2 | 0 | The paper is a review article summarizing past research and does not report original quantitative pharmacokinetic parameter values in the provided evidence. |
| popPK | Zhang_2024 | relevant | 8 | 2 | The study reports a PK-PD model for Schisandra chinensis lignans in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided text, likely residing in figures or supplementary material. |
| popPK | Zhao_2026 | irrelevant | 2 | 0 | The study analyzes a multi-herb formulation (Shengmaiyin oral liquid) rather than schisandra_chinensis_fruit alone, and no specific quantitative PK parameters (CL, V, ka) for the fruit or its specific constituents are provided in the evidence. |
| popPK | Zhou_2021 | relevant | 8 | 0 | The study reports a pharmacokinetic analysis of Schisandra chinensis lignans in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence text. |
| popPK | Zhu_1999 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the probe drug antipyrine to evaluate the effect of Schisandra chinensis on drug metabolism, rather than measuring the pharmacokinetic parameters of Schisandra chinensis itself. |
| popPK | Zhu_2000 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the probe drug antipyrine to assess hepatic function, not the pharmacokinetic parameters of Schisandra chinensis itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bschisandra_chinensis_fruit%5D&amp;body=Drug%3A%20schisandra_chinensis_fruit%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_schisandra_chinensis_fruit%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
