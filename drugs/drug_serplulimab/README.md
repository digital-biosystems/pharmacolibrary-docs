<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;serplulimab&quot;}]"></div>

# serplulimab

- **generic name:** serplulimab
- **ATC codes:** `L01FF12`
- **DrugBank:** [DB17451](https://go.drugbank.com/drugs/DB17451) · **PubChem:** none
- **groups:** approved, investigational

## About

Serplulimab is a monoclonal antibody that inhibits programmed cell death protein 1 to treat small cell lung carcinoma, non-small cell lung carcinoma, and esophageal squamous cell carcinoma. It is administered through intravenous infusion. The drug is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q130351954](https://www.wikidata.org/wiki/Q130351954), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.001</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">0.01</text><text x="184" y="34.0" font-size="11" text-anchor="end">Wang_2026 · CL</text><circle cx="499.6" cy="30.0" r="4" fill="#ef6c00"><title>Wang_2026 · CL: 0.007667 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Wang_2025 · CL</text><circle cx="530.2" cy="46.0" r="4" fill="#ef6c00"><title>Wang_2025 · CL: 0.009375 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Wang_2026 · V1</text><circle cx="369.2" cy="30.0" r="4" fill="#ef6c00"><title>Wang_2026 · V1: 3.25 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Wang_2025 · V1</text><circle cx="381.3" cy="46.0" r="4" fill="#ef6c00"><title>Wang_2025 · V1: 3.52 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: time-varying parameters: CL (cl)</sub> | [Wang_2025_nlmixr2lib](drugs/drug_serplulimab/Serplulimab_Wang2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 4 | Wang K et al., Population Pharmacokinetics and Exposur…, Clinical and translational… (2025) | [10.1111/cts.70322](https://doi.org/10.1111/cts.70322) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ reference](drugs/drug_serplulimab/Serplulimab_Wang2025_reference.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: time-varying parameters: CL (cl)</sub> | [Wang_2026_nlmixr2lib](drugs/drug_serplulimab/Serplulimab_Wang2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 4 | Wang K et al., Population Pharmacokinetics of Serpluli…, CPT: pharmacometrics & syst… (2026) | [10.1002/psp4.70204](https://doi.org/10.1002/psp4.70204) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ reference](drugs/drug_serplulimab/Serplulimab_Wang2026_reference.md) | — | 1-compartment (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Wang_2025_OS](drugs/drug_serplulimab/pd_Wang_2025_OS.md) | overall survival ← serplulimab · time-to-event model | — | Wang K et al., Population Pharmacokinetics and Exposur…, Clinical and translational… (2025) | [10.1111/cts.70322](https://doi.org/10.1111/cts.70322) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Wang_2025_PFS](drugs/drug_serplulimab/pd_Wang_2025_PFS.md) | progression-free survival ← serplulimab · time-to-event model | — | Wang K et al., Population Pharmacokinetics and Exposur…, Clinical and translational… (2025) | [10.1111/cts.70322](https://doi.org/10.1111/cts.70322) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=serplulimab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: PDCD1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 20:07 | 3:30 | 2/2/0 | 2/0/0 | 0/0/0 | 81,966/5,530 | ollama / qwen3.8:27b-mtp-q8_0 | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 4  ·  extracted 0  ·  needs review 2  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bserplulimab%5D&amp;body=Drug%3A%20serplulimab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_serplulimab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 20:04 UTC</sub>
