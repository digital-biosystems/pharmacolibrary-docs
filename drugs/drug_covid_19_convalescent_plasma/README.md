<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;COVID-19 convalescent plasma&quot;}]"></div>

# COVID-19 convalescent plasma

- **generic name:** COVID-19 convalescent plasma
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15692](https://go.drugbank.com/drugs/DB15692) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Joyner_2020_M30](drugs/drug_covid_19_convalescent_plasma/pd_Joyner_2020_M30.md) | 30-day mortality biomarker turnover ← anti-SARS-CoV-2 IgG | — | Joyner MJ et al., Effect of Convalescent Plasma on Mortal…, medRxiv : the preprint serv… (2020) | [10.1101/2020.08.12.20169359](https://doi.org/10.1101/2020.08.12.20169359) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Joyner_2020_M7](drugs/drug_covid_19_convalescent_plasma/pd_Joyner_2020_M7.md) | 7-day mortality biomarker turnover ← anti-SARS-CoV-2 IgG | — | Joyner MJ et al., Effect of Convalescent Plasma on Mortal…, medRxiv : the preprint serv… (2020) | [10.1101/2020.08.12.20169359](https://doi.org/10.1101/2020.08.12.20169359) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Park_2024_Log_odds_of_ventilation_or_death_on_day_14_post_treatment](drugs/drug_covid_19_convalescent_plasma/pd_Park_2024_Log_odds_of_ventilation_or_death_on_day_14_post_tr.md) | Log odds of ventilation or death on day 14 post-treatment ← CCP SARS-CoV-2 IgG · direct linear effect | — | Park H et al., Association between COVID-19 convalesce…, BMC infectious diseases (2024) | [10.1186/s12879-024-09529-0](https://doi.org/10.1186/s12879-024-09529-0) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Bartelt_2022_hospital_discharge](drugs/drug_covid_19_convalescent_plasma/pd_Bartelt_2022_hospital_discharge.md) | hospital discharge biomarker turnover ← covid_19_convalescent_plasma | — | Bartelt LA et al., Outcomes of Convalescent Plasma with De…, mBio (2022) | [10.1128/mbio.01751-22](https://doi.org/10.1128/mbio.01751-22) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 00:46 | 12:39 | 0/0/0 | 4/0/0 | 0/0/0 | 415,389/48,219 | einfracz / qwen3.8-27b | 14 | 5/9 | 14/0 | 0 |

## Coverage

- **PubMed hits:** 70 matched, 65 returned
- **screened:** 12  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Terada_2021.pdf` | Terada M et al., How we secured a COVID-19 convalescent…, Transfusion (2021) | pd | 4 | [10.1111/trf.16541](https://doi.org/10.1111/trf.16541) | [34096059](https://www.ncbi.nlm.nih.gov/pubmed/34096059) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 00:45 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Balcells_2021 | irrelevant | 0 | 0 | The study is a clinical efficacy trial evaluating patient outcomes and viral clearance rates, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.). |
| popPK | Bartelt_2022 | irrelevant | 0 | 0 | The paper is a clinical outcomes study evaluating the efficacy and safety of convalescent plasma, reporting no pharmacokinetic parameters (e.g., clearance, volume, half-life). |
| popPK | Bonetti_2021 | irrelevant | 0 | 0 | The study measures antibody titers (immunological markers) rather than pharmacokinetic parameters (CL, V, t1/2) for the plasma. |
| popPK | Carter_2021 | irrelevant | 0 | 0 | The paper focuses on donor selection criteria (antibody/PCR testing) for convalescent plasma, not on pharmacokinetic parameters or disposition modeling. |
| popPK | Casarola_2021 | irrelevant | 0 | 0 | The paper is a clinical case report focusing on the therapeutic efficacy of convalescent plasma, and it does not report any quantitative pharmacokinetic parameters (such as clearance, volume, or half-life). |
| popPK | Devarasetti_2021 | irrelevant | 0 | 0 | The paper is a review of clinical efficacy and immunological mechanisms of convalescent plasma, containing no quantitative pharmacokinetic parameters or models. |
| popPK | Focosi_2021 | irrelevant | 0 | 0 | The paper is a review discussing pharmacodynamic aspects (affinity, concentration, neutralization) of convalescent plasma, not a study reporting quantitative pharmacokinetic parameters (CL, V, t1/2) for the plasma itself. |
| popPK | Focosi_2021_2 | irrelevant | 0 | 0 | The paper is a systematic review focusing on viral immune escape and mutation variants, not on the pharmacokinetic parameters of convalescent plasma. |
| PGx | Focosi_2021_2 | not_relevant | 0 | 0 | The paper discusses viral immune escape mutations caused by antibody treatments, not human pharmacogenomic effects on the PK or PD of convalescent plasma. |
| PGx | Focosi_2022 | not_relevant | 0 | 0 | The paper is a critical analysis of the monoclonal antibody cocktail Evusheld, discussing its efficacy against viral variants, not pharmacogenomic effects on the PK/PD of convalescent plasma. |
| popPK | Focosi_2026 | irrelevant | 0 | 0 | The paper is a systematic review and meta-analysis focused on clinical efficacy (viral clearance) rather than pharmacokinetic disposition parameters for the plasma itself. |
| PGx | Focosi_2026 | not_relevant | 0 | 0 | The paper investigates the clinical efficacy of convalescent plasma treatment and does not report any pharmacogenomic analysis or genetic variants influencing PK/PD parameters. |
| popPK | Gordon_2022 | relevant | 10 | 4 | The study reports pharmacokinetic parameters for anti-S IgG (half-life 15.1 days) and anti-RBD IgG (half-life 15.4 days) from convalescent plasma, but the specific values for clearance and volume of distribution are not explicitly listed in the text, only their estimation methodology and independence from weight/age. |
| popPK | Hanssen_2021 | irrelevant | 0 | 0 | The paper is a case report focusing on immunological responses and clinical outcome, not a pharmacokinetic study, and contains no quantitative disposition parameters for convalescent plasma. |
| popPK | He_2022 | irrelevant | 1 | 1 | The study reports a dose-response relationship for viral load reduction (efficacy) rather than pharmacokinetic parameters (CL, V, t1/2) for the plasma itself. |
| popPK | Hirsch_2022 | irrelevant | 0 | 0 | This is a systematic review of randomized controlled trials evaluating the efficacy of SARS-CoV-2 neutralizing monoclonal antibodies for prophylaxis, not a pharmacokinetic study of convalescent plasma. |
| popPK | Hueso_2022 | irrelevant | 0 | 0 | This is a clinical outcome study reporting survival rates, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| popPK | Ikegami_2020 | irrelevant | 0 | 0 | The study investigates the persistence of viral PCR positivity in convalescent plasma donors, not the pharmacokinetic disposition parameters of the plasma product itself. |
| popPK | Inada_2023 | irrelevant | 0 | 0 | The study evaluates the stability of neutralizing antibody activity and coagulation factors in convalescent plasma during storage, not its pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Janoff_2025 | irrelevant | 0 | 0 | The study reports clinical and virologic outcomes (respiratory failure, death, viral RNA clearance, genomic complexity) rather than quantitative pharmacokinetic disposition parameters for convalescent plasma. |
| PGx | Janoff_2025 | not_relevant | 0 | 0 | The paper evaluates the clinical efficacy of convalescent plasma and does not investigate pharmacogenomic variants affecting PK or PD parameters. |
| popPK | Janssen_2020 | irrelevant | 0 | 0 | This is a clinical trial protocol for convalescent plasma focused on clinical outcomes and virology, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Joyner_2020 | irrelevant | 0 | 0 | The paper is a clinical safety and efficacy study reporting mortality outcomes, not a pharmacokinetic study with disposition parameters like clearance or volume. |
| popPK | Kimber_2023 | irrelevant | 0 | 0 | This is a systematic review of clinical outcomes (mortality, clinical status) for hyperimmune immunoglobulin treatments and contains no pharmacokinetic parameter estimates (CL, V, ka, etc.) for convalescent plasma. |
| popPK | Klassen_2021 | irrelevant | 0 | 0 | This is a systematic review and meta-analysis of clinical efficacy (mortality outcomes) of convalescent plasma, not a pharmacokinetic study reporting quantitative disposition parameters (e.g., CL, Vd, ka). |
| popPK | Kostandova_2023 | irrelevant | 0 | 0 | The paper is a population-level epidemiological modeling study regarding convalescent plasma allocation strategies, not a pharmacokinetic study, and reports no disposition parameters (CL, V, etc.) for the drug. |
| popPK | Kramer_2022 | irrelevant | 0 | 0 | The paper is a systematic review of JAK inhibitors for COVID-19 treatment and does not contain pharmacokinetic data for convalescent plasma. |
| popPK | Lanza_2022 | irrelevant | 0 | 0 | This is a clinical outcome study assessing the efficacy of convalescent plasma for treating COVID-19 in hematological malignancies, and it does not report any pharmacokinetic parameters. |
| popPK | Lazzari_2021 | irrelevant | 0 | 0 | The paper is a clinical case report describing the treatment of a patient with remdesivir and convalescent plasma, but it does not contain any pharmacokinetic data, models, or quantitative disposition parameters. |
| popPK | Madariaga_2021 | irrelevant | 0 | 0 | The study is a clinical trial analyzing predictors of antibody titers in donors and recipients, not a pharmacokinetic study of drug disposition parameters like clearance or volume of distribution. |
| popPK | Manzini_2022 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating clinical outcomes (mortality, ventilation) and viral clearance, reporting no quantitative pharmacokinetic parameters such as clearance or volume for convalescent plasma. |
| popPK | Mathur_2025 | irrelevant | 0 | 0 | The paper is a clinical case report describing the use of convalescent plasma as a therapeutic intervention for viral clearance, without any pharmacokinetic modeling or quantitative disposition parameters (CL, V, etc.). |
| popPK | Nyström_2022 | irrelevant | 0 | 0 | This is a clinical case report focused on immunological responses (T-cells and inflammation) rather than pharmacokinetic modeling or quantitative disposition parameters. |
| popPK | Omrani_2021 | irrelevant | 0 | 0 | The study is a clinical outcome report on the efficacy of convalescent plasma and does not contain any pharmacokinetic or pharmacodynamic modeling or quantitative disposition parameters. |
| popPK | Park_2024 | irrelevant | 0 | 0 | The study is a clinical trial analysis assessing the association between antibody levels (dose) and clinical outcomes, reporting no pharmacokinetic parameters (CL, V, half-life, etc.). |
| popPK | Peluso_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the monoclonal antibody AER002, not convalescent plasma. |
| popPK | Piechotta_2021 | irrelevant | 0 | 0 | This is a systematic review of clinical trials evaluating the efficacy and safety of convalescent plasma, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution. |
| popPK | Raadsen_2022 | irrelevant | 0 | 0 | The paper investigates the presence of interferon auto-antibodies and their association with clinical outcomes, not the pharmacokinetic parameters (CL, V, t1/2) of convalescent plasma itself. |
| popPK | Reis_2023 | irrelevant | 0 | 0 | The paper is a systematic review of nirmatrelvir/ritonavir efficacy and safety, not a pharmacokinetic study, and does not report PK parameters for convalescent plasma. |
| popPK | Sarkar_2021 | irrelevant | 0 | 0 | The paper is a systematic review of clinical outcomes (mortality, viral clearance) rather than a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Schlickeiser_2020 | irrelevant | 0 | 0 | The study characterizes SARS-CoV-2 neutralizing antibody titers in plasma donors to predict efficacy, but does not measure pharmacokinetic disposition parameters (clearance, volume, half-life) of the plasma product itself. |
| popPK | Steiner_2022 | irrelevant | 0 | 0 | The study investigates clinical outcomes and immunological responses (T cells, viral shedding) in patients with primary antibody deficiency, rather than modeling the pharmacokinetic parameters (e.g., clearance, volume) of convalescent plasma. |
| popPK | Stoddard_2022 | irrelevant | 0 | 0 | The paper describes a PK/PD model for SARS-CoV-2 vaccines and neutralizing antibodies, not for convalescent plasma. |
| popPK | Stoddard_2023 | irrelevant | 0 | 0 | The paper models the pharmacokinetics of neutralizing antibodies in response to SARS-CoV-2 vaccination, not the pharmacokinetics of convalescent plasma. |
| popPK | Sullivan_2026 | relevant | 6 | 4 | The paper summarizes the BLA data for CCP, mentioning a "three-liter distribution volume" and 20-fold dilution in the text, which are quantitative PK parameters, though detailed compartmental models or clearance rates are not explicitly provided in the evidence. |
| PGx | Sullivan_2026 | not_relevant | 0 | 0 | The paper reports general pharmacokinetics (distribution volume, effective dose) and efficacy data for convalescent plasma but does not investigate how specific gene variants or genotypes alter these parameters. |
| popPK | Terada_2021 | irrelevant | 0 | 0 | no_text gate: only 73 chars of text extracted (&lt; 400) |
| popPK | Tsuchiya_2023 | irrelevant | 0 | 0 | The study reports in-vitro neutralization activity (IC50) of antibodies, not pharmacokinetic disposition parameters. |
| popPK | Ullah_2023 | irrelevant | 0 | 0 | The study evaluates antiviral efficacy in mice using bioluminescence imaging and does not report pharmacokinetic parameters for convalescent plasma. |
| PGx | Ullah_2023 | not_relevant | 0 | 0 | The paper evaluates antiviral drug combinations and convalescent plasma efficacy in mouse models but does not investigate any pharmacogenomic (genetic) effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Ullah_2024 | irrelevant | 1 | 0 | The study is a bioluminescence imaging trial of antiviral efficacy in mice where convalescent plasma is a comparator, lacking any quantitative pharmacokinetic parameters (CL, V, etc.) for the plasma. |
| PGx | Ullah_2024 | not_relevant | 0 | 0 | The study evaluates the efficacy of direct-acting antivirals in a mouse model and does not report any pharmacogenomic effects on PK or PD parameters of convalescent plasma. |
| popPK | Vickers_2021 | irrelevant | 0 | 0 | The study reports immunological antibody titers (IgG levels and neutralizing titers) in donors, not pharmacokinetic parameters (CL, Vd, half-life) for the plasma itself. |
| popPK | Vinkenoog_2022 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of SARS-CoV-2 specific IgG antibodies in the donors, not the pharmacokinetics of the convalescent plasma product as a drug administered to a recipient. |
| popPK | Willis_2020 | irrelevant | 0 | 0 | The paper is a narrative review of clinical therapeutics for COVID-19 and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for convalescent plasma. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcovid_19_convalescent_plasma%5D&amp;body=Drug%3A%20covid_19_convalescent_plasma%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_covid_19_convalescent_plasma%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
