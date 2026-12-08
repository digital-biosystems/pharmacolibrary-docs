<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;cnp520&quot;}]"></div>

# cnp520

- **generic name:** cnp520
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [David_2017_PAGE_CSF_A_40](drugs/drug_cnp520/pd_David_2017_PAGE_CSF_A_40.md) | CSF concentration of Aβ-40 peptide ← CNP520 · indirect response — drug inhibits the production of CSF concentration of Aβ-40 peptide | — | Olivier J David et al., CNP520 Phase III dose selection support…, PAGE (2017) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [David_2018_PAGE_A_40](drugs/drug_cnp520/pd_David_2018_PAGE_A_40.md) | Aβ-40 ← CNP520 · indirect response — drug inhibits the production of Aβ-40 | — | Olivier J David et al., A PKPD model describing the amyloid pre…, PAGE (2018) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [David_2018_PAGE_sAPP](drugs/drug_cnp520/pd_David_2018_PAGE_sAPP.md) | sAPPβ ← CNP520 · indirect response — drug inhibits the production of sAPPβ | — | Olivier J David et al., A PKPD model describing the amyloid pre…, PAGE (2018) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [David_2018_PAGE_sAPP_2](drugs/drug_cnp520/pd_David_2018_PAGE_sAPP_2.md) | sAPPα ← CNP520 · indirect response — drug stimulates the production of sAPPα | — | Olivier J David et al., A PKPD model describing the amyloid pre…, PAGE (2018) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 17:41 | 0:12 | 0/0/0 | 4/0/0 | 0/0/0 | 6,356/1,481 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `David_2017_PAGE.pdf` | Olivier J David et al., CNP520 Phase III dose selection support…, PAGE (2017) | popPK | 6 |  |  | The paper describes a population PK/PD model for CNP520 in humans, but the evidence contains only qualitative model structure descriptions and PD parameters (IC50), with no numeric PK parameter values (CL, V, etc.) present. |

<sub>queue written 2026-12-07 17:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | David_2017_PAGE | relevant | 6 | 1 | The paper describes a population PK/PD model for CNP520 in humans, but the evidence contains only qualitative model structure descriptions and PD parameters (IC50), with no numeric PK parameter values (CL, V, etc.) present. |
| popPK | David_2018_PAGE | irrelevant | 9 | 1 | The paper describes a population PK/PD model for CNP520 in humans, but the evidence text contains no specific numeric parameter values (e.g., CL, V) for CNP520, only qualitative descriptions and PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcnp520%5D&amp;body=Drug%3A%20cnp520%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cnp520%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
