<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;sugemalimab&quot;}]"></div>

# sugemalimab

- **generic name:** sugemalimab
- **ATC codes:** `L01FF11`
- **DrugBank:** [DB16641](https://go.drugbank.com/drugs/DB16641) · **PubChem:** none
- **groups:** approved, investigational

## About

Sugemalimab is a monoclonal antibody that acts as a PD-1 inhibitor to treat non-small-cell lung carcinoma. The drug is authorised in the European Union.

<small>⚠️ **Unverified** — written by `qwen3.8-27b` from general knowledge (no Wikidata entry found) and the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Sheng_2026 · V1</text><circle cx="376.9" cy="30.0" r="4" fill="#ef6c00"><title>Sheng_2026 · V1: 3.42 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Wang_2025 · V1</text><circle cx="376.9" cy="46.0" r="4" fill="#ef6c00"><title>Wang_2025 · V1: 3.42 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C2 negative clearance/volume in a covariate scenario or base (implausible — bas…</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: time-varying parameters: CL (cl)</sub> | [Sheng_2026_nlmixr2lib](drugs/drug_sugemalimab/Sugemalimab_Sheng2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 4 | Sheng Y et al., Model-Informed Dosing Regimen of Sugema…, CPT: pharmacometrics & syst… (2026) | [10.1002/psp4.70220](https://doi.org/10.1002/psp4.70220) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states cumhaz</sub> | [↳ nlmixr2lib_os](drugs/drug_sugemalimab/Sugemalimab_Sheng2026_nlmixr2lib_os.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states cumhaz</sub> | [↳ nlmixr2lib_pfs_bicr](drugs/drug_sugemalimab/Sugemalimab_Sheng2026_nlmixr2lib_pfs_bicr.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states cumhaz</sub> | [↳ nlmixr2lib_pfs_inv](drugs/drug_sugemalimab/Sugemalimab_Sheng2026_nlmixr2lib_pfs_inv.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: time-varying parameters: CL (cl)</sub> | [Wang_2025_nlmixr2lib](drugs/drug_sugemalimab/Sugemalimab_Wang2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 4 | Wang K et al., Comprehensive population pharmacokineti…, British journal of clinical… (2025) | [10.1111/bcp.16276](https://doi.org/10.1111/bcp.16276) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=sugemalimab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CD274 (antibody), CD274 (binder), CD274 (blocker).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 20:59 | 0:25 | 5/0/0 | 0/0/0 | 0/0/0 | 7,250/146 | ollama / qwen3.8:27b-mtp-q8_0 | 1 | 0/1 | 1/0 | 4 |

## Coverage

- **PubMed hits:** 2 matched, 2 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 5  ·  extracted 0  ·  needs review 5  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wang_2025.pdf` | Wang K et al., Comprehensive population pharmacokineti…, British journal of clinical… (2025) | popPK | 10 | [10.1111/bcp.16276](https://doi.org/10.1111/bcp.16276) | [39389094](https://pubmed.ncbi.nlm.nih.gov/39389094) | The paper describes a population PK model for sugemalimab, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |

<sub>queue written 2026-10-07 20:59 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Sheng_2026 | relevant | 10 | 2 | The paper describes a population PK model for sugemalimab, but the specific numeric parameter estimates (CL, V, Q) are located in Table S2, which is not included in the provided evidence. |
| popPK | Wang_2025 | relevant | 10 | 0 | The paper describes a population PK model for sugemalimab, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsugemalimab%5D&amp;body=Drug%3A%20sugemalimab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sugemalimab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 20:59 UTC</sub>
