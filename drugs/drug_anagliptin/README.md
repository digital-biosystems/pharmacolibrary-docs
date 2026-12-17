<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Anagliptin&quot;}]"></div>

# Anagliptin

- **generic name:** Anagliptin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12417](https://go.drugbank.com/drugs/DB12417) · **PubChem:** [CID 44513473](https://pubchem.ncbi.nlm.nih.gov/compound/44513473)
- **molar mass:** 383.456 g/mol (C19H25N7O2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Anagliptin">Wikipedia</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=anagliptin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: DPP4 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 18:01 | 0:57 | 0/0/0 | 0/0/0 | 0/0/0 | 30,204/1,468 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 9 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Furuta_2013_2.pdf` | Furuta S et al., Pharmacokinetic disposition of anaglipt…, European journal of drug me… (2013) | popPK | 10 | [10.1007/s13318-013-0119-z](https://doi.org/10.1007/s13318-013-0119-z) | [23436178](https://pubmed.ncbi.nlm.nih.gov/23436178) | The paper is a PK study of anagliptin in rats and dogs, but the provided evidence only contains qualitative descriptions and specific values for absorption/excretion percentages and renal clearance, lacking the core compartmental parameters (CL, V, Q, ka) which are likely in tables or figures not included. |
| `Furuta_2013.pdf` | Furuta S et al., Pharmacokinetics and metabolism of [14C…, Xenobiotica; the fate of fo… (2013) | popPK | 8 | [10.3109/00498254.2012.731618](https://doi.org/10.3109/00498254.2012.731618) | [23075005](https://pubmed.ncbi.nlm.nih.gov/23075005) | The study reports PK parameters for anagliptin in humans, including half-life and mass balance, but specific quantitative values for clearance (CL) and volume of distribution (V) are not explicitly listed in the provided text. |

<sub>queue written 2026-12-15 18:01 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abe_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic effect of anagliptin on hepatic insulin clearance (HIC) and glycemic control, not on the pharmacokinetic disposition parameters (CL, V, ka) of anagliptin itself. |
| popPK | Chen_2015 | irrelevant | 1 | 0 | This is a review article discussing the class of DPP-4 inhibitors generally, and the provided evidence contains no specific quantitative pharmacokinetic parameter values (CL, V, etc.) for anagliptin. |
| popPK | Furuta_2013 | relevant | 8 | 4 | The study reports PK parameters for anagliptin in humans, including half-life and mass balance, but specific quantitative values for clearance (CL) and volume of distribution (V) are not explicitly listed in the provided text. |
| popPK | Furuta_2013_2 | relevant | 10 | 2 | The paper is a PK study of anagliptin in rats and dogs, but the provided evidence only contains qualitative descriptions and specific values for absorption/excretion percentages and renal clearance, lacking the core compartmental parameters (CL, V, Q, ka) which are likely in tables or figures not included. |
| popPK | Gong_2020 | irrelevant | 0 | 0 | The paper studies peptides from sea cucumber and uses anagliptin only as a reference for molecular docking, not as the subject of a pharmacokinetic study. |
| popPK | Hong_2026 | irrelevant | 0 | 0 | The paper is a Phase III clinical trial evaluating the efficacy and safety of anagliptin for glycemic control, and it does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life). |
| popPK | Inoue_2019 | irrelevant | 0 | 0 | The study is a model-based meta-analysis of glycemic efficacy (FPG/HbA1c) and does not report pharmacokinetic parameters for anagliptin. |
| popPK | Lo_2018 | irrelevant | 0 | 0 | The paper is a systematic review of clinical efficacy and safety outcomes (HbA1c, BP, etc.) for glucose-lowering agents in diabetes and CKD, and does not report pharmacokinetic parameters for anagliptin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Banagliptin%5D&amp;body=Drug%3A%20anagliptin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_anagliptin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
