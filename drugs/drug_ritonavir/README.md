<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;ritonavir&quot;}]"></div>

# ritonavir

- **generic name:** ritonavir
- **ATC codes:** `J05AE03`, `J05AE30`, `J05AP52`, `J05AP53`, `J05AR10`, `J05AR23`, `J05AR26`
- **DrugBank:** [DB00503](https://go.drugbank.com/drugs/DB00503) · **PubChem:** [CID 392622](https://pubchem.ncbi.nlm.nih.gov/compound/392622)
- **molar mass:** 720.944 g/mol (C37H48N6O5S2) — DrugBank
- **groups:** approved, investigational

## About

It is given by mouth in forms such as tablets and capsules. It is a widely used medication that is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q422618](https://www.wikidata.org/wiki/Q422618), [Wikipedia](https://en.wikipedia.org/wiki/Ritonavir?oldid=1385831749) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ritonavir | parent | 720.944 | C37H48N6O5S2 | DrugBank | [392622](https://pubchem.ncbi.nlm.nih.gov/compound/392622) | Kengo_2025 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Kengo_2025_reference](drugs/drug_ritonavir/Ritonavir_Kengo2025_reference.md) | — | 1-compartment (no model) | 1 | Kengo A et al., Model-based evaluation of the interacti…, British journal of clinical… (2025) | [10.1002/bcp.70195](https://doi.org/10.1002/bcp.70195) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Agyeman_2026_Viral_load](drugs/drug_ritonavir/pd_Agyeman_2026_Viral_load.md) | Viral load (SARS-CoV-2) ← lopinavir-ritonavir · direct linear effect | — | Agyeman AA et al., Population pharmacokinetic/pharmacodyna…, British journal of clinical… (2026) | [10.1002/bcp.70507](https://doi.org/10.1002/bcp.70507) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 03:13 | 0:00 | 1/0/0 | 0/1/0 | 0/0/0 | 2,191/78 | einfracz / qwen3.8-27b | 10 | 1/9 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 302 matched, 20 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sawe_2025_PAGE.pdf` | Sharon Sawe et al., Population pharmacokinetic modelling as…, PAGE (2025) | popPK | 8 |  |  | The paper reports on a population PK study for ritonavir (as a booster) but does not provide the specific numeric parameter values (CL, V, etc.) in the text, referring instead to a previously developed model. |

<sub>queue written 2026-12-07 03:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agyeman_2026 | irrelevant | 0 | 0 | This is a population PK study of favipiravir; ritonavir (lopinavir-ritonavir) is only a co-administered interaction covariate, with no ritonavir disposition parameters reported. |
| popPK | Alvarez_2021 | irrelevant | 1 | 0 | The study reports population pharmacokinetic parameters for lopinavir, with ritonavir included only as a booster covariate and not modeled as the subject drug. |
| PGx | Alvarez_2021 | not_relevant | 0 | 0 | The study analyzes population pharmacokinetics of lopinavir boosted by ritonavir but explicitly excludes genetic variants as covariates, focusing instead on clinical variables like weight, age, and ritonavir trough concentrations. |
| popPK | Barrett_2002 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of efavirenz, with ritonavir mentioned only as a co-administered drug influencing efavirenz clearance. |
| PGx | Barrett_2002 | not_relevant | 0 | 0 | The study focuses on the population pharmacokinetics of efavirenz, not ritonavir, and does not analyze genetic variants or pharmacogenomic effects on ritonavir parameters. |
| popPK | Boffito_2008 | irrelevant | 1 | 0 | The study focuses on darunavir pharmacokinetics and efficacy with ritonavir acting only as a pharmacokinetic booster, and no quantitative disposition parameters for ritonavir are provided. |
| PGx | Boffito_2008 | not_relevant | 0 | 0 | The paper describes the pharmacokinetics and efficacy of the drug darunavir/ritonavir but does not report how a specific gene variant (pharmacogenomic effect) alters its PK or PD parameters. |
| popPK | Calderin_2025 | irrelevant | 0 | 0 | This is a population-PK study of dexamethasone; ritonavir appears only as a co-administered CYP3A4 inhibitor affecting dexamethasone clearance, with no ritonavir PK parameters reported. |
| popPK | Calderin_2026 | irrelevant | 0 | 0 | This is a population-PK study of dexamethasone; ritonavir appears only as a co-administered CYP3A4 inhibitor covariate, with no ritonavir PK parameters reported. |
| popPK | Chandasana_2024 | irrelevant | 1 | 0 | The study reports PK parameters for dolutegravir, not ritonavir. |
| PGx | Chandasana_2024 | not_relevant | 0 | 0 | The paper analyzes dolutegravir (DTG) pharmacokinetics and does not report pharmacogenomic effects on ritonavir. |
| popPK | Dresser_2000 | irrelevant | 0 | 0 | This is a review article on the mechanisms of CYP3A4 inhibition where ritonavir is mentioned only as a general inhibitor/comparator, with no quantitative pharmacokinetic parameters reported for it. |
| PGx | Dresser_2000 | not_relevant | 0 | 0 | The paper describes general pharmacokinetic interactions caused by CYP3A4 inhibition, but it does not report specific pharmacogenomic effects (gene variants/genotypes) on PK/PD parameters for ritonavir. |
| popPK | Joshi_2021 | irrelevant | 0 | 0 | The paper is a review of favipiravir for COVID-19; ritonavir is mentioned only as a comparator agent (in LPV/RTV) and no pharmacokinetic parameters for ritonavir are reported. |
| PGx | Joshi_2021 | not_relevant | 0 | 0 | The paper focuses on the use of favipiravir for COVID-19 and does not report pharmacogenomic effects on the PK/PD of ritonavir. |
| popPK | Kile_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of atazanavir, with ritonavir serving only as a context for boosting effects rather than being the subject of PK parameter estimation. |
| PGx | Kile_2012 | not_relevant | 1 | 0 | The study reports pharmacogenomic effects on the pharmacokinetics of atazanavir (CYP3A5, ABCB1, PXR), not on ritonavir. |
| popPK | King_2004 | irrelevant | 0 | 0 | The text is a review describing ritonavir's role as a pharmacokinetic enhancer for other protease inhibitors (e.g., saquinavir, lopinavir), not a primary study reporting quantitative PK parameters for ritonavir itself. |
| PGx | King_2004 | not_relevant | 0 | 0 | The text describes pharmacokinetic drug-drug interactions (pharmacokinetic enhancement by ritonavir as a CYP inhibitor) but does not report any genetic or pharmacogenomic effect (gene variant/genotype) on ritonavir PK/PD. |
| popPK | Qazi_2002 | irrelevant | 0 | 0 | The text is a narrative introduction to a study on lopinavir/ritonavir that discusses pharmacokinetic concepts but provides no quantitative PK parameters for ritonavir itself. |
| PGx | Qazi_2002 | not_relevant | 1 | 0 | The text describes the general pharmacokinetic boosting effect of ritonavir on lopinavir (CYP3A4 inhibition) and clinical utility, but contains no specific data or discussion on how genetic variants influence these parameters. |
| popPK | Salinger_2019 | irrelevant | 0 | 0 | This is a population-PK model of pretomanid; ritonavir appears only as part of co-administered lopinavir/ritonavir affecting pretomanid exposure, with no ritonavir PK parameters reported. |
| popPK | Sawe_2025_PAGE | relevant | 8 | 0 | The paper reports on a population PK study for ritonavir (as a booster) but does not provide the specific numeric parameter values (CL, V, etc.) in the text, referring instead to a previously developed model. |
| popPK | Shinha_2020 | irrelevant | 0 | 0 | Ritonavir is only a CYP3A4 inhibitor co-administered in an in vitro organ-on-a-chip study of CPT-11/SN-38; no ritonavir PK parameters are reported. |
| popPK | Tikiso_2022 | irrelevant | 0 | 0 | This is a population PK study of ethambutol in children; ritonavir (with lopinavir) is only a co-administered covariate affecting ethambutol bioavailability, with no ritonavir PK parameters reported. |
| popPK | Vargas_2020 | irrelevant | 0 | 0 | This is a systematic review of antiviral efficacy and clinical outcomes for lopinavir/ritonavir, not a pharmacokinetic study reporting quantitative disposition parameters. |
| PGx | Vargas_2020 | not_relevant | 0 | 0 | The paper is a systematic review of clinical efficacy and usage of lopinavir/ritonavir for respiratory viruses and contains no data on genetic variants affecting PK or PD parameters. |
| popPK | Zeitlinger_2020 | irrelevant | 2 | 1 | This is a narrative review of antivirals for COVID-19; ritonavir appears only as a booster/comparator in LPV/r with no ritonavir disposition parameters (CL, V, Q, ka, half-life) reported, and no population-PK model. |
| popPK | Zeng_2024 | irrelevant | 2 | 1 | The study reports pharmacokinetic parameters for nirmatrelvir (the subject drug), not ritonavir, which is only mentioned as a co-administered pharmacokinetic enhancer. |
| PGx | Zeng_2024 | not_relevant | 0 | 0 | The paper analyzes the population pharmacokinetics of nirmatrelvir in Chinese patients but does not report any association between genetic variants, genotypes, or phenotypes and PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Britonavir%5D&amp;body=Drug%3A%20ritonavir%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ritonavir%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 17:02 UTC</sub>
