<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B02B&quot;,&quot;href&quot;:&quot;atc/B02B.md&quot;},{&quot;label&quot;:&quot;concizumab&quot;}]"></div>

# concizumab

- **generic name:** concizumab
- **ATC codes:** `B02BX10`
- **DrugBank:** [DB12820](https://go.drugbank.com/drugs/DB12820) · **PubChem:** none
- **groups:** approved, investigational

## About

Concizumab is a monoclonal antibody used to treat hemophilia A and hemophilia B. It is given by subcutaneous injection. It is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q104153457](https://www.wikidata.org/wiki/Q104153457), [Wikipedia](https://en.wikipedia.org/wiki/Concizumab?oldid=1347871176) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="monkey" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (monkey), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">monkey</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Agersø_2014_reference](drugs/drug_concizumab/Concizumab_Agers2014_reference.md) | — | 1-compartment (no model) | 2 | Agersø H et al., Pharmacokinetics of an anti-TFPI monocl…, European journal of pharmac… (2014) | [10.1016/j.ejps.2014.02.009](https://doi.org/10.1016/j.ejps.2014.02.009) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states a_p, stfpi_p, astfpi_p, mtfpi_p, amtfp…</sub> | [Yuan_2019_nlmixr2lib](drugs/drug_concizumab/Concizumab_Yuan2019_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Yuan D et al., A systems pharmacokinetic/pharmacodynam…, European journal of pharmac… (2019) | [10.1016/j.ejps.2019.105032](https://doi.org/10.1016/j.ejps.2019.105032) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Faraj_2025_PAGE_2_reference](drugs/drug_concizumab/Concizumab_Faraj2025_reference.md) | — | 1-compartment (no model) | 0 | Alan Faraj et al., Characterization of concizumab exposure…, PAGE (2025) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Eichler_2019_TFPI](drugs/drug_concizumab/pd_Eichler_2019_TFPI.md) | free TFPI ← concizumab · direct sigmoid Emax (Hill) effect | — | Eichler H et al., Concizumab restores thrombin generation…, Haemophilia : the official… (2019) | [10.1111/hae.13627](https://doi.org/10.1111/hae.13627) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Eichler_2019_peak_TG](drugs/drug_concizumab/pd_Eichler_2019_peak_TG.md) | peak thrombin generation ← concizumab · direct sigmoid Emax (Hill) effect | — | Eichler H et al., Concizumab restores thrombin generation…, Haemophilia : the official… (2019) | [10.1111/hae.13627](https://doi.org/10.1111/hae.13627) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Faraj_2025_PAGE_free_TFPI_not_in_complex_with_CZM](drugs/drug_concizumab/pd_Faraj_2025_PAGE_free_TFPI_not_in_complex_with_CZM.md) | free TFPI not in complex with CZM ← CZM · direct Emax (saturable) effect | — | Alan Faraj et al., Dose selection of concizumab for prophy…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Faraj_2025_PAGE_thrombin_peak](drugs/drug_concizumab/pd_Faraj_2025_PAGE_thrombin_peak.md) | thrombin peak from ex vivo thrombin generation assay ← CZM · direct Emax (saturable) effect | — | Alan Faraj et al., Dose selection of concizumab for prophy…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Faraj_2025_PAGE_2_bleeding_events](drugs/drug_concizumab/pd_Faraj_2025_PAGE_2_bleeding_events.md) | bleeding events ← Concizumab · direct Emax (saturable) effect | — | Alan Faraj et al., Characterization of concizumab exposure…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Faraj_2025_PAGE_2_fTFPI](drugs/drug_concizumab/pd_Faraj_2025_PAGE_2_fTFPI.md) | free TFPI ← Concizumab · direct sigmoid Emax (Hill) effect | — | Alan Faraj et al., Characterization of concizumab exposure…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Faraj_2025_PAGE_2_thrombin_peak](drugs/drug_concizumab/pd_Faraj_2025_PAGE_2_thrombin_peak.md) | thrombin peak ← Concizumab · direct sigmoid Emax (Hill) effect | — | Alan Faraj et al., Characterization of concizumab exposure…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Faraj_2025_PAGE_bleeding_events](drugs/drug_concizumab/pd_Faraj_2025_PAGE_bleeding_events.md) | bleeding events ← CZM · time-to-event model | — | Alan Faraj et al., Dose selection of concizumab for prophy…, PAGE (2025) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=concizumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: TFPI (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 05:14 | 0:03 | 2/1/0 | 8/0/0 | 0/0/0 | 3,853/101 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Eichler_2019 | relevant | 8 | 2 | The paper describes a compartmental PK model for concizumab (CL, V1, V2, Q) but explicitly states that the detailed description and numeric parameter values are provided in a separate manuscript, leaving only qualitative descriptions and PD parameters (EC50) in the text. |
| popPK | Faraj_2025_PAGE | irrelevant | 2 | 0 | The paper focuses on dose selection simulations based on previous PK/PD models but does not report specific numeric PK parameter values (CL, V, t1/2) for concizumab in the provided text. |
| popPK | Miyazawa_2025 | irrelevant | 2 | 0 | The paper is a mechanistic mathematical modeling study of coagulation that uses a fixed concizumab concentration (4 nM) as an input parameter, rather than reporting quantitative pharmacokinetic disposition parameters (CL, V, t1/2) for the drug. |
| PGx | Shima_2016 | not_relevant | 0 | 0 | The paper is a general review of therapies for hemophilia inhibitors and mentions concizumab only as a novel therapeutic concept without reporting any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Yuan_2018_ACoP | irrelevant | 1 | 0 | The paper presents a mechanistic model simulation with no reported quantitative PK parameter values (e.g., CL, V, t1/2) for concizumab in the provided evidence. |
| popPK | Yuan_2019 | relevant | 9 | 0 | The paper describes a systems PK/PD model for concizumab in humans and animals, but the specific numeric parameter values are not present in the provided evidence text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bconcizumab%5D&amp;body=Drug%3A%20concizumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_concizumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 02:10 UTC</sub>
