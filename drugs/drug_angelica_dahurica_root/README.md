<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Angelica dahurica root&quot;}]"></div>

# Angelica dahurica root

- **generic name:** Angelica dahurica root
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14255](https://go.drugbank.com/drugs/DB14255) · **PubChem:** none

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
| 2026-12-13 11:43 | 4:11 | 0/0/0 | 0/0/0 | 0/0/0 | 65,354/3,957 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 19 matched, 19 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Shi_2020.pdf` | Shi B et al., Effect of co-administration of Acori Ta…, Journal of separation scien… (2020) | popPK | 9 | [10.1002/jssc.201901250](https://doi.org/10.1002/jssc.201901250) | [32222035](https://pubmed.ncbi.nlm.nih.gov/32222035) | The study reports pharmacokinetic parameters for constituents of Angelicae Dahuricae Radix in rats, but the evidence only provides fold-changes relative to a control group rather than absolute numeric values for CL, V, or t1/2. |
| `Xu_2026.pdf` | Xu TT et al., [Pharmacokinetics of three main compone…, Zhongguo Zhong yao za zhi =… (2026) | popPK | 9 | [10.19540/j.cnki.cjcmm.20260530.201](https://doi.org/10.19540/j.cnki.cjcmm.20260530.201) | [42869814](https://pubmed.ncbi.nlm.nih.gov/42869814) | The study reports PK parameters for Angelicae Dahuricae Radix components in rats, but specific numeric values are not present in the provided text. |
| `Zhao_2016.pdf` | Zhao AH et al., Simultaneous determination and pharmaco…, Phytomedicine : internation… (2016) | popPK | 9 | [10.1016/j.phymed.2016.06.015](https://doi.org/10.1016/j.phymed.2016.06.015) | [27444348](https://pubmed.ncbi.nlm.nih.gov/27444348) | The paper describes a pharmacokinetic study of Angelica dahurica coumarins in rats, but the specific numeric parameter values are not present in the provided evidence. |

<sub>queue written 2026-12-13 11:43 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chen_2014 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic mechanism of imperatorin (a component of Angelica dahurica) on TRPV1 channels and does not report any pharmacokinetic parameters. |
| popPK | Cho_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for osthenol (a metabolite/compound from Angelica dahurica), not for the drug entity "angelica_dahurica_root" itself, and does not provide PK parameters for the root extract. |
| popPK | Guan_2017 | irrelevant | 0 | 0 | The study investigates the effect of Angelica dahurica constituents on the pharmacokinetics of docetaxel, not the pharmacokinetics of Angelica dahurica itself. |
| popPK | Hong_2008 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of tetrahydropalmatine (THP), not angelica_dahurica_root, which is only a co-administered component in the extract. |
| popPK | Ishihara_2000 | irrelevant | 0 | 0 | The study investigates the effect of Angelica dahurica extract on the pharmacokinetics of other drugs (tolbutamide and diazepam), not the pharmacokinetic parameters of Angelica dahurica itself. |
| popPK | Jeong_2018 | irrelevant | 0 | 0 | The study investigates the neuroprotective mechanism of a herbal extract in Parkinson's disease models and does not report any pharmacokinetic parameters. |
| popPK | Kwon_2017 | irrelevant | 2 | 0 | The study analyzes a multi-herb formulation (DA-9805) and reports PK for specific markers (imperatorin) rather than the root itself, and no numeric PK parameters are provided in the evidence. |
| popPK | Mottaghipisheh_2021 | irrelevant | 0 | 0 | The paper is a review of oxypeucedanin (a metabolite/compound) and does not report quantitative pharmacokinetic parameters for the drug angelica_dahurica_root itself. |
| PGx | Saruwatari_2014 | not_relevant | 0 | 0 | The study investigates herb-drug interactions (enzyme inhibition) in a general population, not the effect of a specific gene variant on the pharmacokinetics or pharmacodynamics of Angelica dahurica root. |
| popPK | Sheriffdeen_2019 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of caffeine (the probe drug) to assess metabolic inhibition by Angelica dahurica, rather than reporting PK parameters for Angelica dahurica itself. |
| popPK | Shi_2020 | relevant | 9 | 2 | The study reports pharmacokinetic parameters for constituents of Angelicae Dahuricae Radix in rats, but the evidence only provides fold-changes relative to a control group rather than absolute numeric values for CL, V, or t1/2. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The study evaluates in vitro antioxidant and tyrosinase inhibitory activities, not pharmacokinetic parameters. |
| popPK | Wang_2019 | irrelevant | 2 | 0 | The study focuses on the pharmacokinetics of Rhizoma Chuanxiong (CX) constituents (ligustilide, etc.) in rats, with Angelica dahurica (Baizhi) serving only as a co-administered herb in a combination decoction, and no specific PK parameters for Angelica dahurica itself are reported. |
| popPK | Wang_2019_2 | irrelevant | 2 | 0 | The study focuses on a prediction model for a multi-herb formula (YZP) and reports AUC bias ratios rather than standard quantitative disposition parameters (CL, V, ka) for Angelica dahurica root as a standalone subject drug. |
| popPK | Xu_2026 | relevant | 9 | 2 | The study reports PK parameters for Angelicae Dahuricae Radix components in rats, but specific numeric values are not present in the provided text. |
| popPK | Zhao_2016 | relevant | 9 | 0 | The paper describes a pharmacokinetic study of Angelica dahurica coumarins in rats, but the specific numeric parameter values are not present in the provided evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bangelica_dahurica_root%5D&amp;body=Drug%3A%20angelica_dahurica_root%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_angelica_dahurica_root%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
