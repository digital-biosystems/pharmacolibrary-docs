<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Apratastat&quot;}]"></div>

# Apratastat

- **generic name:** Apratastat
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13020](https://go.drugbank.com/drugs/DB13020) · **PubChem:** [CID 11452716](https://pubchem.ncbi.nlm.nih.gov/compound/11452716)
- **molar mass:** 414.49 g/mol (C17H22N2O6S2) — DrugBank

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Shu_2011_TNF](drugs/drug_apratastat/pd_Shu_2011_TNF.md) | tumor necrosis factor-alpha release (in vitro) ← apratastat · direct Emax (saturable) effect | — | Shu C et al., Pharmacokinetic-pharmacodynamic modelin…, Journal of clinical pharmac… (2011) | [10.1177/0091270010372389](https://doi.org/10.1177/0091270010372389) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Shu_2011_TNF_2](drugs/drug_apratastat/pd_Shu_2011_TNF_2.md) | tumor necrosis factor-alpha release (ex vivo) ← apratastat · direct Emax (saturable) effect | — | Shu C et al., Pharmacokinetic-pharmacodynamic modelin…, Journal of clinical pharmac… (2011) | [10.1177/0091270010372389](https://doi.org/10.1177/0091270010372389) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Shu_2011_TNF_3](drugs/drug_apratastat/pd_Shu_2011_TNF_3.md) | tumor necrosis factor-alpha release (in vivo, endotoxin-challenged healthy subjects) ← apratastat · inhibition effect | — | Shu C et al., Pharmacokinetic-pharmacodynamic modelin…, Journal of clinical pharmac… (2011) | [10.1177/0091270010372389](https://doi.org/10.1177/0091270010372389) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=apratastat).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: ADAM17 (inhibitor), MMP13 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 09:16 | 3:01 | 0/0/0 | 3/0/0 | 0/0/0 | 7,943/2,532 | einfracz / kimi-k3.1-pro | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Shu_2011.pdf` | Shu C et al., Pharmacokinetic-pharmacodynamic modelin…, Journal of clinical pharmac… (2011) | pd | 5 | [10.1177/0091270010372389](https://doi.org/10.1177/0091270010372389) | [21059888](https://www.ncbi.nlm.nih.gov/pubmed/21059888) | metadata signals extractable PD data (pharmacodynamicmodel) |

<sub>queue written 2026-12-16 09:15 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Shu_2011 | irrelevant | 4 | 2 | Population PK/PD study in healthy subjects, but the evidence reports only PD IC50 values with no numeric apratastat disposition parameters (CL, V, Q, ka). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bapratastat%5D&amp;body=Drug%3A%20apratastat%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_apratastat%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
