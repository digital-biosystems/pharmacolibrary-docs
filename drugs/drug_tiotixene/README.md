<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;tiotixene&quot;}]"></div>

# tiotixene

- **generic name:** tiotixene
- **ATC codes:** `N05AF04`
- **DrugBank:** [DB01623](https://go.drugbank.com/drugs/DB01623) · **PubChem:** [CID 941651](https://pubchem.ncbi.nlm.nih.gov/compound/941651)
- **molar mass:** 443.625 g/mol (C23H29N3O2S2) — DrugBank
- **groups:** approved

## About

Tiotixene is a thioxanthene antipsychotic used to treat schizophrenia and schizophreniform disorder. It is given by mouth in capsule or solution form. Usage has declined, but it continues to be prescribed in the US and Canada.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2608288](https://www.wikidata.org/wiki/Q2608288), [Wikipedia](https://en.wikipedia.org/wiki/Tiotixene?oldid=1338566826) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=tiotixene).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` unknown | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | liver | `CYP1A2` substrate, `CYP2D6` inhibitor, `SLC22A1` unknown | DrugBank actor |

<sub>Actors without a tissue in the table: DRD1 (target), DRD2 (target), HTR2A (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 04:57 | 0:04 | 0/0/0 | 0/0/0 | 0/0/0 | 3,745/155 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zeng_1997.pdf` | Zeng XP et al., Muscarinic m4 receptor activation by so…, European journal of pharmac… (1997) | pd | 4 | [10.1016/s0014-2999(96)00956-9](https://doi.org/10.1016/s0014-2999(96)00956-9) | [9085047](https://www.ncbi.nlm.nih.gov/pubmed/9085047) | metadata signals extractable PD data (EC50) |
| `Guthrie_1997.pdf` | Guthrie SK et al., The effect of paroxetine on thiothixene…, Journal of clinical pharmac… (1997) | pgx | 7 | [10.1046/j.1365-2710.1997.95175951.x](https://doi.org/10.1046/j.1365-2710.1997.95175951.x) | [9447478](https://www.ncbi.nlm.nih.gov/pubmed/9447478) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |

<sub>queue written 2026-11-24 04:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chang_1988 | irrelevant | 0 | 0 | The study measures homovanillic acid levels in rat brain tissue to determine potency, which is a pharmacodynamic/neurochemical assay, not a pharmacokinetic study of tiotixene (or thiothixene). |
| PGx | Chang_1988 | not_relevant | 0 | 0 | The paper does not investigate the pharmacogenomics of tiotixene; it presents a general animal dose-response study comparing antipsychotic potencies based on HVA levels, with no focus on genetic variants. |
| popPK | Guthrie_1997 | irrelevant | 0 | 0 | no_text gate: only 56 chars of text extracted (&lt; 400) |
| PGx | Guthrie_1997 | not_relevant | 0 | 0 | The paper investigates a drug-drug interaction (paroxetine affecting thiothixene), not a pharmacogenomic effect driven by a gene variant. |
| popPK | Schaefer_1984 | irrelevant | 0 | 0 | The paper reports behavioral data (locomotor activity) and not pharmacokinetic parameters for tiotixene. |
| PGx | Schaefer_1984 | not_relevant | 0 | 0 | The paper investigates drug interactions and locomotor activity in rats, containing no information on pharmacogenomics, genetic variants, or human pharmacokinetics/pharmacodynamics of thiothixene. |
| popPK | Sheppard_1974 | irrelevant | 0 | 0 | The paper is a survey of prescribing practices for psychotropic drug combinations and contains no pharmacokinetic data or parameters for thiothixene (or any other drug). |
| PGx | Sheppard_1974 | not_relevant | 0 | 0 | The paper discusses psychiatric polypharmacy practices and drug combinations, without mentioning tiotixene or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Shin_1999 | irrelevant | 0 | 0 | This is an in vitro study measuring enzyme inhibition (Ki values) of CYP isoforms, not pharmacokinetic disposition parameters (CL, V, ka) for tiotixene. |
| PGx | Shin_1999 | not_relevant | 1 | 1 | The paper reports in vitro CYP2D6 inhibition by tiotixene, not a pharmacogenomic effect (gene variant/genotype) on its PK/PD parameters. |
| popPK | Sun_2012 | irrelevant | 0 | 0 | The study is a network-based pharmacogenetics/informatics analysis of antipsychotics and does not report quantitative pharmacokinetic parameters for tiotixene. |
| PGx | Sun_2012 | not_relevant | 0 | 0 | The paper performs a general network analysis of antipsychotic targets and drug-drug interactions without reporting specific pharmacogenomic effects on PK or PD parameters for tiotixene (or thiothixene). |
| popPK | Zeng_1997 | irrelevant | 0 | 0 | The paper investigates muscarinic receptor activity in vitro and does not report any pharmacokinetic parameters for tiotixene. |
| PGx | Zeng_1997 | not_relevant | 0 | 0 | The paper investigates receptor binding of atypical and typical antipsychotics, but does not report pharmacogenomic effects on the PK/PD of tiotixene. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btiotixene%5D&amp;body=Drug%3A%20tiotixene%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tiotixene%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
