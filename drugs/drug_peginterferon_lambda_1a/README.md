<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;peginterferon lambda-1a&quot;}]"></div>

# peginterferon lambda-1a

- **generic name:** peginterferon lambda-1a
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14767](https://go.drugbank.com/drugs/DB14767) · **PubChem:** none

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
| 2026-12-13 04:59 | 2:08 | 0/0/0 | 0/0/0 | 0/0/0 | 21,052/1,600 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hruska_2015_2.pdf` | Hruska MW et al., The pharmacokinetics of peginterferon l…, British journal of clinical… (2015) | popPK | 10 | [10.1111/bcp.12634](https://doi.org/10.1111/bcp.12634) | [25807956](https://pubmed.ncbi.nlm.nih.gov/25807956) | The study is a human PK study of peginterferon lambda-1a reporting qualitative direction of changes for clearance and volume, with some exposure metrics (AUC ratios), but lacks specific numeric values for CL, V, or half-life in the provided text. |
| `Wang_2015.pdf` | Wang X et al., Derivation of Phase 3 dosing for pegint…, Journal of clinical pharmac… (2015) | popPK | 9 | [10.1002/jcph.363](https://doi.org/10.1002/jcph.363) | [25043197](https://pubmed.ncbi.nlm.nih.gov/25043197) | Reports a one-compartment PK model for peginterferon lambda-1a with explicit clearance (33.0 L/day) and variability, but volume/half-life are not numerically given in the provided evidence. |
| `Hruska_2015.pdf` | Hruska M et al., Derivation of Phase 3 dosing for pegint…, Journal of clinical pharmac… (2015) | pd | 5 | [10.1002/jcph.361](https://doi.org/10.1002/jcph.361) | [25042797](https://www.ncbi.nlm.nih.gov/pubmed/25042797) | metadata signals extractable PD data (Exposure-response) |

<sub>queue written 2026-12-13 04:58 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Andersen_2013 | not_relevant | 0 | 0 | The paper is a general review of Peginterferon Lambda-1a development and safety profile, containing no information on pharmacogenomics or gene variants affecting PK/PD. |
| PGx | Flisiak_2016 | not_relevant | 0 | 0 | The paper is a clinical trial comparing the efficacy and safety of two HCV treatment regimens and does not report any pharmacogenomic effects or genotype-dependent changes in the pharmacokinetic or pharmacodynamic parameters of peginterferon lambda-1a. |
| PGx | Flisiak_2016_2 | not_relevant | 0 | 0 | The paper evaluates the efficacy (SVR12) and safety of different interferon formulations in patients with Hepatitis C genotype 1, but does not investigate how patient gene variants affect the pharmacokinetics or pharmacodynamics of peginterferon lambda-1a. |
| popPK | Hruska_2015 | irrelevant | 2 | 0 | The study focuses on exposure-response (pharmacodynamic) analyses for efficacy and safety, reporting dose levels and exposure ranges (AUC/Cmax) without providing specific quantitative pharmacokinetic disposition parameters (CL, V, ka) for peginterferon lambda-1a. |
| PGx | Hruska_2015 | not_relevant | 0 | 0 | The paper describes exposure-response relationships (PK/PD) but does not report any effect of gene variants or genotypes on these parameters. |
| popPK | Wang_2015 | relevant | 9 | 2 | Reports a one-compartment PK model for peginterferon lambda-1a with explicit clearance (33.0 L/day) and variability, but volume/half-life are not numerically given in the provided evidence. |
| PGx | Wang_2015 | not_relevant | 0 | 0 | The paper reports population PK parameters (clearance, variability) and PD outcomes (SVR) but does not report the effect of a human host gene variant (pharmacogenomic marker) on these parameters; the 'genotypes' mentioned refer to the virus (HCV) used for treatment duration stratification. |
| PGx | Zwirtes_2016 | not_relevant | 0 | 0 | The paper analyzes mechanisms of hyperbilirubinemia (a safety/PD parameter) in relation to HCV genotype and drug dose, but it does not report how patient genetic variants alter the pharmacokinetics or pharmacodynamics of peginterferon lambda-1a. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpeginterferon_lambda_1a%5D&amp;body=Drug%3A%20peginterferon_lambda_1a%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_peginterferon_lambda_1a%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
