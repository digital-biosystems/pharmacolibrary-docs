<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;tenofovir disoproxil&quot;}]"></div>

# tenofovir disoproxil

- **generic name:** tenofovir disoproxil
- **ATC codes:** `J05AF07`, `J05AR03`, `J05AR06`, `J05AR08`, `J05AR11`, `J05AR12`, `J05AR24`, `J05AR27`
- **DrugBank:** [DB00300](https://go.drugbank.com/drugs/DB00300) · **PubChem:** [CID 5481350](https://pubchem.ncbi.nlm.nih.gov/compound/5481350)
- **molar mass:** 519.448 g/mol (C19H30N5O10P) — DrugBank
- **groups:** approved, investigational

## About

Tenofovir disoproxil is a nucleoside reverse transcriptase inhibitor used to treat HIV and chronic hepatitis B. It is administered orally. It is approved and available in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27132753](https://www.wikidata.org/wiki/Q27132753), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| tenofovir disoproxil | parent | 519.448 | C19H30N5O10P | DrugBank | [5481350](https://pubchem.ncbi.nlm.nih.gov/compound/5481350) | Dumond_2017, Madrasi_2014 |
| tenofovir disoproxil fumarate (tenofovir_disoproxil) | parent | 519.448 | C19H30N5O10P | DrugBank | [5481350](https://pubchem.ncbi.nlm.nih.gov/compound/5481350) | Bouazza_2011, Mugwanya_2025, Rungtivasuwan_2017, Scott_2023 |
| tenofovir | metabolite | 288.1 | — | the paper | — | Burns_2015, Rungtivasuwan_2017 |
| tenofovir (TFV) | metabolite | 287.216 | C9H14N5O4P | PubChem | [464205](https://pubchem.ncbi.nlm.nih.gov/compound/464205) | Scott_2023 |
| tenofovir-diphosphate | metabolite | — (mass units only) | — | — | — | — |
| tenofovir_diphosphate (tenofovir diphosphate) | metabolite | 447.174 | C9H16N5O10P3 | PubChem | [5481180](https://pubchem.ncbi.nlm.nih.gov/compound/5481180) | Burns_2015, Mugwanya_2025 |
| tenofovir_disoproxil_fumarate | metabolite | 635.52 | C23H34N5O14P | PubChem | [6398764](https://pubchem.ncbi.nlm.nih.gov/compound/6398764) | Burns_2015 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states pbmc_tfvdp</sub> | [Dumond_2017_nlmixr2lib](drugs/drug_tenofovir_disoproxil/TenofovirDisoproxil_Dumond2017_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Dumond (2017) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states pbmc, pbmc_tfvmp, pbmc_tfvdp</sub> | [Madrasi_2014_nlmixr2lib_qsp](drugs/drug_tenofovir_disoproxil/TenofovirDisoproxil_Madrasi2014_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 | Madrasi (2014) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Mugwanya_2025_reference](drugs/drug_tenofovir_disoproxil/TenofovirDisoproxil_Mugwanya2025_reference.md) | — | 1-compartment (no model) | 1 | Mugwanya KK et al., Adherence thresholds for emtricitabine-…, PLoS medicine (2025) | [10.1371/journal.pmed.1004732](https://doi.org/10.1371/journal.pmed.1004732) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Bouazza_2011_reference](drugs/drug_tenofovir_disoproxil/TenofovirDisoproxil_Bouazza2011_reference.md) | — | 1-compartment (no model) | 4 | Bouazza N et al., Population pharmacokinetics of tenofovi…, Journal of acquired immune… (2011) | [10.1097/QAI.0b013e3182302ea8](https://doi.org/10.1097/QAI.0b013e3182302ea8) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Burns_2015_base](drugs/drug_tenofovir_disoproxil/TenofovirDisoproxil_Burns2015_base.md) | — | general linear (no model) | 8 | Burns RN et al., Population pharmacokinetics of tenofovi…, Journal of clinical pharmac… (2015) | [10.1002/jcph.461](https://doi.org/10.1002/jcph.461) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ final](drugs/drug_tenofovir_disoproxil/TenofovirDisoproxil_Burns2015_final.md) | — | general linear (no model) | 8 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Jayachandran_2021_reference](drugs/drug_tenofovir_disoproxil/TenofovirDisoproxil_Jayachandran2021_reference.md) | — | general linear (no model) | 0 | Jayachandran P et al., A Mechanistic In Vivo/Ex Vivo Pharmacok…, CPT: pharmacometrics & syst… (2021) | [10.1002/psp4.12583](https://doi.org/10.1002/psp4.12583) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Rungtivasuwan_2017_reference](drugs/drug_tenofovir_disoproxil/TenofovirDisoproxil_Rungtivasuwan2017_reference.md) | — | 1-compartment (no model) | 1 | Rungtivasuwan K et al., Pharmacogenetics-based population pharm…, Pharmacogenomics (2017) | [10.2217/pgs-2017-0128](https://doi.org/10.2217/pgs-2017-0128) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Scott_2023_reference](drugs/drug_tenofovir_disoproxil/TenofovirDisoproxil_Scott2023_reference.md) | — | general linear (no model) | 5 | Scott RK et al., Clinical trial simulation to evaluate t…, Frontiers in reproductive h… (2023) | [10.3389/frph.2023.1224580](https://doi.org/10.3389/frph.2023.1224580) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Nicol_2015_explants_2](drugs/drug_tenofovir_disoproxil/pd_Nicol_2015_explants_2.md) | HIV-1 viral replication (vaginal tissue explants) ← tenofovir diphosphate · direct Emax (saturable) effect | — | Nicol MR et al., Models for predicting effective HIV che…, Journal of acquired immune… (2015) | [10.1097/QAI.0000000000000472](https://doi.org/10.1097/QAI.0000000000000472) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Duwal_2015_PAGE_HIV_1](drugs/drug_tenofovir_disoproxil/pd_Duwal_2015_PAGE_HIV_1.md) | HIV-1 viral load ← tenofovir disoproxil fumarate · direct Emax (saturable) effect | — | Sulav Duwal et al., Systematic in silico analysis of the ef…, PAGE (2015) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Jayachandran_2021_p24](drugs/drug_tenofovir_disoproxil/pd_Jayachandran_2021_p24.md) | cumulative p24 antigen expression (ex vivo HIV-1 infection of rectal explants) ← tenofovir-diphosphate (TFVdp) in rectal mononuclear cells (MMCs) · direct linear effect | — | Jayachandran P et al., A Mechanistic In Vivo/Ex Vivo Pharmacok…, CPT: pharmacometrics & syst… (2021) | [10.1002/psp4.12583](https://doi.org/10.1002/psp4.12583) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Nicol_2015_TZM_bl](drugs/drug_tenofovir_disoproxil/pd_Nicol_2015_TZM_bl.md) | HIV-1 viral replication (TZM-bl cells) ← TFV · direct Emax (saturable) effect | — | Nicol MR et al., Models for predicting effective HIV che…, Journal of acquired immune… (2015) | [10.1097/QAI.0000000000000472](https://doi.org/10.1097/QAI.0000000000000472) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Nicol_2015_explants](drugs/drug_tenofovir_disoproxil/pd_Nicol_2015_explants.md) | HIV-1 viral replication (vaginal tissue explants) ← TFV · direct Emax (saturable) effect | — | Nicol MR et al., Models for predicting effective HIV che…, Journal of acquired immune… (2015) | [10.1097/QAI.0000000000000472](https://doi.org/10.1097/QAI.0000000000000472) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=tenofovir_disoproxil).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCC2` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate | DrugBank actor |
| excretion | kidney | `ABCB1` inhibitor/substrate, `ABCC2` substrate, `ABCC4` substrate, `SLC22A6` substrate, `SLC22A8` substrate | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCC2` substrate, `ABCC4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ABCC10 (substrate), AK2 (substrate), AK4 (substrate), CKB (inducer), CKB (substrate), NME1 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 03:48 | 0:01 | 3/6/0 | 5/0/0 | 0/0/0 | 1,330/79 | einfracz / qwen3.8-27b | 6 | 0/6 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 119 matched, 20 returned
- **screened:** 6  ·  **relevant:** 5
- **records:** 9  ·  extracted 0  ·  needs review 3  ·  rejected 6  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Greene_2017_ACoP.pdf` | Stephen A. Greene et al., Population Pharmacokinetics of Tenofovi… (2017) | popPK | 9 |  |  | The paper describes a population PK model for tenofovir (metabolite of tenofovir disoproxil) but the specific numeric parameter values are contained in Figure 1, which is not included in the evidence. |

<sub>queue written 2026-12-08 03:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aouri_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rilpivirine, with tenofovir disoproxil mentioned only as a concomitant medication, and no PK parameters for tenofovir are reported. |
| PGx | Aouri_2017 | not_relevant | 0 | 0 | The study analyzes the pharmacokinetics of Rilpivirine, not tenofovir disoproxil, and explicitly states that genetic covariates did not influence the PK of the studied drug. |
| popPK | Barceló_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for elvitegravir and cobicistat, not tenofovir disoproxil, which is only mentioned as part of the co-formulated regimen. |
| PGx | Barceló_2016 | not_relevant | 0 | 0 | The paper reports the population pharmacokinetic analysis of elvitegravir and cobicistat, not tenofovir disoproxil fumarate, and does not report any pharmacogenomic effects. |
| popPK | Bierhoff_2019 | irrelevant | 2 | 1 | This is a systematic review that discusses trends (decreased AUC/Cmax) and compares against thresholds, but does not report original quantitative compartmental PK parameter values (CL, V, ka, etc.) for tenofovir_disoproxil. |
| PGx | Bierhoff_2019 | not_relevant | 0 | 0 | The paper investigates pharmacokinetics of tenofovir in pregnancy and lactation, but does not report any effects of gene variants or genotypes. |
| PGx | Bouazza_2011 | not_relevant | 0 | 0 | The study investigates the effect of covariates like body weight and drug-drug interactions, but does not report on pharmacogenomic factors (gene variants or genotypes). |
| PGx | Burns_2015 | not_relevant | 0 | 0 | The paper describes population pharmacokinetics using clinical covariates (weight, race) but does not analyze gene variants or genotypes. |
| popPK | Collins_2016_ACoP | irrelevant | 6 | 0 | The paper uses a reference four-compartment model to simulate tissue data for a methodology comparison and does not report the specific numeric PK parameters (CL, V, Q, ka) for tenofovir disoproxil in the provided text. |
| popPK | DeSousaMendes_2015_PAGE | irrelevant | 0 | 0 | The study uses tenofovir disoproxil fumarate (TDF) as a validation case for a physiological model but does not report primary population PK parameters (CL, V, etc.) for TDF itself in a dedicated PK study. |
| popPK | Duwal_2012_PAGE | irrelevant | 4 | 0 | The paper describes a PK-PD model for TDF but the provided evidence is an abstract that reports no quantitative PK parameter values (CL, V, etc.), which likely reside in the full model or supplementary data. |
| popPK | Duwal_2015_PAGE | irrelevant | 4 | 1 | The paper describes an in silico PK-PD modeling study and does not contain specific numeric disposition parameters for tenofovir disoproxil fumarate within the provided text. |
| popPK | Garrett_2018 | relevant | 9 | 2 | The paper describes a population PK model for TDF, but specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| PGx | Garrett_2018 | not_relevant | 0 | 0 | The paper reports pharmacokinetic/pharmacodynamic modeling for TDF/TAF but does not report any pharmacogenomic effects or gene variant impacts on these parameters. |
| popPK | Greene_2017_ACoP | relevant | 9 | 1 | The paper describes a population PK model for tenofovir (metabolite of tenofovir disoproxil) but the specific numeric parameter values are contained in Figure 1, which is not included in the evidence. |
| popPK | Ibrahim_2020 | irrelevant | 0 | 0 | The study reports estimated glomerular filtration rate (eGFR) slopes as a renal safety endpoint, not pharmacokinetic disposition parameters (CL, V, ka) for tenofovir disoproxil. |
| PGx | Ibrahim_2020 | not_relevant | 0 | 0 | The paper reports clinical outcomes (eGFR slopes) regarding TDF vs TAF switching but does not mention any gene variants or genotypes, thus it is not pharmacogenomic. |
| popPK | Ibrahim_2021 | irrelevant | 5 | 2 | The study models the metabolite TFV-DP using a one-compartment model, but specific numeric PK parameter values (CL, V) are not provided in the text, only benchmark concentrations. |
| PGx | Ibrahim_2021 | not_relevant | 0 | 0 | The paper investigates the impact of demographic and clinical covariates (weight, platelet count) on TFV-DP pharmacokinetics, but does not report any pharmacogenomic effects (gene variants/genotypes) on the drug's PK or PD parameters. |
| popPK | Li_2022 | irrelevant | 1 | 2 | The paper is a review of approved HIV RT inhibitors that primarily discusses tenofovir alafenamide (TAF) and tenofovir disoproxil fumarate (TDF) as comparators, focusing on clinical efficacy and qualitative pharmacology, without presenting a compartmental or population-PK model (CL, V, Q) for the subject drug tenofovir_disoproxil. |
| PGx | Li_2022 | not_relevant | 0 | 0 | The paper is a review of HIV reverse transcriptase inhibitors' discovery, pharmacology, and clinical efficacy; it does not report pharmacogenomic effects on PK or PD parameters for tenofovir disoproxil. |
| popPK | Nicol_2015 | irrelevant | 0 | 0 | The paper focuses on antiviral efficacy modeling (Emax) and protection from HIV infection rather than reporting quantitative pharmacokinetic parameters (CL, V, etc.) for tenofovir disoproxil. |
| PGx | Nicol_2015 | not_relevant | 0 | 0 | The paper investigates pharmacodynamic efficacy of tenofovir disoproxil fumarate in different tissue models and a clinical challenge study but does not report any pharmacogenomic associations or genotype-based effects on PK or PD parameters. |
| popPK | Néant_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of rilpivirine, not the pharmacokinetic disposition parameters of tenofovir disoproxil. |
| PGx | Néant_2019 | not_relevant | 0 | 0 | The paper reports a pharmacodynamic model for rilpivirine and does not report any pharmacogenomic effects on the PK or PD parameters of tenofovir disoproxil. |
| popPK | Rungtivasuwan_2017 | relevant | 10 | 2 | The paper describes a population PK model for tenofovir in humans, but the specific numeric parameter values (like mean CL/F) are not provided in the extracted evidence, only relative changes. |
| popPK | Souza-Silva_2023 | irrelevant | 0 | 0 | The study evaluates toxicological effects on a mollusk and does not report pharmacokinetic parameters (CL, V, etc.) for the drug. |
| PGx | Souza-Silva_2023 | not_relevant | 0 | 0 | The study evaluates toxicological effects of tenofovir disoproxil fumarate on a mollusk and does not involve human pharmacogenomics or PK/PD parameters. |
| popPK | Uglietti_2012 | irrelevant | 2 | 0 | This is a review article discussing PK/PD features of emtricitabine/tenofovir disoproxil fumarate but does not provide specific quantitative parameter values (CL, V, etc.) in the provided evidence. |
| PGx | Uglietti_2012 | not_relevant | 0 | 0 | The paper is a review of PK/PD and toxicity of FTC/TDF and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Wahl_2017 | irrelevant | 3 | 3 | PK-PD study of TDF in mice reports concentrations and dose proportionality, but no disposition parameters (CL, V, half-life, compartmental model); detailed values are in supplementary tables not provided. |
| popPK | Yee_2019 | irrelevant | 0 | 0 | The study is a population pharmacokinetic analysis for the drug doravirine, with tenofovir disoproxil fumarate serving only as a co-administered agent in a fixed-dose combination, not as the subject of the PK modeling. |
| PGx | Yee_2019 | not_relevant | 0 | 0 | The paper reports population pharmacokinetics and exposure-response analysis for doravirine, not tenofovir disoproxil, and does not investigate any pharmacogenomic effects (gene variants/genotypes). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btenofovir_disoproxil%5D&amp;body=Drug%3A%20tenofovir_disoproxil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tenofovir_disoproxil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 05:53 UTC</sub>
