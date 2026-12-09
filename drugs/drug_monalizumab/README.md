<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Monalizumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Monalizumab_Hwang2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hwang_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_monalizumab/Monalizumab_Hwang2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Monalizumab_Zhang2021_reference&quot;,&quot;label&quot;:&quot;Zhang_2021_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_monalizumab/Monalizumab_Zhang2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# Monalizumab

- **generic name:** Monalizumab
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12824](https://go.drugbank.com/drugs/DB12824) · **PubChem:** none
- **groups:** investigational

## About

**Description.** Monalizumab has been used in trials studying the treatment of Gynecologic Cancer, Chronic Lymphocytic Leukemia, and Squamous Cell Carcinoma of the Oral Cavity.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB12824">DrugBank DB12824</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Start here

> **Hwang_2023_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Advanced solid tumors (microsatellite-stable colorectal cancer 48.1%, squamous cell carcinoma of the head and neck 27.2%, ovarian cancer 8.5%, microsatellite-stable endometrial cancer 8.5%, non-small-cell lung cancer 3.9%, cervical cancer 3.2%, castration-resistant prostate cancer 0.6%), n = 507. [Run it in the simulator](drugs/drug_monalizumab/Monalizumab_Hwang2023_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_monalizumab/Monalizumab_Hwang2023_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.01</text><line x1="365.0" y1="18" x2="365.0" y2="58" stroke="#ddd"/><text x="365.0" y="72" font-size="10" text-anchor="middle">0.1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">1</text><text x="184" y="34.0" font-size="11" text-anchor="end">Zhang_2021_PAGE · CL</text><circle cx="197.0" cy="30.0" r="4" fill="#78909c"><title>Zhang_2021_PAGE · CL: 0.01096 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Hwang_2023 · CL</text><circle cx="395.5" cy="46.0" r="4" fill="#66bb6a"><title>Hwang_2023 · CL: 0.1493 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Zhang_2021_PAGE · V1</text><circle cx="396.9" cy="30.0" r="4" fill="#78909c"><title>Zhang_2021_PAGE · V1: 3.9 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Hwang_2023 · V1</text><circle cx="484.0" cy="46.0" r="4" fill="#66bb6a"><title>Hwang_2023 · V1: 6.917 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Hwang_2023_nlmixr2lib](drugs/drug_monalizumab/Monalizumab_Hwang2023_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, IV | 4 | Hwang (2023) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Zhang_2021_PAGE_reference](drugs/drug_monalizumab/Monalizumab_Zhang2021_reference.md) | ▶ model + simulator | 2-compartment, IV | 4 | Nan Zhang et al., Population Pharmacokinetics Modeling of…, PAGE (2021) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states target, complex_site1, complex_site2,…</sub> | [Spinosa_2021_nlmixr2lib_qsp](drugs/drug_monalizumab/Monalizumab_Spinosa2021_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 | Spinosa (2021) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 12:33 | 1:17 | 3/0/0 | 0/0/0 | 0/0/0 | 35,382/8,574 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 3  ·  extracted 2  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zhang_2021_PAGE.pdf` | Nan Zhang et al., Population Pharmacokinetics Modeling of…, PAGE (2021) | popPK | 10 |  |  | The paper reports a population PK model for monalizumab in cancer patients with explicit numeric values for clearance, volume of distribution, and intercompartmental clearance in the text. |

<sub>queue written 2026-12-07 12:32 UTC</sub>


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmonalizumab%5D&amp;body=Drug%3A%20monalizumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_monalizumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 12:32 UTC</sub>
