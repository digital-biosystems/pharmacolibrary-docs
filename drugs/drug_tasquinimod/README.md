<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Tasquinimod&quot;}]"></div>

# Tasquinimod

- **generic name:** Tasquinimod
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05861](https://go.drugbank.com/drugs/DB05861) · **PubChem:** [CID 54682876](https://pubchem.ncbi.nlm.nih.gov/compound/54682876)
- **molar mass:** 406.361 g/mol (C20H17F3N2O4) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Tasquinimod">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 0.95).">mouse</span> | [Isaacs_2014_3D_HUVEC_sprouting](drugs/drug_tasquinimod/pd_Isaacs_2014_3D_HUVEC_sprouting.md) | endothelial sprouting in the 3D-HUVEC assay ← tasquinimod · direct Emax (saturable) effect | — | Isaacs JT et al., Anti-cancer potency of tasquinimod is e…, Oncotarget (2014) | [10.18632/oncotarget.2378](https://doi.org/10.18632/oncotarget.2378) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 08:33 | 16:13 | 0/0/0 | 1/0/0 | 0/0/0 | 69,650/33,938 | einfracz / kimi-k3.1-pro | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 13 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Gupta_2019 | irrelevant | 0 | 0 | no_text gate: only 110 chars of text extracted (&lt; 400) |
| popPK | Hansson_2011 | irrelevant | 1 | 0 | This is a bioanalytical LC-MS/MS method validation paper for measuring tasquinimod in plasma, with no quantitative pharmacokinetic disposition parameters reported. |
| popPK | Isaacs_2006 | irrelevant | 2 | 0 | Preclinical efficacy study mentioning only effective blood/tumor concentrations, with no quantitative disposition parameters or compartmental PK model reported. |
| popPK | Isaacs_2023 | irrelevant | 2 | 0 | The paper focuses on tasquinimod analog development and mentions pharmacokinetic analyses, but no quantitative tasquinimod disposition parameters or numeric PK values are provided in the evidence. |
| popPK | Newsome_2024 | irrelevant | 0 | 0 | This is a Phase 1b study of subcutaneous ocrelizumab in multiple sclerosis, not tasquinimod, and no tasquinimod PK parameters are reported. |
| popPK | Qi_2026 | irrelevant | 0 | 0 | This is a mechanistic ITP study of tasquinimod's pharmacodynamic effects on megakaryopoiesis with no pharmacokinetic parameters reported. |
| PGx | Schmidt_2022 | not_relevant | 0 | 0 | The paper mentions tasquinimod only as an S100A8/A9 inhibitor reducing fibrosis in a preclinical model, with no pharmacogenomic effect on any PK/PD parameter. |
| popPK | Thomas_2026 | irrelevant | 0 | 0 | In-vitro anticancer design study of tasquinimod-derived analogues with no pharmacokinetic model or numeric disposition parameters for tasquinimod. |
| popPK | Yenerel_2023 | irrelevant | 0 | 0 | The study concerns ravulizumab pharmacokinetics in PNH patients, not tasquinimod or its metabolite. |
| popPK | Yerlikaya_2026 | irrelevant | 0 | 0 | In-vitro cytotoxicity study of 1A4HP where tasquinimod is only a comparator with an IC50 value, with no pharmacokinetic parameters reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btasquinimod%5D&amp;body=Drug%3A%20tasquinimod%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tasquinimod%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
