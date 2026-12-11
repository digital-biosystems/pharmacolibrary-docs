<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Gantenerumab&quot;}]"></div>

# Gantenerumab

- **generic name:** Gantenerumab
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12034](https://go.drugbank.com/drugs/DB12034) · **PubChem:** none
- **groups:** investigational

## About

**Description.** Alzheimer's disease (AD) is the most common cause of dementia in elderly patients, with classical histopathological hallmarks including extracellular amyloid-beta (Aβ) plaques and intraneuronal neurofibrillary tangles (NFTs). As the classical view of AD pathology posits that Aβ accumulation triggers tau hyperphosphorylation and aggregation to form NFTs and cause neurodegeneration, large efforts have gone into developing treatments to reduce Aβ aggregation and remove Aβ plaques.[A244705, A244710] These treatments include the related antibodies [aducanumab], which has been granted accelerated FDA approval, along with [bapineuzumab], [crenezumab], [donanemab], [lecanemab], and [solanezumab], which are at varying stages of clinical development. Despite the clear association of Aβ aggregation with AD, treatments aimed at preventing Aβ aggregation or removing pre-existing Aβ plaques have shown little to no clinical benefit thus far and remain controversial.[A244705, A244710, A244745]

Gantenerumab is a fully human IgG1κ monoclonal antibody derived from the MorphoSys HuCAL®-Fab1 phage display library and subsequently optimized by _in vitro_ CDR cassette exchange. Gantenerumab binds to a unique Aβ epitope compared to other anti-Aβ antibodies and preferentially recognizes Aβ oligomers and fibrils over monomers.[A244720]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB12034">DrugBank DB12034</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states brain_cerebellum, brain_hippocampus, b…</sub> | [Grimm_2023_nlmixr2lib](drugs/drug_gantenerumab/Gantenerumab_Grimm2023_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Grimm HP et al., Delivery of the Brainshuttle™ amyloid-b…, mAbs (2023) | [10.1080/19420862.2023.2261509](https://doi.org/10.1080/19420862.2023.2261509) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Frey_2016_PAGE_PET](drugs/drug_gantenerumab/pd_Frey_2016_PAGE_PET.md) | brain amyloid plaque removal ← gantenerumab · delayed effect through an effect compartment | — | Nicolas Frey et al., Model-based meta-analysis of amyloid pl…, PAGE (2016) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Gieschke_2016_PAGE_ARIA_E](drugs/drug_gantenerumab/pd_Gieschke_2016_PAGE_ARIA_E.md) | ARIA-E ← gantenerumab · time-to-event model | — | Ronald Gieschke et al., Amyloid related imaging abnormalities (…, PAGE (2016) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=gantenerumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | brain | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: APP (antibody), APP (binder), APP (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 19:00 | 0:03 | 1/0/0 | 2/0/0 | 0/0/0 | 3,868/101 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 28 matched, 27 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Frey_2016_PAGE | irrelevant | 2 | 0 | The paper reports a population PK/PD model of amyloid plaque reduction (PD/efficacy), not quantitative disposition parameters (CL, V, ka) for gantenerumab, and no such numeric PK values are present in the evidence. |
| popPK | Gieschke_2016_PAGE | irrelevant | 0 | 0 | This is a clinical safety/toxicity modeling study (ARIA-E) that references a PK analysis but does not report quantitative PK parameters (CL, V, etc.) for gantenerumab in the provided evidence. |
| popPK | Guhl_2021_PAGE | relevant | 8 | 0 | The paper describes a pharmacokinetic equivalence study for gantenerumab in humans, but the extracted evidence contains only qualitative descriptions of model selection (two-compartment vs one-compartment) and statistical performance metrics without any specific numeric parameter values (CL, V, ka, etc.). |
| popPK | Retout_2016_PAGE | irrelevant | 1 | 0 | The paper focuses on disease progression modeling and exposure-response relationships in Alzheimer's disease, not on quantitative population pharmacokinetic parameter estimation for gantenerumab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgantenerumab%5D&amp;body=Drug%3A%20gantenerumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gantenerumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
