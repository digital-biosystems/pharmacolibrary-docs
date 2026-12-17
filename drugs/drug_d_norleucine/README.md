<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-norleucine&quot;}]"></div>

# D-norleucine

- **generic name:** D-norleucine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04419](https://go.drugbank.com/drugs/DB04419) · **PubChem:** [CID 456468](https://pubchem.ncbi.nlm.nih.gov/compound/456468)
- **molar mass:** 131.1729 g/mol (C6H13NO2) — DrugBank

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
| 2026-12-15 15:49 | 1:37 | 0/0/0 | 0/0/0 | 0/0/0 | 32,662/1,533 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 13 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Karaki_1994.pdf` | Karaki H et al., Novel antagonist of endothelin ETB1 and…, Biochemical and biophysical… (1994) | pd | 4 | [10.1006/bbrc.1994.2645](https://doi.org/10.1006/bbrc.1994.2645) | [7999018](https://www.ncbi.nlm.nih.gov/pubmed/7999018) | metadata signals extractable PD data (EC50) |
| `Mass_1995.pdf` | Mass J et al., Evidence for atypical endothelin recept…, European journal of pharmac… (1995) | pd | 4 | [10.1016/0014-2999(95)00020-l](https://doi.org/10.1016/0014-2999(95)00020-l) | [7781681](https://www.ncbi.nlm.nih.gov/pubmed/7781681) | metadata signals extractable PD data (EC50) |
| `Ozaki_1994.pdf` | Ozaki S et al., Endothelin ETB receptors couple to two…, The Journal of pharmacology… (1994) | pd | 4 |  | [7932150](https://www.ncbi.nlm.nih.gov/pubmed/7932150) | metadata signals extractable PD data (IC50) |
| `Tayag_1996.pdf` | Tayag EC et al., Rat striatum contains pure population o…, European journal of pharmac… (1996) | pd | 4 | [10.1016/0014-2999(96)00004-0](https://doi.org/10.1016/0014-2999(96)00004-0) | [8739217](https://www.ncbi.nlm.nih.gov/pubmed/8739217) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 15:49 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Fernandez_1995 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of endothelin receptors on dog pial veins, and d_norleucine is only a structural component of the antagonist BQ-788, not the subject of a pharmacokinetic analysis. |
| popPK | Ishikawa_1994 | irrelevant | 0 | 0 | The paper describes the pharmacological profile of an endothelin B-receptor antagonist (BQ-788) which contains D-norleucine as a structural component, but does not report pharmacokinetic parameters for D-norleucine itself. |
| popPK | Karaki_1994 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study of BQ-788 (which contains D-norleucine as a structural component) on isolated tissues, not a pharmacokinetic study of D-norleucine. |
| popPK | Koepp_2002 | irrelevant | 0 | 0 | The paper is a pharmacological study on guinea pig bile duct motility where d_norleucine is only mentioned as part of the chemical name of an antagonist (BQ-788), not as the subject drug for PK analysis. |
| popPK | Mass_1995 | irrelevant | 0 | 0 | The paper is a pharmacological study on endothelin receptors in mouse vas deferens, and d_norleucine is only mentioned as a chemical component of a receptor antagonist (BQ-788), not as the subject drug for PK analysis. |
| popPK | Okada_2002 | irrelevant | 0 | 0 | The paper describes BQ-788, a drug that contains D-norleucine as a structural component, but does not report pharmacokinetic parameters for D-norleucine itself. |
| popPK | Ozaki_1994 | irrelevant | 0 | 0 | no_text gate: only 109 chars of text extracted (&lt; 400) |
| popPK | Tayag_1996 | irrelevant | 0 | 0 | The paper is a receptor binding study in rat striatum where d_norleucine is only a structural component of the antagonist BQ788, not the subject drug for PK analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_norleucine%5D&amp;body=Drug%3A%20d_norleucine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_norleucine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
