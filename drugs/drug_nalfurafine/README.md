<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V03A&quot;,&quot;href&quot;:&quot;atc/V03A.md&quot;},{&quot;label&quot;:&quot;nalfurafine&quot;}]"></div>

# nalfurafine

- **generic name:** nalfurafine
- **ATC codes:** `V03AX02`
- **DrugBank:** [DB13471](https://go.drugbank.com/drugs/DB13471) · **PubChem:** none
- **molar mass:** 476.573 g/mol (C28H32N2O5) — DrugBank

## About

Nalfurafine is an antipruritic agent that activates the kappa-opioid receptor.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q6960874](https://www.wikidata.org/wiki/Q6960874), [Wikipedia](https://en.wikipedia.org/wiki/Nalfurafine?oldid=1374489763) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Yamaguchi_2022_Ziec](drugs/drug_nalfurafine/pd_Yamaguchi_2022_Ziec.md) | κOR activation measured as change in impedance (ΔZiec) via CellKeyTM system ← nalfurafine · direct Emax (saturable) effect | — | Yamaguchi M et al., Evaluation of the Intracellular Signali…, Molecules (Basel, Switzerla… (2022) | [10.3390/molecules27207065](https://doi.org/10.3390/molecules27207065) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Yamaguchi_2022_arrestin_recruitment](drugs/drug_nalfurafine/pd_Yamaguchi_2022_arrestin_recruitment.md) | β-arrestin recruitment to κORs via PathHunter® assay ← nalfurafine · direct Emax (saturable) effect | — | Yamaguchi M et al., Evaluation of the Intracellular Signali…, Molecules (Basel, Switzerla… (2022) | [10.3390/molecules27207065](https://doi.org/10.3390/molecules27207065) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Yamaguchi_2022_cAMP](drugs/drug_nalfurafine/pd_Yamaguchi_2022_cAMP.md) | intracellular cAMP levels (G-protein-mediated signaling) via GloSensor® cAMP assay ← nalfurafine · direct Emax (saturable) effect | — | Yamaguchi M et al., Evaluation of the Intracellular Signali…, Molecules (Basel, Switzerla… (2022) | [10.3390/molecules27207065](https://doi.org/10.3390/molecules27207065) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=nalfurafine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: OPRK1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 01:19 | 0:03 | 0/0/0 | 0/3/0 | 0/0/0 | 4,394/161 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barnett_2020 | irrelevant | 0 | 0 | The study is an in vitro mechanistic pharmacology paper examining G-protein coupling, not a pharmacokinetic study, and contains no disposition parameters for nalfurafine. |
| PGx | Barnett_2020 | not_relevant | 0 | 0 | The paper investigates G-protein signaling mechanisms of kappa opioid receptors in vitro, not the effect of human gene variants on nalfurafine pharmacokinetics or pharmacodynamics. |
| popPK | Kumada_2017 | irrelevant | 0 | 0 | This is an efficacy/safety clinical trial with no pharmacokinetic parameters reported for nalfurafine. |
| popPK | Yamaguchi_2022 | irrelevant | 0 | 0 | In vitro cell-signaling study of κOR agonist potency (EC50/bias factors), with no pharmacokinetic disposition parameters for nalfurafine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnalfurafine%5D&amp;body=Drug%3A%20nalfurafine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nalfurafine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
