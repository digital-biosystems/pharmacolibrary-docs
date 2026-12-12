<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Certoparin&quot;}]"></div>

# Certoparin

- **generic name:** Certoparin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09261](https://go.drugbank.com/drugs/DB09261) · **PubChem:** none
- **groups:** approved

## About

**Description.** Certoparin is part of the heparins of low molecular weight that presents high activity against the coagulation factor Xa. It is normally used to prevent deep venous thrombosis.

**Indication.** Used in the prevention and treatment of venous thromboembolism (deep vein thrombosis and pulmonary embolism) and in the treatment of myocardial infarction.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB09261">DrugBank DB09261</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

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
| 2026-12-12 01:25 | 2:13 | 0/0/0 | 0/0/0 | 0/0/0 | 36,046/1,907 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 14 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Krieter_2015.pdf` | Krieter DH et al., Pharmacokinetics of Certoparin During I…, Artificial organs (2015) | popPK | 7 | [10.1111/aor.12475](https://doi.org/10.1111/aor.12475) | [25900127](https://pubmed.ncbi.nlm.nih.gov/25900127) | The study reports a specific plasma half-life (2.0 ± 0.7 h) and qualitative disposition data (dialysate elimination, membrane adsorption) for certoparin in humans, though full compartmental parameters (CL, V) are not explicitly listed as numeric values in the provided text. |

<sub>queue written 2026-12-12 01:25 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Atiq_2015 | relevant | 5 | 4 | The paper is a systematic review that reports pooled/derived quantitative parameters (Cmax, AUC ratios, and qualitative clearance/half-life changes) for certoparin in renal insufficiency, but it lacks a primary compartmental or population PK model with absolute CL/V values. |
| popPK | Deepa_2003 | irrelevant | 0 | 0 | The study is a mechanistic/toxicology study evaluating the renoprotective effects of certoparin in rats, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Hao_2019 | irrelevant | 0 | 0 | The paper is a general review of low molecular weight heparins and does not report original quantitative pharmacokinetic parameters for certoparin. |
| popPK | Harenberg_2002 | irrelevant | 2 | 0 | The paper reports clinical outcomes and pharmacodynamic anti-Xa activity (effect) rather than quantitative pharmacokinetic disposition parameters (CL, V, t1/2) for certoparin. |
| popPK | Hoffmann_2002 | irrelevant | 4 | 0 | The study reports pharmacodynamic activity (anti-FXa, Heptest) and urinary excretion percentages, but lacks explicit compartmental pharmacokinetic parameters like clearance (CL) or volume (V) required for PPK extraction. |
| popPK | Maddineni_2006 | irrelevant | 0 | 0 | The paper is a review on product individuality and generic equivalency of LMWHs (focusing on enoxaparin) and does not report quantitative PK parameters for certoparin. |
| popPK | Och_2024_PAGE | relevant | 9 | 0 | The paper describes a population PK model for certoparin, but the specific numeric parameter values (CL, V, Q, etc.) are not listed in the provided evidence, which only reports model performance metrics (MRD). |
| popPK | Piazolo_1997 | irrelevant | 4 | 1 | The study reports semi-quantitative metrics (T1/2, Amax, AUC) without specific numeric values, and certoparin is one of two LMMHs compared in rats. |
| popPK | Scheuch_2007 | irrelevant | 2 | 1 | The study reports qualitative pharmacodynamic and exposure metrics (AUC of anti-FXa activity) rather than quantitative PK parameters (CL, V, ka) for certoparin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcertoparin%5D&amp;body=Drug%3A%20certoparin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_certoparin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
