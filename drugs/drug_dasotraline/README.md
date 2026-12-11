<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dasotraline&quot;}]"></div>

# Dasotraline

- **generic name:** Dasotraline
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12305](https://go.drugbank.com/drugs/DB12305) · **PubChem:** [CID 9947999](https://pubchem.ncbi.nlm.nih.gov/compound/9947999)
- **molar mass:** 292.2 g/mol (C16H15Cl2N) — DrugBank
- **groups:** investigational

## About

**Description.** Dasotraline is a serotonin, norepinephrine and dopamine reuptake inhibitor (SNDRI) that is under investigation for the treatment of Binge Eating Disorder, Adult Attention Hyperactivity Disorder, Attention Deficit Hyperactivity Disorder, and Adult Attention Deficit Hyperactivity Disorder.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB12305">DrugBank DB12305</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hopkins_2015_ACoP_ADHD_RS_IV](drugs/drug_dasotraline/pd_Hopkins_2015_ACoP_ADHD_RS_IV.md) | ADHD RS-IV total scores ← dasotraline · direct sigmoid Emax (Hill) effect | — | Seth Hopkins et al., Pharmacokinetics and Exposure–Response… (2015) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hopkins_2015_ACoP_DHPG](drugs/drug_dasotraline/pd_Hopkins_2015_ACoP_DHPG.md) | DHPG ← dasotraline · direct linear effect | — | Seth Hopkins et al., Pharmacokinetics and Exposure–Response… (2015) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hopkins_2015_ACoP_time_to_study_dropout](drugs/drug_dasotraline/pd_Hopkins_2015_ACoP_time_to_study_dropout.md) | time to study dropout ← dasotraline · time-to-event model | — | Seth Hopkins et al., Pharmacokinetics and Exposure–Response… (2015) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=dasotraline).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| — | brain | `SLC6A4` inhibitor | DrugBank actor |
| — | platelet | `SLC6A4` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: SLC6A2 (inhibitor), SLC6A3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:03 | 0:13 | 0/0/0 | 3/0/0 | 0/0/0 | 6,255/1,943 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hopkins_2015_ACoP.pdf` | Seth Hopkins et al., Pharmacokinetics and Exposure–Response… (2015) | popPK | 8 |  |  | The paper describes a population PK model and reports a mean half-life (47 h), but specific numeric values for clearance (CL) or volume (V) are not present in the provided text. |

<sub>queue written 2026-12-07 22:02 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Hopkins_2015_ACoP | relevant | 8 | 2 | The paper describes a population PK model and reports a mean half-life (47 h), but specific numeric values for clearance (CL) or volume (V) are not present in the provided text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdasotraline%5D&amp;body=Drug%3A%20dasotraline%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dasotraline%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
