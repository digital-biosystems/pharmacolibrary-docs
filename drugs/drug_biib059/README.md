<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;biib059&quot;}]"></div>

# biib059

- **generic name:** biib059
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints pa…</sub><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Hartmann_2017_ACoP_reference](drugs/drug_biib059/Biib059_Hartmann2017_reference.md) | — | general linear (no model) | 1 | Hartmann et al., Population pharmacokinetic/pharmacodyna… (2017) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (monkey), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">monkey</span> | [Biliouris_2015_ACoP_2_BDCA2](drugs/drug_biib059/pd_Biliouris_2015_ACoP_2_BDCA2.md) | BDCA2 receptor levels ← BIIB059 · indirect response — drug stimulates the loss of BDCA2 receptor levels | — | Konstantinos Biliouris et al., Development of a Non-Human Primate PK/P… (2015) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hartmann_2017_ACoP_BDCA2](drugs/drug_biib059/pd_Hartmann_2017_ACoP_BDCA2.md) | BDCA2 ← BIIB059 · indirect response — drug inhibits the loss of BDCA2 | — | Hartmann et al., Population pharmacokinetic/pharmacodyna… (2017) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Naik_2018_PAGE_BDCA2](drugs/drug_biib059/pd_Naik_2018_PAGE_BDCA2.md) | BDCA2 ← BIIB059 · indirect response — drug stimulates the production of BDCA2 | — | Himanshu Naik et al., Model based Phase 2 Dose Selection of B…, PAGE (2018) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 02:39 | 0:38 | 1/0/0 | 3/0/0 | 0/0/0 | 16,344/5,279 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hartmann_2017_ACoP.pdf` | Hartmann et al., Population pharmacokinetic/pharmacodyna… (2017) | popPK | 10 |  |  | The paper presents a population PK model for BIIB059 in humans with specific numeric values for CL/F (6.87 vs 5.52 mL/hr) and PD parameters (EC50, Emax) provided in the abstract. |

<sub>queue written 2026-12-08 02:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Biliouris_2015_ACoP_2 | relevant | 7 | 0 | The paper describes a compartmental PK model for biib059 in non-human primates, but the specific numeric parameter values (CL, V, etc.) are not listed in the provided abstract/text and are likely in the full body or supplementary material. |
| popPK | Naik_2018_PAGE | irrelevant | 2 | 2 | This is a dosing selection poster that reports PK-PD thresholds (EC90, IC90) rather than explicit quantitative pharmacokinetic disposition parameters (CL, V, ka, Q) for the drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbiib059%5D&amp;body=Drug%3A%20biib059%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_biib059%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 02:39 UTC</sub>
