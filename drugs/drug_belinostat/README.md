<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;belinostat&quot;}]"></div>

# belinostat

- **generic name:** belinostat
- **ATC codes:** `L01XH04`
- **DrugBank:** [DB05015](https://go.drugbank.com/drugs/DB05015) · **PubChem:** [CID 6918638](https://pubchem.ncbi.nlm.nih.gov/compound/6918638)
- **molar mass:** 318.35 g/mol (C15H14N2O4S) — DrugBank

## About

Belinostat is a histone deacetylase inhibitor that treats certain blood cancers.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q4882925](https://www.wikidata.org/wiki/Q4882925), [Wikipedia](https://en.wikipedia.org/wiki/Belinostat?oldid=1383362066) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Peer_2017_ACoP_PLT](drugs/drug_belinostat/pd_Peer_2017_ACoP_PLT.md) | platelet levels ← belinostat · indirect response — drug inhibits the production of platelet levels | — | Cody J. Peer et al., A Population Pharmacokinetic/Toxicity M… (2017) | — |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=belinostat).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate | not captured |
| distribution | blood-brain barrier | `ABCB1` substrate | not captured |
| distribution | placenta | `ABCB1` substrate | not captured |
| distribution | testis | `ABCB1` substrate | not captured |
| metabolism | liver | `CYP2A6` substrate, `CYP2C8` inhibitor, `CYP2C9` inhibitor/substrate, `CYP3A4` substrate, `UGT1A1` substrate | not captured |
| metabolism | small intestine | `CYP3A4` substrate, `UGT1A1` substrate | not captured |
| excretion | kidney | `ABCB1` substrate | not captured |
| excretion | liver | `ABCB1` substrate | not captured |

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
| 2026-12-08 02:38 | 0:15 | 0/0/0 | 1/0/0 | 0/0/0 | 7,558/1,558 | einfracz / qwen3.8-27b | 1 | 0/1 | 0/1 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Peer_2017_ACoP.pdf` | Cody J. Peer et al., A Population Pharmacokinetic/Toxicity M… (2017) | popPK | 9 |  |  | The paper describes a population pharmacokinetic (PPK) model for belinostat but explicitly states that the PPK parameters were "previously developed" and fixed in this study, with no numeric parameter values (CL, V, etc.) provided in the extracted evidence. |

<sub>queue written 2026-12-08 02:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Dong_2017 | irrelevant | 1 | 0 | The study is an in-vitro mechanistic investigation of enzyme kinetics (Km, Vmax) for glucuronidation, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Dunn_2024 | relevant | 10 | 2 | The paper describes a population PK model for belinostat and reports specific percentage reductions in clearance, but the absolute numeric parameter values (CL, V, etc.) are not present in the provided evidence. |
| popPK | Goey_2016_2 | irrelevant | 2 | 0 | This is a review article discussing UGT1A1 genotyping and its impact on belinostat pharmacokinetics, but it does not report original quantitative PK parameter values (CL, V, etc.) for belinostat. |
| popPK | Peer_2016 | relevant | 10 | 0 | The paper describes a population PK model for belinostat in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Peer_2017_ACoP | relevant | 9 | 0 | The paper describes a population pharmacokinetic (PPK) model for belinostat but explicitly states that the PPK parameters were "previously developed" and fixed in this study, with no numeric parameter values (CL, V, etc.) provided in the extracted evidence. |
| PGx | Peer_2017_ACoP | not_relevant | 0 | 0 | The paper explicitly states that UGT1A1 genotype status was explored as a covariate but did not significantly improve the pharmacokinetic or pharmacodynamic models, indicating no significant pharmacogenomic effect was reported. |
| popPK | Peer_2018 | relevant | 8 | 2 | The paper describes a population PK/PD model for belinostat in humans, but the specific numeric PK parameter values (CL, V, etc.) are not present in the provided text, likely residing in the referenced Table 1 or supplementary materials. |
| popPK | Shen_2025 | irrelevant | 0 | 0 | The study is a mechanistic/cell-based screening assay for SIRT1 up-regulation and does not report pharmacokinetic parameters for belinostat. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbelinostat%5D&amp;body=Drug%3A%20belinostat%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_belinostat%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
