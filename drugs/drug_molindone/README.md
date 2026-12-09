<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;molindone&quot;}]"></div>

# molindone

- **generic name:** molindone
- **ATC codes:** `N05AE02`
- **DrugBank:** [DB01618](https://go.drugbank.com/drugs/DB01618) · **PubChem:** [CID 23897](https://pubchem.ncbi.nlm.nih.gov/compound/23897)
- **molar mass:** 276.374 g/mol (C16H24N2O2) — DrugBank
- **groups:** approved

## About

Molindone is an antipsychotic medication used to treat schizophrenia. It is given orally as a tablet. It is marketed only in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q593166](https://www.wikidata.org/wiki/Q593166), [Wikipedia](https://en.wikipedia.org/wiki/Molindone?oldid=1333663664) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=molindone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CHRM1 (other/unknown), DRD2 (target), HTR1A (target), HTR2A (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 01:20 | 0:03 | 0/0/0 | 0/0/0 | 0/0/0 | 3,718/160 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zeng_1997.pdf` | Zeng XP et al., Muscarinic m4 receptor activation by so…, European journal of pharmac… (1997) | pd | 4 | [10.1016/s0014-2999(96)00956-9](https://doi.org/10.1016/s0014-2999(96)00956-9) | [9085047](https://www.ncbi.nlm.nih.gov/pubmed/9085047) | metadata signals extractable PD data (EC50) |
| `Schoretsanitis_2019.pdf` | Schoretsanitis G et al., Clinically Significant Drug-Drug Intera…, CNS drugs (2019) | pgx | 8 | [10.1007/s40263-019-00683-7](https://doi.org/10.1007/s40263-019-00683-7) | [31776871](https://www.ncbi.nlm.nih.gov/pubmed/31776871) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |

<sub>queue written 2026-11-24 01:20 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chang_1988 | irrelevant | 0 | 0 | The study measures homovanillic acid levels (pharmacodynamics) in rat brain tissue, not the pharmacokinetic parameters of molindone. |
| PGx | Chang_1988 | not_relevant | 0 | 0 | The paper compares the potency of antipsychotics on HVA levels in rats and does not report any pharmacogenomic effects (gene variant/genotype) on pharmacokinetic or pharmacodynamic parameters for molindone. |
| popPK | Oliver_1982 | irrelevant | 0 | 0 | The study is an in-vitro mechanism study assessing neuroleptic-induced seizures in guinea pig hippocampal slices and contains no pharmacokinetic disposition parameters. |
| PGx | Oliver_1982 | not_relevant | 0 | 0 | The study investigates neuroleptic-induced excitability in vitro and does not report any genetic variants or pharmacogenomic effects on the PK or PD of molindone. |
| popPK | Schaefer_1984 | irrelevant | 0 | 0 | The paper reports behavioral data (locomotor activity) and contains no pharmacokinetic parameters or disposition data for molindone. |
| PGx | Schaefer_1984 | not_relevant | 0 | 0 | The paper studies drug interactions and pharmacodynamics in rats, not pharmacogenomics of molindone. |
| popPK | Schoretsanitis_2019 | irrelevant | 0 | 0 | This is a review of drug-drug interactions where molindone is mentioned only as an agent with insufficient data to provide PK comments, with no quantitative parameters reported. |
| PGx | Schoretsanitis_2019 | not_relevant | 0 | 0 | The paper explicitly states that there are no comments or available data regarding the pharmacokinetic drug-drug interactions for molindone. |
| popPK | Severson_1984 | irrelevant | 0 | 0 | The paper investigates dopamine receptor supersensitivity in mice (pharmacodynamics/mechanism) and does not report any quantitative pharmacokinetic parameters (clearance, volume, etc.) for molindone. |
| PGx | Severson_1984 | not_relevant | 0 | 0 | The study is a preclinical animal study (mice) examining dose-dependent receptor supersensitivity, not a human pharmacogenomic study of molindone. |
| popPK | Zeng_1997 | irrelevant | 0 | 0 | The study is a pharmacological investigation of muscarinic receptor activation in cells and tissues, not a pharmacokinetic study, and molindone is only mentioned as a comparator with no disposition parameters. |
| PGx | Zeng_1997 | not_relevant | 0 | 0 | The study examines receptor binding/functional activity in vitro and does not report pharmacogenomic effects on PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmolindone%5D&amp;body=Drug%3A%20molindone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_molindone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
