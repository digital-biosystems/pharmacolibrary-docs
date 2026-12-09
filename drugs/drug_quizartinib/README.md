<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;quizartinib&quot;}]"></div>

# quizartinib

- **generic name:** quizartinib
- **ATC codes:** `L01EX11`, `L01XE`
- **DrugBank:** [DB12874](https://go.drugbank.com/drugs/DB12874) · **PubChem:** [CID 24889392](https://pubchem.ncbi.nlm.nih.gov/compound/24889392)
- **molar mass:** 560.67 g/mol (C29H32N6O4S) — DrugBank
- **groups:** approved, investigational

## About

Quizartinib is a protein kinase inhibitor used to treat acute myeloid leukemia. It is given by mouth as a tablet. The drug is authorised in the European Union and the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q7272714](https://www.wikidata.org/wiki/Q7272714), [Wikipedia](https://en.wikipedia.org/wiki/Quizartinib?oldid=1360135938) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| quizartinib | parent | 560.67 | C29H32N6O4S | DrugBank | [24889392](https://pubchem.ncbi.nlm.nih.gov/compound/24889392) | Kang_2020, Solana-Altabella_2025, Vaddady_2024 |
| AC886 | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_ac886, peripheral1_ac886</sub> | [Kang_2020_nlmixr2lib](drugs/drug_quizartinib/Quizartinib_Kang2020_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Kang D et al., Population Pharmacokinetic Analysis of…, Journal of clinical pharmac… (2020) | [10.1002/jcph.1680](https://doi.org/10.1002/jcph.1680) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ final](drugs/drug_quizartinib/Quizartinib_Kang2020_final.md) | — | parent + metabolite (no model) | 5 (+22 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ final_magnitude_of_interindividual_variability_final_estimate](drugs/drug_quizartinib/Quizartinib_Kang2020_final_magnitude_of_interindividual_vari.md) | — | parent + metabolite (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q61 — no SI value to build from</sub> | [Solana-Altabella_2025_mean](drugs/drug_quizartinib/Quizartinib_SolanaAltabella2025_mean.md) | — | 2-compartment (no model) | 10 | Solana-Altabella A et al., Validation of pharmacokinetic model for…, European journal of clinica… (2025) | [10.1007/s00228-025-03909-4](https://doi.org/10.1007/s00228-025-03909-4) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ median](drugs/drug_quizartinib/Quizartinib_SolanaAltabella2025_median.md) | — | 2-compartment (no model) | 9 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_ac886, peripheral1_ac886</sub> | [Vaddady_2024_nlmixr2lib](drugs/drug_quizartinib/Quizartinib_Vaddady2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Vaddady P et al., Population pharmacokinetic analysis of…, Clinical and translational… (2024) | [10.1111/cts.70074](https://doi.org/10.1111/cts.70074) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ final](drugs/drug_quizartinib/Quizartinib_Vaddady2024_final.md) | — | parent + metabolite (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ final_final_quizartinib_model](drugs/drug_quizartinib/Quizartinib_Vaddady2024_final_final_quizartinib_model.md) | — | parent + metabolite (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Kang_2018_ACoP_QTcF](drugs/drug_quizartinib/pd_Kang_2018_ACoP_QTcF.md) | QTcF ← quizartinib · direct linear effect | — | Dongwoo Kang et al., Concentration-QT Analysis of Quizartini… (2018) | — |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Kang_2021_QTcF](drugs/drug_quizartinib/pd_Kang_2021_QTcF.md) | QTcF ← quizartinib and AC886 · direct sigmoid Emax (Hill) effect | — | Kang D et al., Concentration-QTc analysis of quizartin…, Cancer chemotherapy and pha… (2021) | [10.1007/s00280-020-04204-y](https://doi.org/10.1007/s00280-020-04204-y) |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Vaddady_2024_2_QTcF](drugs/drug_quizartinib/pd_Vaddady_2024_2_QTcF.md) | Fridericia‐corrected QT interval (QTcF) ← quizartinib · direct sigmoid Emax (Hill) effect | — | Vaddady P et al., Concentration-QTcF analysis of quizarti…, Clinical and translational… (2024) | [10.1111/cts.70065](https://doi.org/10.1111/cts.70065) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=quizartinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |
| distribution | blood | `ALB` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |
| metabolism | kidney | `CYP3A5` substrate | DrugBank actor |
| metabolism | liver | `CYP3A4` substrate, `CYP3A5` substrate, `CYP3A7` substrate, `UGT1A1` inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate, `CYP3A5` substrate, `UGT1A1` inhibitor | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: FLT3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 06:15 | 0:13 | 3/5/0 | 3/0/0 | 0/0/0 | 6,614/1,651 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 8  ·  extracted 0  ·  needs review 3  ·  rejected 5  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Glatard_2025_PAGE | irrelevant | 1 | 0 | The paper is a methodology poster describing workflow efficiency for a population PK study; it summarizes qualitative findings (no dose adjustments needed) but does not report specific quantitative parameter values (CL, V, t1/2) in the provided text. |
| PGx | Glatard_2025_PAGE | not_relevant | 0 | 0 | The paper describes MIDD workflows for quizartinib using demographic covariates (age, weight, CYP3A inhibitors) and does not analyze genetic variants or pharmacogenomic genotypes. |
| popPK | Kang_2018_ACoP | irrelevant | 2 | 0 | The paper focuses on a concentration-QT relationship analysis and does not report quantitative disposition parameters (CL, V, Q, ka, t1/2 with volume) or a population-PK model for quizartinib. |
| PGx | Kang_2020 | not_relevant | 1 | 0 | The paper reports population PK covariates like race and CYP3A inhibitors but does not report specific gene variants/genotypes affecting quizartinib PK. |
| popPK | Kang_2021 | irrelevant | 1 | 0 | This is a human concentration–QTc analysis, not a disposition study, and no quizartinib PK parameter values are reported here. |
| popPK | Olíva_2026 | irrelevant | 0 | 0 | The paper focuses on patient-reported outcomes and quality of life in a clinical trial, containing no pharmacokinetic parameters or disposition data for quizartinib. |
| PGx | Olíva_2026 | not_relevant | 0 | 0 | The paper evaluates patient-reported outcomes and quality of life, not pharmacokinetic or pharmacodynamic parameters modified by genetic variants. |
| PGx | Vaddady_2024 | not_relevant | 0 | 0 | The paper is a population PK analysis of quizartinib that identifies covariates such as CYP3A inhibitor use, body weight, age, sex, race, and treatment phase, but it does not analyze specific gene variants or genotypes (e.g., CYP3A5*3, SLCO1B1) as covariates affecting PK parameters. |
| popPK | Vaddady_2024_2 | irrelevant | 2 | 1 | The paper reports a concentration-QTcF pharmacodynamic model, not a pharmacokinetic model, and does not provide quantitative PK disposition parameters (CL, V, etc.) for quizartinib. |
| PGx | Vaddady_2024_2 | not_relevant | 0 | 0 | The paper analyzes concentration-QTcF relationships and identifies demographic covariates (age) and electrolytes, but does not report any gene variant, genotype, or pharmacogenomic effect on PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquizartinib%5D&amp;body=Drug%3A%20quizartinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_quizartinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 15:10 UTC</sub>
