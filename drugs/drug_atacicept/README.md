<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;atacicept&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Atacicept_PenaRossi2009_reference&quot;,&quot;label&quot;:&quot;Pena-Rossi_2009_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_atacicept/Atacicept_PenaRossi2009_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# atacicept

- **generic name:** atacicept
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06399](https://go.drugbank.com/drugs/DB06399) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Atacicept">Wikipedia</a></small></p>

## Start here

> **Pena-Rossi_2009_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> review reference. [Run it in the simulator](drugs/drug_atacicept/Atacicept_PenaRossi2009_reference.md?tab=Simulation) · [record](drugs/drug_atacicept/Atacicept_PenaRossi2009_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Pena-Rossi_2009_reference](drugs/drug_atacicept/Atacicept_PenaRossi2009_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Pena-Rossi C et al., An exploratory dose-escalating study in…, Lupus (2009) | [10.1177/0961203309102803](https://doi.org/10.1177/0961203309102803) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target</sub> | [Pitsiu_2023_nlmixr2lib](drugs/drug_atacicept/Atacicept_Pitsiu2023_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Pitsiu M et al., Population pharmacokinetics of atacicep…, CPT: pharmacometrics & syst… (2023) | [10.1002/psp4.12982](https://doi.org/10.1002/psp4.12982) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Nestorov_2006_PAGE_IgM](drugs/drug_atacicept/pd_Nestorov_2006_PAGE_IgM.md) | IgM ← TACI-Ig · indirect response — drug inhibits the production of IgM | — | Nestorov et al., Population modeling of the relationship…, PAGE (2006) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span> | [Dillon_2010_B_cell_proliferation_3H_thymidine_incorporation](drugs/drug_atacicept/pd_Dillon_2010_B_cell_proliferation_3H_thymidine_incorporation.md) | B cell proliferation (3H-thymidine incorporation) biomarker turnover ← atacicept | — | Dillon SR et al., B-lymphocyte stimulator/a proliferation…, Arthritis research & therapy (2010) | [10.1186/ar2959](https://doi.org/10.1186/ar2959) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Nestorov_2006_PAGE_IgA](drugs/drug_atacicept/pd_Nestorov_2006_PAGE_IgA.md) | IgA ← TACI-Ig · indirect response — drug inhibits the production of IgA | model (no simulator) | Nestorov et al., Population modeling of the relationship…, PAGE (2006) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Nestorov_2006_PAGE_IgG](drugs/drug_atacicept/pd_Nestorov_2006_PAGE_IgG.md) | IgG ← TACI-Ig · indirect response — drug inhibits the production of IgG | model (no simulator) | Nestorov et al., Population modeling of the relationship…, PAGE (2006) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 21:36 | 7:43 | 2/0/0 | 4/0/0 | 0/0/0 | 168,743/28,439 | einfracz / qwen3.8-27b | 7 | 0/7 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 21 returned
- **screened:** 6  ·  **relevant:** 3
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Nestorov_2008.pdf` | Nestorov I et al., Pharmacokinetics and biological activit…, Journal of clinical pharmac… (2008) | popPK | 10 | [10.1177/0091270008315312](https://doi.org/10.1177/0091270008315312) | [18303125](https://pubmed.ncbi.nlm.nih.gov/18303125) | The abstract describes a pharmacokinetic study of atacicept in humans, but no numeric parameter values are provided in the extracted evidence. |
| `Carbonatto_2008.pdf` | Carbonatto M et al., Nonclinical safety, pharmacokinetics, a…, Toxicological sciences : an… (2008) | popPK | 8 | [10.1093/toxsci/kfn105](https://doi.org/10.1093/toxsci/kfn105) | [18522929](https://pubmed.ncbi.nlm.nih.gov/18522929) | The paper reports quantitative PK parameters (bioavailability, half-life) for atacicept in non-clinical species. |
| `Nestorov_2010.pdf` | Nestorov I et al., Pharmacokinetics and immunoglobulin res…, Journal of pharmaceutical s… (2010) | popPK | 8 | [10.1002/jps.21839](https://doi.org/10.1002/jps.21839) | [19743503](https://pubmed.ncbi.nlm.nih.gov/19743503) | Study reports pharmacokinetics and bioavailability for atacicept in humans, but specific quantitative PK parameters (CL, V, etc.) are not provided in the evidence text, likely located in tables or supplementary material. |

<sub>queue written 2026-12-12 21:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bracewell_2009 | irrelevant | 4 | 0 | The paper is a systematic review that mentions non-linear pharmacokinetics and dose-proportionality qualitatively but does not provide specific quantitative PK parameter values (CL, V, half-life) for atacicept in the provided text. |
| popPK | Chen_2014 | irrelevant | 0 | 0 | The study evaluates RCT-18, not atacicept; atacicept is only mentioned in the conclusion as a comparator for effect profiles. |
| popPK | Dillon_2010 | irrelevant | 0 | 0 | The paper is an in-vitro/biochemical study characterizing BLyS/APRIL heterotrimers and their neutralization by atacicept, reporting binding constants (KD) and serum ligand concentrations, but contains no pharmacokinetic parameters (CL, V, t1/2) for the drug atacicept. |
| popPK | Eslami_2022 | relevant | 9 | 3 | The paper describes a population PK model (NONMEM) and reports qualitative concentration-time data (e.g., Cmax ~4000 ng/ml), but the specific numeric parameter estimates (CL, V, Q, ka) are referred to as being in a separate manuscript or not explicitly listed in the provided text. |
| popPK | Kowalczyk-Quintas_2018 | irrelevant | 0 | 0 | This is a mechanistic in-vitro study focusing on binding affinity and functional inhibition of BAFF by belimumab and atacicept; it does not report any pharmacokinetic parameters (CL, V, t1/2) for atacicept. |
| popPK | Munafo_2007 | irrelevant | 3 | 1 | While a PK study, the evidence contains no quantitative disposition parameters (CL, V, t1/2, ka) and qualitative descriptions only. |
| popPK | Nestorov_2006_PAGE | irrelevant | 2 | 0 | The paper describes population PK/PD modeling of TACI-Ig (not atacicept) and does not provide quantitative PK parameter values (CL, V, etc.) for atacicept in the evidence. |
| popPK | Nestorov_2008 | relevant | 10 | 0 | The abstract describes a pharmacokinetic study of atacicept in humans, but no numeric parameter values are provided in the extracted evidence. |
| popPK | Nestorov_2010 | relevant | 8 | 4 | Study reports pharmacokinetics and bioavailability for atacicept in humans, but specific quantitative PK parameters (CL, V, etc.) are not provided in the evidence text, likely located in tables or supplementary material. |
| popPK | Richez_2014 | irrelevant | 1 | 0 | The paper is a narrative review that summarizes pharmacokinetics but does not provide original quantitative disposition parameter values (CL, V, etc.) in the text. |
| popPK | Tak_2008 | irrelevant | 2 | 0 | The abstract describes the study as investigating pharmacokinetics but provides no quantitative parameter values (CL, V, etc.) in the extracted evidence. |
| popPK | Willen_2020 | relevant | 10 | 2 | The paper describes a population PK model for atacicept and reports non-compartmental parameters (AUC, Cmax) in tables, but specific numeric values for CL/F, Vc/F, and the model parameters (TVCL, TVVc) are detailed in Supplementary Material (Appendix S4) which is not included in the evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Batacicept%5D&amp;body=Drug%3A%20atacicept%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_atacicept%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 21:35 UTC</sub>
