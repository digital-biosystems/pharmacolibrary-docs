<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L02A&quot;,&quot;href&quot;:&quot;atc/L02A.md&quot;},{&quot;label&quot;:&quot;leuprorelin&quot;}]"></div>

# leuprorelin

- **generic name:** leuprorelin
- **ATC codes:** `L02AE02`, `L02AE51`
- **DrugBank:** [DB00007](https://go.drugbank.com/drugs/DB00007) · **PubChem:** none
- **groups:** approved, investigational

## About

Leuprorelin is a gonadotropin-releasing hormone analogue used to treat conditions like prostate cancer, breast cancer, and endometriosis. It is given by injection, usually intramuscularly or subcutaneously, and is also available as a topical form. It is an authorised product in the European Union and is listed as a WHO essential medicine.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q907160](https://www.wikidata.org/wiki/Q907160), [Wikipedia](https://en.wikipedia.org/wiki/Leuprorelin?oldid=1381301846) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot2, RT, TT, PSA</sub> | [Snelder_2019_nlmixr2lib](drugs/drug_leuprorelin/Leuprorelin_Snelder2019_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Snelder N et al., Population pharmacokinetic-pharmacodyna…, British journal of clinical… (2019) | [10.1111/bcp.13891](https://doi.org/10.1111/bcp.13891) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot2</sub> | [↳ nlmixr2lib_1m](drugs/drug_leuprorelin/Leuprorelin_Snelder2019_nlmixr2lib_1m.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot2, depot3</sub> | [↳ nlmixr2lib_4m](drugs/drug_leuprorelin/Leuprorelin_Snelder2019_nlmixr2lib_4m.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states growth, shrink</sub> | [Zou_2020_nlmixr2lib](drugs/drug_leuprorelin/Leuprorelin_Zou2020_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Zou Y et al., Using medical claims database to develo…, PloS one (2020) | [10.1371/journal.pone.0230571](https://doi.org/10.1371/journal.pone.0230571) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Snelder_2019_T](drugs/drug_leuprorelin/pd_Snelder_2019_T.md) | testosterone ← leuprorelin · inhibition effect | — | Snelder N et al., Population pharmacokinetic-pharmacodyna…, British journal of clinical… (2019) | [10.1111/bcp.13891](https://doi.org/10.1111/bcp.13891) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=leuprorelin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: GNRH1 (activator), GNRHR (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 21:08 | 0:01 | 4/0/0 | 1/0/0 | 0/0/0 | 3,690/108 | einfracz / qwen3.8-27b | 2 | 2/0 | 2/0 | 1 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 4  ·  extracted 0  ·  needs review 4  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Kogame_2020 | relevant | 5 | 0 | The study is a PK/PD modeling study in rats that includes leuprorelin acetate (TAP-144) as a comparator drug and states that PK/PD models were developed for it, implying quantitative parameters (like CL, V) were estimated, but the specific numeric values for leuprorelin are not present in the provided text (likely in figures or supplementary material). |
| popPK | Ohashi_2018 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating quality of life and treatment duration, reporting no pharmacokinetic parameters for leuprorelin. |
| popPK | Snelder_2015_PAGE | irrelevant | 1 | 0 | The study models the pharmacodynamic relationship between leuprorelin-induced testosterone suppression and PSA, not the pharmacokinetic disposition parameters (CL, V, Q, ka) of leuprorelin itself. |
| popPK | Snelder_2019 | irrelevant | 5 | 0 | The study models the pharmacodynamic relationship between testosterone and PSA, not the pharmacokinetic disposition parameters (CL, V) of leuprorelin itself, and no numeric values are present. |
| popPK | Zou_2020 | irrelevant | 0 | 0 | The paper models PSA (biomarker) disease progression kinetics, not the pharmacokinetics (disposition) of the drug leuprorelin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bleuprorelin%5D&amp;body=Drug%3A%20leuprorelin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_leuprorelin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 22:07 UTC</sub>
