<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Gentiana lutea extract&quot;}]"></div>

# Gentiana lutea extract

- **generic name:** Gentiana lutea extract
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16566](https://go.drugbank.com/drugs/DB16566) · **PubChem:** none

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
| 2026-12-13 13:47 | 4:42 | 0/0/0 | 0/0/0 | 0/0/0 | 129,281/4,915 | einfracz / qwen3.8-27b | 4 | 2/2 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 29 returned
- **screened:** 5  ·  **relevant:** 3
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Feng_2013.pdf` | Feng B et al., [Comparative study on pharmacokinetics…, Zhong yao cai = Zhongyaocai… (2013) | popPK | 10 |  | [24218974](https://pubmed.ncbi.nlm.nih.gov/24218974) | The study reports quantitative pharmacokinetic parameters (CL, t1/2, AUC) for Gentianae Radix extract in rats. |
| `Wang_2007.pdf` | Wang CH et al., Pharmacokinetics and bioavailability of…, Journal of pharmaceutical a… (2007) | popPK | 10 | [10.1016/j.jpba.2007.04.036](https://doi.org/10.1016/j.jpba.2007.04.036) | [17560062](https://pubmed.ncbi.nlm.nih.gov/17560062) | The study reports quantitative pharmacokinetic parameters (half-life, AUC) for gentiopicroside, the primary active constituent of Gentiana lutea extract, in rats. |
| `Wang_2004.pdf` | Wang CH et al., Pharmacokinetics and tissue distributio…, European journal of drug me… (2004) | popPK | 9 | [10.1007/BF03190598](https://doi.org/10.1007/BF03190598) | [15537172](https://pubmed.ncbi.nlm.nih.gov/15537172) | The study reports quantitative PK parameters (half-life, Tmax, bioavailability) for gentiopicroside, a major active component of Gentiana, in mice. |

<sub>queue written 2026-12-13 13:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chang-Liao_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gentiopicroside, a specific compound, rather than the gentiana_lutea_extract as a whole, and the subject drug does not match the target. |
| popPK | Feng_2014 | irrelevant | 0 | 0 | The study analyzes gentiopicroside and swertiamarin from Radix Gentianae, which is a different plant species and chemical entity than the specified drug gentiana_lutea_extract. |
| popPK | Fu_2023 | irrelevant | 0 | 0 | The study focuses on in vitro metabolic transformation of gentiopicrin by intestinal bacteria and liver microsomes, not on quantitative pharmacokinetic parameters (CL, V, ka) for gentiana_lutea_extract. |
| popPK | Gao_2026 | irrelevant | 0 | 0 | The paper is a review of iridoids for ischemic stroke and does not report quantitative pharmacokinetic parameters for gentiana_lutea_extract. |
| popPK | Glatthaar-Saalmüller_2011 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral activity (EC50, IC50) of Sinupret (which contains gentiana lutea extract) against viruses, not pharmacokinetic parameters. |
| popPK | Guo_2026 | irrelevant | 0 | 0 | The study investigates gentiopicroside, a different compound, rather than gentiana_lutea_extract. |
| popPK | Jovanović_2024 | irrelevant | 0 | 0 | The study focuses on spasmolytic, antioxidant, and antimicrobial activities of Gentiana asclepiadea (a substitute for G. lutea) and provides only in silico ADME predictions, not quantitative pharmacokinetic parameters (CL, V, etc.) for the extract. |
| popPK | Kou_2022 | irrelevant | 0 | 0 | The paper is a review of the therapeutic potential of plant iridoids in depression and does not report quantitative pharmacokinetic parameters for gentiana_lutea_extract. |
| popPK | Li_2011 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for swertiamarin (a Swertia plant constituent), not gentiana_lutea_extract. |
| popPK | Li_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of swertiamarin, not gentiana_lutea_extract. |
| popPK | Liu_2024 | irrelevant | 2 | 0 | The paper is a review of regulatory mechanisms and does not provide original quantitative pharmacokinetic parameter values for gentiana_lutea_extract or its constituent gentiopicroside. |
| popPK | Lu_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of specific compounds (gentiopicroside, geniposide, etc.) in a complex herbal formula, not the specific drug entity "gentiana_lutea_extract" as a subject. |
| popPK | Sheng_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Swertia pseudochinensis extract, not gentiana_lutea_extract. |
| popPK | Shi_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of swertiamarin (from Swertia), not gentiana_lutea_extract. |
| popPK | Shi_2020_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Acanthopanax senticosus extract (ASEP) in rats, not gentiana_lutea_extract. |
| popPK | Tong_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gentiopicroside (a specific iridoid glycoside), not gentiana_lutea_extract as a whole, and the drug subject does not match the requested entity. |
| popPK | Wang_2007_2 | irrelevant | 0 | 0 | The study investigates gentiopicroside from Gentiana macrophylla, not gentiana_lutea_extract. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Jiuwei Xifeng granules (specifically gentiopicroside, gastrodin, and sweroside), not gentiana_lutea_extract. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study focuses on the mechanism of action (AMPK targeting, gut microbiota) of a gentiopicroside derivative in AD mice, not on pharmacokinetic parameters like clearance or volume. |
| popPK | Wu_2016 | irrelevant | 0 | 0 | The study investigates *Gentiana macrophylla* extract, not *Gentiana lutea* extract, and the specific numeric PK parameters are not provided in the evidence. |
| popPK | Xiong_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gentiopicroside, not gentiana_lutea_extract. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Swertia mussotii Franch, not gentiana_lutea_extract. |
| popPK | Ye_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Swertia cincta extract, not gentiana_lutea_extract. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The paper is a review of Radix Gentianae Macrophyllae (Gentiana macrophylla, etc.), which is a different plant species from the target drug gentiana_lutea_extract, and it does not report specific quantitative PK parameters for the target. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgentiana_lutea_extract%5D&amp;body=Drug%3A%20gentiana_lutea_extract%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gentiana_lutea_extract%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
