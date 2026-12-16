<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;anti-alpha5Beta1-integrin antibody&quot;}]"></div>

# anti-alpha5Beta1-integrin antibody

- **generic name:** anti-alpha5Beta1-integrin antibody
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05870](https://go.drugbank.com/drugs/DB05870) · **PubChem:** none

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
| 2026-12-13 11:47 | 4:30 | 0/0/0 | 0/0/0 | 0/0/0 | 27,664/1,477 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ricart_2008.pdf` | Ricart AD et al., Volociximab, a chimeric monoclonal anti…, Clinical cancer research :… (2008) | popPK | 9 | [10.1158/1078-0432.CCR-08-0378](https://doi.org/10.1158/1078-0432.CCR-08-0378) | [19047123](https://pubmed.ncbi.nlm.nih.gov/19047123) | The study reports PK parameters for volociximab (an anti-alpha5beta1 integrin antibody) in humans, but specific numeric values for clearance and volume are not explicitly listed in the provided abstract text, only the half-life at the highest dose. |
| `Bell-McGuinn_2011.pdf` | Bell-McGuinn KM et al., A phase II, single-arm study of the ant…, Gynecologic oncology (2011) | pd | 5 | [10.1016/j.ygyno.2010.12.362](https://doi.org/10.1016/j.ygyno.2010.12.362) | [21276608](https://www.ncbi.nlm.nih.gov/pubmed/21276608) | metadata signals extractable PD data (PK/PD) |

<sub>queue written 2026-12-13 11:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Almokadem_2012 | irrelevant | 2 | 0 | The paper is a review article that summarizes existing data but does not provide original quantitative pharmacokinetic parameter values (CL, V, etc.) in the text. |
| popPK | Besse_2013 | irrelevant | 2 | 0 | The abstract mentions pharmacokinetics were assessed but provides no quantitative PK parameters (CL, V, t1/2) for volociximab. |
| popPK | Ramakrishnan_2006 | irrelevant | 0 | 0 | The paper reports in vitro binding affinities (EC50, Kd, IC50) and in vivo efficacy in a monkey model, but contains no pharmacokinetic disposition parameters (CL, V, t1/2) for the antibody. |
| popPK | Ricart_2008 | relevant | 9 | 2 | The study reports PK parameters for volociximab (an anti-alpha5beta1 integrin antibody) in humans, but specific numeric values for clearance and volume are not explicitly listed in the provided abstract text, only the half-life at the highest dose. |
| popPK | Weekes_2018 | irrelevant | 2 | 0 | The abstract mentions pharmacokinetics were evaluated but provides no quantitative PK parameters (CL, V, t1/2) in the text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Banti_alpha5beta1_integrin_antibody%5D&amp;body=Drug%3A%20anti_alpha5beta1_integrin_antibody%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_anti_alpha5beta1_integrin_antibody%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
