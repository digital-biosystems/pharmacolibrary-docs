<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;3,5-Diiodotyrosine&quot;}]"></div>

# 3,5-Diiodotyrosine

- **generic name:** 3,5-Diiodotyrosine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03374](https://go.drugbank.com/drugs/DB03374) · **PubChem:** [CID 9305](https://pubchem.ncbi.nlm.nih.gov/compound/9305)
- **molar mass:** 432.9816 g/mol (C9H9I2NO3) — DrugBank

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
| 2026-12-15 18:25 | 2:44 | 0/0/0 | 0/0/0 | 0/0/0 | 49,629/1,493 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Groeneweg_2024.pdf` | Groeneweg S et al., Identification of Iodotyrosines as Nove…, Thyroid : official journal… (2024) | pd | 4 | [10.1089/thy.2023.0551](https://doi.org/10.1089/thy.2023.0551) | [38661522](https://www.ncbi.nlm.nih.gov/pubmed/38661522) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 18:25 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper is a mechanistic and efficacy study of 3,5-diiodotyrosine as an APOBEC3B inhibitor in cancer models, reporting binding affinity (KD) and IC50 values, but it does not contain any pharmacokinetic parameters (CL, V, ka, t1/2) or PK modeling for the drug. |
| popPK | Ellis_1977 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a modified insulin (B1-3,5-diiodotyrosine insulin), not 3,5-diiodotyrosine itself as the subject drug. |
| popPK | Groeneweg_2024 | irrelevant | 0 | 0 | no_text gate: only 92 chars of text extracted (&lt; 400) |
| popPK | Handa_2021 | irrelevant | 0 | 0 | The paper focuses on a computational model for thyroid hormone kinetics and TPO inhibition using propylthiouracil and methimazole, with no mention of 35_diiodotyrosine as a subject drug or its PK parameters. |
| popPK | Hruby_1980 | irrelevant | 0 | 0 | The paper reports in vitro structure-activity relationships (potency) of melanocyte stimulating hormone analogues, not pharmacokinetic parameters for 35_diiodotyrosine. |
| popPK | Ning_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacodynamic effects of an APOBEC3B inhibitor (SMC247-9) and its lead compound (3,5-diiodotyrosine) in tumor and inflammation models, without reporting any pharmacokinetic parameters (CL, V, etc.) for 35_diiodotyrosine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B35_diiodotyrosine%5D&amp;body=Drug%3A%2035_diiodotyrosine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_35_diiodotyrosine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
