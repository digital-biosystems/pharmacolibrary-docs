<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;ISIS 104838&quot;}]"></div>

# ISIS 104838

- **generic name:** ISIS 104838
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16201](https://go.drugbank.com/drugs/DB16201) · **PubChem:** none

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
| 2026-12-14 16:04 | 0:55 | 0/0/0 | 0/0/0 | 0/0/0 | 22,829/1,440 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Geary_2003.pdf` | Geary RS et al., Pharmacokinetics of a tumor necrosis fa…, Drug metabolism and disposi… (2003) | popPK | 10 | [10.1124/dmd.31.11.1419](https://doi.org/10.1124/dmd.31.11.1419) | [14570775](https://pubmed.ncbi.nlm.nih.gov/14570775) | The paper is a primary PK study for ISIS 104838, but the provided evidence contains only qualitative descriptions and ranges (e.g., half-life 15-45 min, bioavailability 80-100%) rather than specific numeric parameter values like CL or V. |
| `Raoof_2004.pdf` | Raoof AA et al., Oral bioavailability and multiple dose…, Journal of pharmaceutical s… (2004) | popPK | 9 | [10.1002/jps.20051](https://doi.org/10.1002/jps.20051) | [15124202](https://pubmed.ncbi.nlm.nih.gov/15124202) | The study reports PK parameters for ISIS 104838, but specific numeric values for clearance, volume, or half-life are not present in the provided text, only bioavailability percentages. |
| `Sewell_2002.pdf` | Sewell KL et al., Phase I trial of ISIS 104838, a 2'-meth…, The Journal of pharmacology… (2002) | popPK | 9 | [10.1124/jpet.102.036749](https://doi.org/10.1124/jpet.102.036749) | [12438559](https://pubmed.ncbi.nlm.nih.gov/12438559) | The paper reports quantitative PK parameters (half-life, bioavailability, Cmax timing) for ISIS 104838 in humans, though specific clearance or volume values are not explicitly listed in the text. |
| `Raoof_2002.pdf` | Raoof AA et al., Effect of sodium caprate on the intesti…, European journal of pharmac… (2002) | popPK | 8 | [10.1016/s0928-0987(02)00162-8](https://doi.org/10.1016/s0928-0987(02)00162-8) | [12393140](https://pubmed.ncbi.nlm.nih.gov/12393140) | The study reports PK parameters (AUC, Cmax, Tmax) for ISIS 104838 in pigs, but specific numeric values are not present in the provided text. |

<sub>queue written 2026-12-14 16:04 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baek_2010 | irrelevant | 2 | 0 | The study is in vitro and reports intrinsic clearance (CLint) rather than in vivo population PK parameters (CL, V, t1/2) for the subject drug. |
| popPK | Geary_2003 | relevant | 10 | 2 | The paper is a primary PK study for ISIS 104838, but the provided evidence contains only qualitative descriptions and ranges (e.g., half-life 15-45 min, bioavailability 80-100%) rather than specific numeric parameter values like CL or V. |
| popPK | Raoof_2002 | relevant | 8 | 2 | The study reports PK parameters (AUC, Cmax, Tmax) for ISIS 104838 in pigs, but specific numeric values are not present in the provided text. |
| popPK | Raoof_2004 | relevant | 9 | 2 | The study reports PK parameters for ISIS 104838, but specific numeric values for clearance, volume, or half-life are not present in the provided text, only bioavailability percentages. |
| popPK | Shen_2016 | irrelevant | 0 | 0 | The paper focuses on the immunological effects (complement activation) of the drug, not on the extraction of quantitative pharmacokinetic parameters like clearance or volume. |
| popPK | Tillman_2008 | irrelevant | 2 | 0 | The paper reports oral bioavailability (9.5%) but does not provide quantitative disposition parameters like clearance (CL), volume (V), or half-life (t1/2) required for PK modeling. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bisis_104838%5D&amp;body=Drug%3A%20isis_104838%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_isis_104838%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
