<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01M&quot;,&quot;href&quot;:&quot;atc/J01M.md&quot;},{&quot;label&quot;:&quot;grepafloxacin&quot;}]"></div>

# grepafloxacin

- **generic name:** grepafloxacin
- **ATC codes:** `J01MA11`
- **DrugBank:** [DB00365](https://go.drugbank.com/drugs/DB00365) · **PubChem:** [CID 72474](https://pubchem.ncbi.nlm.nih.gov/compound/72474)
- **molar mass:** 359.3947 g/mol (C19H22FN3O3) — DrugBank
- **groups:** approved, withdrawn

## About

Grepafloxacin was a fluoroquinolone antibiotic used to treat bacterial infections. It was administered orally in tablet form. The drug was withdrawn worldwide due to the risk of potentially fatal cardiac arrhythmia.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q414846](https://www.wikidata.org/wiki/Q414846), [Wikipedia](https://en.wikipedia.org/wiki/Grepafloxacin?oldid=1379435840) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| grepafloxacin | parent | 359.395 | C19H22FN3O3 | DrugBank | [72474](https://pubchem.ncbi.nlm.nih.gov/compound/72474) | Pfister_2003 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rabbit" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Pfister_2003_reference](drugs/drug_grepafloxacin/Grepafloxacin_Pfister2003_reference.md) | — | 1-compartment (no model) | 1 | Pfister M et al., Modeling of transfer kinetics at the se…, Antimicrobial agents and ch… (2003) | [10.1128/AAC.47.1.138-143.2003](https://doi.org/10.1128/AAC.47.1.138-143.2003) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Ernst_2002_survival_rate_at_72_hours](drugs/drug_grepafloxacin/pd_Ernst_2002_survival_rate_at_72_hours.md) | survival rate at 72 hours ← grepafloxacin · direct sigmoid Emax (Hill) effect | — | Ernst EJ et al., Evaluation of survival and pharmacodyna…, Pharmacotherapy (2002) | [10.1592/phco.22.7.463.33670](https://doi.org/10.1592/phco.22.7.463.33670) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Krudys_2007_PAGE_QT](drugs/drug_grepafloxacin/pd_Krudys_2007_PAGE_QT.md) | QT interval ← grepafloxacin · direct Emax (saturable) effect | — | Kevin M. Krudys et al., Can Bayes Prevent QTC-interval prolonga…, PAGE (2007) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=grepafloxacin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCC2` inhibitor, `SLC22A5` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCC1` substrate | DrugBank actor |
| distribution | lung | `ABCC1` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | skeletal muscle | `SLC22A5` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `CYP1A2` inhibitor/substrate, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | kidney | `ABCB1` inhibitor/substrate, `ABCC2` inhibitor, `SLC22A2` inhibitor, `SLC22A5` inhibitor, `SLC22A6` substrate | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCC2` inhibitor | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 06:09 | 0:14 | 0/1/0 | 2/0/0 | 0/0/0 | 6,430/1,541 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Krudys_2007_PAGE.pdf` | Kevin M. Krudys et al., Can Bayes Prevent QTC-interval prolonga…, PAGE (2007) | popPK | 8 |  |  | The paper reports a population PK model for grepafloxacin and quantitative pharmacodynamic parameters (QT prolongation effects) for grepafloxacin, confirming relevance; however, specific PK parameter values (like CL or V) are not explicitly listed in the provided text. |

<sub>queue written 2026-12-08 06:09 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aulin_2019_PAGE | irrelevant | 2 | 0 | This is a PBPK modeling study using grepafloxacin only as one of several test cases to validate a lung distribution model, without reporting unique population PK parameters (CL, V) for grepafloxacin itself. |
| popPK | Bischoff_2000 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology experiment measuring HERG channel inhibition, not a pharmacokinetic study. |
| popPK | Ernst_2002 | irrelevant | 1 | 0 | This is a pharmacodynamic efficacy study in mice that measures survival and AUC:MIC ratios rather than reporting quantitative disposition parameters (CL, V, ka) for grepafloxacin. |
| popPK | Esposito_2000 | irrelevant | 0 | 0 | The paper is an in vitro pharmacodynamic study comparing bactericidal activity, not a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Forrest_1997 | relevant | 8 | 3 | The paper describes a population PK study for grepafloxacin in humans, but the evidence provided contains only qualitative model descriptions and AUIC ranges without explicit numeric parameter values like clearance or volume of distribution. |
| popPK | Hirano_2006 | irrelevant | 0 | 0 | The study focuses on in-vitro transport mechanisms and inhibition of carnitine uptake by grepafloxacin, not pharmacokinetic disposition parameters. |
| popPK | Krudys_2007_PAGE | relevant | 8 | 3 | The paper reports a population PK model for grepafloxacin and quantitative pharmacodynamic parameters (QT prolongation effects) for grepafloxacin, confirming relevance; however, specific PK parameter values (like CL or V) are not explicitly listed in the provided text. |
| popPK | Meinl_2000 | irrelevant | 0 | 0 | This is a clinical outcome study analyzing Pharmacokinetic/Pharmacodynamic (PK/PD) predictors (specifically AUIC) rather than a study reporting population pharmacokinetic parameter estimates (CL, V, ka, etc.) for grepafloxacin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgrepafloxacin%5D&amp;body=Drug%3A%20grepafloxacin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_grepafloxacin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 12:25 UTC</sub>
