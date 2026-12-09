<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J06B&quot;,&quot;href&quot;:&quot;atc/J06B.md&quot;},{&quot;label&quot;:&quot;nirsevimab&quot;}]"></div>

# nirsevimab

- **generic name:** nirsevimab
- **ATC codes:** `J06BD08`
- **DrugBank:** [DB16258](https://go.drugbank.com/drugs/DB16258) · **PubChem:** none
- **groups:** approved, investigational

## About

Nirsevimab is a monoclonal antibody used to protect against respiratory syncytial virus (RSV). It is given as an intramuscular injection. It is authorized in the European Union and the United Kingdom, and has also been approved in Canada and the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q111535760](https://www.wikidata.org/wiki/Q111535760), [Wikipedia](https://en.wikipedia.org/wiki/Nirsevimab?oldid=1382156839) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: closed-form curve differs from R (Cmax 19.2%,…</sub> | [Clegg_2024_nlmixr2lib](drugs/drug_nirsevimab/Nirsevimab_Clegg2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 5 | Clegg L et al., Population Pharmacokinetics of Nirsevim…, Journal of clinical pharmac… (2024) | [10.1002/jcph.2401](https://doi.org/10.1002/jcph.2401) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ reference](drugs/drug_nirsevimab/Nirsevimab_Clegg2024_reference.md) | — | 1-compartment (no model) | 0 |  |  |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=nirsevimab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | skeletal muscle | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 06:47 | 0:00 | 1/1/0 | 0/0/0 | 0/0/0 | 1,390/100 | einfracz / qwen3.8-27b | 8 | 1/3 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Stepanov_2024_PAGE.pdf` | O. Stepanov et al., Utilizing the AZD7442 Model for Acceler…, PAGE (2024) | popPK | 10 |  |  | The paper describes the use of an AZD7442 model to characterize nirsevimab PK and explicitly states that nirsevimab pediatric data was successfully described, implying quantitative parameters are available in the underlying model, though no specific numeric values (CL, V, etc.) are listed in the provided text. |

<sub>queue written 2026-12-07 06:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Giannini_2025 | irrelevant | 0 | 0 | This is a mathematical transmission modeling study evaluating the public health impact of nirsevimab administration, not a pharmacokinetic study, and it contains no quantitative PK parameters like clearance or volume. |
| popPK | Giannini_2026 | irrelevant | 0 | 0 | The paper is a dynamic transmission modeling study evaluating immunization programs, not a pharmacokinetic study, and does not report quantitative PK parameters (CL, V, ka, etc.) for nirsevimab. |
| popPK | Petrone_2026 | irrelevant | 0 | 0 | The paper is an observational study evaluating the clinical effectiveness of nirsevimab in preventing bronchiolitis, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Simões_2023 | irrelevant | 4 | 1 | The paper is a pooled efficacy analysis that references a population PK model and an AUC target (12.8 days × mg/mL), but it does not report the specific quantitative disposition parameters (CL, V, Q, ka) or the model structure in the provided text, which are likely in the appendix or original PK publications. |
| popPK | Stepanov_2024_PAGE | relevant | 10 | 2 | The paper describes the use of an AZD7442 model to characterize nirsevimab PK and explicitly states that nirsevimab pediatric data was successfully described, implying quantitative parameters are available in the underlying model, though no specific numeric values (CL, V, etc.) are listed in the provided text. |
| popPK | Voirin_2022 | irrelevant | 0 | 0 | This is an epidemiological transmission model assessing the population-level impact of nirsevimab on RSV incidence, not a pharmacokinetic study, and it does not report any quantitative disposition parameters (CL, V, half-life, etc.) for nirsevimab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnirsevimab%5D&amp;body=Drug%3A%20nirsevimab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nirsevimab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 14:40 UTC</sub>
