<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Kisspeptin-10&quot;}]"></div>

# Kisspeptin-10

- **generic name:** Kisspeptin-10
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16210](https://go.drugbank.com/drugs/DB16210) · **PubChem:** none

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
| 2026-12-12 21:21 | 7:46 | 0/0/0 | 0/0/0 | 0/0/0 | 195,112/4,340 | einfracz / qwen3.8-27b | 5 | 1/4 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 33 matched, 27 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Liu_2013.pdf` | Liu Z et al., LC-MS/MS quantification of a neuropepti…, Journal of chromatography.… (2013) | popPK | 7 | [10.1016/j.jchromb.2013.02.027](https://doi.org/10.1016/j.jchromb.2013.02.027) | [23524040](https://pubmed.ncbi.nlm.nih.gov/23524040) | The study explicitly characterizes the pharmacokinetics of kisspeptin-10 in rats following i.v. administration, but specific quantitative disposition parameters (CL, V, t1/2) are not provided in the text, only qualitative descriptions of rapid elimination and detection limits. |
| `Min_2015.pdf` | Min L et al., RF9 Acts as a KISS1R Agonist In Vivo an…, Endocrinology (2015) | pd | 4 | [10.1210/en.2015-1635](https://doi.org/10.1210/en.2015-1635) | [26418326](https://www.ncbi.nlm.nih.gov/pubmed/26418326) | metadata signals extractable PD data (EC50) |
| `Shah_2026.pdf` | Shah H et al., Deciphering protein-DNA interactions of…, Journal of biomolecular str… (2026) | pd | 4 | [10.1080/07391102.2025.2553344](https://doi.org/10.1080/07391102.2025.2553344) | [40910466](https://www.ncbi.nlm.nih.gov/pubmed/40910466) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 21:20 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Beltramo_2015 | irrelevant | 2 | 0 | The paper describes the design of analogs and reports on hormonal response (LH/FSH), but does not report quantitative PK parameters (CL, V, t1/2) for kisspeptin_10 itself. |
| popPK | Chianese_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of kisspeptin's effect on germ cell progression in amphibian testes, containing no pharmacokinetic or disposition parameters. |
| popPK | Curtis_2010 | irrelevant | 2 | 0 | The paper focuses on the comparative bioactivity of a kisspeptin-10 analog ([dY](1)KP-10) versus native kisspeptin-10, reporting only hormonal response endpoints (LH/testosterone levels) rather than quantitative pharmacokinetic parameters (CL, V, t1/2) for kisspeptin-10 itself. |
| popPK | Dhillo_2005 | irrelevant | 2 | 0 | The study reports pharmacokinetic parameters (half-life, clearance, volume of distribution) for kisspeptin-54, not the specified subject drug kisspeptin_10. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper evaluates the toxicology and dietary risk of bisphenol A (BPA), not the pharmacokinetics of kisspeptin_10. |
| popPK | Fraile-Martínez_2026 | irrelevant | 0 | 0 | The paper is a narrative review on intermittent fasting and sex differences, with no pharmacokinetic data for kisspeptin_10. |
| popPK | George_2011 | irrelevant | 2 | 0 | The study measures pharmacodynamic responses (LH and testosterone secretion) rather than pharmacokinetic parameters (CL, Vd, ka) for kisspeptin-10. |
| popPK | Gutiérrez-Pascual_2009 | irrelevant | 0 | 0 | The study focuses on structure-activity relationships and functional assays (EC50, LH response) rather than pharmacokinetic disposition parameters like clearance or volume of distribution. |
| popPK | Kleynhans_2025 | irrelevant | 2 | 2 | The study characterizes DOTA-KP10 as a radiopharmaceutical (probe) rather than reporting standard PK parameters (CL, V) for kisspeptin-10 itself, providing only a specific blood half-life for the labeled compound. |
| popPK | Liu_2013 | relevant | 7 | 2 | The study explicitly characterizes the pharmacokinetics of kisspeptin-10 in rats following i.v. administration, but specific quantitative disposition parameters (CL, V, t1/2) are not provided in the text, only qualitative descriptions of rapid elimination and detection limits. |
| popPK | Min_2015 | irrelevant | 0 | 0 | The study focuses on the receptor binding affinity (Kd, EC50) and signaling mechanisms of RF9, not the pharmacokinetic disposition parameters (CL, V, t1/2) of kisspeptin_10. |
| popPK | Ozdemir_2025 | irrelevant | 0 | 0 | The study investigates the prevention of ovarian hyperstimulation syndrome using bazedoxifene and fulvestrant, and does not report any pharmacokinetic parameters for kisspeptin_10. |
| popPK | Sawyer_2011 | irrelevant | 0 | 0 | The study investigates the vasoactive potential and mechanism of action of kisspeptin-10 in mouse skin vasculature, not its pharmacokinetic parameters (CL, V, etc.). |
| popPK | Shah_2026 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of kisspeptin-10's effects on ovarian cancer cell lines (proliferation/invasion) and does not report pharmacokinetic disposition parameters (CL, V, half-life, etc.). |
| popPK | Shah_2026_2 | irrelevant | 0 | 0 | no_text gate: only 160 chars of text extracted (&lt; 400) |
| popPK | Talbi_2026 | irrelevant | 0 | 0 | The paper is a neuroanatomical and physiological study of the melanocortin system's role in thermogenesis, not a pharmacokinetic study of kisspeptin_10. |
| popPK | Ten_2010 | irrelevant | 0 | 0 | The study investigates the physiological effects of kisspeptin-10 on renal function (water and sodium excretion) in rats, rather than its pharmacokinetic disposition parameters (CL, V, t1/2, etc.). |
| popPK | Terse_2021 | irrelevant | 2 | 0 | This is a safety study that does not report quantitative pharmacokinetic parameters (CL, Vd, half-life) for kisspeptin_10, noting only that clearance is too rapid for direct measurement and using LH as a surrogate biomarker without providing PK model values. |
| popPK | Ye_2026 | irrelevant | 0 | 0 | The paper is an observational and computational study on the association between smoking and premature ovarian insufficiency, focusing on cotinine as a biomarker, and does not contain pharmacokinetic parameters for kisspeptin_10. |
| popPK | Yeung_2026 | irrelevant | 1 | 0 | The study reports pharmacodynamic effects on gonadotropins and testosterone rather than pharmacokinetic disposition parameters (CL, V, t1/2) for kisspeptin-10. |
| popPK | Zhang_2009 | irrelevant | 0 | 0 | The study is an in vitro electrophysiological investigation of GABA(B) receptor signaling in neurons and does not report pharmacokinetic parameters for kisspeptin-10. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bkisspeptin_10%5D&amp;body=Drug%3A%20kisspeptin_10%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_kisspeptin_10%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
