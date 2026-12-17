<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;paquinimod&quot;}]"></div>

# paquinimod

- **generic name:** paquinimod
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13118](https://go.drugbank.com/drugs/DB13118) · **PubChem:** [CID 54684617](https://pubchem.ncbi.nlm.nih.gov/compound/54684617)
- **molar mass:** 350.418 g/mol (C21H22N2O3) — DrugBank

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
| 2026-12-17 03:51 | 3:28 | 0/0/0 | 0/0/0 | 0/0/0 | 52,516/1,094 | einfracz / qwen4.0-35b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bengtsson_2012.pdf` | Bengtsson AA et al., Pharmacokinetics, tolerability, and pre…, Arthritis and rheumatism (2012) | popPK | 5 | [10.1002/art.33493](https://doi.org/10.1002/art.33493) | [22131101](https://pubmed.ncbi.nlm.nih.gov/22131101) | The paper is a PK study of paquinimod in SLE patients, but the abstract only mentions linear PK qualitatively; no numeric parameter values (CL, V, t½, Cmax, AUC) are present in the provided evidence. |

<sub>queue written 2026-12-17 03:50 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bengtsson_2012 | relevant | 5 | 1 | The paper is a PK study of paquinimod in SLE patients, but the abstract only mentions linear PK qualitatively; no numeric parameter values (CL, V, t½, Cmax, AUC) are present in the provided evidence. |
| popPK | Boros_2020 | irrelevant | 1 | 0 | This is a narrative review of kynurenine and quinoline-3-carboxamide derivatives with no original quantitative pharmacokinetic parameters for paquinimod. |
| popPK | Miura_2024 | irrelevant | 1 | 0 | This is an efficacy/biomarker study of paquinimod in a bleomycin mouse model and a clinical cohort; no quantitative PK parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Shankar_2021 | irrelevant | 0 | 0 | Paquinimod is used only as a pharmacological tool/inhibitor of S100A9 in a mouse infection model; no pharmacokinetic parameters are reported. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | Paquinimod is used only as a pharmacological tool (S100A8/A9 inhibitor) to validate the mechanism of arctigenin; no pharmacokinetic parameters for paquinimod are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaquinimod%5D&amp;body=Drug%3A%20paquinimod%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_paquinimod%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
