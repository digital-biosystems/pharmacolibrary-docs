<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C09C&quot;,&quot;href&quot;:&quot;atc/C09C.md&quot;},{&quot;label&quot;:&quot;tasosartan&quot;}]"></div>

# tasosartan

- **generic name:** tasosartan
- **ATC codes:** `C09CA05`
- **DrugBank:** [DB01349](https://go.drugbank.com/drugs/DB01349) · **PubChem:** [CID 60919](https://pubchem.ncbi.nlm.nih.gov/compound/60919)
- **molar mass:** 411.4591 g/mol (C23H21N7O) — DrugBank
- **groups:** experimental

## About

Tasosartan is an angiotensin II receptor antagonist intended to treat conditions within the cardiovascular system.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q1317131](https://www.wikidata.org/wiki/Q1317131), [Wikipedia](https://en.wikipedia.org/wiki/Tasosartan?oldid=1329520380) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Csajka_2001_PAGE_peak_blood_pressure_responses_to_iv_angiotensin_challenge_injections](drugs/drug_tasosartan/pd_Csajka_2001_PAGE_peak_blood_pressure_responses_to_iv_angiote.md) | peak blood pressure responses to iv angiotensin challenge injections ← tasosartan · direct sigmoid Emax (Hill) effect | — | C. Csajka et al., Population PK-PD Modelling of Angiotens…, PAGE (2001) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=tasosartan).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: AGTR1 (target), AGTR2 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 08:54 | 0:08 | 0/0/0 | 1/0/0 | 0/0/0 | 5,669/1,245 | einfracz / qwen3.8-27b | 0 | 1/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Csajka_2001_PAGE.pdf` | C. Csajka et al., Population PK-PD Modelling of Angiotens…, PAGE (2001) | popPK | 10 |  |  | The paper describes a population PK study of tasosartan, but specific numeric parameter values are not provided in the text, likely existing in the non-provided poster presentation. |

<sub>queue written 2026-12-08 08:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Andrawis_2000 | relevant | 8 | 0 | The study is a relevant human PK/PD interaction study for tasosartan, but the specific quantitative PK parameters (CL, V, etc.) are not present in the provided evidence, which only reports pharmacodynamic blood pressure data. |
| popPK | Brunner_1997 | irrelevant | 0 | 0 | The paper is a review focused on irbesartan, and tasosartan is only mentioned as a comparator without providing quantitative PK parameters for it. |
| PD | Brunner_1997 | not_relevant | 0 | 0 | Tasosartan is mentioned only in a pharmacokinetic comparison; no tasosartan-specific exposure- or dose-response relationship or numeric PD parameters are reported or derivable. |
| popPK | Buchwalder-Csajka_1999 | irrelevant | 0 | 0 | The paper evaluates angiotensin challenge methodology for pharmacodynamic profiling and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for tasosartan. |
| PD | Buchwalder-Csajka_1999 | not_relevant | 0 | 0 | The reported numeric dose-response parameters describe angiotensin challenges, not tasosartan exposure or dose; no tasosartan-specific relationship is extractable. |
| popPK | Csajka_2001_PAGE | relevant | 10 | 0 | The paper describes a population PK study of tasosartan, but specific numeric parameter values are not provided in the text, likely existing in the non-provided poster presentation. |
| popPK | Lacourcière_1998 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial reporting blood pressure changes and does not contain pharmacokinetic parameters (CL, V, t1/2) for tasosartan. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btasosartan%5D&amp;body=Drug%3A%20tasosartan%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tasosartan%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
