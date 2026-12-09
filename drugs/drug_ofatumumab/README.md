<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;ofatumumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ofatumumab_Struemper2012_reference&quot;,&quot;label&quot;:&quot;Struemper_2012_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ofatumumab/Ofatumumab_Struemper2012_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ofatumumab_Struemper2014_reference&quot;,&quot;label&quot;:&quot;Struemper_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ofatumumab/Ofatumumab_Struemper2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# ofatumumab

- **generic name:** ofatumumab
- **ATC codes:** `L01FA02`, `L01XC10`, `L04AA52`, `L04AG12`
- **DrugBank:** [DB06650](https://go.drugbank.com/drugs/DB06650) · **PubChem:** none
- **groups:** approved, investigational

## About

Ofatumumab is a monoclonal antibody used to treat multiple sclerosis and chronic lymphocytic leukemia. It is administered as an injection through intravenous or subcutaneous routes. The drug is approved in the United States and the European Union for its specific indications.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q410656](https://www.wikidata.org/wiki/Q410656), [Wikipedia](https://en.wikipedia.org/wiki/Ofatumumab?oldid=1350544500) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Struemper_2012_PAGE_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> patients with RA, FL, and CLL, n = 577. [Run it in the simulator](drugs/drug_ofatumumab/Ofatumumab_Struemper2012_reference.md?tab=Simulation) · [record](drugs/drug_ofatumumab/Ofatumumab_Struemper2012_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.001</text><line x1="365.0" y1="18" x2="365.0" y2="58" stroke="#ddd"/><text x="365.0" y="72" font-size="10" text-anchor="middle">0.01</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">0.1</text><text x="184" y="34.0" font-size="11" text-anchor="end">Struemper_2014 · CL</text><circle cx="343.1" cy="30.0" r="4" fill="#ef6c00"><title>Struemper_2014 · CL: 0.0075 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Struemper_2012_PAGE · CL</text><circle cx="384.5" cy="46.0" r="4" fill="#78909c"><title>Struemper_2012_PAGE · CL: 0.01292 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Struemper_2012_PAGE_reference](drugs/drug_ofatumumab/Ofatumumab_Struemper2012_reference.md) | ▶ model + simulator | 2-compartment, IV | 5 | Herbert Struemper et al., Target-mediated clearance of ofatumumab…, PAGE (2012) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Singh_2013_ACoP_reference](drugs/drug_ofatumumab/Ofatumumab_Singh2013_reference.md) | — | 1-compartment (no model) | 2 | Rajendra P. Singh et al., Population Pharmacokinetics of the Ofat… (2013) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: cross_check_disputed</sub> | [Struemper_2014_reference](drugs/drug_ofatumumab/Ofatumumab_Struemper2014_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Struemper H et al., Population pharmacokinetics of ofatumum…, Journal of clinical pharmac… (2014) | [10.1002/jcph.268](https://doi.org/10.1002/jcph.268) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target, bcell, bcell_periph</sub> | [Yu_2022_nlmixr2lib](drugs/drug_ofatumumab/Ofatumumab_Yu2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Yu H et al., Population Pharmacokinetic-B Cell Model…, CNS drugs (2022) | [10.1007/s40263-021-00895-w](https://doi.org/10.1007/s40263-021-00895-w) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ reference](drugs/drug_ofatumumab/Ofatumumab_Yu2022_reference.md) | — | 2-compartment (no model) | 10 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Coiffier_2010_reference](drugs/drug_ofatumumab/Ofatumumab_Coiffier2010_reference.md) | — | 1-compartment (no model) | 2 | Coiffier B et al., Pharmacokinetics and pharmacokinetic/ph…, British journal of haematol… (2010) | [10.1111/j.1365-2141.2010.08193.x](https://doi.org/10.1111/j.1365-2141.2010.08193.x) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Skataric_2018_ACoP_B_cell_count](drugs/drug_ofatumumab/pd_Skataric_2018_ACoP_B_cell_count.md) | B-cell count ← ofatumumab · indirect response — drug inhibits the production of B-cell count | — | Maja Skataric et al., Ofatumumab Dose Selection in Pediatric… (2018) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Struemper_2012_PAGE_B_cells](drugs/drug_ofatumumab/pd_Struemper_2012_PAGE_B_cells.md) | B-cell counts ← ofatumumab · target-mediated drug disposition | — | Herbert Struemper et al., Target-mediated clearance of ofatumumab…, PAGE (2012) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ofatumumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: MS4A1 (antibody), MS4A1 (regulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 06:05 | 2:26 | 4/2/0 | 2/0/0 | 0/0/0 | 6,038/1,150 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 5  ·  **relevant:** 5
- **records:** 6  ·  extracted 1  ·  needs review 3  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Skataric_2018_ACoP.pdf` | Maja Skataric et al., Ofatumumab Dose Selection in Pediatric… (2018) | popPK | 8 |  |  | The paper describes a PKPD model for ofatumumab but the actual quantitative parameter values (CL, V, etc.) are not present in the provided abstract, only referenced in methods/results descriptions or cited literature. |

<sub>queue written 2026-12-08 06:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Colucci_2023 | irrelevant | 0 | 0 | The study is a clinical observational analysis of relapse risk and B-cell recovery markers, not a pharmacokinetic study reporting quantitative disposition parameters for ofatumumab. |
| popPK | Greco_2026 | irrelevant | 0 | 0 | The study reports optical coherence tomography (OCT) retinal thickness data, not pharmacokinetic parameters. |
| popPK | Huck_2019 | irrelevant | 0 | 0 | The study investigates a mouse anti-CD20 antibody in mice, not the human drug ofatumumab, and reports immunological effects rather than pharmacokinetic parameters. |
| popPK | Skataric_2018_ACoP | relevant | 8 | 0 | The paper describes a PKPD model for ofatumumab but the actual quantitative parameter values (CL, V, etc.) are not present in the provided abstract, only referenced in methods/results descriptions or cited literature. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a narrative review discussing the development roadmap and biological rationale for B-cell targeting therapies, including ofatumumab, but it does not report original quantitative pharmacokinetic parameter values. |
| popPK | Zanghì_2026 | irrelevant | 0 | 0 | The study is a longitudinal observational analysis of cognitive and structural brain changes in multiple sclerosis patients, reporting no pharmacokinetic parameters for ofatumumab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bofatumumab%5D&amp;body=Drug%3A%20ofatumumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ofatumumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 01:24 UTC</sub>
