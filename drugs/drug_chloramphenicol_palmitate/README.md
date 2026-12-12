<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Chloramphenicol palmitate&quot;}]"></div>

# Chloramphenicol palmitate

- **generic name:** Chloramphenicol palmitate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14658](https://go.drugbank.com/drugs/DB14658) · **PubChem:** none
- **molar mass:** 561.54 g/mol (C27H42Cl2N2O6) — DrugBank
- **groups:** approved, vet_approved

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Chloramphenicol">Wikipedia</a></small></p>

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
| 2026-12-11 17:44 | 3:25 | 0/0/0 | 0/0/0 | 0/0/0 | 29,954/2,796 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Eriksson_1983.pdf` | Eriksson M et al., Chloramphenicol pharmacokinetics in Eth…, European journal of clinica… (1983) | popPK | 10 | [10.1007/BF00607094](https://doi.org/10.1007/BF00607094) | [6411480](https://pubmed.ncbi.nlm.nih.gov/6411480) | The abstract explicitly reports quantitative clearance (CL) and half-life (t1/2) values for chloramphenicol derived from oral chloramphenicol palmitate dosing in children. |
| `Dickinson_1988.pdf` | Dickinson CJ et al., The effect of exocrine pancreatic funct…, Pediatric research (1988) | popPK | 8 | [10.1203/00006450-198804000-00009](https://doi.org/10.1203/00006450-198804000-00009) | [3374992](https://pubmed.ncbi.nlm.nih.gov/3374992) | The study is a relevant pharmacokinetic study of chloramphenicol palmitate, but the specific quantitative parameter values are not present in the provided abstract text. |
| `Pickering_1980.pdf` | Pickering LK et al., Clinical pharmacology of two chloramphe…, The Journal of pediatrics (1980) | popPK | 7 | [10.1016/s0022-3476(80)80762-1](https://doi.org/10.1016/s0022-3476(80)80762-1) | [6987361](https://pubmed.ncbi.nlm.nih.gov/6987361) | Reports clinical PK parameters (peak levels, AUC) for chloramphenicol palmitate in children, although specific compartmental parameters (CL, V, ka) are not explicitly quantified. |
| `Shankaran_1984.pdf` | Shankaran S et al., Use of chloramphenicol palmitate in neo…, The Journal of pediatrics (1984) | popPK | 6 | [10.1016/s0022-3476(84)80374-1](https://doi.org/10.1016/s0022-3476(84)80374-1) | [6737126](https://pubmed.ncbi.nlm.nih.gov/6737126) | Study reports PK parameters (half-life, urinary excretion) for chloramphenicol palmitate in neonates, but lacks full compartmental model parameters (CL, V) and only reports partial half-life data for a subset of subjects. |
| `Ambrose_1984.pdf` | Ambrose PJ, Clinical pharmacokinetics of chloramphe…, Clinical pharmacokinetics (1984) | popPK | 5 | [10.2165/00003088-198409030-00004](https://doi.org/10.2165/00003088-198409030-00004) | [6375931](https://pubmed.ncbi.nlm.nih.gov/6375931) | The paper is a review of chloramphenicol and its esters (succinate/palmitate) that reports general ranges for parameters (Vd 0.6-1.0 L/kg, t1/2 ~4h, F ~80%) but does not present original quantitative PK models or specific parameter values for chloramphenicol palmitate as the primary subject, and the specific numeric values for palmitate are not clearly distinguished from the parent drug in the text provided. |

<sub>queue written 2026-12-11 17:43 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ambrose_1984 | irrelevant | 5 | 2 | The paper is a review of chloramphenicol and its esters (succinate/palmitate) that reports general ranges for parameters (Vd 0.6-1.0 L/kg, t1/2 ~4h, F ~80%) but does not present original quantitative PK models or specific parameter values for chloramphenicol palmitate as the primary subject, and the specific numeric values for palmitate are not clearly distinguished from the parent drug in the text provided. |
| popPK | Devani_1981 | irrelevant | 0 | 0 | The paper describes an analytical spectrophotometric method for drug determination, not a pharmacokinetic study with disposition parameters. |
| popPK | Dickinson_1988 | relevant | 8 | 1 | The study is a relevant pharmacokinetic study of chloramphenicol palmitate, but the specific quantitative parameter values are not present in the provided abstract text. |
| popPK | Jorna_1986 | irrelevant | 0 | 0 | The paper discusses resistance and dosage recommendations for veal calves but contains no quantitative pharmacokinetic parameter values (CL, V, ka, etc.). |
| popPK | Mahta_1981 | irrelevant | 0 | 0 | no_text gate: only 90 chars of text extracted (&lt; 400) |
| popPK | Powell_1982 | irrelevant | 1 | 0 | The text is a review perspective summarizing findings but contains no original quantitative pharmacokinetic parameter values. |
| popPK | Shankaran_1984 | relevant | 6 | 4 | Study reports PK parameters (half-life, urinary excretion) for chloramphenicol palmitate in neonates, but lacks full compartmental model parameters (CL, V) and only reports partial half-life data for a subset of subjects. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchloramphenicol_palmitate%5D&amp;body=Drug%3A%20chloramphenicol_palmitate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_chloramphenicol_palmitate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
