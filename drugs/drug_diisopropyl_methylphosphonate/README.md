<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Diisopropyl methylphosphonate&quot;}]"></div>

# Diisopropyl methylphosphonate

- **generic name:** Diisopropyl methylphosphonate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02127](https://go.drugbank.com/drugs/DB02127) · **PubChem:** [CID 3073](https://pubchem.ncbi.nlm.nih.gov/compound/3073)
- **molar mass:** 180.1818 g/mol (C7H17O3P) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Diisopropyl_methylphosphonate">Wikipedia</a></small></p>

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
| 2026-12-15 16:41 | 4:17 | 0/0/0 | 0/0/0 | 0/0/0 | 55,407/1,822 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Patel_2015_2.pdf` | Patel AR et al., Evaluation of Spray BIO-Max DIM-P in Do…, Pharmaceutical research (2015) | popPK | 8 | [10.1007/s11095-015-1620-7](https://doi.org/10.1007/s11095-015-1620-7) | [25576245](https://pubmed.ncbi.nlm.nih.gov/25576245) | The study reports PK parameters for DIM-P in dogs and rats, but the specific numeric values (CL, V, etc.) are not present in the provided abstract, only relative bioavailability changes. |

<sub>queue written 2026-12-15 16:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Gulyás_2025 | irrelevant | 0 | 0 | The paper describes the synthesis and enzymatic inhibition of metallo-β-lactamases by phosphonic acids, not the pharmacokinetics of diisopropyl methylphosphonate. |
| popPK | Hauseman_2025 | irrelevant | 0 | 0 | The paper focuses on the structural biology and mechanism of SHOC2-RAS interaction in cancer, with no mention of diisopropyl methylphosphonate or its pharmacokinetics. |
| popPK | Hopkins_2001 | irrelevant | 0 | 0 | The paper describes a chemical sensor array for detecting diisopropyl methylphosphonate (DIMP) vapors in air, not a pharmacokinetic study of the drug's disposition in a biological system. |
| popPK | Mhaske_2009 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis and antiviral activity of phosphonate analogues, where diisopropyl methylphosphonate is used only as a reagent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Patel_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of DIM-14 (3,3-diindolylmethane-14), not diisopropyl methylphosphonate. |
| popPK | Patel_2015_2 | relevant | 8 | 2 | The study reports PK parameters for DIM-P in dogs and rats, but the specific numeric values (CL, V, etc.) are not present in the provided abstract, only relative bioavailability changes. |
| popPK | Wong_2023 | irrelevant | 0 | 0 | The paper studies perfluoroaryl macrocyclic peptides and their albumin binding, not the pharmacokinetics of diisopropyl methylphosphonate. |
| popPK | Xie_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro activity of STING agonist prodrugs, not the pharmacokinetics of diisopropyl methylphosphonate. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdiisopropyl_methylphosphonate%5D&amp;body=Drug%3A%20diisopropyl_methylphosphonate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_diisopropyl_methylphosphonate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
