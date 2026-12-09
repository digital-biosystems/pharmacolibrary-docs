<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;daclizumab&quot;}]"></div>

# daclizumab

- **generic name:** daclizumab
- **ATC codes:** `L04AA08`, `L04AC01`
- **DrugBank:** [DB00111](https://go.drugbank.com/drugs/DB00111) · **PubChem:** none
- **groups:** approved, withdrawn

## About

Daclizumab is a monoclonal antibody immunosuppressant used to treat relapsing forms of multiple sclerosis and graft-versus-host disease. It is given by intravenous or subcutaneous injection. The drug was voluntarily withdrawn from the market in Europe after reports of autoimmune encephalitis.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q412920](https://www.wikidata.org/wiki/Q412920), [Wikipedia](https://en.wikipedia.org/wiki/Daclizumab?oldid=1313951697) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">0.001</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">0.01</text><text x="184" y="34.0" font-size="11" text-anchor="end">Diao_2015_PAGE · CL</text><circle cx="521.1" cy="30.0" r="4" fill="#ef6c00"><title>Diao_2015_PAGE · CL: 0.008833 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Diao_2016_2 · CL/F</text><circle cx="540.0" cy="46.0" r="4" fill="#ef6c00"><title>Diao_2016_2 · CL/F: 0.01 L/h</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Othman_2014 · CL/F</text><circle cx="540.0" cy="62.0" r="4" fill="#ef6c00"><title>Othman_2014 · CL/F: 0.01 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Diao_2015_PAGE · V1</text><circle cx="397.7" cy="30.0" r="4" fill="#ef6c00"><title>Diao_2015_PAGE · V1: 3.92 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Diao_2016_2 · V1/F</text><circle cx="396.5" cy="46.0" r="4" fill="#ef6c00"><title>Diao_2016_2 · V1/F: 3.89 L</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Othman_2014 · V1/F</text><circle cx="396.5" cy="62.0" r="4" fill="#ef6c00"><title>Othman_2014 · V1/F: 3.89 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints pa…</sub> | [Diao_2015_PAGE_reference](drugs/drug_daclizumab/Daclizumab_Diao2015_reference.md) | — | 2-compartment (no model) | 5 | Lei Diao et al., CD25 Occupancy by Daclizumab HYP in Pat…, PAGE (2015) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states occ_cd25</sub> | [Diao_2016_2_nlmixr2lib_cd25](drugs/drug_daclizumab/Daclizumab_Diao2016v2_nlmixr2lib_cd25.md) | — | nonlinear / manual (no model) | 0 | Diao L et al., Population PK-PD analyses of CD25 occup…, British journal of clinical… (2016) | [10.1111/bcp.13051](https://doi.org/10.1111/bcp.13051) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect</sub> | [↳ nlmixr2lib_cd56bright](drugs/drug_daclizumab/Daclizumab_Diao2016v2_nlmixr2lib_cd56bright.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: closed-form curve differs from R (Cmax 19.0%,…</sub> | [↳ nlmixr2lib_treg](drugs/drug_daclizumab/Daclizumab_Diao2016v2_nlmixr2lib_treg.md) | — | nonlinear / manual (no model) | 5 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: closed-form curve differs from R (Cmax 19.0%,…</sub> | [Othman_2014_nlmixr2lib](drugs/drug_daclizumab/Daclizumab_Othman2014_nlmixr2lib.md) | — | nonlinear / manual (no model) | 5 | Othman AA et al., Population pharmacokinetics of daclizum…, Clinical pharmacokinetics (2014) | [10.1007/s40262-014-0159-9](https://doi.org/10.1007/s40262-014-0159-9) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [↳ reference](drugs/drug_daclizumab/Daclizumab_Othman2014_reference.md) | — | 1-compartment (no model) | 5 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Diao_2016_reference](drugs/drug_daclizumab/Daclizumab_Diao2016_reference.md) | — | 2-compartment (no model) | 7 | Diao L et al., Population Pharmacokinetics of Daclizum…, Clinical pharmacokinetics (2016) | [10.1007/s40262-016-0366-7](https://doi.org/10.1007/s40262-016-0366-7) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Pescovitz_2008_reference](drugs/drug_daclizumab/Daclizumab_Pescovitz2008_reference.md) | — | 1-compartment (no model) | 0 | Pescovitz MD et al., Safety and pharmacokinetics of daclizum…, Pediatric transplantation (2008) | [10.1111/j.1399-3046.2007.00830.x](https://doi.org/10.1111/j.1399-3046.2007.00830.x) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Diao_2015_PAGE_CD25_occupancy](drugs/drug_daclizumab/pd_Diao_2015_PAGE_CD25_occupancy.md) | CD25 receptor occupancy ← daclizumab HYP · direct sigmoid Emax (Hill) effect | — | Lei Diao et al., CD25 Occupancy by Daclizumab HYP in Pat…, PAGE (2015) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=daclizumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: C1QA (unknown), C1QB (unknown), C1QC (unknown), C1R (unknown), FCGR1A (unknown), FCGR2A (unknown), FCGR2B (unknown), FCGR2C (unknown), FCGR3A (unknown), FCGR3B (unknown), IL2RA (antibody), IL2RB (antibody).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 20:55 | 0:38 | 6/2/0 | 1/0/0 | 0/0/0 | 12,909/5,437 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 17 returned
- **screened:** 4  ·  **relevant:** 4
- **records:** 8  ·  extracted 0  ·  needs review 6  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Diao_2015_PAGE.pdf` | Lei Diao et al., CD25 Occupancy by Daclizumab HYP in Pat…, PAGE (2015) | popPK | 10 |  |  | The text explicitly reports quantitative population PK parameters (CL, Vc, Vp, bioavailability, half-life) for daclizumab in humans. |
| `Minocha_2016.pdf` | Minocha M et al., Blockade of the High-Affinity Interleuk…, Clinical pharmacokinetics (2016) | pd | 5 | [10.1007/s40262-015-0305-z](https://doi.org/10.1007/s40262-015-0305-z) | [26242380](https://www.ncbi.nlm.nih.gov/pubmed/26242380) | metadata signals extractable PD data (sigmoid) |
| `Tran_2016.pdf` | Tran JQ et al., Therapeutic protein-drug interaction as…, British journal of clinical… (2016) | pgx | 7 | [10.1111/bcp.12936](https://doi.org/10.1111/bcp.12936) | [26991517](https://www.ncbi.nlm.nih.gov/pubmed/26991517) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |

<sub>queue written 2026-12-07 20:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Diao_2016_2 | irrelevant | 0 | 0 | no_text gate: only 49 chars of text extracted (&lt; 400) |
| PGx | Garcia_2007 | not_relevant | 0 | 0 | The paper reports on the efficacy and safety of immunosuppressive regimens in kidney transplant recipients, but it does not investigate genetic variants or pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of daclizumab. |
| popPK | Li_2009 | relevant | 6 | 1 | The study reports PK modeling (one-compartment) for daclizumab but provides no specific numeric parameter values (CL, V, t1/2) for daclizumab in the evidence, only qualitative similarity to the comparator. |
| popPK | Minocha_2016 | irrelevant | 0 | 0 | no_text gate: only 174 chars of text extracted (&lt; 400) |
| popPK | Phillips_2016 | irrelevant | 0 | 0 | The paper focuses on patient-reported outcomes and health-related quality of life in a clinical trial, reporting no pharmacokinetic parameters. |
| popPK | Tran_2016 | irrelevant | 0 | 0 | no_text gate: only 143 chars of text extracted (&lt; 400) |
| PGx | Tran_2016 | not_relevant | 1 | 2 | The paper focuses on protein-drug interactions and process comparison, not pharmacogenomic effects of gene variants. |
| PGx | White_2022 | not_relevant | 0 | 0 | The paper is a review of drug-drug interactions and does not report any pharmacogenomic effects (gene variants) on daclizumab's PK/PD. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdaclizumab%5D&amp;body=Drug%3A%20daclizumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_daclizumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 20:54 UTC</sub>
