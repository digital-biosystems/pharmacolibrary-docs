<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Emfilermin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Emfilermin_Nguyen2003_reference&quot;,&quot;label&quot;:&quot;Nguyen_2003_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_emfilermin/Emfilermin_Nguyen2003_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Emfilermin

- **generic name:** Emfilermin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06562](https://go.drugbank.com/drugs/DB06562) · **PubChem:** none
- **groups:** investigational

## About

**Indication.** Investigated for use/treatment in adverse effects (chemotherapy), reproductive health, and infertility.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB06562">DrugBank DB06562</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Start here

> **Nguyen_2003_PAGE_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> healthy postmenopausal women and women undergoing embryo transfer. [Run it in the simulator](drugs/drug_emfilermin/Emfilermin_Nguyen2003_reference.md?tab=Simulation) · [record](drugs/drug_emfilermin/Emfilermin_Nguyen2003_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Nguyen_2003_PAGE · CL</text><circle cx="465.6" cy="30.0" r="4" fill="#ef6c00"><title>Nguyen_2003_PAGE · CL: 61.3 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Nguyen_2003_PAGE · CL/F</text><circle cx="362.0" cy="46.0" r="4" fill="#ef6c00"><title>Nguyen_2003_PAGE · CL/F: 31 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [Goggin_2004_nlmixr2lib](drugs/drug_emfilermin/Emfilermin_Goggin2004_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Goggin T et al., Population pharmacokinetic modelling of…, British journal of clinical… (2004) | [10.1111/j.1365-2125.2003.02064.x](https://doi.org/10.1111/j.1365-2125.2003.02064.x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: unreported model parameter default(s): ka</sub> | [Nguyen_2003_PAGE_reference](drugs/drug_emfilermin/Emfilermin_Nguyen2003_reference.md) | ▶ model + simulator | 1-compartment, oral | 4 | Nguyen T. X. Q. et al., Population pharmacokinetic modelling of…, PAGE (2003) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 08:09 | 0:37 | 2/0/0 | 0/0/0 | 0/0/0 | 21,390/4,941 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 2 matched, 2 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Nguyen_2003_PAGE.pdf` | Nguyen T. X. Q. et al., Population pharmacokinetic modelling of…, PAGE (2003) | popPK | 10 |  |  | The paper reports population pharmacokinetic modeling of Emfilermin with specific quantitative values for clearance (61.3 L/h), volume of distribution (184 L), and half-life (2.5 h) clearly stated in the text. |

<sub>queue written 2026-12-08 08:09 UTC</sub>


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bemfilermin%5D&amp;body=Drug%3A%20emfilermin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_emfilermin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 08:09 UTC</sub>
