<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Adiphenine&quot;}]"></div>

# Adiphenine

- **generic name:** Adiphenine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15795](https://go.drugbank.com/drugs/DB15795) · **PubChem:** none
- **molar mass:** 311.425 g/mol (C20H25NO2) — DrugBank
- **groups:** approved, withdrawn

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Adiphenine">Wikipedia</a></small></p>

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
| 2026-12-11 23:51 | 2:50 | 0/0/0 | 0/0/0 | 0/0/0 | 35,466/1,370 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Beach_1988.pdf` | Beach JE et al., Reversal of inhibition of prolactin sec…, The Journal of pharmacology… (1988) | pd | 4 |  | [3404446](https://www.ncbi.nlm.nih.gov/pubmed/3404446) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-11 23:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Beach_1988 | irrelevant | 0 | 0 | The paper reports in vitro binding affinities (Ki) for muscarinic antagonists, not pharmacokinetic disposition parameters. |
| popPK | Efthymiou_2021 | irrelevant | 0 | 0 | The paper investigates the self-assembly and micelle formation properties of the drug in vitro using scattering and microscopy, not pharmacokinetic disposition parameters. |
| popPK | Free_2001 | irrelevant | 0 | 0 | The study is a mechanistic receptor protection assay where adiphenine is used as a pharmacological tool, not a pharmacokinetic study. |
| popPK | Gentry_2001 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of local anesthetics on nicotinic acetylcholine receptors, not the pharmacokinetics of adiphenine. |
| popPK | Kim_2022 | irrelevant | 0 | 0 | The paper is a high-throughput screening study in zebrafish for neuroprotective compounds and does not investigate the pharmacokinetics of adiphenine. |
| PGx | Le-Niculescu_2021 | not_relevant | 0 | 0 | The paper identifies adiphenine as a repurposed drug candidate based on biomarker matching, but does not report any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Spitzmaul_2009 | irrelevant | 0 | 0 | This is a mechanistic electrophysiology study of receptor binding in vitro, not a pharmacokinetic study. |
| popPK | TANAKA_1955 | irrelevant | 0 | 0 | no_text gate: only 81 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Badiphenine%5D&amp;body=Drug%3A%20adiphenine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_adiphenine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
