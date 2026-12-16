<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Sambucus nigra flower&quot;}]"></div>

# Sambucus nigra flower

- **generic name:** Sambucus nigra flower
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14688](https://go.drugbank.com/drugs/DB14688) · **PubChem:** none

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
| 2026-12-13 21:41 | 3:14 | 0/0/0 | 0/0/0 | 0/0/0 | 67,695/2,644 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 4 matched, 13 returned
- **screened:** 3  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Frank_2007.pdf` | Frank T et al., Absorption and excretion of elderberry…, Methods and findings in exp… (2007) | popPK | 9 | [10.1358/mf.2007.29.8.1116309](https://doi.org/10.1358/mf.2007.29.8.1116309) | [18040528](https://pubmed.ncbi.nlm.nih.gov/18040528) | The study reports quantitative pharmacokinetic parameters (half-life, renal clearance, AUC) for elderberry anthocyanins in humans. |

<sub>queue written 2026-12-13 21:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Basset_2000 | irrelevant | 0 | 0 | The paper uses Sambucus nigra agglutinin (SNA) as a diagnostic reagent to detect sialic acid on IgA, not as a drug for pharmacokinetic analysis. |
| popPK | Choi_2023 | irrelevant | 0 | 0 | The paper describes an immunotherapy study using Sambucus nigra agglutinin (SNA) as a targeting ligand, not a pharmacokinetic study of Sambucus nigra flower extract. |
| popPK | Ferreira-Santos_2022 | irrelevant | 0 | 0 | The study focuses on in vitro bioaccessibility and toxicity (IC50, ROS) rather than pharmacokinetic parameters like clearance or volume. |
| popPK | Glatthaar-Saalmüller_2011 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral activity (EC50) and cytotoxicity (IC50) of Sinupret®, not pharmacokinetic parameters for sambucus_nigra_flower. |
| popPK | Guhr_2011 | irrelevant | 0 | 0 | The study investigates the efficacy of IVIg in a murine model using Sambucus nigra agglutinin as a fractionation tool, not the pharmacokinetics of Sambucus nigra flower as a drug. |
| popPK | Jonušaite_2021 | irrelevant | 0 | 0 | The paper is a food science study on the antioxidant and antimicrobial properties of Sambucus nigra extract in salmon burgers, containing no pharmacokinetic data. |
| popPK | Lei_2024 | irrelevant | 0 | 0 | The paper is a review of *Sambucus williamsii*, which is a different species from the target drug *Sambucus nigra* flower. |
| popPK | Leung_2002 | irrelevant | 0 | 0 | The paper studies IgA nephropathy and uses Sambucus nigra agglutinin (SNA) as a reagent for lectin binding assays, not as a drug for pharmacokinetic analysis. |
| popPK | McCurdy_2011 | irrelevant | 0 | 0 | The paper focuses on the purification of alpha-1 acid glycoprotein (AGP) and uses Sambucus nigra lectin only as a reagent to test protein conformation, not as the subject drug for pharmacokinetic analysis. |
| popPK | Riswari_2019 | irrelevant | 0 | 0 | The paper uses Sambucus nigra lectin (SNA) as a diagnostic reagent to measure sialic acid levels in dengue patients, not as a drug for pharmacokinetic analysis. |
| popPK | Xiao_2024 | irrelevant | 0 | 0 | The paper is a review of microbiome mechanisms for Sambucus williamsii (a different species than Sambucus nigra) and explicitly states that lignan levels were too low to be detected, providing no quantitative PK parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsambucus_nigra_flower%5D&amp;body=Drug%3A%20sambucus_nigra_flower%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sambucus_nigra_flower%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
