<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;TAK-448&quot;}]"></div>

# TAK-448

- **generic name:** TAK-448
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11975](https://go.drugbank.com/drugs/DB11975) · **PubChem:** [CID 46700761](https://pubchem.ncbi.nlm.nih.gov/compound/46700761)

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/MVT-602">Wikipedia</a></small></p>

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
| 2026-12-13 22:52 | 2:45 | 0/0/0 | 0/0/0 | 0/0/0 | 34,309/1,246 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 44 matched, 14 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Moriya_2019.pdf` | Moriya Y et al., The Enhancement of Subcutaneous First-P…, Drug metabolism and disposi… (2019) | popPK | 10 | [10.1124/dmd.119.087148](https://doi.org/10.1124/dmd.119.087148) | [31201213](https://pubmed.ncbi.nlm.nih.gov/31201213) | The study reports quantitative pharmacokinetic parameters for TAK-448 in rats, but the specific numeric values are not present in the provided evidence text. |
| `Kogame_2020.pdf` | Kogame A et al., Pharmacokinetic and pharmacodynamic mod…, Biopharmaceutics & drug dis… (2020) | popPK | 9 | [10.1002/bdd.2245](https://doi.org/10.1002/bdd.2245) | [32562504](https://pubmed.ncbi.nlm.nih.gov/32562504) | The paper describes a PK/PD modeling study for TAK-448 in rats, but the specific numeric PK parameter values (CL, V, etc.) are not present in the provided abstract text. |
| `Tanaka_2018.pdf` | Tanaka A et al., Evaluation of pharmacokinetics/pharmaco…, European journal of pharmac… (2018) | popPK | 9 | [10.1016/j.ejphar.2018.01.012](https://doi.org/10.1016/j.ejphar.2018.01.012) | [29355559](https://pubmed.ncbi.nlm.nih.gov/29355559) | The study reports PK/PD profiles for TAK-448 in rats, but the specific quantitative parameter values (CL, V, etc.) are not present in the provided abstract text. |
| `MacLean_2014.pdf` | MacLean DB et al., Sustained exposure to the investigation…, The Journal of clinical end… (2014) | popPK | 8 | [10.1210/jc.2013-4236](https://doi.org/10.1210/jc.2013-4236) | [24762108](https://pubmed.ncbi.nlm.nih.gov/24762108) | The study reports PK parameters (tmax, t1/2) for TAK-448 in humans, but specific clearance (CL) and volume (V) values are not explicitly listed in the provided text. |

<sub>queue written 2026-12-13 22:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chase_2012 | irrelevant | 0 | 0 | no_text gate: only 31 chars of text extracted (&lt; 400) |
| popPK | Kogame_2020 | relevant | 9 | 0 | The paper describes a PK/PD modeling study for TAK-448 in rats, but the specific numeric PK parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | MacLean_2014 | relevant | 8 | 2 | The study reports PK parameters (tmax, t1/2) for TAK-448 in humans, but specific clearance (CL) and volume (V) values are not explicitly listed in the provided text. |
| popPK | Moriya_2019 | relevant | 10 | 0 | The study reports quantitative pharmacokinetic parameters for TAK-448 in rats, but the specific numeric values are not present in the provided evidence text. |
| popPK | Tanaka_2018 | relevant | 9 | 2 | The study reports PK/PD profiles for TAK-448 in rats, but the specific quantitative parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Weibel_2020 | irrelevant | 0 | 0 | The paper is a network meta-analysis of antiemetic drugs for postoperative nausea and vomiting and does not contain any pharmacokinetic data for tak_448. |
| popPK | Williams_2015 | irrelevant | 0 | 0 | The paper is a review of oncology drug discontinuations and does not contain pharmacokinetic data for tak_448. |
| popPK | unknown_2017 | irrelevant | 0 | 0 | no_text gate: only 20 chars of text extracted (&lt; 400) |
| popPK | unknown_2021 | irrelevant | 0 | 0 | no_text gate: only 24 chars of text extracted (&lt; 400) |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btak_448%5D&amp;body=Drug%3A%20tak_448%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tak_448%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
