<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;brodalumab&quot;}]"></div>

# brodalumab

- **generic name:** brodalumab
- **ATC codes:** `L04AC12`
- **DrugBank:** [DB11776](https://go.drugbank.com/drugs/DB11776) · **PubChem:** none
- **groups:** approved, investigational

## About

Brodalumab is a monoclonal antibody used to treat psoriasis. It is administered as a subcutaneous injection. The drug is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q4972934](https://www.wikidata.org/wiki/Q4972934), [Wikipedia](https://en.wikipedia.org/wiki/Brodalumab?oldid=1350581295) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: Michaelis-Menten elimination</sub> | [Timmermann_2019_nlmixr2lib](drugs/drug_brodalumab/Brodalumab_Timmermann2019_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Timmermann S et al., Population pharmacokinetics of brodalum…, Basic & clinical pharmacolo… (2019) | [10.1111/bcpt.13202](https://doi.org/10.1111/bcpt.13202) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ mean](drugs/drug_brodalumab/Brodalumab_Timmermann2019_mean.md) | — | 1-compartment (no model) | 2 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ median](drugs/drug_brodalumab/Brodalumab_Timmermann2019_median.md) | — | 1-compartment (no model) | 3 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ value_rse](drugs/drug_brodalumab/Brodalumab_Timmermann2019_value_rse.md) | — | 2-compartment (no model) | 8 (+3 cov.) |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Salinger_2014_PASI](drugs/drug_brodalumab/pd_Salinger_2014_PASI.md) | Psoriasis Area and Severity Index ← brodalumab · indirect response — drug inhibits the production of Psoriasis Area and Severity Index | — | Salinger DH et al., A semi-mechanistic model to characteriz…, Clinical pharmacology in dr… (2014) | [10.1002/cpdd.103](https://doi.org/10.1002/cpdd.103) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Salinger_2014_ACoP_PASI](drugs/drug_brodalumab/pd_Salinger_2014_ACoP_PASI.md) | PASI score ← brodalumab · indirect response — drug inhibits the production of PASI score | — | David H. Salinger et al., Exposure-Response Model of Brodalumab i… (2014) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=brodalumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: IL17A (modulator), IL17RA (inhibitor), IL17RA (target), IL17RB (target), IL17RC (target), IL17RD (target), IL17RE (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 19:23 | 0:11 | 1/3/0 | 2/0/0 | 0/0/0 | 6,289/1,432 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 4  ·  extracted 0  ·  needs review 1  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Rodríguez-Fernández_2022 | irrelevant | 3 | 1 | The paper is a review of mAbs in psoriasis that mentions brodalumab, but it does not provide specific quantitative population PK parameters (CL, V, etc.) for brodalumab in the provided text; the detailed values are likely in Table 3 which is not included in the evidence. |
| popPK | Salinger_2014 | relevant | 5 | 0 | The paper reports a semi-mechanistic PK-PD model for brodalumab, but the abstract only provides pharmacodynamic parameters (IC50, plaque formation rate) and lacks specific numeric PK disposition values like clearance (CL) or volume (V) which are likely in the main text or supplementary material not provided. |
| popPK | Salinger_2014_ACoP | irrelevant | 4 | 1 | The abstract focuses on exposure-response (PD) parameters (IC50) and notes that PK modeling was reported previously, with no quantitative PK parameter values (CL, V, t1/2) present in the provided text. |
| popPK | Schwagerle_2026 | irrelevant | 3 | 0 | This is a preclinical study in pigs using brodalumab to validate a model for predicting human bioavailability, rather than a report of quantitative population PK parameters (CL, V, t1/2) for brodalumab in a target species. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrodalumab%5D&amp;body=Drug%3A%20brodalumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_brodalumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 23:36 UTC</sub>
