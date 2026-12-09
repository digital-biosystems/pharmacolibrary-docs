<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V09D&quot;,&quot;href&quot;:&quot;atc/V09D.md&quot;},{&quot;label&quot;:&quot;technetium (99mTc) disofenin&quot;}]"></div>

# technetium (99mTc) disofenin

- **generic name:** technetium (99mTc) disofenin
- **ATC codes:** `V09DA01`
- **DrugBank:** [DB09164](https://go.drugbank.com/drugs/DB09164) · **PubChem:** none
- **groups:** approved, withdrawn

## About

Technetium-99m disofenin is a diagnostic radiopharmaceutical used to examine liver and reticuloendothelial system function. It is administered intravenously as an injection prepared from a lyophilized powder. The drug is no longer in use because it has been withdrawn.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q22075866](https://www.wikidata.org/wiki/Q22075866), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=technetium_99mtc_disofenin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 07:24 | 0:04 | 0/0/0 | 0/0/0 | 0/0/0 | 4,377/173 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Michael_2006.pdf` | Michael M et al., Relationship of hepatic functional imag…, Journal of clinical oncolog… (2006) | pgx | 8 | [10.1200/JCO.2005.04.8496](https://doi.org/10.1200/JCO.2005.04.8496) | [16896007](https://www.ncbi.nlm.nih.gov/pubmed/16896007) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |

<sub>queue written 2026-11-24 07:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Charearnrad_2003 | irrelevant | 1 | 0 | The study uses technetium-99m DISIDA (diisopropyl iminodiacetic acid) as a diagnostic imaging agent to evaluate diagnostic accuracy, not to model the pharmacokinetics of disofenin. |
| PGx | Charearnrad_2003 | not_relevant | 0 | 0 | The paper investigates the diagnostic accuracy of a nuclear medicine scan (99mTc-DISIDA) and the effect of phenobarbital premedication on that accuracy in infants, reporting no pharmacogenomic effect on the PK/PD of the radiopharmaceutical itself. |
| popPK | Michael_2006 | irrelevant | 0 | 0 | 99mTc-Disofenin is used as a diagnostic imaging probe to assess hepatic function, not as the subject drug for which pharmacokinetic parameters (CL, V, ka, etc.) are reported. |
| PGx | Michael_2006 | not_relevant | 0 | 0 | The drug technetium_99mtc_disofenin is used as a diagnostic imaging probe to assess hepatic function, whereas the pharmacokinetic parameters (SN-38 AUC) and genetic associations (ABCB1/UGT1A1) are reported for the drug irinotecan. |
| popPK | Métayer_2004 | irrelevant | 0 | 0 | The study uses 99mTc-disofenin as a radiolabeling agent to measure gastric emptying in horses, rather than studying the pharmacokinetics of the drug itself as the subject of interest. |
| PGx | Métayer_2004 | not_relevant | 0 | 0 | The study investigates the effect of meal size and composition on gastric emptying in horses and does not report any pharmacogenomic effects. |
| popPK | Rubow_1994 | irrelevant | 0 | 0 | The study does not include technetium-99mtc_disofenin (it lists DISIDA, not disofenin) and focuses on breast milk excretion/dosimetry rather than formal PK parameter estimation (CL, V) for the target drug. |
| PGx | Rubow_1994 | not_relevant | 0 | 0 | The paper discusses radiopharmaceutical excretion in breast milk and does not investigate genetic variants or pharmacogenomic effects on PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btechnetium_99mtc_disofenin%5D&amp;body=Drug%3A%20technetium_99mtc_disofenin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_technetium_99mtc_disofenin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
