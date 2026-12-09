<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R06A&quot;,&quot;href&quot;:&quot;atc/R06A.md&quot;},{&quot;label&quot;:&quot;diphenylpyraline&quot;}]"></div>

# diphenylpyraline

- **generic name:** diphenylpyraline
- **ATC codes:** `R06AA07`
- **DrugBank:** [DB01146](https://go.drugbank.com/drugs/DB01146) · **PubChem:** [CID 3103](https://pubchem.ncbi.nlm.nih.gov/compound/3103)
- **molar mass:** 281.392 g/mol (C19H23NO) — DrugBank
- **groups:** approved

## About

Diphenylpyraline is a first-generation antihistamine of the diphenylpiperidine class used to treat allergies. It is given orally, rectally, or topically, and is well absorbed by mouth. The drug is marketed in Europe.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q411150](https://www.wikidata.org/wiki/Q411150), [Wikipedia](https://en.wikipedia.org/wiki/Diphenylpyraline?oldid=1384931004) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=diphenylpyraline).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: HRH1 (target), SLC6A3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 21:24 | 0:04 | 0/0/0 | 0/0/0 | 0/0/0 | 3,803/161 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 4 matched, 4 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Oda_2001.pdf` | Oda Y et al., Metabolism of methadone and levo-alpha-…, The Journal of pharmacology… (2001) | pgx | 7 |  | [11504799](https://www.ncbi.nlm.nih.gov/pubmed/11504799) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-11-23 21:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Dinis-Oliveira_2016 | irrelevant | 0 | 0 | The paper is a review of methadone metabolism where diphenylpyraline (EMDP) is mentioned only as a metabolite name, with no PK parameters reported. |
| PGx | Dinis-Oliveira_2016 | not_relevant | 0 | 0 | The paper discusses the metabolomics of methadone, where diphenylpyraline (EMDP) is a metabolite, but it does not report a pharmacogenomic effect on the PK/PD of diphenylpyraline itself. |
| popPK | Oda_2001 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of methadone and LAAM metabolism, not a pharmacokinetic study of diphenylpyraline. |
| PGx | Oda_2001 | not_relevant | 0 | 0 | The paper discusses the metabolism of methadone and LAAM by CYP3A4, mentioning diphenylpyraline only as a metabolite (EMDP), but does not report any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Santos_1995 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study on snail neurons using diphenylpyraline as a comparative antagonist, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Santos_1995 | not_relevant | 0 | 0 | The paper reports receptor binding potency in snail neurons but does not describe any pharmacogenomic effect (gene variant) on PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdiphenylpyraline%5D&amp;body=Drug%3A%20diphenylpyraline%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_diphenylpyraline%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
