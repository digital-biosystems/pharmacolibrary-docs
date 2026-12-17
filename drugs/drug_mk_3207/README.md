<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;MK-3207&quot;}]"></div>

# MK-3207

- **generic name:** MK-3207
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12424](https://go.drugbank.com/drugs/DB12424) · **PubChem:** [CID 25019940](https://pubchem.ncbi.nlm.nih.gov/compound/25019940)
- **molar mass:** 557.602 g/mol (C31H29F2N5O3) — DrugBank

## popPK records

_not available_

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=mk_3207).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CALCRL (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 16:36 | 4:18 | 0/0/0 | 0/0/0 | 0/0/0 | 109,034/4,381 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 22 matched, 14 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bell_2010 | irrelevant | 0 | 0 | The paper is a medicinal chemistry discovery report that mentions improved oral bioavailability in monkeys but does not provide quantitative pharmacokinetic parameters (CL, V, ka, etc.) for MK-3207. |
| popPK | Bell_2012 | irrelevant | 0 | 0 | The paper focuses on the pharmacodynamics and development of a new analogue (MK-8825) using MK-3207 only as a reference compound, with no PK parameters reported for MK-3207. |
| popPK | Crowley_2015 | irrelevant | 1 | 0 | The paper describes the development of novel oxazolidinone analogs as backups to MK-3207, reporting PK parameters (F, t1/2) for the new compounds in rodents, not for MK-3207 itself. |
| popPK | Ericsson_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of AZD5718, not mk_3207. |
| popPK | Hewitt_2011 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial for migraine treatment and does not report pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Hougaard_2015 | irrelevant | 0 | 0 | The paper is a review of dose-response curves for efficacy and tolerability, not a pharmacokinetic study reporting quantitative disposition parameters for MK-3207. |
| popPK | Kim_2022 | irrelevant | 0 | 0 | The paper is a high-throughput screening study in zebrafish for neuroprotective compounds and does not report pharmacokinetic parameters for mk_3207. |
| popPK | Li_2015 | irrelevant | 2 | 0 | The paper describes a PK/PD model for a biomarker (CIDV) and dose selection, but does not report quantitative disposition parameters (CL, V, ka) for MK-3207 in the provided evidence. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and exposure-response of ubrogepant (MK-1602), while mk_3207 is only mentioned as a discontinued comparator drug. |
| popPK | Salvatore_2010 | irrelevant | 2 | 0 | The paper reports pharmacodynamic and binding data (Ki, KD, CSF/plasma ratio) but lacks quantitative population pharmacokinetic parameters (CL, V, ka) for MK-3207. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmk_3207%5D&amp;body=Drug%3A%20mk_3207%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mk_3207%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
