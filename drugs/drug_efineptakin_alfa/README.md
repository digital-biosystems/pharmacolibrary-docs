<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;efineptakin alfa&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;pd_Park_2025_PAGE_3_ALC&quot;,&quot;label&quot;:&quot;Park_2025_PAGE_3 \u00b7 ALC&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_efineptakin_alfa/pd_Park_2025_PAGE_3_ALC.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Park_2025_ALC&quot;,&quot;label&quot;:&quot;Park_2025 \u00b7 ALC&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_efineptakin_alfa/pd_Park_2025_ALC.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# efineptakin alfa

- **generic name:** efineptakin alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16395](https://go.drugbank.com/drugs/DB16395) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot2, isf, endosome, complex, comple…</sub> | [Byun_2024_nlmixr2lib_tmdd](drugs/drug_efineptakin_alfa/EfineptakinAlfa_Byun2024_nlmixr2lib_tmdd.md) | — | nonlinear / manual (no model) | 0 | Byun (2024) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states abs_site, endosome</sub> | [Jeon_2025_nlmixr2lib](drugs/drug_efineptakin_alfa/EfineptakinAlfa_Jeon2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Jeon (2025) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot2, precursor1, precursor2, precur…</sub> | [Park_2025_nlmixr2lib](drugs/drug_efineptakin_alfa/EfineptakinAlfa_Park2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Park S et al., Population Pharmacokinetic and Pharmaco…, Drug design, development an… (2025) | [10.2147/DDDT.S564085](https://doi.org/10.2147/DDDT.S564085) |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Kim_2024_reference](drugs/drug_efineptakin_alfa/EfineptakinAlfa_Kim2024_reference.md) | — | 1-compartment (no model) | 2 | Kim A et al., Understanding the pharmacokinetic journ…, Antibody therapeutics (2024) | [10.1093/abt/tbae004](https://doi.org/10.1093/abt/tbae004) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Park_2025_PAGE_3_ALC](drugs/drug_efineptakin_alfa/pd_Park_2025_PAGE_3_ALC.md) | absolute lymphocyte count ← rhIL-7-hyFc · delayed effect through transit (transduction) compartments | ▶ model + simulator | Seohyeon Park et al., Population Pharmacokinetic and Pharmaco…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Park_2025_ALC](drugs/drug_efineptakin_alfa/pd_Park_2025_ALC.md) | Absolute Lymphocyte Count ← rhIL-7-hyFc · delayed effect through transit (transduction) compartments | ▶ model + simulator | Park S et al., Population Pharmacokinetic and Pharmaco…, Drug design, development an… (2025) | [10.2147/DDDT.S564085](https://doi.org/10.2147/DDDT.S564085) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 03:07 | 6:23 | 3/1/0 | 2/0/0 | 0/0/0 | 164,758/33,298 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 1 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 3  ·  **relevant:** 2
- **records:** 4  ·  extracted 0  ·  needs review 3  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Gasnault_2014 | irrelevant | 0 | 0 | The paper is a clinical case report regarding recombinant human interleukin-7 (rhIL-7) for PML and does not study efineptakin_alfa or its pharmacokinetics. |
| popPK | Jung_2022_PAGE | relevant | 9 | 2 | The paper describes a population PK model for efineptakin alfa in humans, but the specific numeric parameter values (CL, V, Q, etc.) are not provided in the text or tables, appearing only as qualitative results or within the non-provided simulation context. |
| popPK | Kim_2025 | relevant | 9 | 3 | The paper reports PK parameters for efineptakin_alfa, but specific quantitative values for clearance (CL) and volume (V) are referenced in Supplementary Tables and Figures not provided in the evidence. |
| popPK | Park_2025_PAGE_3 | relevant | 10 | 3 | The paper describes a population PK-PD model for efineptakin alfa in humans, but specific numeric PK parameter values (e.g., CL, V) are not listed in the text, only model structure and EC50 are provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befineptakin_alfa%5D&amp;body=Drug%3A%20efineptakin_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efineptakin_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 03:04 UTC</sub>
