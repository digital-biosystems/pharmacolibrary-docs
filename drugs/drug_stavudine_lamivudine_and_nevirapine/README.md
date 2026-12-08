<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;stavudine, lamivudine and nevirapine&quot;}]"></div>

# stavudine, lamivudine and nevirapine

- **generic name:** stavudine, lamivudine and nevirapine
- **ATC codes:** `J05AR07`
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## About

This antiretroviral combination is used to manage HIV infections. The medication is taken orally. It is included in the World Health Organization’s essential medicines list.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q28163606](https://www.wikidata.org/wiki/Q28163606), [Wikipedia](https://en.wikipedia.org/wiki/Lamivudine/nevirapine/stavudine?oldid=1314270112) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Combination simulation

Simulated as 3 **independent components** from separately published models; no pharmacokinetic interaction is modelled. <span class="pk-badge pk-badge--orange">Needs review</span>

| component | model | review | population | dose (mg) | dose source |
|---|---|---|---|---|---|
| stavudine | [Stavudine_Sinxadi2010_reference](drugs/drug_stavudine/Stavudine_Sinxadi2010_reference.md) | <span class="pk-badge pk-badge--blue">Simulated</span> | HIV-1 infected African adults on stavudine | 30 | paper |
| lamivudine | [Lamivudine_Chandasana2024v2_reference](drugs/drug_lamivudine/Lamivudine_Chandasana2024v2_reference.md) | <span class="pk-badge pk-badge--orange">Needs review</span> | virologically suppressed adults living with HIV-1 | 50 | paper |
| nevirapine | [Nevirapine_Mustafa2016_reference](drugs/drug_nevirapine/Nevirapine_Mustafa2016_reference.md) | <span class="pk-badge pk-badge--orange">Needs review</span> | Malaysian HIV-infected patients | 400 | component ddd |


- population differs: HIV-1 infected African adults on stavudine vs Malaysian HIV-infected patients vs virologically suppressed adults living with HIV-1
- doses not from the product label: stavudine paper, lamivudine paper, nevirapine component_ddd
- shared metabolic or transport pathway (DrugBank roles, no magnitude): SLC22A1, SLC22A6
- needs review: lamivudine, nevirapine

[Open the combination simulation](drugs/drug_stavudine_lamivudine_and_nevirapine/combination.md)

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
| not captured | not captured | 0/0/0 | 0/0/0 | 0/0/0 | not captured | not captured | 3 | 2/0 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 115 matched, 28 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bstavudine_lamivudine_and_nevirapine%5D&amp;body=Drug%3A%20stavudine_lamivudine_and_nevirapine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_stavudine_lamivudine_and_nevirapine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
