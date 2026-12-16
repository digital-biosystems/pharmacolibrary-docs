<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;indomethacin&quot;}]"></div>

# indomethacin

- **generic name:** indomethacin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00328](https://go.drugbank.com/drugs/DB00328) · **PubChem:** [CID 3715](https://pubchem.ncbi.nlm.nih.gov/compound/3715)
- **molar mass:** 357.788 g/mol (C19H16ClNO4) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Indometacin">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| indomethacin | parent | 357.788 | C19H16ClNO4 | DrugBank | [3715](https://pubchem.ncbi.nlm.nih.gov/compound/3715) | Szederkenyi_2024, Yeung_2025 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states skin_slab1, skin_slab2, skin_slab3</sub> | [Szederkenyi_2024_nlmixr2lib](drugs/drug_indomethacin/Indomethacin_Szederkenyi2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Szederkenyi (2024) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states urine</sub> | [Yeung_2025_nlmixr2lib_cmh](drugs/drug_indomethacin/Indomethacin_Yeung2025_nlmixr2lib_cmh.md) | — | nonlinear / manual (no model) | 0 | Yeung (2025) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_ivh](drugs/drug_indomethacin/Indomethacin_Yeung2025_nlmixr2lib_ivh.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_pda](drugs/drug_indomethacin/Indomethacin_Yeung2025_nlmixr2lib_pda.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_uop](drugs/drug_indomethacin/Indomethacin_Yeung2025_nlmixr2lib_uop.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states urine</sub> | [↳ nlmixr2lib_vumc](drugs/drug_indomethacin/Indomethacin_Yeung2025_nlmixr2lib_vumc.md) | — | nonlinear / manual (no model) | 0 |  |  |

## ADME sites

Tissue mappings from ChEMBL metabolism data and ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=indomethacin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP2C9` substrate | ChEMBL metabolism |

<sub>Actors without a tissue in the table: PTGS1 (inhibitor), PTGS2 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:16 | 0:00 | 6/0/0 | 0/0/0 | 0/0/0 | 1,231/77 | einfracz / qwen3.8-27b | 2 | 0/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 7167 matched, 15 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 6  ·  extracted 0  ·  needs review 6  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Somani_2014_PAGE.pdf` | Amit A. Somani et al., Evaluation of changes in oral drug abso…, PAGE (2014) | popPK | 5 |  |  | Indomethacin is one of four drugs used to test a general absorption maturation model, and the evidence text contains no quantitative PK parameter values (CL, V, ka, etc.) for indomethacin. |

<sub>queue written 2026-12-07 22:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Issa_2026_PAGE | irrelevant | 2 | 0 | The study focuses on a new ML modeling framework and reports only performance metrics (logRMSE, PI95) for indomethacin data, without listing specific pharmacokinetic parameter values (CL, V, t1/2). |
| popPK | Petrov_2026_PAGE | irrelevant | 1 | 1 | The paper is a methodological PBPK modeling study where indomethacin is used only as a reference compound to validate blood-brain barrier permeability parameters, without reporting specific systemic disposition parameters like CL, V, or ka. |
| popPK | Saleh_2021_PAGE | irrelevant | 0 | 0 | The study is a PBPK modeling simulation using indomethacin only as one of several example drugs to demonstrate model capability, not a pharmacokinetic study reporting experimental disposition parameters for indomethacin. |
| popPK | Somani_2014_PAGE | irrelevant | 5 | 2 | Indomethacin is one of four drugs used to test a general absorption maturation model, and the evidence text contains no quantitative PK parameter values (CL, V, ka, etc.) for indomethacin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bindomethacin%5D&amp;body=Drug%3A%20indomethacin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_indomethacin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
