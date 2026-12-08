<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;belatacept&quot;}]"></div>

# belatacept

- **generic name:** belatacept
- **ATC codes:** `L04AA28`
- **DrugBank:** [DB06681](https://go.drugbank.com/drugs/DB06681) · **PubChem:** none
- **groups:** approved, investigational

## About

Belatacept is a selective immunosuppressant used to treat graft rejection and support kidney transplantation. It is administered intravenously as a solution for injection. The drug is authorised in the European Union for these indications.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q4881990](https://www.wikidata.org/wiki/Q4881990), [Wikipedia](https://en.wikipedia.org/wiki/Belatacept?oldid=1301315012) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: units not convertible (time 'day', dosing 'mg…</sub> | [Shen_2013_nlmixr2lib](drugs/drug_belatacept/Belatacept_Shen2013_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Shen (2013) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ashokkumar_2015_CD154_frequency](drugs/drug_belatacept/pd_Ashokkumar_2015_CD154_frequency.md) | CD154+cells frequency within T-cell subsets ← belatacept · direct sigmoid Emax (Hill) effect | — | Ashokkumar C et al., Alloreactive CD154-expressing T-cell su…, Scientific reports (2015) | [10.1038/srep15218](https://doi.org/10.1038/srep15218) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=belatacept).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CD28 (inhibitor), CD80 (target), CD86 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 00:23 | 0:01 | 1/0/0 | 1/0/0 | 0/0/0 | 1,129/65 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Luo_2016_ACoP.pdf` | Man Melody Luo et al., Leveraging Pharmacometrics in Selecting… (2016) | popPK | 8 |  |  | The paper describes a PPK model for belatacept in pediatric subjects but lacks specific quantitative parameter values (CL, V, etc.) in the provided evidence. |

<sub>queue written 2026-12-08 00:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ashokkumar_2015 | irrelevant | 0 | 0 | This is an in-vitro immunological study assessing T-cell sensitivity (EC50) to belatacept, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Ashokkumar_2026 | irrelevant | 1 | 1 | The study reports in vitro pharmacodynamic EC50 values for B-cell suppression, not pharmacokinetic disposition parameters like clearance or volume of distribution. |
| popPK | Klaasen_2019 | irrelevant | 1 | 0 | The study describes the development of an assay and mentions a PK model visualization but does not report specific quantitative disposition parameters (CL, V, etc.) in the provided text. |
| popPK | Luo_2016_ACoP | irrelevant | 8 | 1 | The paper describes a PPK model for belatacept in pediatric subjects but lacks specific quantitative parameter values (CL, V, etc.) in the provided evidence. |
| popPK | Pyatt_2025 | relevant | 9 | 2 | The study is a population PK analysis of belatacept in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the text, likely residing in tables or supplementary materials not included. |
| popPK | Sethi_2020 | irrelevant | 0 | 0 | The paper reports clinical outcomes (survival, rejection, GFR) of an immunosuppression switch, not pharmacokinetic parameters. |
| popPK | Younis_2025 | irrelevant | 0 | 0 | This is a clinical outcomes study focusing on donor-specific antibodies in lung transplant patients, reporting no pharmacokinetic parameters for belatacept. |
| popPK | Zhou_2012 | relevant | 10 | 0 | The paper explicitly describes a population pharmacokinetic model for belatacept in kidney transplant recipients, but the extracted evidence contains only qualitative descriptions of covariate effects without any specific numeric parameter values (e.g., CL, V, Q). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbelatacept%5D&amp;body=Drug%3A%20belatacept%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_belatacept%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
