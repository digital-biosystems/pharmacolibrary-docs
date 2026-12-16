<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Botulinum Toxin Type E&quot;}]"></div>

# Botulinum Toxin Type E

- **generic name:** Botulinum Toxin Type E
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19082](https://go.drugbank.com/drugs/DB19082) · **PubChem:** none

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
| 2026-12-13 07:54 | 4:49 | 0/0/0 | 0/0/0 | 0/0/0 | 94,035/2,940 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 19 matched, 19 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Rahman_2026.pdf` | Rahman E et al., Beyond structural divergence: Multiscal…, Toxicon : official journal… (2026) | pd | 4 | [10.1016/j.toxicon.2025.108946](https://doi.org/10.1016/j.toxicon.2025.108946) | [41386398](https://www.ncbi.nlm.nih.gov/pubmed/41386398) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 07:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Andrews_1999 | irrelevant | 0 | 0 | The paper is a clinical study comparing treatment outcomes (symptoms, manometry) for esophageal achalasia and does not report pharmacokinetic parameters (CL, V, etc.) for botulinum toxin. |
| popPK | Fisher_1998 | irrelevant | 0 | 0 | The paper is a clinical study investigating adverse symptoms (laryngeal secretions/mucociliary transport) in patients receiving botulinum toxin (Botox/Type A), reporting no quantitative pharmacokinetic parameters. |
| popPK | Mathew_2009 | irrelevant | 0 | 0 | The study evaluates the efficacy of onabotulinumtoxinA (Type A) for migraine and does not report pharmacokinetic parameters for botulinum toxin type E. |
| popPK | Nicholson_2025 | irrelevant | 0 | 0 | The study reports pharmacodynamic effects (muscle paralysis scores) rather than pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Raja_2022 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the therapeutic antibody NTM-1633, not the botulinum toxin type E itself. |
| popPK | Schiavone_2025 | irrelevant | 0 | 0 | The paper describes in vitro enzymatic activity and protein engineering of botulinum toxin type E mutants, reporting cleavage percentages and concentrations rather than pharmacokinetic disposition parameters like clearance or volume. |
| popPK | Simpson_1983 | irrelevant | 1 | 0 | The paper describes mechanism of action and structure-activity relationships using in vitro and in vivo potency assays, but reports no pharmacokinetic disposition parameters (CL, V, t1/2). |
| popPK | Tatum_2007 | irrelevant | 0 | 0 | This is a clinical study on achalasia treatments (manometry/impedance) and does not report pharmacokinetic parameters for botulinum toxin type E. |
| popPK | Zepeda-Gómez_2002 | irrelevant | 0 | 0 | The paper is a clinical review of botulinum toxin efficacy in gastrointestinal disorders and does not contain any pharmacokinetic parameters (CL, V, ka, t1/2) or models. |
| popPK | von_2014 | irrelevant | 0 | 0 | The paper is a clinical review of achalasia diagnosis and treatment, mentioning botulinum toxin only as a therapeutic option without any pharmacokinetic parameters or quantitative disposition data. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbotulinum_toxin_type_e%5D&amp;body=Drug%3A%20botulinum_toxin_type_e%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_botulinum_toxin_type_e%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
