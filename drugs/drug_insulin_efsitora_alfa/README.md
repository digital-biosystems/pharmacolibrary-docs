<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Insulin efsitora alfa&quot;}]"></div>

# Insulin efsitora alfa

- **generic name:** Insulin efsitora alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19013](https://go.drugbank.com/drugs/DB19013) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Insulin_efsitora_alfa">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Leohr_2026_reference](drugs/drug_insulin_efsitora_alfa/InsulinEfsitoraAlfa_Leohr2026_reference.md) | — | 1-compartment (no model) | 0 | Leohr J et al., Characterisation of steady-state pharma…, Diabetes, obesity & metabol… (2026) | [10.1111/dom.70585](https://doi.org/10.1111/dom.70585) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 04:02 | 4:08 | 0/1/0 | 0/0/0 | 0/0/0 | 89,377/5,042 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 18 matched, 18 returned
- **screened:** 4  ·  **relevant:** 3
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Liu_2026.pdf` | Liu H et al., Pharmacokinetics, Pharmacodynamics, and…, Advances in therapy (2026) | popPK | 10 | [10.1007/s12325-026-03678-1](https://doi.org/10.1007/s12325-026-03678-1) | [42423945](https://pubmed.ncbi.nlm.nih.gov/42423945) | The paper reports specific quantitative PK parameters (half-life, clearance, volume of distribution) for insulin efsitora alfa in the abstract. |
| `Moyers_2022.pdf` | Moyers JS et al., Preclinical Characterization of LY32095…, The Journal of pharmacology… (2022) | popPK | 9 | [10.1124/jpet.122.001105](https://doi.org/10.1124/jpet.122.001105) | [35840338](https://pubmed.ncbi.nlm.nih.gov/35840338) | The paper is a preclinical study of the target drug (insulin efsitora alfa) and provides specific quantitative PK parameters (clearance, half-life, Tmax) in rats within the abstract. |
| `Heise_2023.pdf` | Heise T et al., Pharmacokinetic and pharmacodynamic pro…, Diabetes, obesity & metabol… (2023) | popPK | 8 | [10.1111/dom.14956](https://doi.org/10.1111/dom.14956) | [36541037](https://pubmed.ncbi.nlm.nih.gov/36541037) | The paper reports the subject drug's pharmacokinetic half-life (approx. 17 days) and peak-to-trough ratio, but lacks detailed compartmental parameters (CL, V, Q) or population model estimates in the provided evidence. |

<sub>queue written 2026-12-13 04:02 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Heise_2023 | relevant | 8 | 3 | The paper reports the subject drug's pharmacokinetic half-life (approx. 17 days) and peak-to-trough ratio, but lacks detailed compartmental parameters (CL, V, Q) or population model estimates in the provided evidence. |
| PGx | Heise_2023 | not_relevant | 0 | 0 | The paper reports general PK/PD characteristics of the drug but does not analyze genetic variants or pharmacogenomic effects. |
| popPK | Leohr_2026 | relevant | 10 | 4 | The paper reports a population PK model for insulin efsitora alfa with specific parameters (ka, CL/F, Vc/F, Q/F, Vp/F), but the specific numeric estimates for these parameters are not explicitly listed in the provided text or tables, only the half-life (19 days) and model structure are visible. |
| PGx | Moyers_2022 | not_relevant | 0 | 0 | The paper reports preclinical PK/PD data for the drug but does not investigate any gene variant or genotype effects (pharmacogenomics). |
| popPK | Peek_2023 | irrelevant | 0 | 0 | The paper describes a method for detecting neutralizing antibodies (immunogenicity) and does not report pharmacokinetic parameters. |
| popPK | Rosenstock_2024 | irrelevant | 2 | 0 | The paper is a narrative review discussing the technology and clinical rationale for weekly insulins without providing original quantitative pharmacokinetic parameters (CL, V, etc.) for insulin efsitora alfa. |
| popPK | Wang_2026 | irrelevant | 2 | 0 | The paper focuses on immunogenicity (antibody rates) and qualitatively states clearance was similar between groups, but does not report quantitative PK parameter values (CL, V, ka, etc.). |
| popPK | Xue_2026 | irrelevant | 1 | 0 | This is a clinical decision support algorithm simulation study; it utilizes insulin efsitora alfa PK models but does not report quantitative disposition parameter values (CL, V, Q, etc.) for the drug itself in the provided text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Binsulin_efsitora_alfa%5D&amp;body=Drug%3A%20insulin_efsitora_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_insulin_efsitora_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 04:01 UTC</sub>
