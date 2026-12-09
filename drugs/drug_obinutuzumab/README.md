<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;obinutuzumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Obinutuzumab_Gibiansky2016_reference&quot;,&quot;label&quot;:&quot;Gibiansky_2016_PAGE_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# obinutuzumab

- **generic name:** obinutuzumab
- **ATC codes:** `L01FA03`
- **DrugBank:** [DB08935](https://go.drugbank.com/drugs/DB08935) · **PubChem:** none
- **groups:** approved, investigational

## About

Obinutuzumab is a monoclonal antibody that treats various blood cancers, including mantle cell lymphoma and chronic lymphocytic leukemia. It is given as an intravenous injection. The drug is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q389496](https://www.wikidata.org/wiki/Q389496), [Wikipedia](https://en.wikipedia.org/wiki/Obinutuzumab?oldid=1381761495) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Gibiansky_2016_PAGE_2_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> patients with CLL, FL, iNHL, DLBCL, and MCL, n = 961. [Run it in the simulator](drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference.md?tab=Simulation) · [record](drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">0.001</text><line x1="365.0" y1="18" x2="365.0" y2="74" stroke="#ddd"/><text x="365.0" y="88" font-size="10" text-anchor="middle">0.01</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">0.1</text><text x="184" y="34.0" font-size="11" text-anchor="end">Gibiansky_2016_PAGE_2 · CL</text><circle cx="275.6" cy="30.0" r="4" fill="#78909c"><title>Gibiansky_2016_PAGE_2 · CL: 0.003083 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Jamois_2019 · CL</text><circle cx="382.8" cy="46.0" r="4" fill="#ef6c00"><title>Jamois_2019 · CL: 0.01264 L/h</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Gibiansky_2019 · CL</text><circle cx="384.7" cy="62.0" r="4" fill="#ef6c00"><title>Gibiansky_2019 · CL: 0.01295 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="112" viewBox="0 0 560 112" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="90" stroke="#ddd"/><text x="190.0" y="104" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="90" stroke="#ddd"/><text x="540.0" y="104" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Gibiansky_2016_PAGE_2 · V1</text><circle cx="342.1" cy="30.0" r="4" fill="#78909c"><title>Gibiansky_2016_PAGE_2 · V1: 2.72 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Gibiansky_2014_PAGE_2 · V1</text><circle cx="346.5" cy="46.0" r="4" fill="#ef6c00"><title>Gibiansky_2014_PAGE_2 · V1: 2.8 L</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Jamois_2019 · V1</text><circle cx="361.1" cy="62.0" r="4" fill="#ef6c00"><title>Jamois_2019 · V1: 3.082 L</title></circle><text x="184" y="82.0" font-size="11" text-anchor="end">Gibiansky_2019 · V1</text><circle cx="368.5" cy="78.0" r="4" fill="#ef6c00"><title>Gibiansky_2019 · V1: 3.237 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Gibiansky_2016_PAGE_2_reference](drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference.md) | ▶ model + simulator | 2-compartment, IV | 5 | Ekaterina Gibiansky et al., Population Pharmacokinetic of Obinutuzu…, PAGE (2016) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no reference value for covariates TUMSZ</sub> | [Gibiansky_2014_nlmixr2lib](drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2014_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Gibiansky E et al., Population Pharmacokinetics of Obinutuz…, CPT: pharmacometrics & syst… (2014) | [10.1038/psp.2014.42](https://doi.org/10.1038/psp.2014.42) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ reference](drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2014_reference.md) | held back | 2-compartment, IV | 5 (+5 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl</sub> | [Gibiansky_2014_PAGE_2_reference](drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2014_reference.md) | held back | 2-compartment, IV | 5 | Ekaterina Gibiansky et al., Population Pharmacokinetics of Obinutuz…, PAGE (2014) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: time-varying parameters: CL (cl)</sub> | [Gibiansky_2019_nlmixr2lib](drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2019_nlmixr2lib.md) | — | nonlinear / manual (no model) | 4 | Gibiansky E et al., Pharmacokinetics, exposure, efficacy an…, British journal of clinical… (2019) | [10.1111/bcp.13974](https://doi.org/10.1111/bcp.13974) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_os](drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2019_nlmixr2lib_os.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_pfs](drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2019_nlmixr2lib_pfs.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_pfs_tertile](drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2019_nlmixr2lib_pfs_tertile.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ reference](drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2019_reference.md) | — | 1-compartment (no model) | 3 (+1 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: time-varying parameters: CL (cl)</sub> | [Jamois_2019_nlmixr2lib](drugs/drug_obinutuzumab/Obinutuzumab_Jamois2019_nlmixr2lib.md) | — | nonlinear / manual (no model) | 4 | Jamois C et al., Role of obinutuzumab exposure on clinic…, British journal of clinical… (2019) | [10.1111/bcp.13920](https://doi.org/10.1111/bcp.13920) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Zhai_2017_clla_b](drugs/drug_obinutuzumab/Obinutuzumab_Zhai2017_clla_b.md) | — | 1-compartment (no model) | 4 | Zhai J et al., Pharmacokinetics of obinutuzumab in Chi…, British journal of clinical… (2017) | [10.1111/bcp.13232](https://doi.org/10.1111/bcp.13232) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ dlbcl](drugs/drug_obinutuzumab/Obinutuzumab_Zhai2017_dlbcl.md) | — | 1-compartment (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ dlbcla](drugs/drug_obinutuzumab/Obinutuzumab_Zhai2017_dlbcla.md) | — | 1-compartment (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ fl](drugs/drug_obinutuzumab/Obinutuzumab_Zhai2017_fl.md) | — | 1-compartment (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ fl_2](drugs/drug_obinutuzumab/Obinutuzumab_Zhai2017_fl_2.md) | — | 1-compartment (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ gauguin_a_phase_ii](drugs/drug_obinutuzumab/Obinutuzumab_Zhai2017_gauguin_a_phase_ii.md) | — | 1-compartment (no model) | 5 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ gershwin_phase_ib](drugs/drug_obinutuzumab/Obinutuzumab_Zhai2017_gershwin_phase_ib.md) | — | 1-compartment (no model) | 5 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ inhl](drugs/drug_obinutuzumab/Obinutuzumab_Zhai2017_inhl.md) | — | 1-compartment (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ jo21900_b_phase_i](drugs/drug_obinutuzumab/Obinutuzumab_Zhai2017_jo21900_b_phase_i.md) | — | 1-compartment (no model) | 5 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ nhl](drugs/drug_obinutuzumab/Obinutuzumab_Zhai2017_nhl.md) | — | 1-compartment (no model) | 4 |  |  |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=obinutuzumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: MS4A1 (inhibitor), MS4A1 (regulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:35 | 1:01 | 8/12/0 | 0/0/0 | 0/0/0 | 15,234/7,392 | einfracz / qwen3.8-27b | 10 | 0/10 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 16 returned
- **screened:** 5  ·  **relevant:** 4
- **records:** 20  ·  extracted 1  ·  needs review 7  ·  rejected 12  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gibiansky_2014_PAGE_2.pdf` | Ekaterina Gibiansky et al., Population Pharmacokinetics of Obinutuz…, PAGE (2014) | popPK | 10 |  |  | The paper reports a complete population PK model for obinutuzumab with explicit numeric values for clearance, volumes, and intercompartmental clearance in the main text. |

<sub>queue written 2026-12-07 22:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al-Sawaf_2021 | irrelevant | 0 | 0 | The paper analyzes minimal residual disease (MRD) kinetics and clinical outcomes, not the pharmacokinetic disposition parameters (CL, V, etc.) of obinutuzumab. |
| popPK | Bender_2024 | irrelevant | 0 | 0 | The study focuses on the population pharmacokinetics of mosunetuzumab, with obinutuzumab serving only as a prior therapy/comparator for receptor occupancy calculations rather than the subject drug. |
| popPK | Calvier_2021_PAGE | irrelevant | 0 | 0 | The study focuses on SAR441344, VIB4920, and IDEC131 (anti-CD40L agents), not obinutuzumab. |
| popPK | Edlund_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and exposure-response of acalabrutinib and its metabolite ACP-5862, with obinutuzumab serving only as a co-administered comparator agent. |
| popPK | Frances_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of glofitamab, with obinutuzumab used only as a pretreatment agent for B-cell debulking. |
| popPK | Grimm_2019 | relevant | 9 | 2 | The paper describes a PK/PKPD study of obinutuzumab in cynomolgus monkeys with a compartmental model, but specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Jamois_2019 | relevant | 9 | 4 | The paper reports a population PK model for obinutuzumab with specific quantitative parameters (half-lives of 13.2 and 21.6 days, clearance ratios, and AUC values), although the final parameter estimates are referenced in Supporting Information. |
| popPK | Lu_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of polatuzumab vedotin, with obinutuzumab serving only as a co-administered comparator agent. |
| popPK | Samineni_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for venetoclax, with obinutuzumab serving only as a co-administered comparator agent. |
| popPK | Shemesh_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for polatuzumab vedotin, with obinutuzumab serving only as a co-administered comparator agent for drug-drug interaction assessment. |
| popPK | Sung_2018 | irrelevant | 0 | 0 | The study describes an in vitro assay for antibody-dependent cell-mediated cytotoxicity (ADCC) and does not report pharmacokinetic parameters for obinutuzumab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bobinutuzumab%5D&amp;body=Drug%3A%20obinutuzumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_obinutuzumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 22:34 UTC</sub>
