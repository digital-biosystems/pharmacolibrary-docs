<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C10B&quot;,&quot;href&quot;:&quot;atc/C10B.md&quot;},{&quot;label&quot;:&quot;rosuvastatin, amlodipine and lisinopril&quot;}]"></div>

# rosuvastatin, amlodipine and lisinopril

- **generic name:** rosuvastatin, amlodipine and lisinopril
- **ATC codes:** `C10BX07`
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## Combination simulation

Simulated as 3 **independent components** from separately published models; no pharmacokinetic interaction is modelled. <span class="pk-badge pk-badge--orange">Needs review</span>

| component | model | review | population | dose (mg) | dose source |
|---|---|---|---|---|---|
| rosuvastatin | [Rosuvastatin_Aoyama2010_reference](drugs/drug_rosuvastatin/Rosuvastatin_Aoyama2010_reference.md) | <span class="pk-badge pk-badge--blue">Simulated</span> | review reference | 10 | component ddd |
| amlodipine | [Amlodipine_Vlachou2021_drug](drugs/drug_amlodipine/Amlodipine_Vlachou2021_drug.md) | <span class="pk-badge pk-badge--blue">Simulated</span> | virtual healthy adults | 10 | paper |
| lisinopril | [Lisinopril_Sandra2024_reference](drugs/drug_lisinopril/Lisinopril_Sandra2024_reference.md) | <span class="pk-badge pk-badge--orange">Needs review</span> | hypertensive children and adolescents with normal to mildly reduced kidney function | 10 | component ddd |


- population differs: hypertensive children and adolescents with normal to mildly reduced kidney function vs review reference vs virtual healthy adults
- doses not from the product label: rosuvastatin component_ddd, amlodipine paper, lisinopril component_ddd
- shared metabolic or transport pathway (DrugBank roles, no magnitude): CYP2C9
- needs review: lisinopril

[Open the combination simulation](drugs/drug_rosuvastatin_amlodipine_and_lisinopril/combination.md)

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
| not captured | not captured | 0/0/0 | 0/0/0 | 0/0/0 | not captured | not captured | 2 | 1/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brosuvastatin_amlodipine_and_lisinopril%5D&amp;body=Drug%3A%20rosuvastatin_amlodipine_and_lisinopril%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rosuvastatin_amlodipine_and_lisinopril%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
