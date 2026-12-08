<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;palbociclib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Palbociclib_Courlet2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Courlet_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_palbociclib/Palbociclib_Courlet2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Not simulated \u00b7 stale&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Palbociclib_Royer2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Royer_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_palbociclib/Palbociclib_Royer2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Not simulated \u00b7 stale&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# palbociclib

- **generic name:** palbociclib
- **ATC codes:** `L01EF01`
- **DrugBank:** [DB09073](https://go.drugbank.com/drugs/DB09073) · **PubChem:** [CID 5330286](https://pubchem.ncbi.nlm.nih.gov/compound/5330286)
- **molar mass:** 447.5328 g/mol (C24H29N7O2) — DrugBank
- **groups:** approved, investigational

## About

Palbociclib is a protein kinase inhibitor used to treat hormone-receptor-positive and HER2-negative breast cancer. The medication is administered orally in capsule or tablet forms. It is approved for use in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q15269707](https://www.wikidata.org/wiki/Q15269707), [Wikipedia](https://en.wikipedia.org/wiki/Palbociclib?oldid=1363754282) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| palbociclib | parent | 447.533 | C24H29N7O2 | DrugBank | [5330286](https://pubchem.ncbi.nlm.nih.gov/compound/5330286) | Buijs_2025, Courlet_2022, Marouille_2021, Panetta_2024, Royer_2021 |

## Start here

> **Courlet_2022_nlmixr2lib** — <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--stale">stale</span> Women treated with palbociclib for advanced (metastatic) breast cancer in routine care (OpTAT study, NCT04484064); 70% of ANC records under concomitant fulvestrant., n = 44. [Run it in the simulator](drugs/drug_palbociclib/Palbociclib_Courlet2022_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_palbociclib/Palbociclib_Courlet2022_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Royer_2021 · CL/F</text><circle cx="458.0" cy="30.0" r="4" fill="#78909c"><title>Royer_2021 · CL/F: 58.3 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Courlet_2022 · CL/F</text><circle cx="481.4" cy="46.0" r="4" fill="#78909c"><title>Courlet_2022 · CL/F: 68 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1000</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10000</text><text x="184" y="34.0" font-size="11" text-anchor="end">Royer_2021 · V1/F</text><circle cx="259.5" cy="30.0" r="4" fill="#78909c"><title>Royer_2021 · V1/F: 1580 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Courlet_2022 · V1/F</text><circle cx="342.7" cy="46.0" r="4" fill="#78909c"><title>Courlet_2022 · V1/F: 2730 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>stale — current check: Not simulated</sub> | [Courlet_2022_nlmixr2lib](drugs/drug_palbociclib/Palbociclib_Courlet2022_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 6 | Courlet P et al., Population Pharmacokinetics of Palbocic…, Pharmaceutics (2022) | [10.3390/pharmaceutics14071317](https://doi.org/10.3390/pharmaceutics14071317) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>stale — current check: Needs review</sub><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states prol, transit1, transit2, transit3, ci…</sub> | [↳ nlmixr2lib_anc](drugs/drug_palbociclib/Palbociclib_Courlet2022_nlmixr2lib_anc.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>stale — current check: Not simulated</sub> | [Royer_2021_nlmixr2lib](drugs/drug_palbociclib/Palbociclib_Royer2021_nlmixr2lib.md) | ▶ model + simulator | 1-compartment, oral | 4 | Royer B et al., Population Pharmacokinetics of Palbocic…, Pharmaceuticals (Basel, Swi… (2021) | [10.3390/ph14030181](https://doi.org/10.3390/ph14030181) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ reference](drugs/drug_palbociclib/Palbociclib_Royer2021_reference.md) | — | 1-compartment (no model) | 4 (+1 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: Cl, Vd, Tlag left at base-class defaults</sub> | [Marouille_2021_final_final_population_pk_model_with_covariates](drugs/drug_palbociclib/Palbociclib_Marouille2021_final_final_population_pk_model_wi.md) | held back | 1-compartment, oral | 4 | Marouille AL et al., Pharmacokinetic/Pharmacodynamic Model o…, Pharmaceutics (2021) | [10.3390/pharmaceutics13101708](https://doi.org/10.3390/pharmaceutics13101708) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>stale — current check: Needs review</sub><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states prol, transit1, transit2, transit3, ci…</sub> | [↳ nlmixr2lib](drugs/drug_palbociclib/Palbociclib_Marouille2021_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ final](drugs/drug_palbociclib/Palbociclib_Marouille2021_final.md) | — | 1-compartment (no model) | 1 (+1 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>stale — current check: Needs review</sub><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: units not convertible (time 'h', dosing 'mg/m…</sub> | [Panetta_2024_nlmixr2lib](drugs/drug_palbociclib/Palbociclib_Panetta2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Panetta JC et al., Population Pharmacokinetic and Pharmaco…, Pharmaceutics (2024) | [10.3390/pharmaceutics16121528](https://doi.org/10.3390/pharmaceutics16121528) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>stale — current check: Needs review</sub><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states precursor1, precursor2, precursor3, pr…</sub> | [↳ nlmixr2lib_anc](drugs/drug_palbociclib/Palbociclib_Panetta2024_nlmixr2lib_anc.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>stale — current check: Needs review</sub><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states precursor1, precursor2, precursor3, pr…</sub> | [↳ nlmixr2lib_plt](drugs/drug_palbociclib/Palbociclib_Panetta2024_nlmixr2lib_plt.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q76, Q27 — no SI value to build from</sub> | [↳ reference](drugs/drug_palbociclib/Palbociclib_Panetta2024_reference.md) | — | 1-compartment (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Buijs_2025_reference](drugs/drug_palbociclib/Palbociclib_Buijs2025_reference.md) | — | 2-compartment (no model) | 3 (+1 cov.) | Buijs SM et al., Palbociclib exposure in relation to eff…, ESMO open (2025) | [10.1016/j.esmoop.2025.104290](https://doi.org/10.1016/j.esmoop.2025.104290) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Jian_2022_ANC](drugs/drug_palbociclib/pd_Jian_2022_ANC.md) | absolute neutrophil counts ← palbociclib · delayed effect through transit (transduction) compartments | — | Jian W et al., Starting dose selection of palbociclib…, Cancer chemotherapy and pha… (2022) | [10.1007/s00280-022-04484-6](https://doi.org/10.1007/s00280-022-04484-6) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Polisety_2022_MASTL](drugs/drug_palbociclib/pd_Polisety_2022_MASTL.md) | MASTL kinase activity ← Palbociclib · direct sigmoid Emax (Hill) effect | — | Polisety A et al., Therapeutic natural compounds Enzastaur…, Medical oncology (Northwood… (2022) | [10.1007/s12032-022-01701-3](https://doi.org/10.1007/s12032-022-01701-3) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Polisety_2022_MCF_7_cell_viability](drugs/drug_palbociclib/pd_Polisety_2022_MCF_7_cell_viability.md) | MCF-7 cell viability ← Palbociclib · direct sigmoid Emax (Hill) effect | — | Polisety A et al., Therapeutic natural compounds Enzastaur…, Medical oncology (Northwood… (2022) | [10.1007/s12032-022-01701-3](https://doi.org/10.1007/s12032-022-01701-3) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Sun_2015_ACoP_ANC](drugs/drug_palbociclib/pd_Sun_2015_ACoP_ANC.md) | absolute neutrophil count ← palbociclib · disease-progression model | — | Wan Sun et al., Population Pharmacokinetic-Pharmacodyna… (2015) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Sun_2017_ANC](drugs/drug_palbociclib/pd_Sun_2017_ANC.md) | absolute neutrophil count (ANC) ← palbociclib · inhibition effect | — | Sun W et al., Characterization of Neutropenia in Adva…, Journal of clinical pharmac… (2017) | [10.1002/jcph.902](https://doi.org/10.1002/jcph.902) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Marouille_2021_ANC](drugs/drug_palbociclib/pd_Marouille_2021_ANC.md) | absolute neutrophil count ← palbociclib · indirect response — drug inhibits the production of absolute neutrophil count | — | Marouille AL et al., Pharmacokinetic/Pharmacodynamic Model o…, Pharmaceutics (2021) | [10.3390/pharmaceutics13101708](https://doi.org/10.3390/pharmaceutics13101708) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Passot_2019_PAGE_ANC](drugs/drug_palbociclib/pd_Passot_2019_PAGE_ANC.md) | Absolute neutrophil count ← palbociclib · indirect response — drug inhibits the production of Absolute neutrophil count | — | Christophe Passot et al., A kinetic-pharmacodynamic model of palb…, PAGE (2019) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Yu_2022_Ki67](drugs/drug_palbociclib/pd_Yu_2022_Ki67.md) | Ki67 ← palbociclib · indirect response — drug inhibits the production of Ki67 | model (no simulator) | Yu Y et al., Pharmacodynamic Modeling of CDK4/6 Inhi…, Journal of clinical pharmac… (2022) | [10.1002/jcph.1971](https://doi.org/10.1002/jcph.1971) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Yu_2022_TK1](drugs/drug_palbociclib/pd_Yu_2022_TK1.md) | thymidine kinase 1 ← palbociclib · indirect response — drug inhibits the production of thymidine kinase 1 | model (no simulator) | Yu Y et al., Pharmacodynamic Modeling of CDK4/6 Inhi…, Journal of clinical pharmac… (2022) | [10.1002/jcph.1971](https://doi.org/10.1002/jcph.1971) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Yu_2022_pRb](drugs/drug_palbociclib/pd_Yu_2022_pRb.md) | phosphor-retinoblastoma protein ← palbociclib · indirect response — drug inhibits the production of phosphor-retinoblastoma protein | model (no simulator) | Yu Y et al., Pharmacodynamic Modeling of CDK4/6 Inhi…, Journal of clinical pharmac… (2022) | [10.1002/jcph.1971](https://doi.org/10.1002/jcph.1971) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Zheng_2021_PFS](drugs/drug_palbociclib/pd_Zheng_2021_PFS.md) | progression-free survival ← palbociclib · time-to-event model | — | Zheng J et al., Impact of Dose Reduction on Efficacy: I…, Targeted oncology (2021) | [10.1007/s11523-020-00771-5](https://doi.org/10.1007/s11523-020-00771-5) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=palbociclib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | blood | `ALB` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `CYP3A4` inhibitor/substrate, `SLC22A1` inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |

<sub>Actors without a tissue in the table: CDK4 (inhibitor), CDK6 (inhibitor), SULT2A1 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:30 | 0:12 | 9/3/0 | 11/0/0 | 0/0/0 | 6,791/1,375 | einfracz / qwen3.8-27b | 10 | 0/10 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 21 matched, 17 returned
- **screened:** 6  ·  **relevant:** 6
- **records:** 12  ·  extracted 2  ·  needs review 7  ·  rejected 3  ·  stale 7
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sun_2015_ACoP.pdf` | Wan Sun et al., Population Pharmacokinetic-Pharmacodyna… (2015) | popPK | 10 |  |  | The paper describes a population PK-PD model for palbociclib, but the extracted evidence contains only a qualitative description of the model and PD results (neutropenia) without listing specific numeric PK parameter estimates (e.g., CL, V, ka) in the text. |

<sub>queue written 2026-12-07 22:30 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Fu_2022 | irrelevant | 0 | 0 | This is an in-vitro transporter study and reports no quantitative palbociclib disposition parameters. |
| popPK | Hu_2025 | irrelevant | 2 | 1 | Human bioequivalence data report exposure metrics and half-life, but no qualifying disposition parameters or PK model. |
| popPK | Jian_2022 | irrelevant | 2 | 2 | The paper reports a K-PD model for neutropenia (effect) and does not report pharmacokinetic parameters (CL, V, Q, ka, t1/2) for palbociclib. |
| PGx | Jian_2022 | not_relevant | 0 | 0 | The paper reports a population K-PD model for palbociclib in Chinese patients based on ethnicity and baseline ANC, but does not analyze specific gene variants, genotypes, or pharmacogenomic phenotypes. |
| popPK | Polisety_2022 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on MASTL kinase inhibition and cell cycle effects in MCF-7 cells, reporting no pharmacokinetic parameters (CL, V, ka, t1/2). |
| PGx | Polisety_2022 | not_relevant | 0 | 0 | The study evaluates the in vitro mechanism of action (MASTL inhibition) of palbociclib in cancer cells but does not investigate the effect of genetic variants on its pharmacokinetics or pharmacodynamics. |
| popPK | Roncato_2022 | irrelevant | 2 | 1 | Human palbociclib concentrations are reported, but no quantitative disposition parameters or PK model values are provided. |
| popPK | Ruiz-Garcia_2017 | irrelevant | 3 | 0 | The study reports non-compartmental PK metrics (AUC, Cmax, Tmax) rather than specific disposition parameters like clearance, volume of distribution, or half-life. |
| PGx | Ruiz-Garcia_2017 | not_relevant | 0 | 0 | The paper investigates the effect of food intake on pharmacokinetics, not the effect of a genetic variant or genotype. |
| popPK | Sun_2015_ACoP | relevant | 10 | 2 | The paper describes a population PK-PD model for palbociclib, but the extracted evidence contains only a qualitative description of the model and PD results (neutropenia) without listing specific numeric PK parameter estimates (e.g., CL, V, ka) in the text. |
| popPK | Sun_2017 | irrelevant | 2 | 0 | The paper describes a PK-PD model for neutropenia (PD) rather than reporting quantitative PK disposition parameters (CL, V, ka) for palbociclib in the provided evidence. |
| PGx | Sun_2017 | not_relevant | 0 | 0 | The paper reports a population PK-PD model for neutropenia but identifies no gene variants or genotypes as covariates influencing PK or PD parameters. |
| popPK | Yu_2022 | irrelevant | 3 | 0 | The paper is a pharmacodynamic (PD) modeling study that does not report quantitative disposition parameters (CL, V, etc.) for palbociclib in the provided text. |
| PGx | Yu_2022 | not_relevant | 0 | 0 | The paper reports PK/PD modeling of biomarkers in a patient population but does not investigate the effect of gene variants or genotypes (pharmacogenomics). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpalbociclib%5D&amp;body=Drug%3A%20palbociclib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_palbociclib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 04:09 UTC</sub>
