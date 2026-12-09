<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G03A&quot;,&quot;href&quot;:&quot;atc/G03A.md&quot;},{&quot;label&quot;:&quot;etonogestrel&quot;}]"></div>

# etonogestrel

- **generic name:** etonogestrel
- **ATC codes:** `G03AC08`
- **DrugBank:** [DB00294](https://go.drugbank.com/drugs/DB00294) · **PubChem:** [CID 6917715](https://pubchem.ncbi.nlm.nih.gov/compound/6917715)
- **molar mass:** 324.4565 g/mol (C22H28O2) — DrugBank
- **groups:** approved, investigational

## About

Etonogestrel is a progestogen contraceptive used to prevent pregnancy and treat endometriosis. It is administered via a subcutaneous implant in the arm or a vaginal ring. The drug is widely approved globally and used by millions of women.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q3733839](https://www.wikidata.org/wiki/Q3733839), [Wikipedia](https://en.wikipedia.org/wiki/Etonogestrel?oldid=1372664488) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=etonogestrel).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| distribution | blood | `ALB` binder | DrugBank actor |
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: PGR (target), SHBG (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 14:13 | 0:01 | 0/0/0 | 0/0/0 | 0/0/0 | 1,725/91 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Encinas_2019_PAGE.pdf` | Esther Encinas et al., Use of modeling and simulation methods…, PAGE (2019) | popPK | 9 |  |  | The paper describes a compartmental PK model for etonogestrel and ethinyl estradiol from a vaginal ring, but the specific numeric parameter values (CL, V, etc.) are not explicitly listed in the provided text, only summary metrics like PE and T/R ratios. |

<sub>queue written 2026-12-07 14:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Encinas_2019_PAGE | relevant | 9 | 2 | The paper describes a compartmental PK model for etonogestrel and ethinyl estradiol from a vaginal ring, but the specific numeric parameter values (CL, V, etc.) are not explicitly listed in the provided text, only summary metrics like PE and T/R ratios. |
| popPK | Jensen_2023 | irrelevant | 0 | 0 | The paper describes a method validation for monitoring compliance in contraceptive studies, reporting no quantitative pharmacokinetic parameters (CL, V, ka, etc.) for etonogestrel. |
| popPK | Vicente_2008 | irrelevant | 0 | 0 | The study evaluates metabolic and clinical outcomes in diabetic women, not the pharmacokinetic parameters (e.g., clearance, volume) of etonogestrel. |
| popPK | Wernick_2024 | irrelevant | 0 | 0 | The study evaluates body mass index changes and contains no pharmacokinetic parameters for etonogestrel. |
| popPK | Young_2025 | irrelevant | 0 | 0 | The paper is an immunological study examining HIV susceptibility markers (CCR5, CD4) in response to hormonal contraception and does not report pharmacokinetic parameters for etonogestrel. |
| popPK | de_1986 | irrelevant | 0 | 0 | The study reports in-vitro release kinetics of 3-keto-desogestrel and ethinylestradiol from a device, not pharmacokinetic parameters for etonogestrel. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Betonogestrel%5D&amp;body=Drug%3A%20etonogestrel%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_etonogestrel%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
