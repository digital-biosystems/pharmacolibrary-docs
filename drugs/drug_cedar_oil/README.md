<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cedar oil&quot;}]"></div>

# Cedar oil

- **generic name:** Cedar oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10917](https://go.drugbank.com/drugs/DB10917) · **PubChem:** none
- **groups:** approved

## About

**Description.** Cedar oil (Juniperus virginiana) allergenic extract is used in allergenic testing.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB10917">DrugBank DB10917</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Korona-Glowniak_2020_urease_activity](drugs/drug_cedar_oil/pd_Korona_Glowniak_2020_urease_activity.md) | urease activity ← cedar_oil · inhibition effect | — | Korona-Glowniak I et al., The In Vitro Activity of Essential Oils…, Molecules (Basel, Switzerla… (2020) | [10.3390/molecules25030586](https://doi.org/10.3390/molecules25030586) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 15:52 | 2:41 | 0/0/0 | 1/0/0 | 0/0/0 | 57,512/4,072 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kim_2015.pdf` | Kim TH et al., In vivo absorption and disposition of α…, Drug metabolism and pharmac… (2015) | popPK | 10 | [10.1016/j.dmpk.2014.12.003](https://doi.org/10.1016/j.dmpk.2014.12.003) | [25857232](https://pubmed.ncbi.nlm.nih.gov/25857232) | The study provides quantitative pharmacokinetic parameters (clearance, volume, half-life, bioavailability) for alpha-cedrene, a constituent of cedarwood oil, in rats. |

<sub>queue written 2026-12-11 15:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Catlin_2016 | irrelevant | 0 | 0 | The study assesses dermal toxicity and benchmark doses for risk assessment, not the quantitative pharmacokinetic disposition parameters (CL, V, etc.) of cedarwood oil. |
| popPK | Eller_2014 | irrelevant | 0 | 0 | The paper describes the bioactivity and repellency of cedarwood oil against pests, containing no pharmacokinetic data for cedar_oil. |
| popPK | Korona-Glowniak_2020 | irrelevant | 0 | 0 | The paper reports in vitro antimicrobial and urease inhibition data, not pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcedar_oil%5D&amp;body=Drug%3A%20cedar_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cedar_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
