<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N03A&quot;,&quot;href&quot;:&quot;atc/N03A.md&quot;},{&quot;label&quot;:&quot;sultiame&quot;}]"></div>

# sultiame

- **generic name:** sultiame
- **ATC codes:** `N03AX03`
- **DrugBank:** [DB08329](https://go.drugbank.com/drugs/DB08329) · **PubChem:** [CID 5356](https://pubchem.ncbi.nlm.nih.gov/compound/5356)
- **molar mass:** 290.359 g/mol (C10H14N2O4S2) — DrugBank

## About

Sultiame is a sulfonamide antiepileptic drug used to treat epilepsy.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2364943](https://www.wikidata.org/wiki/Q2364943), [Wikipedia](https://en.wikipedia.org/wiki/Sultiame?oldid=1371756606) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| sultiame | parent | 290.359 | C10H14N2O4S2 | DrugBank | [5356](https://pubchem.ncbi.nlm.nih.gov/compound/5356) | Dao_2019_PAGE, Dao_2020 |

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="365.0" y1="18" x2="365.0" y2="58" stroke="#ddd"/><text x="365.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Dao_2020 · CL</text><circle cx="364.6" cy="30.0" r="4" fill="#ef6c00"><title>Dao_2020 · CL: 9.95 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Dao_2019_PAGE · CL</text><circle cx="372.2" cy="46.0" r="4" fill="#ef6c00"><title>Dao_2019_PAGE · CL: 11 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">1</text><line x1="365.0" y1="18" x2="365.0" y2="74" stroke="#ddd"/><text x="365.0" y="88" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Dao_2020 · V</text><circle cx="280.0" cy="30.0" r="4" fill="#ef6c00"><title>Dao_2020 · V: 3.27 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Dao_2019_PAGE · V</text><circle cx="496.3" cy="46.0" r="4" fill="#ef6c00"><title>Dao_2019_PAGE · V: 56.3 L</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Dao_2020 · V1</text><circle cx="507.0" cy="62.0" r="4" fill="#ef6c00"><title>Dao_2020 · V1: 64.8 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'kon' 0.949 mg/h…</sub> | [Dao_2019_PAGE_reference](drugs/drug_sultiame/Sultiame_Dao2019_reference.md) | — | 1-compartment (no model) | 4 | Kim Dao et al., Pharmacokinetic Profile of Sultiame in…, PAGE (2019) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states erythrocytes, urine</sub> | [Dao_2020_nlmixr2lib](drugs/drug_sultiame/Sultiame_Dao2020_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Dao K et al., Sultiame pharmacokinetic profile in pla…, Pharmacology research & per… (2020) | [10.1002/prp2.558](https://doi.org/10.1002/prp2.558) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q329 — no SI value to build from</sub> | [↳ reference](drugs/drug_sultiame/Sultiame_Dao2020_reference.md) | — | 2-compartment (no model) | 7 |  |  |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=sultiame).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CA1 (inhibitor), CA12 (inhibitor), CA13 (inhibitor), CA14 (inhibitor), CA2 (inhibitor), CA3 (inhibitor), CA4 (inhibitor), CA5A (inhibitor), CA5B (inhibitor), CA6 (inhibitor), CA7 (inhibitor), CA9 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 15:19 | 0:46 | 3/0/0 | 0/0/0 | 0/0/0 | 24,498/6,586 | einfracz / qwen3.8-27b | 3 | 0/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 26 matched, 23 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 3  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dao_2019_PAGE.pdf` | Kim Dao et al., Pharmacokinetic Profile of Sultiame in…, PAGE (2019) | popPK | 10 |  |  | The paper reports detailed quantitative population pharmacokinetic parameters (CL, V, ka, etc.) for sultiame in healthy human volunteers. |

<sub>queue written 2026-12-07 15:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Heger_2024 | not_relevant | 0 | 0 | The study investigates non-genetic factors (age, drug-drug interactions) affecting sulthiame PK and does not report pharmacogenomic effects. |
| popPK | Karaźniewicz-Łada_2021 | irrelevant | 0 | 0 | The paper is a review of antiepileptic drug interactions and mentions sultiame (as STM) only in a list of abbreviations or as a minor comparator, providing no specific quantitative pharmacokinetic parameters for it. |
| PGx | Plissonneau_2026 | not_relevant | 0 | 0 | The paper studies the effect of hepatic steatosis (a metabolic condition) on drug metabolism, not the effect of a gene variant, genotype, or phenotype (pharmacogenomics). |
| PGx | Yamamoto_2014 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (sulthiame affecting clobazam pharmacokinetics) rather than a pharmacogenomic effect (gene variant changing sulthiame pharmacokinetics/pharmacodynamics). |
| PGx | Yamamoto_2015 | not_relevant | 0 | 0 | The paper reports a pharmacogenomic effect of CYP2C9/2C19 variants on the target dose of phenytoin, not sultiame. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsultiame%5D&amp;body=Drug%3A%20sultiame%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sultiame%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 15:18 UTC</sub>
