<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cipepofol&quot;}]"></div>

# Cipepofol

- **generic name:** Cipepofol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16295](https://go.drugbank.com/drugs/DB16295) · **PubChem:** none
- **molar mass:** 204.313 g/mol (C14H20O) — DrugBank
- **groups:** investigational

## About

**Description.** HSK-3486 is under investigation in clinical trial NCT04620031 (A Study Evaluating Sedation of Intravenous Administration of HSK3486 Injectable Emulsion in ICU Patients Undergoing Mechanical Ventilation).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB16295">DrugBank DB16295</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| cipepofol | parent | 204.313 | C14H20O | DrugBank | — | Liu_2024, Wang_2026, Zhu_2026 |

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Wang_2026 · CL</text><circle cx="378.8" cy="30.0" r="4" fill="#66bb6a"><title>Wang_2026 · CL: 34.63 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Liu_2024 · CL</text><circle cx="476.9" cy="46.0" r="4" fill="#66bb6a"><title>Liu_2024 · CL: 66.04 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Liu_2024 · V1</text><circle cx="381.7" cy="30.0" r="4" fill="#66bb6a"><title>Liu_2024 · V1: 3.53 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Wang_2026 · V1</text><circle cx="530.0" cy="46.0" r="4" fill="#66bb6a"><title>Wang_2026 · V1: 9.361 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces with caveats" data-sim="no"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Liu_2024_nlmixr2lib](drugs/drug_cipepofol/Cipepofol_Liu2024_nlmixr2lib.md) | — | 3-compartment (no model) | 6 | Liu (2024) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces with caveats" data-sim="no"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Wang_2026_nlmixr2lib](drugs/drug_cipepofol/Cipepofol_Wang2026_nlmixr2lib.md) | — | 3-compartment (no model) | 6 | Wang (2026) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect</sub> | [Zhu_2026_nlmixr2lib](drugs/drug_cipepofol/Cipepofol_Zhu2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Zhu J et al., From pharmacokinetics to precision dosi…, Frontiers in pharmacology (2026) | [10.3389/fphar.2026.1764590](https://doi.org/10.3389/fphar.2026.1764590) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Xu_2026_PAGE_BIS](drugs/drug_cipepofol/pd_Xu_2026_PAGE_BIS.md) | bispectral index ← ciprofol · indirect response — drug inhibits the production of bispectral index | — | Haiping Xu et al., Population Pharmacokinetic-Pharmacodyna…, PAGE (2026) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 23:47 | 0:11 | 3/0/0 | 1/0/0 | 0/0/0 | 7,790/2,072 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 10 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 3  ·  extracted 2  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Xu_2026_PAGE | irrelevant | 2 | 1 | The paper studies ciprofol, a different drug than cipepofol (despite phonetic similarity, they are distinct GABA-A agonists in the evidence context). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcipepofol%5D&amp;body=Drug%3A%20cipepofol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cipepofol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
