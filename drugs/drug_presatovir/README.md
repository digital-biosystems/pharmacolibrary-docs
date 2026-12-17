<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Presatovir&quot;}]"></div>

# Presatovir

- **generic name:** Presatovir
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12165](https://go.drugbank.com/drugs/DB12165) · **PubChem:** [CID 58029842](https://pubchem.ncbi.nlm.nih.gov/compound/58029842)
- **molar mass:** 532.06 g/mol (C24H30ClN7O3S) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Presatovir">Wikipedia</a></small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:06 | 0:49 | 0/0/0 | 0/0/0 | 0/0/0 | 46,412/177 | einfracz / qwen4.0-35b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `German_2018.pdf` | German P et al., Phase 1 First-in-Human, Single- and Mul…, Journal of clinical pharmac… (2018) | popPK | 7 | [10.1002/jcph.1112](https://doi.org/10.1002/jcph.1112) | [29663420](https://pubmed.ncbi.nlm.nih.gov/29663420) | Human phase 1 presatovir PK study, but the evidence contains only qualitative exposure statements and no numeric disposition parameter values. |
| `Xin_2018.pdf` | Xin Y et al., The Drug-Drug Interaction Profile of Pr…, Journal of clinical pharmac… (2018) | pgx | 7 | [10.1002/jcph.1073](https://doi.org/10.1002/jcph.1073) | [29412463](https://www.ncbi.nlm.nih.gov/pubmed/29412463) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |

<sub>queue written 2026-12-16 13:06 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | German_2018 | relevant | 7 | 1 | Human phase 1 presatovir PK study, but the evidence contains only qualitative exposure statements and no numeric disposition parameter values. |
| popPK | Marty_2020 | irrelevant | 3 | 0 | Clinical efficacy/safety trial of presatovir in HCT recipients; PK plasma concentrations are only referenced to Supplemental results/Table 3, with no numeric disposition parameters (CL, V, Q, ka) provided. |
| popPK | Xin_2018 | irrelevant | 4 | 2 | Human DDI study reporting only Cmax/AUC exposure changes, with no compartmental or population-PK disposition parameter values provided. |
| PGx | Xin_2018 | not_relevant | 0 | 0 | This paper reports drug-drug interaction effects on presatovir pharmacokinetics, not effects of gene variants, genotypes, or pharmacogenomic phenotypes. |
| popPK | Yamaguchi-Sasaki_2020 | irrelevant | 0 | 0 | Medicinal-chemistry SAR study of new RSV F inhibitors; presatovir is only a structural reference/comparator and no PK disposition parameters are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpresatovir%5D&amp;body=Drug%3A%20presatovir%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_presatovir%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
