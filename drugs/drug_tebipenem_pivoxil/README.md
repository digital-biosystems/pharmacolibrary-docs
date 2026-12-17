<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01D&quot;,&quot;href&quot;:&quot;atc/J01D.md&quot;},{&quot;label&quot;:&quot;tebipenem pivoxil&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TebipenemPivoxil_Ganesan2023_reference&quot;,&quot;label&quot;:&quot;Ganesan_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tebipenem_pivoxil/TebipenemPivoxil_Ganesan2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# tebipenem pivoxil

- **generic name:** tebipenem pivoxil
- **ATC codes:** `J01DH06`
- **DrugBank:** [DB16840](https://go.drugbank.com/drugs/DB16840) · **PubChem:** none
- **molar mass:** 497.63 g/mol (C22H31N3O6S2) — DrugBank

## About

Tebipenem pivoxil is a carbapenem antibiotic used to treat complicated urinary tract infections, including pyelonephritis. It is given by mouth, serving as the first carbapenem available as an oral prodrug.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q1623593](https://www.wikidata.org/wiki/Q1623593), [Wikipedia](https://en.wikipedia.org/wiki/Tebipenem_pivoxil?oldid=1376612760) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| tebipenem | metabolite | 383.481 | C16H21N3O4S2 | PubChem | [9800194](https://pubchem.ncbi.nlm.nih.gov/compound/9800194) | Ganesan_2023 |
| tebipenem_pivoxil | metabolite | 497.63 | C22H31N3O6S2 | DrugBank | — | Ganesan_2023 |

## Start here

> **Ganesan_2023_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> adults with cUTI/AP and healthy adults. [Run it in the simulator](drugs/drug_tebipenem_pivoxil/TebipenemPivoxil_Ganesan2023_reference.md?tab=Simulation) · [record](drugs/drug_tebipenem_pivoxil/TebipenemPivoxil_Ganesan2023_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: cross_check_disputed</sub> | [Ganesan_2023_reference](drugs/drug_tebipenem_pivoxil/TebipenemPivoxil_Ganesan2023_reference.md) | ▶ model + simulator | 2-compartment, oral | 6 (+2 cov.) | Ganesan H et al., Population Pharmacokinetic Analyses for…, Antimicrobial agents and ch… (2023) | [10.1128/aac.01451-22](https://doi.org/10.1128/aac.01451-22) |

## ADME sites

Tissue mappings from not captured. Compare drugs in [Sites & interactions](sites?drugs=tebipenem_pivoxil).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCG2` inhibitor, `SLCO1A2` substrate, `SLCO2B1` substrate | not captured |
| distribution | blood-brain barrier | `ABCG2` inhibitor, `SLCO1A2` substrate | not captured |
| distribution | mammary gland | `ABCG2` inhibitor | not captured |
| distribution | testis | `ABCG2` inhibitor | not captured |
| metabolism | liver | `SLCO2B1` substrate | not captured |
| excretion | kidney | `SLC22A6` substrate, `SLC22A8` substrate | not captured |
| excretion | liver | `ABCG2` inhibitor | not captured |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 11:48 | 1:49 | 1/0/0 | 0/0/0 | 0/0/0 | 94,174/4,220 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sato_2008.pdf` | Sato N et al., Population pharmacokinetics of tebipene…, Drug metabolism and pharmac… (2008) | popPK | 10 | [10.2133/dmpk.23.434](https://doi.org/10.2133/dmpk.23.434) | [19122338](https://pubmed.ncbi.nlm.nih.gov/19122338) | The paper is a population PK study of tebipenem pivoxil, but the specific numeric parameter estimates (CL/F, Vd/F values) are not provided in the extracted text. |

<sub>queue written 2026-10-07 11:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baba_2009 | irrelevant | 3 | 0 | The paper focuses on clinical efficacy and PK-PD indices (AUC/MIC, Cmax/MIC) rather than reporting specific quantitative pharmacokinetic disposition parameters (CL, V, ka, half-life) for tebipenem pivoxil. |
| popPK | Hao_2024 | relevant | 3 | 5 | The study reports non-compartmental PK parameters (Cmax, AUC, t1/2) for tebipenem pivoxil in humans, but lacks clearance (CL) or volume of distribution (V) values required for compartmental or population PK modeling. |
| popPK | Matsumoto_2014 | irrelevant | 4 | 1 | The study is a PK-PD simulation that uses population PK parameters but does not report specific numeric values for clearance, volume, or other disposition parameters in the provided evidence. |
| popPK | Sato_2008 | relevant | 10 | 0 | The paper is a population PK study of tebipenem pivoxil, but the specific numeric parameter estimates (CL/F, Vd/F values) are not provided in the extracted text. |
| popPK | Zhang_2026 | relevant | 8 | 2 | The paper uses a population PK model for tebipenem (Equations 6 and 7 are provided) to simulate PK/PD in children, but it does not report the estimated parameter values (clearance, volume) or the observed PK data, relying instead on a previously published model and simulation results. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btebipenem_pivoxil%5D&amp;body=Drug%3A%20tebipenem_pivoxil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tebipenem_pivoxil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 11:47 UTC</sub>
