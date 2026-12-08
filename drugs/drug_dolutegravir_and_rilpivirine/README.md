<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;dolutegravir and rilpivirine&quot;}]"></div>

# dolutegravir and rilpivirine

- **generic name:** dolutegravir and rilpivirine
- **ATC codes:** `J05AR21`
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## About

Dolutegravir and rilpivirine is a combination antiviral medication used to treat HIV infections. The combination is widely used for the management of HIV.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q48566731](https://www.wikidata.org/wiki/Q48566731) and the WHO ATC classification; not checked by a person.</small>

## Combination simulation

Simulated as 2 **independent components** from separately published models; no pharmacokinetic interaction is modelled. <span class="pk-badge pk-badge--orange">Needs review</span>

| component | model | review | population | dose (mg) | dose source |
|---|---|---|---|---|---|
| dolutegravir | [Dolutegravir_Kengo2023_reference](drugs/drug_dolutegravir/Dolutegravir_Kengo2023_reference.md) | <span class="pk-badge pk-badge--orange">Needs review</span> | adults with tuberculosis and HIV | 50 | component ddd |
| rilpivirine | [Rilpivirine_Thoueille2024_reference](drugs/drug_rilpivirine/Rilpivirine_Thoueille2024_reference.md) | <span class="pk-badge pk-badge--orange">Needs review</span> | people with HIV in routine clinical care | 25 | component ddd |


- population differs: adults with tuberculosis and HIV vs people with HIV in routine clinical care
- doses not from the product label: dolutegravir component_ddd, rilpivirine component_ddd
- shared metabolic or transport pathway (DrugBank roles, no magnitude): ABCB1, ABCG2, CYP3A4
- needs review: dolutegravir, rilpivirine

[Open the combination simulation](drugs/drug_dolutegravir_and_rilpivirine/combination.md)

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| not captured | not captured | 0/0/0 | 0/0/0 | 0/0/0 | not captured | not captured | 7 | 0/2 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 92 matched, 26 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdolutegravir_and_rilpivirine%5D&amp;body=Drug%3A%20dolutegravir_and_rilpivirine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dolutegravir_and_rilpivirine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
