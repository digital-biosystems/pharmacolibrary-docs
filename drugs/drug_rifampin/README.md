<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Rifampin&quot;}]"></div>

# Rifampin

- **generic name:** Rifampin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01045](https://go.drugbank.com/drugs/DB01045) · **PubChem:** [CID 5381226](https://pubchem.ncbi.nlm.nih.gov/compound/5381226)
- **molar mass:** 822.9402 g/mol (C43H58N4O12) — DrugBank
- **groups:** approved, investigational

## About

**Description.** Rifampin, also known as rifampicin, is a broad-spectrum antimicrobial [A263748] that was first discovered in 1965 [A263753] and clinically used in 1968.[A263768] Rifampin is used to treat tuberculosis and works by inhibiting the microbial DNA-dependent RNA polymerase (RNAP).[A263768]

**Indication.** Rifampin is indicated for the treatment of tuberculosis and asymptomatic carriers of _Neisseria meningitidis_ to eliminate meningococci from the nasopharynx.[L45374, L50718] In combination with [pyrazinamide] and [isoniazid], it is used in the initial phase of the short-course treatment of pulmonary tuberculosis.[L45369]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB01045">DrugBank DB01045</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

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
| 2026-12-07 19:41 | 0:01 | 0/0/0 | 0/0/0 | 0/0/0 | 1,305/67 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hanke_2016_PAGE.pdf` | Nina Hanke et al., Physiologically-based Pharmacokinetic M…, PAGE (2016) | popPK | 9 |  |  | The study builds a PBPK model for rifampin but the specific numeric parameter values (CL, V, etc.) are not listed in the provided abstract or evidence. |

<sub>queue written 2026-12-07 19:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Gewitz_2016_PAGE | relevant | 5 | 0 | Study develops PK/PD models for rifampin in human TB patients, but specific numeric PK parameter values (CL, V, etc.) are not reported in the provided text. |
| popPK | Goulenok_2022_PAGE | irrelevant | 2 | 0 | The study models the pharmacokinetics of clindamycin (the subject drug), while rifampin is only a co-administered inducer whose own PK parameters are not reported (only its effect on clindamycin). |
| popPK | Guiastrennec_2018_PAGE | relevant | 10 | 4 | The paper presents a population PK model for rifampin in children and provides qualitative quantitative insights (percent changes in clearance and bioavailability) and exposure ranges, but lacks a table of specific numeric parameter estimates (e.g., base CL in L/h). |
| PGx | Guiastrennec_2018_PAGE | not_relevant | 1 | 2 | The paper does not assess genetic variants of the target drug (rifampin) and only mentions INH metabolizer status (which does not affect RIF PK). |
| popPK | Hanke_2016_PAGE | relevant | 9 | 0 | The study builds a PBPK model for rifampin but the specific numeric parameter values (CL, V, etc.) are not listed in the provided abstract or evidence. |
| popPK | Kilford_2025_PAGE | irrelevant | 2 | 0 | Rifampin is used as a co-administered modulator/inducer in DDI network models rather than as the subject drug for PK parameter estimation, and no specific quantitative PK values for rifampin are provided in the text. |
| PGx | Kilford_2025_PAGE | not_relevant | 0 | 0 | The paper focuses on PBPK modeling of drug-drug interactions and does not report pharmacogenomic effects (genotype variants) on PK/PD parameters. |
| popPK | Mastrostefano_2024_PAGE | irrelevant | 1 | 0 | The study is an in silico agent-based simulation using generic plasma concentrations for TB treatment, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, ka) for rifampin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brifampin%5D&amp;body=Drug%3A%20rifampin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rifampin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
