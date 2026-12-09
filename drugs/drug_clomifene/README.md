<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G03G&quot;,&quot;href&quot;:&quot;atc/G03G.md&quot;},{&quot;label&quot;:&quot;clomifene&quot;}]"></div>

# clomifene

- **generic name:** clomifene
- **ATC codes:** `G03GB02`
- **DrugBank:** [DB00882](https://go.drugbank.com/drugs/DB00882) · **PubChem:** [CID 2800](https://pubchem.ncbi.nlm.nih.gov/compound/2800)
- **molar mass:** 405.96 g/mol (C26H28ClNO) — DrugBank
- **groups:** approved, investigational

## About

Clomifene is a selective estrogen receptor modulator used to treat anovulatory infertility. The medication is given orally in tablet or capsule form. This agent is widely used and is included in the World Health Organization list of essential medicines.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q418730](https://www.wikidata.org/wiki/Q418730), [Wikipedia](https://en.wikipedia.org/wiki/Clomifene?oldid=1384824868) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=clomifene).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate | DrugBank actor |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate | DrugBank actor |
| — | adrenal gland | `CYP17A1` inhibitor | DrugBank actor |
| — | testis | `CYP17A1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ESR1 (target), ESR2 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 05:18 | 0:08 | 0/0/0 | 0/0/0 | 0/0/0 | 14,315/1,268 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 2 matched, 2 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ghobadi_2008_PAGE.pdf` | C. Ghobadi et al., Pharmacokinetics of oral single-dose cl…, PAGE (2008) | popPK | 10 |  |  | The text explicitly reports quantitative non-compartmental PK parameters (Vd/F, CL/F, t1/2) for clomiphene isomers in the results section. |

<sub>queue written 2026-12-08 05:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Clift_2026 | irrelevant | 0 | 0 | The paper is a clinical outcomes study on testosterone therapy where clomiphene is used as an adjunct treatment, but it does not report any pharmacokinetic parameters (CL, V, ka, etc.) for clomifene. |
| popPK | Loer_2024_PAGE | irrelevant | 4 | 0 | Clomifene is one of many CYP2D6 substrates in a PBPK drug-drug interaction network, but no specific quantitative PK parameters (CL, V, etc.) are reported for it in the text. |
| PGx | Loer_2024_PAGE | not_relevant | 6 | 4 | The paper describes a PBPK modeling framework for CYP2D6 interactions; while clomiphene is included as a substrate in the network, the text only reports aggregate model validation metrics (GMFE) and does not present specific quantitative pharmacogenomic effect sizes for clomiphene. |
| popPK | Mudgal_2022 | irrelevant | 0 | 0 | This is an antiviral mechanism study evaluating the effect of clomifene on alphavirus replication, not a pharmacokinetic study, and no disposition parameters are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bclomifene%5D&amp;body=Drug%3A%20clomifene%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_clomifene%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
