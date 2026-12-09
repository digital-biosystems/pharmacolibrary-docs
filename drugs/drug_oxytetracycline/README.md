<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A01A&quot;,&quot;href&quot;:&quot;atc/A01A.md&quot;},{&quot;label&quot;:&quot;oxytetracycline&quot;}]"></div>

# oxytetracycline

- **generic name:** oxytetracycline
- **ATC codes:** `A01AB25`, `D06AA03`, `G01AA07`, `J01AA06`, `S01AA04`
- **DrugBank:** [DB00595](https://go.drugbank.com/drugs/DB00595) · **PubChem:** [CID 54675779](https://pubchem.ncbi.nlm.nih.gov/compound/54675779)
- **molar mass:** 460.434 g/mol (C22H24N2O9) — DrugBank
- **groups:** approved, investigational, vet_approved

## About

Oxytetracycline is a broad-spectrum tetracycline antibiotic that treats infections including acne, gonorrhea, chlamydia, rickettsiosis, and certain gram-negative bacterial conditions. It is given by mouth, or by injection, ophthalmic, and topical applications. It is widely used as a World Health Organization essential medicine and is approved for veterinary use.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q411646](https://www.wikidata.org/wiki/Q411646), [Wikipedia](https://en.wikipedia.org/wiki/Oxytetracycline?oldid=1339113494) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| oxytetracycline | parent | 460.434 | C22H24N2O9 | DrugBank | [54675779](https://pubchem.ncbi.nlm.nih.gov/compound/54675779) | Winter_2024 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="cattle" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">cattle</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot1, depot2</sub> | [Winter_2024_nlmixr2lib_cattle](drugs/drug_oxytetracycline/Oxytetracycline_Winter2024_nlmixr2lib_cattle.md) | — | nonlinear / manual (no model) | 0 | Winter EA et al., Determination of pharmacokinetic-pharma…, Frontiers in microbiology (2024) | [10.3389/fmicb.2024.1498219](https://doi.org/10.3389/fmicb.2024.1498219) |
| <span class="pk-rf" hidden data-species="cattle" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">cattle</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ reference](drugs/drug_oxytetracycline/Oxytetracycline_Winter2024_reference.md) | — | 2-compartment (no model) | 12 (+1 cov.) |  |  |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=oxytetracycline).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` binder | DrugBank actor |
| metabolism | kidney | `SLC22A7` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `SLC22A7` inhibitor/substrate | DrugBank actor |
| excretion | kidney | `SLC22A6` inhibitor/substrate, `SLC22A8` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: SLC22A11 (inhibitor), SLC22A11 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 03:39 | 0:00 | 1/1/0 | 0/0/0 | 0/0/0 | 1,222/81 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 79 matched, 20 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chandasana_2017_ACoP.pdf` | Hardik Chandasana et al., Population Pharmacokinetics of Oxytetra… (2017) | popPK | 10 |  |  | The paper describes a population PK study of oxytetracycline in fish with a compartmental model, but specific numeric parameter values (CL, V, ka) are not explicitly listed in the text, appearing only as exposure metrics. |

<sub>queue written 2026-12-08 03:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chandasana_2017_ACoP | relevant | 10 | 2 | The paper describes a population PK study of oxytetracycline in fish with a compartmental model, but specific numeric parameter values (CL, V, ka) are not explicitly listed in the text, appearing only as exposure metrics. |
| popPK | Dubbelboer_2023_PAGE | relevant | 7 | 0 | The paper implements a PBPK model for oxytetracycline in cows but presents no numeric parameter values (CL, V, etc.) in the provided text, stating only that they are the same as the reference model. |
| popPK | Tardiveau_2021_PAGE | relevant | 8 | 2 | The paper describes a PBPK study for oxytetracycline, but specific PK parameter values (CL, V, etc.) are not listed in the evidence, only the excretion percentage in milk. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boxytetracycline%5D&amp;body=Drug%3A%20oxytetracycline%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_oxytetracycline%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-04 02:53 UTC</sub>
