<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M09A&quot;,&quot;href&quot;:&quot;atc/M09A.md&quot;},{&quot;label&quot;:&quot;givinostat&quot;}]"></div>

# givinostat

- **generic name:** givinostat
- **ATC codes:** `M09AX14`
- **DrugBank:** [DB12645](https://go.drugbank.com/drugs/DB12645) · **PubChem:** [CID 9804992](https://pubchem.ncbi.nlm.nih.gov/compound/9804992)
- **molar mass:** 421.497 g/mol (C24H27N3O4) — DrugBank

## About

Givinostat is a histone deacetylase inhibitor used to treat Duchenne muscular dystrophy.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q426257](https://www.wikidata.org/wiki/Q426257), [Wikipedia](https://en.wikipedia.org/wiki/Givinostat?oldid=1370187447) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Bellanti_2026_PAGE_platelet_counts](drugs/drug_givinostat/pd_Bellanti_2026_PAGE_platelet_counts.md) | platelet counts ← givinostat · indirect response — drug inhibits the production of platelet counts | — | Francesco Bellanti et al., Pharmacometric Analysis of Givinostat t…, PAGE (2026) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Mercuri_2026_QTcF](drugs/drug_givinostat/pd_Mercuri_2026_QTcF.md) | placebo-corrected, change-from-baseline QTcF ← givinostat · direct Emax (saturable) effect | — | Mercuri E et al., Thorough QT Study on the Effect of Ther…, Clinical pharmacology in dr… (2026) | [10.1002/cpdd.70047](https://doi.org/10.1002/cpdd.70047) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=givinostat).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | not captured |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | not captured |
| distribution | mammary gland | `ABCG2` inhibitor/substrate | not captured |
| distribution | placenta | `ABCB1` inhibitor/substrate | not captured |
| distribution | testis | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | not captured |
| metabolism | kidney | `CYP3A5` inhibitor | not captured |
| metabolism | liver | `CYP1A2` inducer, `CYP3A4` inducer/inhibitor, `CYP3A5` inhibitor | not captured |
| metabolism | small intestine | `CYP3A4` inducer/inhibitor, `CYP3A5` inhibitor | not captured |
| excretion | kidney | `ABCB1` inhibitor/substrate, `SLC22A2` inhibitor | not captured |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | not captured |

<sub>Actors without a tissue in the table: HDAC1 (inhibitor), HDAC10 (inhibitor), HDAC11 (inhibitor), HDAC2 (inhibitor), HDAC3 (inhibitor), HDAC4 (inhibitor), HDAC5 (inhibitor), HDAC6 (inhibitor), HDAC7 (inhibitor), HDAC8 (inhibitor), HDAC9 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 08:52 | 0:26 | 0/0/0 | 2/0/0 | 0/0/0 | 5,272/103 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bellanti_2026_PAGE | relevant | 10 | 2 | The study describes a population PK model for givinostat in humans with allometric coefficients, but specific central PK parameter estimates (CL, V, Q, ka, t1/2) are not provided in the text, only exposure metrics. |
| popPK | DeCarlo_2023_PAGE | irrelevant | 1 | 0 | The paper describes a computational framework for precision dosing using a pre-existing model and simulated data, without reporting new quantitative pharmacokinetic parameter values (CL, V, etc.) for givinostat. |
| popPK | De_2025 | relevant | 4 | 0 | The paper utilizes a givinostat PK-PD model for simulation, but it is a methods/application paper on reinforcement learning for dosing; specific numeric PK parameters (CL, V, etc.) are not provided in the text but are referenced as being in Supplementary Data (Data S2). |
| popPK | Fiorentini_2023 | relevant | 10 | 2 | The abstract confirms a population PK model for givinostat was developed, but specific numeric parameter values (CL, V, etc.) are not provided in the text, only simulation outcomes. |
| popPK | Mercuri_2026 | relevant | 7 | 3 | The study reports givinostat pharmacokinetics but key quantitative disposition parameters (AUC, CL/F, Vd/F) are explicitly located in Supplementary Table S1, with only Cmax and half-life partially available in the text. |
| popPK | Tosca_2024 | relevant | 5 | 1 | The paper utilizes a population PK model for givinostat in an in silico trial, but the quantitative PK parameter estimates (CL, V, etc.) are explicitly stated to be in supplementary material (Table S2.1/S2.2) which is not provided in the evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgivinostat%5D&amp;body=Drug%3A%20givinostat%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_givinostat%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
