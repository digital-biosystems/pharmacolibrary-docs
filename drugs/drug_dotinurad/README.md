<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M04A&quot;,&quot;href&quot;:&quot;atc/M04A.md&quot;},{&quot;label&quot;:&quot;dotinurad&quot;}]"></div>

# dotinurad

- **generic name:** dotinurad
- **ATC codes:** `M04AB06`
- **DrugBank:** [DB16145](https://go.drugbank.com/drugs/DB16145) · **PubChem:** none
- **molar mass:** 358.19 g/mol (C14H9Cl2NO4S) — DrugBank
- **groups:** investigational

## About

Dotinurad is a uricosuric medication indicated for gout and hyperuricemia. The specific routes of administration are not detailed in the provided facts. It is currently undergoing clinical trials and regulatory reviews in North America and Europe, having already been approved in Japan and China.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q97376167](https://www.wikidata.org/wiki/Q97376167), [Wikipedia](https://en.wikipedia.org/wiki/Dotinurad?oldid=1384988873) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| dotinurad | parent | 358.19 | C14H9Cl2NO4S | DrugBank | — | Motoki_2019 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states urate, urate_urine</sub> | [Motoki_2019_nlmixr2lib](drugs/drug_dotinurad/Dotinurad_Motoki2019_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Motoki K et al., Pharmacokinetic/pharmacodynamic modelin…, Pharmacology research & per… (2019) | [10.1002/prp2.533](https://doi.org/10.1002/prp2.533) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Motoki_2019_CLRUA](drugs/drug_dotinurad/pd_Motoki_2019_CLRUA.md) | renal urate clearance (CLRUA) ← dotinurad · direct Emax (saturable) effect | — | Motoki K et al., Pharmacokinetic/pharmacodynamic modelin…, Pharmacology research & per… (2019) | [10.1002/prp2.533](https://doi.org/10.1002/prp2.533) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=dotinurad).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: SLC22A12 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 03:22 | 0:20 | 1/0/0 | 1/0/0 | 0/0/0 | 41,458/1,074 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Mizoguchi_2026 | irrelevant | 0 | 0 | This is a clinical outcomes study analyzing uric acid levels and eGFR slopes, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Takahashi_2025 | irrelevant | 0 | 0 | The study reports changes in urinary albumin-to-creatinine ratio (UACR) as a renal safety/efficacy endpoint, not pharmacokinetic parameters (CL, V, etc.) for dotinurad. |
| popPK | Uematsu_2026 | irrelevant | 0 | 0 | The paper is a retrospective cohort study comparing renal outcomes (eGFR slope) of dotinurad versus febuxostat, and it does not report any pharmacokinetic parameters (CL, V, ka, etc.) for dotinurad. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdotinurad%5D&amp;body=Drug%3A%20dotinurad%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dotinurad%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 03:22 UTC</sub>
