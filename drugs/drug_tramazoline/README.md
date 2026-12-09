<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R01A&quot;,&quot;href&quot;:&quot;atc/R01A.md&quot;},{&quot;label&quot;:&quot;tramazoline&quot;}]"></div>

# tramazoline

- **generic name:** tramazoline
- **ATC codes:** `R01AA09`
- **DrugBank:** [DB13064](https://go.drugbank.com/drugs/DB13064) · **PubChem:** [CID 5524](https://pubchem.ncbi.nlm.nih.gov/compound/5524)
- **molar mass:** 215.3 g/mol (C13H17N3) — DrugBank
- **groups:** investigational

## About

Tramazoline is a sympathomimetic drug that acts as an alpha-adrenergic receptor agonist to treat nasal congestion. It is administered as a nasal spray. It is classified as an investigational agent.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q412102](https://www.wikidata.org/wiki/Q412102), [Wikipedia](https://en.wikipedia.org/wiki/Tramazoline?oldid=1328690989) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (bird), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">bird</span> | [Pratt_1987_melatonin_release](drugs/drug_tramazoline/pd_Pratt_1987_melatonin_release.md) | Melatonin release (normalized % of baseline night, inhibited by adrenergic agonist) ← tramazoline · direct sigmoid Emax (Hill) effect | — | Pratt BL et al., Alpha-2 adrenergic regulation of melato…, The Journal of neuroscience… (1987) | [10.1523/JNEUROSCI.07-11-03665.1987](https://doi.org/10.1523/JNEUROSCI.07-11-03665.1987) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=tramazoline).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: ADRA2A (inhibitor), ADRA2B (inhibitor), ADRA2C (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 05:55 | 0:03 | 0/0/0 | 1/0/0 | 0/0/0 | 4,896/151 | einfracz / qwen3.8-27b | 2 | 2/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 4 matched, 4 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Pratt_1987 | irrelevant | 0 | 0 | Tramazoline is only an alpha-2 agonist used in receptor pharmacology (EC50 potency), with no pharmacokinetic disposition parameters reported. |
| popPK | Ruffolo_1982 | irrelevant | 0 | 0 | The study characterizes alpha-adrenoceptor agonist activity and binding affinity (pharmacodynamics) in isolated aortae, not pharmacokinetic disposition parameters. |
| PGx | Ruffolo_1982 | not_relevant | 0 | 0 | The paper compares receptor binding profiles of drugs in rat vs rabbit tissues and does not investigate the effect of human genetic variants on tramazoline pharmacokinetics or pharmacodynamics. |
| popPK | Sakurai_1983 | irrelevant | 0 | 0 | The paper reports in vitro pharmacological data regarding catecholamine secretion inhibition in adrenal medullary cells, containing no pharmacokinetic parameters for tramazoline. |
| PGx | Sakurai_1983 | not_relevant | 0 | 0 | The paper reports general pharmacological effects of tramazoline on catecholamine secretion, not pharmacogenomic effects on its PK or PD parameters. |
| popPK | Starke_1975 | irrelevant | 0 | 0 | This is an in-vitro pharmacological study of alpha-adrenoceptor potencies, not a pharmacokinetic study, and no PK parameters are reported. |
| PGx | Starke_1975 | not_relevant | 0 | 0 | The paper reports in vitro pharmacodynamics of alpha-agonists on rabbit pulmonary artery and contains no genetic or pharmacogenomic data. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btramazoline%5D&amp;body=Drug%3A%20tramazoline%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tramazoline%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
