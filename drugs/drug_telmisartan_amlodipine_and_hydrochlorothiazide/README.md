<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C09D&quot;,&quot;href&quot;:&quot;atc/C09D.md&quot;},{&quot;label&quot;:&quot;telmisartan, amlodipine and hydrochlorothiazide&quot;}]"></div>

# telmisartan, amlodipine and hydrochlorothiazide

- **generic name:** telmisartan, amlodipine and hydrochlorothiazide
- **ATC codes:** `C09DX08`
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## About

Telmisartan amlodipine and hydrochlorothiazide is a combination of cardiovascular agents that acts on the renin-angiotensin system. The specific usage scope and regulatory status of this combination are not detailed in the provided facts.

<small>⚠️ **Unverified** — written by `qwen3.8-27b` from general knowledge (no Wikidata entry found) and the WHO ATC classification; not checked by a person.</small>

## Combination simulation

Simulated as 3 **independent components** from separately published models; no pharmacokinetic interaction is modelled. <span class="pk-badge pk-badge--orange">Needs review</span>

| component | model | review | population | dose (mg) | dose source |
|---|---|---|---|---|---|
| telmisartan | [Telmisartan_Chae2018_reference](drugs/drug_telmisartan/Telmisartan_Chae2018_reference.md) | <span class="pk-badge pk-badge--orange">Needs review</span> | healthy adults | 80 | paper |
| amlodipine | [Amlodipine_Vlachou2021_drug](drugs/drug_amlodipine/Amlodipine_Vlachou2021_drug.md) | <span class="pk-badge pk-badge--blue">Simulated</span> | virtual healthy adults | 10 | paper |
| hydrochlorothiazide | [Hydrochlorothiazide_Chen2024_reference](drugs/drug_hydrochlorothiazide/Hydrochlorothiazide_Chen2024_reference.md) | <span class="pk-badge pk-badge--orange">Needs review</span> | review reference | 25 | component ddd |


- population differs: healthy adults vs review reference vs virtual healthy adults
- doses not from the product label: telmisartan paper, amlodipine paper, hydrochlorothiazide component_ddd
- shared metabolic or transport pathway (DrugBank roles, no magnitude): ABCB1
- needs review: telmisartan, hydrochlorothiazide

[Open the combination simulation](drugs/drug_telmisartan_amlodipine_and_hydrochlorothiazide/combination.md)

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
| not captured | not captured | 0/0/0 | 0/0/0 | 0/0/0 | not captured | not captured | 3 | 0/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 18 matched, 11 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btelmisartan_amlodipine_and_hydrochlorothiazide%5D&amp;body=Drug%3A%20telmisartan_amlodipine_and_hydrochlorothiazide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_telmisartan_amlodipine_and_hydrochlorothiazide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
