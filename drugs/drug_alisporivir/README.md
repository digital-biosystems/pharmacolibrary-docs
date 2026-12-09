<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;alisporivir&quot;}]"></div>

# alisporivir

- **generic name:** alisporivir
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12139](https://go.drugbank.com/drugs/DB12139) · **PubChem:** [CID 11513676](https://pubchem.ncbi.nlm.nih.gov/compound/11513676)
- **molar mass:** 1216.662 g/mol (C63H113N11O12) — DrugBank
- **groups:** investigational

## About

**Description.** Alisporivir has been used in trials studying the treatment of Hepatitis C and Chronic Hepatitis C.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB12139">DrugBank DB12139</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Guedj_2013_PAGE_viral_load](drugs/drug_alisporivir/pd_Guedj_2013_PAGE_viral_load.md) | viral load ← alisporivir · disease-progression model | — | Jeremie Guedj et al., Modeling Early Viral Kinetics with Alis…, PAGE (2013) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Nguyen_2014_ACoP_2_VK](drugs/drug_alisporivir/pd_Nguyen_2014_ACoP_2_VK.md) | Viral load ← alisporivir · disease-progression model | — | Thi Huyen Tram Nguyen et al., Pharmacokinetic/Viral Kinetic Modeling… (2014) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Nguyen_2014_PAGE_VL](drugs/drug_alisporivir/pd_Nguyen_2014_PAGE_VL.md) | viral load biomarker turnover ← alisporivir | — | Thi Huyen Tram Nguyen et al., Handling data below the quantification…, PAGE (2014) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=alisporivir).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CAMLG (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 23:15 | 2:28 | 0/0/0 | 3/0/0 | 0/0/0 | 6,325/1,977 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 1 matched, 1 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Guedj_2013_PAGE | irrelevant | 3 | 0 | This is a viral kinetics (VK) study that mentions integrating PK effects, but the evidence provided contains no quantitative disposition parameters (CL, V, ka, etc.) for alisporivir, only viral decay rates and effectiveness. |
| popPK | Nguyen_2014_ACoP_2 | relevant | 10 | 2 | The study reports a compartmental pharmacokinetic model for alisporivir (two-compartment, Michaelis-Menten elimination) in humans, but the specific numeric parameter values (CL, V, etc.) are not listed in the provided abstract/evidence. |
| popPK | Nguyen_2014_PAGE | relevant | 4 | 0 | The paper describes a PK model for alisporivir as part of a PK-VK analysis, but no specific numeric PK parameter values (CL, V, ka) are reported in the text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balisporivir%5D&amp;body=Drug%3A%20alisporivir%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_alisporivir%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
