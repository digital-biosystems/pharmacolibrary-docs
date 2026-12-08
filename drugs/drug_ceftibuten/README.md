<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01D&quot;,&quot;href&quot;:&quot;atc/J01D.md&quot;},{&quot;label&quot;:&quot;ceftibuten&quot;}]"></div>

# ceftibuten

- **generic name:** ceftibuten
- **ATC codes:** `J01DD14`
- **DrugBank:** [DB01415](https://go.drugbank.com/drugs/DB01415) · **PubChem:** [CID 5282242](https://pubchem.ncbi.nlm.nih.gov/compound/5282242)
- **molar mass:** 410.425 g/mol (C15H14N4O6S2) — DrugBank
- **groups:** approved, investigational

## About

Ceftibuten is a third-generation cephalosporin antibiotic used to treat conditions such as tonsillitis, urinary tract infections, and otitis media. It is given orally in forms such as capsules or oral suspensions. The drug is widely used and marketed under the trade name Cedax.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q419521](https://www.wikidata.org/wiki/Q419521), [Wikipedia](https://en.wikipedia.org/wiki/Ceftibuten?oldid=1365334211) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ceftibuten | parent | 410.425 | C15H14N4O6S2 | DrugBank | [5282242](https://pubchem.ncbi.nlm.nih.gov/compound/5282242) | Sahasrabudhe_2026 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, transit4…</sub> | [Sahasrabudhe_2026_nlmixr2lib_avibactam](drugs/drug_ceftibuten/Ceftibuten_Sahasrabudhe2026_nlmixr2lib_avibactam.md) | — | nonlinear / manual (no model) | 0 | Sahasrabudhe (2026) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, transit4…</sub> | [↳ nlmixr2lib_avibactam_crcl](drugs/drug_ceftibuten/Ceftibuten_Sahasrabudhe2026_nlmixr2lib_avibactam_crcl.md) | — | nonlinear / manual (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Lasko_2021_log10_CFU_thigh](drugs/drug_ceftibuten/pd_Lasko_2021_log10_CFU_thigh.md) | change in log10 CFU/thigh ← ceftibuten %fT &gt; MIC · direct sigmoid Emax (Hill) effect | — | Lasko MJ et al., Pharmacodynamics of Ceftibuten: An Asse…, Antibiotics (Basel, Switzer… (2021) | [10.3390/antibiotics10020201](https://doi.org/10.3390/antibiotics10020201) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ceftibuten).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC15A1` inhibitor/substrate | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `SLC15A2` inhibitor, `SLC22A6` substrate, `SLC22A8` inhibitor/substrate | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:00 | 0:00 | 2/0/0 | 1/0/0 | 0/0/0 | 1,161/95 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 0  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Fratoni_2022 | irrelevant | 2 | 0 | This is a pharmacodynamic (PD) study in an animal model that uses "humanized" ceftibuten dosing regimens to assess ledaborbactam efficacy, but it does not report quantitative ceftibuten disposition parameters (CL, V, ka, etc.). |
| popPK | MacKenzie_1999 | irrelevant | 0 | 0 | The study investigates antimicrobial pharmacodynamics (post-antibiotic effect, regrowth time) in bacteria, not the pharmacokinetic disposition of ceftibuten in an organism. |
| popPK | Zhou_2015_ACoP | irrelevant | 2 | 0 | The paper describes a PBPK modeling framework for four drugs including ceftibuten, but the evidence provided does not contain any specific quantitative PK parameter values (CL, V, ka, etc.) for ceftibuten, only a general statement that predictions were within 1.5-fold of observed values. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bceftibuten%5D&amp;body=Drug%3A%20ceftibuten%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ceftibuten%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
