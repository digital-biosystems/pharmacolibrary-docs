<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Efmarodocokin alfa&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;EfmarodocokinAlfa_Yu2024_reference&quot;,&quot;label&quot;:&quot;Yu_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efmarodocokin_alfa/EfmarodocokinAlfa_Yu2024_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Efmarodocokin alfa

- **generic name:** Efmarodocokin alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16398](https://go.drugbank.com/drugs/DB16398) · **PubChem:** none

## Start here

> **Yu_2024_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> subjects with IBD and healthy subjects. [Run it in the simulator](drugs/drug_efmarodocokin_alfa/EfmarodocokinAlfa_Yu2024_reference.md?tab=Simulation) · [record](drugs/drug_efmarodocokin_alfa/EfmarodocokinAlfa_Yu2024_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Yu_2024_reference](drugs/drug_efmarodocokin_alfa/EfmarodocokinAlfa_Yu2024_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Yu Y et al., Population pharmacokinetics and pharmac…, Journal of pharmacokinetics… (2024) | [10.1007/s10928-023-09888-2](https://doi.org/10.1007/s10928-023-09888-2) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Tao_2024_Reg3](drugs/drug_efmarodocokin_alfa/pd_Tao_2024_Reg3.md) | Reg3β ← Efmarodocokin alfa · direct Emax (saturable) effect | — | Tao X et al., Sialic Acid Mediated Endothelial and He…, Journal of pharmaceutical s… (2024) | [10.1016/j.xphs.2024.03.016](https://doi.org/10.1016/j.xphs.2024.03.016) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Yu_2024_REG3A](drugs/drug_efmarodocokin_alfa/pd_Yu_2024_REG3A.md) | REG3A ← efmarodocokin alfa · indirect response — drug stimulates the production of REG3A | — | Yu Y et al., Population pharmacokinetics and pharmac…, Journal of pharmacokinetics… (2024) | [10.1007/s10928-023-09888-2](https://doi.org/10.1007/s10928-023-09888-2) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 22:29 | 1:23 | 1/0/0 | 2/0/0 | 0/0/0 | 40,696/6,389 | einfracz / qwen3.8-27b | 2 | 2/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 15 returned
- **screened:** 3  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Yu_2024.pdf` | Yu Y et al., Population pharmacokinetics and pharmac…, Journal of pharmacokinetics… (2024) | popPK | 10 | [10.1007/s10928-023-09888-2](https://doi.org/10.1007/s10928-023-09888-2) | [37864000](https://pubmed.ncbi.nlm.nih.gov/37864000) | The paper reports population PK parameters (CL, Vc) for efmarodocokin alfa in humans, with specific numeric values provided in the abstract. |
| `Tao_2024.pdf` | Tao X et al., Sialic Acid Mediated Endothelial and He…, Journal of pharmaceutical s… (2024) | popPK | 9 | [10.1016/j.xphs.2024.03.016](https://doi.org/10.1016/j.xphs.2024.03.016) | [38561054](https://pubmed.ncbi.nlm.nih.gov/38561054) | The study describes a population PKPD model for efmarodocokin alfa reporting covariate effects on CL and Vd, but specific numeric parameter values (parameter estimates) are not present in the provided text, likely residing in figures or supplementary tables. |
| `Arslan_2026.pdf` | Arslan S et al., A Phase 1b Study of Efmarodocokin Alfa,…, Transplantation and cellula… (2026) | popPK | 6 | [10.1016/j.jtct.2026.05.042](https://doi.org/10.1016/j.jtct.2026.05.042) | [42225184](https://pubmed.ncbi.nlm.nih.gov/42225184) | The study describes a PK evaluation of efmarodocokin alfa in humans, but the specific quantitative parameter values (CL, V, etc.) are not provided in the abstract, likely residing in the full text or tables not included. |

<sub>queue written 2026-12-12 22:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Arslan_2026 | relevant | 6 | 1 | The study describes a PK evaluation of efmarodocokin alfa in humans, but the specific quantitative parameter values (CL, V, etc.) are not provided in the abstract, likely residing in the full text or tables not included. |
| popPK | Danese_2025 | irrelevant | 2 | 0 | The study evaluates clinical efficacy and mentions PK properties only qualitatively without reporting any quantitative disposition parameters (CL, V, etc.) for efmarodocokin alfa. |
| popPK | Rothenberg_2019 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of UTTR1147A (IL-22Fc), not efmarodocokin_alfa. |
| popPK | Tao_2024 | relevant | 9 | 2 | The study describes a population PKPD model for efmarodocokin alfa reporting covariate effects on CL and Vd, but specific numeric parameter values (parameter estimates) are not present in the provided text, likely residing in figures or supplementary tables. |
| popPK | Wagner_2023 | irrelevant | 1 | 0 | The paper describes a Phase 1b clinical trial of efmarodocokin alfa and mentions pharmacokinetics in the abstract, but the provided evidence contains only demographic and safety data (Tables 1 and 2) and narrative text, lacking any specific numeric PK parameter values (e.g., clearance, half-life, Cmax). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befmarodocokin_alfa%5D&amp;body=Drug%3A%20efmarodocokin_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efmarodocokin_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 22:28 UTC</sub>
