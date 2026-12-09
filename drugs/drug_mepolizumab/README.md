<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R03D&quot;,&quot;href&quot;:&quot;atc/R03D.md&quot;},{&quot;label&quot;:&quot;mepolizumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Mepolizumab_Haguet2026_reference&quot;,&quot;label&quot;:&quot;Haguet_2026_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_mepolizumab/Mepolizumab_Haguet2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# mepolizumab

- **generic name:** mepolizumab
- **ATC codes:** `R03DX09`
- **DrugBank:** [DB06612](https://go.drugbank.com/drugs/DB06612) · **PubChem:** none
- **groups:** approved, investigational

## About

Mepolizumab is a humanized monoclonal antibody prescribed for severe eosinophilic asthma, chronic obstructive pulmonary disease, eosinophilic granulomatosis with polyangiitis, and hypereosinophilic syndrome. The drug is administered by subcutaneous injection. It is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q3306175](https://www.wikidata.org/wiki/Q3306175), [Wikipedia](https://en.wikipedia.org/wiki/Mepolizumab?oldid=1378528586) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Haguet_2026_PAGE_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> adults. [Run it in the simulator](drugs/drug_mepolizumab/Mepolizumab_Haguet2026_reference.md?tab=Simulation) · [record](drugs/drug_mepolizumab/Mepolizumab_Haguet2026_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states plasma, tight, leaky, lymph</sub> | [Cao_2013_nlmixr2lib](drugs/drug_mepolizumab/Mepolizumab_Cao2013_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Cao (2013) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: unreported model parameter default(s): F</sub> | [Haguet_2026_PAGE_reference](drugs/drug_mepolizumab/Mepolizumab_Haguet2026_reference.md) | ▶ model + simulator | 2-compartment, oral | 5 | Helene Haguet et al., MODEL-BASED META-ANALYSIS POPULATION PK…, PAGE (2026) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Smith_2011_reference](drugs/drug_mepolizumab/Mepolizumab_Smith2011_reference.md) | — | 1-compartment (no model) | 0 | Smith DA et al., Pharmacokinetics and pharmacodynamics o…, Clinical pharmacokinetics (2011) | [10.2165/11584340-000000000-00000](https://doi.org/10.2165/11584340-000000000-00000) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=mepolizumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: IL5 (regulator), IL5 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 00:24 | 0:43 | 2/1/0 | 0/0/0 | 0/0/0 | 13,625/5,893 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Haguet_2026_PAGE.pdf` | Helene Haguet et al., MODEL-BASED META-ANALYSIS POPULATION PK…, PAGE (2026) | popPK | 9 |  |  | The paper reports quantitative population PK parameters (CL, V1, Q, V2, ka) for anti-IL-5 mAbs, which includes mepolizumab, derived from a meta-analysis of human clinical studies. |

<sub>queue written 2026-12-07 00:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Gershuny_2023 | irrelevant | 0 | 0 | The study focuses on pharmacodynamic (PD) biomarkers (eosinophils) and modeling of dose-response, with no quantitative pharmacokinetic (PK) parameters (CL, V, t1/2) for mepolizumab reported in the evidence. |
| popPK | Gupta_2026 | relevant | 5 | 2 | The paper reports a population PK model for mepolizumab but does not provide the specific quantitative parameter values (e.g., clearance, volume, half-life) in the text, referencing figures and supplementary material instead. |
| popPK | Han_2019 | irrelevant | 0 | 0 | The study is a retrospective review of BMI changes in pediatric asthma patients and does not report any pharmacokinetic parameters for mepolizumab. |
| popPK | Matera_2017 | irrelevant | 0 | 0 | The paper focuses on benralizumab; mepolizumab is only mentioned as a comparator with no PK parameters reported. |
| popPK | Owora_2026 | irrelevant | 0 | 0 | The paper reports on clinical effectiveness (exacerbation rates) in pediatric asthma and contains no pharmacokinetic parameters for mepolizumab. |
| popPK | Ramanathan_2025 | relevant | 6 | 2 | The study reports a PK model (diffusion dimensionality) that fits mepolizumab absorption data, identifying the 3D equation as the best fit, but specific quantitative parameter values (e.g., Ka, CL) are not listed in the evidence provided. |
| popPK | Vergles_2026 | irrelevant | 0 | 0 | The paper is a clinical study on dosing interval extension for asthma control and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for mepolizumab. |
| popPK | Zecchin_2026 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetic and pharmacodynamic modeling of depemokimab, using mepolizumab only as a comparator agent for efficacy targets rather than reporting quantitative PK parameters for mepolizumab itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmepolizumab%5D&amp;body=Drug%3A%20mepolizumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mepolizumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 00:24 UTC</sub>
