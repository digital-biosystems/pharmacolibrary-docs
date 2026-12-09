<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G03A&quot;,&quot;href&quot;:&quot;atc/G03A.md&quot;},{&quot;label&quot;:&quot;lynestrenol&quot;}]"></div>

# lynestrenol

- **generic name:** lynestrenol
- **ATC codes:** `G03AA03`, `G03AB02`, `G03AC02`, `G03DC03`, `G03FA07`, `G03FB02`
- **DrugBank:** [DB12474](https://go.drugbank.com/drugs/DB12474) · **PubChem:** [CID 5857](https://pubchem.ncbi.nlm.nih.gov/compound/5857)
- **molar mass:** 284.443 g/mol (C20H28O) — DrugBank
- **groups:** approved, withdrawn

## About

Lynestrenol is a synthetic progestogen used in hormonal contraceptives and for gynecological disorders. It is taken by mouth as a tablet. The medication was used mainly in Europe and has been withdrawn.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2071071](https://www.wikidata.org/wiki/Q2071071), [Wikipedia](https://en.wikipedia.org/wiki/Lynestrenol?oldid=1303035753) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">rat</span> | [Bernasconi_1975_estrus_cycle](drugs/drug_lynestrenol/pd_Bernasconi_1975_estrus_cycle.md) | estrus cycle ← Lynoestrenol · model not identified | — | Bernasconi S et al., Effect of selective lesioning of brain…, Pharmacology (1975) | [10.1159/000136925](https://doi.org/10.1159/000136925) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=lynestrenol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP2C19` inhibitor/substrate, `CYP2C9` substrate, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 08:38 | 2:34 | 0/0/0 | 1/0/0 | 0/0/0 | 58,182/1,134 | einfracz / qwen3.8-27b | 3 | 0/1 | 2/1 | 0 |

## Coverage

- **PubMed hits:** 106 matched, 63 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ciavatti_1982 | irrelevant | 0 | 0 | The study investigates platelet lipid biosynthesis in rats and does not report any pharmacokinetic parameters for lynestrenol. |
| popPK | Kamyab_1978 | irrelevant | 0 | 0 | no_text gate: only 117 chars of text extracted (&lt; 400) |
| PGx | Korhonen_2008 | not_relevant | 0 | 0 | The study characterizes enzyme selectivity of CYP isoforms in vitro but does not report the impact of specific genetic variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Tejera_2021 | not_relevant | 0 | 0 | The paper is an in silico drug repurposing study for preeclampsia that identifies lynestrenol as a candidate, but it does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Turkes_1981 | irrelevant | 0 | 0 | The paper describes an enzyme immunoassay for ethynyl estradiol and does not contain any pharmacokinetic data for lynestrenol. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blynestrenol%5D&amp;body=Drug%3A%20lynestrenol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lynestrenol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
