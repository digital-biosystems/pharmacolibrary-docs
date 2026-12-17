<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dulanermin&quot;}]"></div>

# Dulanermin

- **generic name:** Dulanermin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12349](https://go.drugbank.com/drugs/DB12349) · **PubChem:** none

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
| 2026-12-14 14:27 | 3:11 | 0/0/0 | 0/0/0 | 0/0/0 | 72,603/2,605 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 21 matched, 21 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cheah_2015 | irrelevant | 2 | 1 | The study reports only sparse descriptive PK data (mean Cmax and qualitative clearance time) without quantitative compartmental parameters (CL, V, t1/2) or a population PK model. |
| popPK | Fuior_2026 | irrelevant | 0 | 0 | The paper is a review of TRAIL biology and cancer therapies, with no mention of dulanermin or its pharmacokinetic parameters. |
| popPK | Herbst_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rhApo2L/TRAIL, not dulanermin. |
| popPK | Kelley_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Apo2L/TRAIL, not dulanermin. |
| popPK | Kim_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Apo2L/TRAIL nanoparticles, not dulanermin. |
| popPK | Morrison_2005 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on apoptosis in ovarian carcinoma cells and does not involve dulanermin or pharmacokinetic parameters. |
| popPK | Pan_2011 | irrelevant | 0 | 0 | The paper reports pharmacodynamic biomarkers (caspase 3/7, gDNA) rather than pharmacokinetic parameters (CL, V, t1/2) for dulanermin. |
| popPK | Shim_2017 | irrelevant | 0 | 0 | The paper describes an in-vitro bioassay for drozitumab, a different drug, and contains no pharmacokinetic data for dulanermin. |
| popPK | Singh_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of autophagy and cell death in prostate cancer cell lines, containing no pharmacokinetic parameters for dulanermin. |
| popPK | Soria_2010 | irrelevant | 2 | 0 | The abstract mentions that PK parameters were recorded but does not provide any quantitative disposition values (CL, V, t1/2) for dulanermin. |
| popPK | Subbiah_2023 | irrelevant | 0 | 0 | The paper studies INBRX-109, not dulanermin, and does not report pharmacokinetic parameters for dulanermin. |
| popPK | Tsai_2006 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on esophageal cancer cells and does not involve dulanermin or any pharmacokinetic parameters. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is a Mendelian randomization study on breast cancer and lipid metabolism, with no mention of dulanermin or pharmacokinetic parameters. |
| popPK | Wiezorek_2010 | irrelevant | 0 | 0 | The paper is a review of death receptor agonists for cancer and does not mention dulanermin or report any pharmacokinetic parameters. |
| popPK | Xiang_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Apo2L/TRAIL, not dulanermin. |
| popPK | Ziauddin_2006 | irrelevant | 0 | 0 | The paper studies valproic acid and Apo2L/TRAIL in vitro, not dulanermin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdulanermin%5D&amp;body=Drug%3A%20dulanermin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dulanermin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
