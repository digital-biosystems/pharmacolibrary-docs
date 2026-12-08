<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A16A&quot;,&quot;href&quot;:&quot;atc/A16A.md&quot;},{&quot;label&quot;:&quot;olipudase alfa&quot;}]"></div>

# olipudase alfa

- **generic name:** olipudase alfa
- **ATC codes:** `A16AB25`
- **DrugBank:** [DB12835](https://go.drugbank.com/drugs/DB12835) · **PubChem:** none
- **groups:** approved, investigational

## About

Olipudase alfa is an enzyme used to treat acid sphingomyelinase deficiency. The product is authorised in the European Union.

<small>⚠️ **Unverified** — written by `qwen3.8-27b` from general knowledge (no Wikidata entry found) and the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Zhang_2018_PAGE_reference](drugs/drug_olipudase_alfa/OlipudaseAlfa_Zhang2018_reference.md) | — | 1-compartment (no model) | 0 | Xiaoyan Zhang et al., Population pharmacokinetic/pharmacodyna…, PAGE (2018) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Li_2016_ACoP_5_plasma_ceramide](drugs/drug_olipudase_alfa/pd_Li_2016_ACoP_5_plasma_ceramide.md) | plasma ceramide ← olipudase alfa · indirect response — drug stimulates the production of plasma ceramide | — | Jing Li et al., PK/PD model of plasma ceramide in patie… (2016) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Zhang_2018_PAGE_lyso_SPM](drugs/drug_olipudase_alfa/pd_Zhang_2018_PAGE_lyso_SPM.md) | plasma lyso-sphingomyelin ← olipudase alfa · indirect response — drug inhibits the production of plasma lyso-sphingomyelin | — | Xiaoyan Zhang et al., Population pharmacokinetic/pharmacodyna…, PAGE (2018) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Tiraboschi_2022_PAGE_lyso_SM](drugs/drug_olipudase_alfa/pd_Tiraboschi_2022_PAGE_lyso_SM.md) | lyso-SM ← olipudase alfa · indirect response — drug inhibits the production of lyso-SM | — | Gilles Tiraboschi et al., Population Pharmacokinetic and Pharmaco…, PAGE (2022) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=olipudase_alfa).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: PKLR (activator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:08 | 0:11 | 0/1/0 | 2/1/0 | 0/0/0 | 6,285/1,244 | einfracz / qwen3.8-27b | 1 | 0/1 | 0/1 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 13 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Li_2016_ACoP_5.pdf` | Jing Li et al., PK/PD model of plasma ceramide in patie… (2016) | popPK | 10 |  |  | The paper describes a population PK/PD model for olipudase alfa in humans, but the abstract does not contain any numeric parameter values (CL, V, etc.). |

<sub>queue written 2026-12-08 01:08 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aldosari_2019 | irrelevant | 1 | 0 | In-vitro formulation/encapsulation study with no PK disposition parameters for olipudase alfa. |
| PD | Aldosari_2019 | not_relevant | 2 | 1 | In vitro formulation study comparing liposomal vs free rhASM effects in fibroblasts; no concentration-effect modeling or numeric PD parameters (Emax/EC50) reported. |
| popPK | Diaz_2021 | relevant | 8 | 2 | The study reports PK parameters (CL, Vss, t1/2) for olipudase alfa, but the specific numeric values are located in Supplementary Table B, which is not included in the provided evidence. |
| popPK | Kaddi_2018 | relevant | 6 | 1 | The paper models olipudase alfa PK/PD as the subject drug, but the evidence contains no numeric disposition parameter values; they likely reside in supplementary material or figures not provided. |
| popPK | Kirouac_2019 | irrelevant | 0 | 0 | The paper is a review on the reproducibility of QSP models and does not report any pharmacokinetic parameters for olipudase_alfa. |
| PD | Kirouac_2019 | not_relevant | 0 | 0 | Paper is about reproducibility of QSP model code sharing; no olipudase alfa PD or exposure-response data. |
| popPK | Kumar_2024 | irrelevant | 0 | 0 | The paper is a review article focusing on pathophysiology and treatment response, not a primary pharmacokinetic study reporting quantitative disposition parameters for olipudase alfa. |
| PGx | Kumar_2024 | not_relevant | 0 | 0 | The paper is a review of the pathophysiology of ASMD and the mechanism of action of olipudase alfa, focusing on sphingomyelin accumulation, but it does not report pharmacogenomic effects (gene variants affecting PK/PD) of the drug. |
| popPK | Li_2016_ACoP_5 | relevant | 10 | 1 | The paper describes a population PK/PD model for olipudase alfa in humans, but the abstract does not contain any numeric parameter values (CL, V, etc.). |
| popPK | Thurberg_2016 | irrelevant | 0 | 0 | The study reports pharmacodynamic biomarkers (liver sphingomyelin levels) and safety data, but does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for olipudase alfa. |
| popPK | Thurberg_2020 | irrelevant | 0 | 0 | The paper reports pharmacodynamic biomarkers (sphingomyelin levels, lipid profiles) and efficacy outcomes, but does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for olipudase alfa. |
| PD | Thurberg_2020 | not_relevant | 3 | 2 | Reports longitudinal biomarker (lyso-SM, hepatic SM, lipids) changes on ERT in n=5, but no concentration- or dose-effect relationship or numeric PD parameters (Emax/EC50/slope) are stated or derivable. |
| popPK | Tiraboschi_2022_PAGE | relevant | 10 | 0 | The paper is a population PK/PD study of olipudase alfa in humans, but the provided text describes the model structure (3-compartment) and covariates without listing specific numeric parameter estimates (CL, V, Q, etc.), which are likely in the full abstract or supplementary material not included here. |
| popPK | Wasserstein_2015 | relevant | 4 | 2 | The study reports a circulating half-life range (20.9-23.4h) for olipudase alfa, but lacks other quantitative disposition parameters like clearance or volume of distribution. |
| popPK | Wasserstein_2022 | irrelevant | 2 | 0 | This is an efficacy/safety trial abstract with no PK disposition parameters (CL, V, half-life) reported; any PK data would be in other publications or supplementary material not provided. |
| PD | Wasserstein_2022 | not_relevant | 2 | 1 | Reports only group-level efficacy endpoint changes vs placebo; no concentration-effect or dose-response PD parameters (Emax, EC50, etc.) are stated or derivable. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bolipudase_alfa%5D&amp;body=Drug%3A%20olipudase_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_olipudase_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 16:43 UTC</sub>
