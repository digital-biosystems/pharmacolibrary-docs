<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Bifidobacterium longum infantis&quot;}]"></div>

# Bifidobacterium longum infantis

- **generic name:** Bifidobacterium longum infantis
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14222](https://go.drugbank.com/drugs/DB14222) · **PubChem:** none
- **groups:** approved, investigational, withdrawn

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
| 2026-12-11 15:49 | 2:54 | 0/0/0 | 0/0/0 | 0/0/0 | 81,448/2,158 | einfracz / qwen3.8-27b | 3 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 12 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `An_2007.pdf` | An LN et al., [Gene therapy for melanoma by bifidobac…, Sichuan da xue xue bao. Yi… (2007) | pd | 4 |  | [17294721](https://www.ncbi.nlm.nih.gov/pubmed/17294721) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-11 15:49 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akbaba_2023 | irrelevant | 0 | 0 | The study focuses on the anti-tumor immunotherapeutic effects of B. infantis 35624 and doxorubicin, containing no pharmacokinetic parameters (CL, V, ka, etc.) for the bacterium. |
| popPK | An_2007 | irrelevant | 0 | 0 | The study is an in-vitro gene therapy mechanism study assessing antitumor effects, not a pharmacokinetic study reporting disposition parameters for the bacterium. |
| popPK | Cassís-Nosthas_2026 | irrelevant | 0 | 0 | The study reports bacterial colony-forming units (CFU) counts for probiotics, not pharmacokinetic parameters (CL, V, t1/2) for the drug. |
| popPK | Marashi_2024 | irrelevant | 0 | 0 | The paper is a systematic review regarding the gut microbiome and gastric cancer treatment response, not a pharmacokinetic study of *Bifidobacterium longum infantis*, and contains no PK parameters. |
| popPK | Pogribna_2008 | irrelevant | 0 | 0 | The paper is an in vitro study on bacterial growth and short-chain fatty acid production, not a pharmacokinetic study of Bifidobacterium longum infantis. |
| popPK | Salimon_2026 | irrelevant | 0 | 0 | The paper is a review on azo-dye adulteration of palm oil and does not involve bifidobacterium_longum_infantis or any pharmacokinetic parameters. |
| PGx | Wang_2024 | not_relevant | 0 | 1 | The paper studies the persistence of a probiotic bacterium (Bifidobacterium infantis) in a mouse model, not the pharmacokinetics or pharmacodynamics of a pharmaceutical drug. |
| popPK | Zhang_2022 | irrelevant | 4 | 0 | The paper describes a pharmacokinetic experiment measuring bacterial counts in blood over time, but it does not report standard quantitative disposition parameters (CL, V, ka, half-life) or population-PK model estimates in the provided text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbifidobacterium_longum_infantis%5D&amp;body=Drug%3A%20bifidobacterium_longum_infantis%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bifidobacterium_longum_infantis%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
