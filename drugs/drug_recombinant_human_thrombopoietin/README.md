<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Recombinant Human Thrombopoietin&quot;}]"></div>

# Recombinant Human Thrombopoietin

- **generic name:** Recombinant Human Thrombopoietin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16364](https://go.drugbank.com/drugs/DB16364) · **PubChem:** none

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
| 2026-12-13 07:36 | 3:46 | 0/0/0 | 0/0/0 | 0/0/0 | 78,232/3,098 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 26 matched, 22 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Song_1999.pdf` | Song HF et al., Pharmacokinetics and peripheral platele…, Zhongguo yao li xue bao = A… (1999) | popPK | 10 |  | [10452100](https://pubmed.ncbi.nlm.nih.gov/10452100) | The paper reports specific quantitative pharmacokinetic parameters (half-life, clearance, bioavailability) for recombinant human thrombopoietin in the abstract text. |
| `Wang_2010.pdf` | Wang YM et al., Pharmacodynamics-mediated drug disposit…, The AAPS journal (2010) | popPK | 5 | [10.1208/s12248-010-9234-9](https://doi.org/10.1208/s12248-010-9234-9) | [20963535](https://pubmed.ncbi.nlm.nih.gov/20963535) | The study describes romiplostim (a TPO receptor agonist), not recombinant human thrombopoietin, and the provided evidence contains pharmacodynamic and mechanistic parameters rather than standard disposition parameters like clearance or volume of distribution. |
| `Zhao_2026.pdf` | Zhao X et al., Elastin-like polypeptide enhances the t…, Bioscience, biotechnology,… (2026) | pd | 5 | [10.1093/bbb/zbag014](https://doi.org/10.1093/bbb/zbag014) | [41627289](https://www.ncbi.nlm.nih.gov/pubmed/41627289) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-13 07:36 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Fielder_1997 | irrelevant | 1 | 0 | The study is an in vitro mechanistic investigation of receptor binding and degradation, not a pharmacokinetic study reporting disposition parameters like clearance or half-life. |
| popPK | Kabaya_1996 | irrelevant | 1 | 0 | The paper is a pharmacodynamic study on the effects of PEG-rHuMGDF on hematopoiesis in mice and does not report quantitative pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| popPK | Li_1999 | irrelevant | 2 | 5 | The study provides in vitro pharmacokinetic parameters (clearance rate per platelet, binding sites) rather than in vivo population PK model parameters (CL, V, t1/2) for the drug as a subject. |
| popPK | Liu_2023 | irrelevant | 2 | 0 | The paper mentions a pharmacokinetic study in the title, but the provided evidence contains only efficacy and safety outcomes with no quantitative PK parameter values (CL, V, t1/2, etc.). |
| popPK | Murray_1998 | irrelevant | 0 | 0 | The study reports endogenous Tpo levels and in vitro proliferation data, not pharmacokinetic disposition parameters (CL, V, t1/2) for recombinant human Tpo. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | This is a review on radiomitigators and contains no information regarding recombinant human thrombopoietin or its pharmacokinetics. |
| popPK | Qu_2026 | irrelevant | 0 | 0 | The study focuses on therapeutic outcomes (survival, histology, platelet counts) in a mouse model and explicitly states it did not include rhTPO pharmacokinetic assays. |
| popPK | Sušjan-Leite_2026 | irrelevant | 0 | 0 | The paper is a review on small activating RNAs (saRNAs) and does not report pharmacokinetic parameters for recombinant human thrombopoietin, which is only mentioned as a gene target (THPO) in Table 3. |
| PGx | Tang_2026 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (PK/PD) case but does not involve pharmacogenomic variants affecting recombinant human thrombopoietin. |
| popPK | Vadhan-Raj_2003 | irrelevant | 0 | 0 | The paper is a general review of hematopoietic growth factors and does not report quantitative pharmacokinetic parameters for recombinant human thrombopoietin. |
| popPK | Wang_2010 | irrelevant | 5 | 2 | The study describes romiplostim (a TPO receptor agonist), not recombinant human thrombopoietin, and the provided evidence contains pharmacodynamic and mechanistic parameters rather than standard disposition parameters like clearance or volume of distribution. |
| popPK | Wolff_2001 | irrelevant | 1 | 0 | The abstract mentions pharmacokinetics but provides no quantitative PK parameter values (e.g., clearance, volume, half-life), and the provided text lacks specific numeric disposition data for recombinant_human_thrombopoietin. |
| popPK | Xing_2020 | irrelevant | 0 | 0 | This is a pharmacodynamic/efficacy study evaluating the radiomitigative effects of rhTPO on hematopoiesis and survival, containing no population-pharmacokinetic model or quantitative disposition parameters (CL, V, etc.). |
| popPK | Zhao_2026 | irrelevant | 1 | 0 | The study focuses on thrombopoietin mimetic peptides (TMP) and ELP fusion proteins, with recombinant human thrombopoietin (rhTPO) serving only as a comparator for activity and efficacy, not as the subject of a pharmacokinetic parameterization. |
| popPK | Zou_2022 | irrelevant | 1 | 0 | The paper reports a combined study where the drug is a co-administered agent, and no quantitative PK parameter values (CL, V, etc.) are present in the evidence. |
| popPK | de_1999 | irrelevant | 0 | 0 | The study evaluates the immunogenicity of a thrombopoietin mimetic peptide (GW395058) and does not report pharmacokinetic parameters for recombinant human thrombopoietin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brecombinant_human_thrombopoietin%5D&amp;body=Drug%3A%20recombinant_human_thrombopoietin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_recombinant_human_thrombopoietin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
