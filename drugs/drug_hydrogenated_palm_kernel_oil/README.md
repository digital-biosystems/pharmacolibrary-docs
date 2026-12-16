<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Hydrogenated palm kernel oil&quot;}]"></div>

# Hydrogenated palm kernel oil

- **generic name:** Hydrogenated palm kernel oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11144](https://go.drugbank.com/drugs/DB11144) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C2 negative clearance/volume in a covariate scenario or base (implausible — bas…</sub><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Dubois_2012_reference](drugs/drug_hydrogenated_palm_kernel_oil/HydrogenatedPalmKernelOil_Dubois2012_reference.md) | — | 3-compartment (no model) | 10 | Dubois A et al., Pharmacokinetic similarity of biologics…, Clinical pharmacology and t… (2012) | [10.1038/clpt.2011.216](https://doi.org/10.1038/clpt.2011.216) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 03:48 | 11:01 | 0/1/0 | 0/0/0 | 0/0/0 | 372,674/22,084 | einfracz / qwen3.8-27b | 9 | 2/7 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 33 matched, 33 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Vanhove_2016.pdf` | Vanhove T et al., Comparative performance of oral midazol…, British journal of clinical… (2016) | pgx | 8 | [10.1111/bcp.13083](https://doi.org/10.1111/bcp.13083) | [27501475](https://www.ncbi.nlm.nih.gov/pubmed/27501475) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-13 03:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Buerkle_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of opioids (remifentanil and alfentanil) in rats, not hydrogenated palm kernel oil. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of everolimus, not hydrogenated palm kernel oil. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ranolazine, not hydrogenated palm kernel oil. |
| popPK | Cheng_2026 | irrelevant | 0 | 0 | The paper is a review focused on paclitaxel nanomedicines and does not contain pharmacokinetic data for hydrogenated_palm_kernel_oil. |
| popPK | Denti_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for rifampicin, isoniazid, and pyrazinamide, not for hydrogenated palm kernel oil. |
| popPK | Dong_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of olaparib, not hydrogenated_palm_kernel_oil. |
| popPK | Dubois_2012 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for somatropin and epoetin alpha, not for hydrogenated palm kernel oil. |
| popPK | Fuchs_1998 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of theophylline, not hydrogenated palm kernel oil. |
| popPK | Gibiansky_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for rituximab, not hydrogenated_palm_kernel_oil. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The paper is a bioequivalence study of palbociclib, not hydrogenated_palm_kernel_oil. |
| popPK | Huber_2026 | irrelevant | 0 | 0 | The paper is a scoping review of PBPK models for antidepressants and does not contain any data, models, or parameters for hydrogenated palm kernel oil. |
| popPK | Jamois_2021 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for rituximab, not hydrogenated palm kernel oil. |
| popPK | Kalaria_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pramipexole, not hydrogenated palm kernel oil. |
| PGx | Kalaria_2014 | not_relevant | 0 | 0 | The paper studies iontophoretic delivery of pramipexole and does not involve hydrogenated palm kernel oil or report pharmacogenomic effects. |
| popPK | Patil-Gadhe_2014 | irrelevant | 0 | 0 | The study focuses on the formulation of rifapentine proliposomes for inhalation and does not investigate hydrogenated palm kernel oil. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bromocriptine mesylate, not hydrogenated palm kernel oil. |
| popPK | Tian_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of vildagliptin, not hydrogenated palm kernel oil. |
| popPK | Tornatore_2013 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mycophenolic acid, not hydrogenated_palm_kernel_oil. |
| popPK | Trull_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclosporin, not hydrogenated palm kernel oil. |
| popPK | Vanhove_2016 | irrelevant | 0 | 0 | no_text gate: only 147 chars of text extracted (&lt; 400) |
| PGx | Vanhove_2016 | not_relevant | 0 | 0 | The paper discusses tacrolimus pharmacokinetics and does not mention hydrogenated_palm_kernel_oil. |
| popPK | Vergin_1995 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of aciclovir, not hydrogenated_palm_kernel_oil. |
| popPK | Wasmann_2023 | irrelevant | 0 | 0 | The paper is a pharmacokinetic study of tuberculosis drugs (rifampicin, isoniazid, pyrazinamide, ethionamide) and does not mention or model hydrogenated palm kernel oil. |
| popPK | de_2006 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of alpha-dihydroergocryptine in Parkinson's patients, not hydrogenated palm kernel oil. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhydrogenated_palm_kernel_oil%5D&amp;body=Drug%3A%20hydrogenated_palm_kernel_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_hydrogenated_palm_kernel_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 03:44 UTC</sub>
