<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Forimtamig&quot;}]"></div>

# Forimtamig

- **generic name:** Forimtamig
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19015](https://go.drugbank.com/drugs/DB19015) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Schindler_2023_PAGE_reference](drugs/drug_forimtamig/Forimtamig_Schindler2023_reference.md) | — | 1-compartment (no model) | 2 | Emilie Schindler et al., Population PK-PD modeling and exposure-…, PAGE (2023) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Kraft_2026_CD4_CD69](drugs/drug_forimtamig/pd_Kraft_2026_CD4_CD69.md) | CD4+CD69+ ← forimtamig · direct sigmoid Emax (Hill) effect | — | Kraft TE et al., Patient-Centric First-in-Human Dose Sel…, Clinical pharmacology and t… (2026) | [10.1002/cpt.70366](https://doi.org/10.1002/cpt.70366) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Kraft_2026_CD8_CD69](drugs/drug_forimtamig/pd_Kraft_2026_CD8_CD69.md) | CD8+CD69+ ← forimtamig · direct sigmoid Emax (Hill) effect | — | Kraft TE et al., Patient-Centric First-in-Human Dose Sel…, Clinical pharmacology and t… (2026) | [10.1002/cpt.70366](https://doi.org/10.1002/cpt.70366) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Kraft_2026_IL_6](drugs/drug_forimtamig/pd_Kraft_2026_IL_6.md) | IL-6 ← forimtamig · direct sigmoid Emax (Hill) effect | — | Kraft TE et al., Patient-Centric First-in-Human Dose Sel…, Clinical pharmacology and t… (2026) | [10.1002/cpt.70366](https://doi.org/10.1002/cpt.70366) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Kraft_2026_LDH](drugs/drug_forimtamig/pd_Kraft_2026_LDH.md) | LDH release ← forimtamig · direct sigmoid Emax (Hill) effect | — | Kraft TE et al., Patient-Centric First-in-Human Dose Sel…, Clinical pharmacology and t… (2026) | [10.1002/cpt.70366](https://doi.org/10.1002/cpt.70366) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Schindler_2023_PAGE_sBCMA](drugs/drug_forimtamig/pd_Schindler_2023_PAGE_sBCMA.md) | soluble BCMA (sBCMA) ← forimtamig · disease-progression model | — | Emilie Schindler et al., Population PK-PD modeling and exposure-…, PAGE (2023) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 13:35 | 2:08 | 1/0/0 | 5/0/0 | 0/0/0 | 68,933/7,047 | einfracz / qwen3.8-27b | 2 | 2/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 3  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ali_2026 | irrelevant | 0 | 0 | The paper is a review of the mechanism of action and preclinical efficacy of forimtamig, containing no quantitative pharmacokinetic parameters (CL, V, etc.). |
| popPK | Hasselbalch_2026 | irrelevant | 2 | 0 | The paper is a Phase 1 clinical trial report focusing on safety and efficacy, and the provided evidence contains no quantitative pharmacokinetic parameter values (CL, V, etc.). |
| popPK | Kraft_2026 | irrelevant | 0 | 0 | The paper describes an ex vivo MABEL approach for dose selection and reports efficacy/safety data, but does not provide quantitative pharmacokinetic parameters (CL, V, t1/2) for forimtamig. |
| popPK | Rodriguez-Otero_2024 | irrelevant | 0 | 0 | The paper is a review of GPRC5D-targeting therapies that reports efficacy and safety data but does not provide quantitative pharmacokinetic parameters (CL, V, etc.) for forimtamig. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bforimtamig%5D&amp;body=Drug%3A%20forimtamig%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_forimtamig%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 08:48 UTC</sub>
