<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;AM336&quot;}]"></div>

# AM336

- **generic name:** AM336
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06563](https://go.drugbank.com/drugs/DB06563) · **PubChem:** none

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
| 2026-12-13 01:58 | 1:21 | 0/0/0 | 0/0/0 | 0/0/0 | 27,488/1,322 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fox_1995.pdf` | Fox JA, Irreversible and reversible blockade of…, Pflugers Archiv : European… (1995) | pd | 4 | [10.1007/BF00374813](https://doi.org/10.1007/BF00374813) | [7603842](https://www.ncbi.nlm.nih.gov/pubmed/7603842) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 01:58 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bowersox_1992 | irrelevant | 0 | 0 | The paper describes cardiovascular effects of omega-conopeptides (SNX-111) in rats and does not involve the drug am336 or any PK parameters. |
| popPK | Bowersox_1997 | irrelevant | 0 | 0 | The study reports pharmacokinetics for SNX-111, not am336. |
| popPK | Fox_1995 | irrelevant | 0 | 0 | The paper studies calcium channel currents in human neuroblastoma cells using omega-conopeptides, which are not am336, and contains no pharmacokinetic data. |
| popPK | Kolosov_2011 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of antihyperalgesic effects in rats, reporting ED50 values but no pharmacokinetic parameters (CL, V, ka, etc.) for am336. |
| popPK | Samii_1999 | irrelevant | 0 | 0 | The study investigates ziconotide (SNX-111) for traumatic brain injury in rats and does not report pharmacokinetic parameters for am336. |
| popPK | Schroeder_2004 | irrelevant | 0 | 0 | The paper describes the development of small molecule mimetics for the binding of omega-conotoxins (AM336/CVID) to calcium channels and reports binding affinity (IC50), but contains no pharmacokinetic or disposition parameters. |
| popPK | Smith_2002 | irrelevant | 0 | 0 | The study focuses on pharmacodynamic antinociception and in-vitro substance P release mechanisms, not pharmacokinetic disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bam336%5D&amp;body=Drug%3A%20am336%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_am336%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
