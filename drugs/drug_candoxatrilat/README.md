<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Candoxatrilat&quot;}]"></div>

# Candoxatrilat

- **generic name:** Candoxatrilat
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11623](https://go.drugbank.com/drugs/DB11623) · **PubChem:** [CID 443380](https://pubchem.ncbi.nlm.nih.gov/compound/443380)
- **molar mass:** 399.484 g/mol (C20H33NO7) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Candoxatril">Wikipedia</a></small></p>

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
| 2026-12-15 19:10 | 4:06 | 0/0/0 | 0/0/0 | 0/0/0 | 35,694/2,574 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 17 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kaye_1997.pdf` | Kaye B et al., Formation and pharmacokinetics of the a…, Xenobiotica; the fate of fo… (1997) | popPK | 10 | [10.1080/004982597240046](https://doi.org/10.1080/004982597240046) | [9364744](https://pubmed.ncbi.nlm.nih.gov/9364744) | The paper reports quantitative pharmacokinetic parameters (clearance, half-life, bioavailability) for candoxatrilat in multiple species including humans. |

<sub>queue written 2026-12-15 19:10 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barclay_1991 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of Atrial Natriuretic Factor (ANF) in the presence of candoxatrilat, not the pharmacokinetic parameters of candoxatrilat itself. |
| popPK | Barclay_1992 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of 125I-atrial natriuretic factor (ANF), not candoxatrilat, which is used only as a neutral endopeptidase inhibitor to modify ANF clearance. |
| popPK | Brandt_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of C-type natriuretic peptide (CNP) using candoxatrilat as a co-administered inhibitor, not as the subject drug. |
| popPK | Ferlenga_1995 | irrelevant | 0 | 0 | The study is a mechanistic pharmacology investigation of endothelin-induced contraction in rabbit arteries where candoxatrilat is used as a comparator inhibitor, not a PK study. |
| popPK | Kirk_1993 | irrelevant | 0 | 0 | The study examines the pharmacodynamic effects of candoxatrilat on natriuretic peptide response in rats, not its pharmacokinetic parameters. |
| popPK | Komatsu_1996 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of C-type natriuretic peptide regulation where candoxatrilat is used only as a neutral endopeptidase inhibitor, with no pharmacokinetic parameters reported. |
| popPK | McDowell_1999 | irrelevant | 2 | 0 | The paper is a review describing the rationale and summarizing PK/PD data, but no specific quantitative parameter values (CL, V, etc.) are present in the provided evidence. |
| popPK | Motwani_1993 | irrelevant | 2 | 2 | The study focuses on the pharmacokinetics of exogenous atrial natriuretic peptide (ANP) as the subject, with candoxatrilat serving only as a marker for candoxatril exposure (Cmax reported) rather than the subject of a full PK parameter analysis (CL, V, etc.). |
| popPK | Sansoè_2005 | irrelevant | 0 | 0 | The study focuses on the hemodynamic and hormonal effects of candoxatrilat in cirrhotic rats, not on its pharmacokinetic parameters (CL, V, t1/2). |
| popPK | Wilkins_1992 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of renal and hemodynamic responses to candoxatrilat in rats, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Yoshida_1998 | irrelevant | 0 | 0 | The study reports pharmacodynamic data (NEP inhibition) rather than quantitative pharmacokinetic parameters (CL, V, ka) for candoxatrilat. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcandoxatrilat%5D&amp;body=Drug%3A%20candoxatrilat%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_candoxatrilat%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
