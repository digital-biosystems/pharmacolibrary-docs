<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01X&quot;,&quot;href&quot;:&quot;atc/J01X.md&quot;},{&quot;label&quot;:&quot;nitrofurantoin&quot;}]"></div>

# nitrofurantoin

- **generic name:** nitrofurantoin
- **ATC codes:** `J01XE01`
- **DrugBank:** [DB00698](https://go.drugbank.com/drugs/DB00698) · **PubChem:** [CID 6604200](https://pubchem.ncbi.nlm.nih.gov/compound/6604200)
- **molar mass:** 238.159 g/mol (C8H6N4O5) — DrugBank
- **groups:** approved, investigational, vet_approved

## About

Nitrofurantoin belongs to the nitrofuran group of antibacterial drugs and is prescribed for lower urinary tract infections and cystitis. The medication is administered via the oral route in various solid or liquid formulations. It is a globally recognized essential medicine and is available as a generic product.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q422669](https://www.wikidata.org/wiki/Q422669), [Wikipedia](https://en.wikipedia.org/wiki/Nitrofurantoin?oldid=1365942340) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| nitrofurantoin | parent | 238.159 | C8H6N4O5 | DrugBank | [6604200](https://pubchem.ncbi.nlm.nih.gov/compound/6604200) | Sharma_2023 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states a_gut_lumen, a_gut, a_liver, a_hepatic…</sub> | [Sharma_2023_nlmixr2lib_human_pbpk](drugs/drug_nitrofurantoin/Nitrofurantoin_Sharma2023_nlmixr2lib_human_pbpk.md) | — | nonlinear / manual (no model) | 0 | Sharma (2023) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states a_gut_lumen, a_gut, a_liver, a_hepatic…</sub> | [↳ nlmixr2lib_rabbit_pbpk](drugs/drug_nitrofurantoin/Nitrofurantoin_Sharma2023_nlmixr2lib_rabbit_pbpk.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states a_gut_lumen, a_gut, a_liver, a_hepatic…</sub> | [↳ nlmixr2lib_rat_pbpk](drugs/drug_nitrofurantoin/Nitrofurantoin_Sharma2023_nlmixr2lib_rat_pbpk.md) | — | nonlinear / manual (no model) | 0 |  |  |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=nitrofurantoin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | `ABCB1` substrate, `ABCC2` unknown, `ABCG2` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| metabolism | liver | `POR` substrate | DrugBank actor |
| excretion | kidney | `ABCB1` substrate, `ABCC2` unknown | DrugBank actor |
| excretion | liver | `ABCB1` substrate, `ABCB11` substrate, `ABCC2` unknown, `ABCG2` substrate | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 00:35 | 0:03 | 3/0/0 | 0/0/0 | 0/0/0 | 10,354/542 | einfracz / qwen3.8-27b | 14 | 0/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 18 matched, 18 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 3  ·  extracted 0  ·  needs review 3  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Mason_1987 | irrelevant |  |  | no extractable full text |
| popPK | Nesvijevski_2026_PAGE | irrelevant | 4 | 2 | The study simulates urinary concentrations based on cited external PK data (ref [5]) rather than reporting original population pharmacokinetic parameter estimates (CL, V, Q, ka) in the provided text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnitrofurantoin%5D&amp;body=Drug%3A%20nitrofurantoin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nitrofurantoin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
