<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Tominersen&quot;}]"></div>

# Tominersen

- **generic name:** Tominersen
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17924](https://go.drugbank.com/drugs/DB17924) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states csf, cns_tissue1, cns_tissue2</sub> | [Yamamoto_2023_nlmixr2lib](drugs/drug_tominersen/Tominersen_Yamamoto2023_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Yamamoto Y et al., Development of a population pharmacokin…, CPT: pharmacometrics & syst… (2023) | [10.1002/psp4.13001](https://doi.org/10.1002/psp4.13001) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Yamamoto_2026_mHTT](drugs/drug_tominersen/pd_Yamamoto_2026_mHTT.md) | CSF mHTT biomarker turnover ← tominersen | — | Yamamoto Y et al., Quantitative relationship between tomin…, British journal of clinical… (2026) | [10.1002/bcp.70367](https://doi.org/10.1002/bcp.70367) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 00:29 | 6:03 | 1/0/0 | 1/0/0 | 0/0/0 | 220,579/14,571 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 3  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Desai_2026.pdf` | Desai DA et al., Toward a Platform PBPK Model to Charact…, Clinical pharmacology and t… (2026) | popPK | 5 | [10.1002/cpt.70524](https://doi.org/10.1002/cpt.70524) | [42885193](https://pubmed.ncbi.nlm.nih.gov/42885193) | The paper describes a PBPK platform for ASOs including tominersen, but the provided evidence is an abstract lacking any specific numeric disposition parameters (CL, V, etc.). |

<sub>queue written 2026-12-13 00:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Desai_2026 | irrelevant | 5 | 0 | The paper describes a PBPK platform for ASOs including tominersen, but the provided evidence is an abstract lacking any specific numeric disposition parameters (CL, V, etc.). |
| popPK | Gupta_2026 | irrelevant | 0 | 0 | The paper is a review of EEG biomarkers for neurodegenerative diseases and contains no pharmacokinetic data or mention of tominersen. |
| popPK | Shafie_2024 | irrelevant | 0 | 0 | This is a narrative review of Huntington's disease mechanisms and therapies that mentions tominersen qualitatively but contains no pharmacokinetic data or quantitative parameters. |
| popPK | Tabrizi_2022 | irrelevant | 0 | 0 | The paper is a review discussing the background and termination of tominersen trials without reporting any quantitative pharmacokinetic parameters or compartmental models. |
| popPK | Yamamoto_2026 | irrelevant | 3 | 0 | The paper describes a population PKPD model for tominersen, but the quantitative PK parameters (CL, V, Q) are stated to be in a previously reported study (ref 24) or Supplementary Materials not included in the evidence; only pharmacodynamic parameters (IC50) and exposure quartiles are provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btominersen%5D&amp;body=Drug%3A%20tominersen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tominersen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
