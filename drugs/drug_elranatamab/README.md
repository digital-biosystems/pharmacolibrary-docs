<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;elranatamab&quot;}]"></div>

# elranatamab

- **generic name:** elranatamab
- **ATC codes:** `L01FX32`
- **DrugBank:** [DB15395](https://go.drugbank.com/drugs/DB15395) · **PubChem:** none
- **groups:** approved, investigational

## About

Elranatamab is a bispecific monoclonal antibody that engages T-cells to treat multiple myeloma. It is administered via subcutaneous injection. The drug is authorized for use in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q121549012](https://www.wikidata.org/wiki/Q121549012), [Wikipedia](https://en.wikipedia.org/wiki/Elranatamab?oldid=1364136044) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Hibma_2023_PAGE_reference](drugs/drug_elranatamab/Elranatamab_Hibma2023_reference.md) | — | 1-compartment (no model) | 4 | Jennifer E. Hibma et al., Population Pharmacokinetic Analysis of…, PAGE (2023) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target</sub> | [Hibma_2026_nlmixr2lib](drugs/drug_elranatamab/Elranatamab_Hibma2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Hibma JE et al., Elranatamab Population Pharmacokinetics…, Clinical pharmacokinetics (2026) | [10.1007/s40262-026-01663-z](https://doi.org/10.1007/s40262-026-01663-z) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_crs](drugs/drug_elranatamab/Elranatamab_Hibma2026_nlmixr2lib_crs.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ reference](drugs/drug_elranatamab/Elranatamab_Hibma2026_reference.md) | — | 2-compartment (no model) | 7 (+2 cov.) |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states target, complex, drug_cd3_central, tce…</sub> | [Poels_2025_nlmixr2lib_qsp](drugs/drug_elranatamab/Elranatamab_Poels2025_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 | Poels (2025) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Irby_2025_PAGE_CRS_2](drugs/drug_elranatamab/pd_Irby_2025_PAGE_CRS_2.md) | CRS Grade 1 (severity transition 0-1) ← elranatamab · delayed effect through transit (transduction) compartments | — | Donald Irby et al., AN INCIDENCE-SEVERITY MODEL FOR CYTOKIN…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Irby_2025_PAGE_CRS_3](drugs/drug_elranatamab/pd_Irby_2025_PAGE_CRS_3.md) | CRS Grade 2/3 (severity transition 0-2/3) ← elranatamab · delayed effect through transit (transduction) compartments | — | Donald Irby et al., AN INCIDENCE-SEVERITY MODEL FOR CYTOKIN…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hibma_2026_CRS](drugs/drug_elranatamab/pd_Hibma_2026_CRS.md) | incidence of any-grade CRS after the first step-up priming dose ← free elranatamab · categorical (graded) response model | — | Hibma JE et al., Elranatamab Population Pharmacokinetics…, Clinical pharmacokinetics (2026) | [10.1007/s40262-026-01663-z](https://doi.org/10.1007/s40262-026-01663-z) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Irby_2025_PAGE_CRS](drugs/drug_elranatamab/pd_Irby_2025_PAGE_CRS.md) | CRS yes/no (incidence) ← elranatamab · categorical (graded) response model | — | Donald Irby et al., AN INCIDENCE-SEVERITY MODEL FOR CYTOKIN…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Lon_2025_CRR](drugs/drug_elranatamab/pd_Lon_2025_CRR.md) | complete response rate ← elranatamab · categorical (graded) response model | — | Lon HK et al., Population Exposure-Response Efficacy A…, Targeted oncology (2025) | [10.1007/s11523-025-01168-y](https://doi.org/10.1007/s11523-025-01168-y) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Lon_2025_DOR](drugs/drug_elranatamab/pd_Lon_2025_DOR.md) | duration of response ← elranatamab · time-to-event model | — | Lon HK et al., Population Exposure-Response Efficacy A…, Targeted oncology (2025) | [10.1007/s11523-025-01168-y](https://doi.org/10.1007/s11523-025-01168-y) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Lon_2025_ORR](drugs/drug_elranatamab/pd_Lon_2025_ORR.md) | objective response rate ← elranatamab · categorical (graded) response model | — | Lon HK et al., Population Exposure-Response Efficacy A…, Targeted oncology (2025) | [10.1007/s11523-025-01168-y](https://doi.org/10.1007/s11523-025-01168-y) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Lon_2025_PFS](drugs/drug_elranatamab/pd_Lon_2025_PFS.md) | progression-free survival ← elranatamab · time-to-event model | — | Lon HK et al., Population Exposure-Response Efficacy A…, Targeted oncology (2025) | [10.1007/s11523-025-01168-y](https://doi.org/10.1007/s11523-025-01168-y) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=elranatamab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CD3D (antibody), TNFRSF17 (antibody).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 08:40 | 0:51 | 4/1/0 | 8/0/0 | 0/0/0 | 40,141/8,150 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 5  ·  extracted 0  ·  needs review 4  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hibma_2023_PAGE.pdf` | Jennifer E. Hibma et al., Population Pharmacokinetic Analysis of…, PAGE (2023) | popPK | 10 |  |  | The evidence contains explicit quantitative population PK parameters (CL, Vc, ka, bioavailability) for elranatamab in humans. |

<sub>queue written 2026-12-07 08:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Lon_2025 | irrelevant | 2 | 0 | This is an exposure–response efficacy analysis, and elranatamab disposition parameters are only referenced via a separate population-PK model, with no values provided here. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Belranatamab%5D&amp;body=Drug%3A%20elranatamab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_elranatamab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 08:39 UTC</sub>
