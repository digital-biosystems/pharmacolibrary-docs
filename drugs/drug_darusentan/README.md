<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Darusentan&quot;}]"></div>

# Darusentan

- **generic name:** Darusentan
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04883](https://go.drugbank.com/drugs/DB04883) · **PubChem:** [CID 177236](https://pubchem.ncbi.nlm.nih.gov/compound/177236)
- **molar mass:** 410.4199 g/mol (C22H22N2O6) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Darusentan">Wikipedia</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=darusentan).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: EDNRA (target), EDNRB (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 03:12 | 0:52 | 0/0/0 | 0/0/0 | 0/0/0 | 5,362/533 | einfracz / qwen4.0-35b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 8 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bahde_2014 | irrelevant | 0 | 0 | This is a pharmacodynamic/mechanistic study of darusentan's effect on hepatic ischemia and cell transplantation outcomes; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Bergler-Klein_2004 | irrelevant | 1 | 0 | This is a pharmacodynamic/clinical efficacy study reporting hemodynamic and neurohumoral endpoints, with no pharmacokinetic parameters (CL, V, Q, ka, half-life) for darusentan. |
| popPK | Buss_2006 | irrelevant | 0 | 0 | Darusentan is used only as a pharmacological tool (ETA receptor antagonist) to probe endothelin-mediated NE reuptake impairment; no PK or disposition parameters are reported for darusentan. |
| popPK | Epstein_2008 | irrelevant | 1 | 0 | This is a narrative review summarizing efficacy and safety of darusentan; no quantitative PK parameters (CL, V, Q, ka, half-life) are reported in the provided evidence. |
| popPK | Humphreys_2003 | irrelevant | 0 | 0 | This is a medicinal chemistry/lead optimization paper about endothelin receptor antagonist analogues (BMS-193884 series); darusentan is not the subject drug and no quantitative PK parameters for darusentan are reported. |
| popPK | Murugesan_2003 | irrelevant | 2 | 1 | This is a medicinal chemistry/SAR discovery paper for BMS-207940, not darusentan; only vague PK mentions (clearance "higher", bioavailability 100%) without quantitative values for darusentan. |
| popPK | Nakov_2002 | irrelevant | 1 | 0 | This is a clinical efficacy/safety trial reporting blood pressure outcomes only, with no pharmacokinetic or disposition parameters for darusentan. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdarusentan%5D&amp;body=Drug%3A%20darusentan%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_darusentan%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
