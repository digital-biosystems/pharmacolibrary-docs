<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;g-csf&quot;}]"></div>

# g-csf

- **generic name:** g-csf
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Deyme_2019_PAGE_maturation](drugs/drug_g_csf/pd_Deyme_2019_PAGE_maturation.md) | maturation ← G-CSF · direct Emax (saturable) effect | — | Laure Deyme et al., Optimizing FOLFIRINOX regimen in pancre…, PAGE (2019) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Deyme_2019_PAGE_proliferation](drugs/drug_g_csf/pd_Deyme_2019_PAGE_proliferation.md) | proliferation ← G-CSF · direct Emax (saturable) effect | — | Laure Deyme et al., Optimizing FOLFIRINOX regimen in pancre…, PAGE (2019) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Pigeolet_2009_PAGE_blood_neutrophil_count](drugs/drug_g_csf/pd_Pigeolet_2009_PAGE_blood_neutrophil_count.md) | blood neutrophil count ← G-CSF · disease-progression model | — | E. Pigeolet et al., Artefactual inflation of pharmacokineti…, PAGE (2009) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 05:38 | 0:02 | 0/0/0 | 3/0/0 | 0/0/0 | 3,656/106 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Deyme_2019_PAGE | relevant | 5 | 2 | The paper models G-CSF PK/PD to optimize dosing, but specific G-CSF disposition parameters (CL, V) are fixed/referenced rather than estimated, and the reported numeric values are PD parameters (EC50, Emax) rather than PK parameters. |
| popPK | Irby_2018_ACoP | irrelevant | 1 | 0 | The study models the pharmacokinetics of melphalan and the pharmacodynamics of neutrophil counts, with G-CSF acting as a pharmacodynamic covariate rather than the subject of PK parameter estimation. |
| popPK | Nock_2011_PAGE | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of chemotherapy agents (carboplatin, etoposide, thiotepa) to model myelosuppression, with G-CSF acting only as a co-administered supportive therapy rather than the subject drug. |
| popPK | Pigeolet_2009_PAGE | relevant | 10 | 0 | The paper describes a population PK model for G-CSF, but specific numeric parameter values (CL, V, etc.) are not reported in the provided abstract text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bg_csf%5D&amp;body=Drug%3A%20g_csf%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_g_csf%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
