<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;AV-COVID-19&quot;}]"></div>

# AV-COVID-19

- **generic name:** AV-COVID-19
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15802](https://go.drugbank.com/drugs/DB15802) · **PubChem:** none

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 07:14 | 13:23 | 0/0/0 | 0/0/0 | 0/0/0 | 401,173/19,501 | einfracz / qwen3.8-27b | 6 | 1/5 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 267 matched, 160 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wang_2018.pdf` | Wang HC et al., Integrated pharmacokinetic/viral dynami…, Acta pharmacologica Sinica (2018) | pd | 5 | [10.1038/aps.2017.84](https://doi.org/10.1038/aps.2017.84) | [28880015](https://www.ncbi.nlm.nih.gov/pubmed/28880015) | metadata signals extractable PD data (IC50) |
| `Cusato_2018.pdf` | Cusato J et al., Vitamin D pathway gene polymorphisms af…, Pharmacogenomics (2018) | pgx | 8 | [10.2217/pgs-2018-0009](https://doi.org/10.2217/pgs-2018-0009) | [29790402](https://www.ncbi.nlm.nih.gov/pubmed/29790402) | metadata signals extractable PGX data (CYP24A1, PK/PD-context) |

<sub>queue written 2026-12-15 07:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdel_2020 | irrelevant | 0 | 0 | The paper studies the effect of HCV treatment on hematological markers in diabetic patients and does not report pharmacokinetic parameters for av_covid_19. |
| PGx | Abdel_2020 | not_relevant | 0 | 0 | The paper studies the effect of HCV treatment on hematological markers in diabetic patients, not a pharmacogenomic effect on a PK/PD parameter of a specific drug. |
| PGx | Aboushady_2019 | not_relevant | 0 | 0 | The paper studies Hepatitis C treatment outcomes and does not mention av_covid_19 or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Afzal_2020 | irrelevant | 0 | 0 | The paper studies gene expression (CXCL10) in Hepatitis C patients treated with antivirals, not the pharmacokinetics of av_covid_19. |
| popPK | Ahmed_2016 | irrelevant | 0 | 0 | The paper is a computational study on HCV NS5A inhibitors (daclatasvir) and does not involve the drug av_covid_19 or any pharmacokinetic parameters. |
| popPK | Akuta_2018 | irrelevant | 0 | 0 | The paper reports clinical efficacy (SVR12) and liver fibrosis markers for HCV treatment, not pharmacokinetic parameters for av_covid_19. |
| PGx | Akuta_2018 | not_relevant | 0 | 0 | The paper studies HCV treatment (DCV-TRIO) and does not involve av_covid_19 or pharmacogenomic effects on its PK/PD. |
| popPK | Alonso-Vega_2021 | irrelevant | 0 | 0 | The paper is a study protocol for Chagas disease treatment using benznidazole and nifurtimox, not a pharmacokinetic study of av_covid_19. |
| popPK | Bansode_2023 | irrelevant | 0 | 0 | The paper is a clinical trial and in-vitro study evaluating the efficacy of anti-HCV drugs (sofosbuvir, daclatasvir, ledipasvir) for SARS-CoV-2, and does not report pharmacokinetic parameters for av_covid_19. |
| popPK | Bianco_2020 | irrelevant | 0 | 0 | The study is a retrospective clinical analysis of QT interval prolongation in COVID-19 patients and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for av_covid_19. |
| popPK | Boby_2023 | irrelevant | 0 | 0 | The paper describes in vitro drug discovery and structural biology for SARS-CoV-2 main protease inhibitors, containing no pharmacokinetic data for av_covid_19. |
| PGx | Boesch_2012 | not_relevant | 0 | 0 | The paper discusses the transport mechanism of a fluorescent dye (DyeCycle Violet) in cancer cells, not the pharmacokinetics or pharmacodynamics of a drug for av_covid_19. |
| popPK | Cabré_2026 | irrelevant | 0 | 0 | The paper is a narrative review of cardiovascular pharmacotherapy and does not contain pharmacokinetic data for av_covid_19. |
| PGx | Canini_2017 | not_relevant | 0 | 0 | The paper analyzes HCV kinetics for daclatasvir/asunaprevir, not av_covid_19, and does not report pharmacogenomic effects. |
| popPK | Castelló-Sanjuán_2025 | irrelevant | 0 | 0 | The paper studies viral infections in Drosophila melanogaster and does not involve the drug av_covid_19 or any pharmacokinetic parameters. |
| popPK | Chandiwana_2022 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the safety and efficacy of drug regimens for viral clearance, not a pharmacokinetic study reporting disposition parameters for av_covid_19. |
| popPK | Cheng_2019 | irrelevant | 0 | 0 | The paper is a clinical effectiveness study for hepatitis C drugs (sofosbuvir/daclatasvir) and does not contain pharmacokinetic data for av_covid_19. |
| PGx | Cheng_2019 | not_relevant | 0 | 0 | The paper studies hepatitis C treatment and does not involve av_covid_19 or pharmacogenomics. |
| popPK | Chida_2018 | irrelevant | 0 | 0 | The paper studies lipid profile changes in HCV patients treated with daclatasvir and asunaprevir, not the pharmacokinetics of av_covid_19. |
| PGx | Chida_2018 | not_relevant | 0 | 0 | The paper studies lipid changes in HCV patients treated with daclatasvir and asunaprevir, not pharmacogenomics of av_covid_19. |
| popPK | Coilly_2016 | irrelevant | 0 | 0 | The study focuses on the efficacy and safety of sofosbuvir and daclatasvir for Hepatitis C, not the pharmacokinetics of av_covid_19. |
| PGx | Coilly_2016 | not_relevant | 0 | 0 | The paper reports clinical efficacy and safety of sofosbuvir/daclatasvir for HCV, not pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| PGx | Coutinho_2013 | not_relevant | 0 | 0 | The paper discusses the genetic regulation of LDL-C levels and cardiovascular risk, not the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Cressey_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of daclatasvir (DCV) for hepatitis C, not av_covid_19. |
| popPK | Cusato_2018 | irrelevant | 0 | 0 | The study investigates daclatasvir, not av_covid_19. |
| PGx | Cusato_2018 | not_relevant | 0 | 0 | The paper studies daclatasvir, not av_covid_19. |
| PGx | Darweesh_2019 | not_relevant | 0 | 0 | The paper studies HCV treatment with sofosbuvir, not a drug for av_covid_19, and does not report pharmacogenomic effects on PK/PD parameters. |
| PGx | Dhiman_2019 | not_relevant | 0 | 0 | The paper discusses Hepatitis C treatment and does not mention av_covid_19 or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Duarte_2021 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of telmisartan in Covid-19 patients, not a pharmacokinetic study of av_covid_19. |
| PGx | Duerr_2019 | not_relevant | 0 | 0 | The paper studies HCV treatment in kidney transplant recipients and does not report pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| PGx | El-Shabrawi_2019 | not_relevant | 0 | 0 | The paper reports clinical outcomes of HCV treatment in cancer survivors and does not investigate pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| popPK | Erameh_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for favipiravir and ribavirin, not for av_covid_19. |
| popPK | Esposito_2018 | irrelevant | 0 | 0 | The paper is a review of daclatasvir, asunaprevir, and beclabuvir for Hepatitis C, not a pharmacokinetic study of av_covid_19. |
| PGx | Esposito_2018 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of hepatitis C drugs (daclatasvir, asunaprevir, beclabuvir), not av_covid_19, and does not report pharmacogenomic effects. |
| popPK | Farrag_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for daclatasvir and sofosbuvir, not for av_covid_19. |
| PGx | Flower_2023 | not_relevant | 0 | 0 | The paper studies Hepatitis C treatment with sofosbuvir/daclatasvir, not a drug for av_covid_19. |
| popPK | Forns_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of simeprevir, daclatasvir, and ribavirin, not av_covid_19. |
| PGx | Forns_2017 | not_relevant | 0 | 0 | The paper studies HCV drugs (simeprevir, daclatasvir, ribavirin) and does not report pharmacogenomic effects on av_covid_19. |
| popPK | Frangione_2026 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of lorazepam, not av_covid_19. |
| popPK | Furihata_2014 | irrelevant | 0 | 0 | The study focuses on the interaction of hepatitis C drugs with transporters and does not involve av_covid_19 or report its pharmacokinetic parameters. |
| popPK | Gao_2023 | irrelevant | 0 | 0 | The paper is a clinical study on ventilator-associated pneumonia and mortality in COVID-19 patients, containing no pharmacokinetic data for av_covid_19. |
| popPK | Garimella_2014 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of methadone and buprenorphine in the presence of daclatasvir, not av_covid_19. |
| popPK | Garimella_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of daclatasvir, not av_covid_19. |
| popPK | Garimella_2018 | irrelevant | 0 | 0 | The study evaluates the drug-drug interaction potential of daclatasvir/asunaprevir/beclabuvir on probe substrates, not the pharmacokinetics of av_covid_19. |
| PGx | Garimella_2018 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions of a hepatitis C regimen, not pharmacogenomic effects on a SARS-CoV-2 drug. |
| popPK | Grahl_2021 | irrelevant | 0 | 0 | The paper is an in-silico molecular docking study evaluating drug repositioning candidates for SARS-CoV-2 and does not report any pharmacokinetic parameters for av_covid_19. |
| popPK | Gupta_2017 | irrelevant | 0 | 0 | The paper is a study on Drosophila melanogaster (fruit flies) and viral tolerance, not a pharmacokinetic study of av_covid_19. |
| popPK | Hanauer_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of adalimumab, not av_covid_19. |
| popPK | Hernandez_2013 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral activity (EC50) of HCV NS5A inhibitors, not pharmacokinetic parameters for av_covid_19. |
| PGx | Hézode_2015 | not_relevant | 0 | 0 | The paper reports clinical efficacy (SVR) for HCV treatment, not pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| PGx | Ibrahim_2022 | not_relevant | 0 | 0 | The paper investigates pharmacogenomics for sofosbuvir in HCV, not for av_covid_19. |
| PGx | Ikeda_2018 | not_relevant | 0 | 0 | The paper studies HCV treatment (ledipasvir/sofosbuvir) and IL28B variants, not av_covid_19. |
| popPK | Ikegami_2017 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of asunaprevir and daclatasvir for hepatitis C, not a pharmacokinetic study of av_covid_19. |
| PGx | Ikegami_2017 | not_relevant | 0 | 0 | The paper concerns hepatitis C treatment and does not involve av_covid_19 or pharmacogenomic effects on its PK/PD. |
| PGx | Inoue_2018 | not_relevant | 0 | 0 | The paper studies lipid changes in HCV patients treated with DAAs, not pharmacogenomic effects on av_covid_19. |
| PGx | Itokawa_2019 | not_relevant | 0 | 0 | The paper studies HCV treatment in liver cirrhosis and does not involve av_covid_19 or pharmacogenomic effects. |
| PGx | Johnson_2017 | not_relevant | 0 | 0 | The paper discusses HCV treatment and does not report pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| PGx | Kao_2016 | not_relevant | 0 | 0 | The paper studies HCV drugs (daclatasvir/asunaprevir) and HCV genotype, not av_covid_19. |
| PGx | Kao_2017 | not_relevant | 0 | 0 | The paper reports clinical efficacy (SVR12) for a hepatitis C drug combination, not pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| popPK | Karaźniewicz-Łada_2021 | irrelevant | 0 | 0 | The paper is a review of antiepileptic drugs and their interactions with COVID-19 treatments, not a pharmacokinetic study of av_covid_19. |
| popPK | Kato_2019 | irrelevant | 0 | 0 | The study focuses on pharmacogenomics (SNPs) and liver safety (ALT elevation) for asunaprevir and daclatasvir, not the pharmacokinetics of av_covid_19. |
| PGx | Kato_2019 | not_relevant | 0 | 0 | The paper studies asunaprevir and daclatasvir for Hepatitis C, not av_covid_19. |
| popPK | Kawakami_2016 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of daclatasvir and asunaprevir, not av_covid_19. |
| PGx | Kawakami_2016 | not_relevant | 0 | 0 | The paper studies HCV drugs (daclatasvir/asunaprevir) in dialysis patients, not a pharmacogenomic effect on a PK/PD parameter of av_covid_19. |
| popPK | Kazmierski_2020 | irrelevant | 0 | 0 | The paper describes a Hepatitis C NS5A inhibitor (GSK2818713), not the drug av_covid_19, and contains no pharmacokinetic data for the target drug. |
| PGx | Kazmierski_2020 | not_relevant | 0 | 0 | The paper describes the development of an HCV inhibitor (GSK2818713) and its activity against viral genotypes, not the pharmacogenomics of a drug for av_covid_19. |
| popPK | Kristl_2001 | irrelevant | 0 | 0 | The study investigates the permeability of acyclovir derivatives through mucus in vitro, which is not a pharmacokinetic study of av_covid_19. |
| popPK | Kuznetsov_2013 | irrelevant | 0 | 0 | The paper describes a mechanistic model of neuropeptide circulation in neurons, not the pharmacokinetics of av_covid_19. |
| PGx | Lee_2018 | not_relevant | 0 | 0 | The paper studies Hepatitis C treatment (Daclatasvir/Asunaprevir), not av_covid_19, and does not report pharmacogenomic effects. |
| popPK | Li_2018 | irrelevant | 0 | 0 | The paper is a case report on the treatment of Hepatitis C with sofosbuvir and daclatasvir, which is unrelated to the drug av_covid_19. |
| PGx | Lionetti_2018 | not_relevant | 0 | 0 | The paper reports clinical efficacy and safety of HCV treatment in liver transplant recipients, not pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| PGx | Lo_2018 | not_relevant | 0 | 0 | The paper describes a case of HCV treatment with Daclatasvir and Sofosbuvir, not a pharmacogenomic effect on a PK/PD parameter of av_covid_19. |
| PGx | Mathew_2009 | not_relevant | 0 | 0 | The paper discusses ABCG2-mediated efflux of a fluorescent dye (DyeCycle Violet) in prostate cancer cells, not the pharmacokinetics or pharmacodynamics of a specific drug (av_covid_19). |
| PGx | Matsumoto_2020 | not_relevant | 0 | 0 | The paper studies the metabolism of hepatitis C antivirals (asunaprevir, daclatasvir, beclabuvir), not av_covid_19. |
| popPK | Mattos_2024 | irrelevant | 0 | 0 | The study focuses on daclatasvir, not av_covid_19, and does not report quantitative PK parameters for the target drug. |
| popPK | Mohamed_2017 | irrelevant | 0 | 0 | The study focuses on clinical outcomes and liver function parameters in hepatitis C patients, not the pharmacokinetics of av_covid_19. |
| popPK | Moraleda_2026 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of valganciclovir for mortality in infants, not a pharmacokinetic study for av_covid_19. |
| popPK | Murayama_2018 | irrelevant | 0 | 0 | The paper is an in-vitro virology study evaluating antiviral effects of HCV NS5A inhibitors, not a pharmacokinetic study of av_covid_19. |
| popPK | Murthy_2009 | irrelevant | 0 | 0 | The paper is a review of dendritic cell vaccine immunotherapy in cancer and does not report pharmacokinetic parameters for av_covid_19. |
| popPK | Märtson_2023 | irrelevant | 0 | 0 | The study focuses on ciprofloxacin, fluconazole, and acyclovir in HSCT patients, not av_covid_19. |
| PGx | Nelson_2015 | not_relevant | 0 | 0 | The paper reports clinical efficacy (SVR12) for HCV treatment and notes that IL-28B genotype did not impact outcomes, but it does not report pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| PGx | Nerada_2016 | not_relevant | 0 | 0 | The paper discusses fluorescent dye substrates for characterizing ABC transporters in cancer cells and does not report pharmacogenomic effects on the PK/PD of av_covid_19. |
| popPK | Osawa_2019 | irrelevant | 0 | 0 | The paper analyzes the pharmacokinetics of daclatasvir, asunaprevir, and beclabuvir for HCV treatment, not av_covid_19. |
| PGx | Osawa_2019_2 | not_relevant | 0 | 0 | The paper investigates HCV resistance variants and drug efficacy, not pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| popPK | Pelosi_2012 | irrelevant | 0 | 0 | The paper focuses on the antiviral efficacy and resistance mechanisms of HCV inhibitors (daclatasvir, asunaprevir, BMS-791325) and does not report pharmacokinetic parameters for av_covid_19. |
| PGx | Pelosi_2012 | not_relevant | 0 | 0 | The paper discusses HCV antiviral resistance and does not involve av_covid_19 or pharmacogenomics. |
| popPK | Petty_1987 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for desciclovir and acyclovir, not for av_covid_19. |
| PGx | Premkumar_2017 | not_relevant | 0 | 0 | The paper discusses generic vs. branded drugs for Hepatitis C, not pharmacogenomics of av_covid_19. |
| popPK | Rai_2026 | irrelevant | 0 | 0 | The paper is an MRI imaging study evaluating vessel wall visualization and does not contain any pharmacokinetic data for av_covid_19. |
| popPK | Ramos_2025 | irrelevant | 0 | 0 | The study is an in silico and in vitro screening for SARS-CoV-2 inhibitors and does not report pharmacokinetic parameters for av_covid_19. |
| popPK | Rivero-Juarez_2018 | irrelevant | 0 | 0 | The paper is a review of daclatasvir, sofosbuvir, and ribavirin for hepatitis C, which is unrelated to the target drug av_covid_19. |
| PGx | Rivero-Juarez_2018 | not_relevant | 0 | 0 | The paper reviews the PK/PD of HCV drugs (daclatasvir/sofosbuvir/ribavirin) and does not mention av_covid_19 or any pharmacogenomic effects. |
| popPK | Ross_2016 | irrelevant | 0 | 0 | The study investigates pharmacokinetic interactions between dolutegravir and daclatasvir, not the drug av_covid_19. |
| PGx | Roulot_2018 | not_relevant | 0 | 0 | The paper studies Hepatitis C virus (HCV) treatment, not av_covid_19. |
| PGx | Ruggeri_2019 | not_relevant | 0 | 0 | The paper is a cost-effectiveness analysis for HCV treatment and does not report pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| popPK | Sanches_2026 | irrelevant | 0 | 0 | The paper focuses on biomarkers for papillary thyroid cancer and does not contain pharmacokinetic data for av_covid_19. |
| PGx | Sato_2017 | not_relevant | 0 | 0 | The paper discusses HCV treatment in dialysis patients and does not mention av_covid_19 or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Shanbhag_2025 | irrelevant | 0 | 0 | The paper is a clinical trial for TAK-071 in Parkinson's disease and does not involve the drug av_covid_19 or report any pharmacokinetic parameters. |
| popPK | Shi_2021 | irrelevant | 0 | 0 | The study investigates immunological effects (NK cell function and gMDSCs) of hepatitis C treatment, not the pharmacokinetics of av_covid_19. |
| popPK | Shimada_2017 | irrelevant | 0 | 0 | The paper is a clinical case report regarding the treatment of HCV-associated glomerulonephritis with daclatasvir/asunaprevir, not a pharmacokinetic study of av_covid_19. |
| PGx | Shimada_2017 | not_relevant | 0 | 0 | The paper reports a clinical case of HCV treatment with daclatasvir/asunaprevir and does not involve av_covid_19 or pharmacogenomic analysis. |
| popPK | Shiozaki_2015 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of daclatasvir and asunaprevir, not av_covid_19. |
| popPK | Sidorov_2025 | irrelevant | 0 | 0 | The paper is a natural language processing study on opioid social media chatter and contains no pharmacokinetic data for av_covid_19. |
| PGx | Signorovitch_2015 | not_relevant | 0 | 0 | The paper compares hepatitis C treatments and does not involve av_covid_19 or pharmacogenomics. |
| popPK | Sperl_2017 | irrelevant | 0 | 0 | The paper studies sofosbuvir and daclatasvir for hepatitis C, not av_covid_19. |
| PGx | Sperl_2017 | not_relevant | 0 | 0 | The paper reports clinical outcomes for HCV treatment in hemodialysis patients and does not investigate pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| PGx | Suzuki_2013 | not_relevant | 0 | 0 | The paper reports clinical efficacy (SVR) for HCV treatment, not pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| PGx | Takeda_2018 | not_relevant | 0 | 0 | The paper concerns HCV treatment and depression, not the pharmacogenomics of av_covid_19. |
| popPK | Tao_2018 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of sofosbuvir for Hepatitis C, not a pharmacokinetic study of av_covid_19. |
| PGx | Tao_2018 | not_relevant | 0 | 0 | The paper studies Hepatitis C (HCV) treatment, not av_covid_19, and reports clinical outcomes (SVR) rather than pharmacogenomic effects on PK/PD. |
| PGx | Teraoka_2018 | not_relevant | 0 | 0 | The paper discusses HCV resistance mutations (NS5A/NS5B) and treatment efficacy, not human pharmacogenomic variants affecting PK/PD of av_covid_19. |
| popPK | Tian_2026 | irrelevant | 0 | 0 | The paper studies the anti-inflammatory mechanism of 10,11-Dehydrocurvularin in BV2 cells, which is unrelated to the pharmacokinetics of av_covid_19. |
| popPK | Tojima_2020 | irrelevant | 0 | 0 | The paper is a clinical outcome study on Hepatitis C treatment failure and resistance, containing no pharmacokinetic data for av_covid_19. |
| popPK | Ueno_2018 | irrelevant | 0 | 0 | The paper analyzes the exposure-response relationship for daclatasvir and asunaprevir in HCV patients, not the pharmacokinetics of av_covid_19. |
| PGx | Ueno_2018 | not_relevant | 0 | 0 | The paper analyzes pharmacogenomic effects (OATP1B1, IL28B) on HCV drugs (Daclatasvir/Asunaprevir), not av_covid_19. |
| PGx | Virlogeux_2016 | not_relevant | 0 | 0 | The paper studies Hepatitis C treatment (Sofosbuvir/Daclatasvir) and does not mention av_covid_19 or any pharmacogenomic variants. |
| PGx | Wada_2018 | not_relevant | 0 | 0 | The paper studies HCV treatment with Daclatasvir/Asunaprevir, not av_covid_19. |
| PGx | Wahsh_2020 | not_relevant | 0 | 0 | The paper reports clinical outcomes (SVR) for HCV treatment, not pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| popPK | Wake_1991 | irrelevant | 0 | 0 | The paper is a nursing diagnostic validation study and contains no pharmacokinetic data for av_covid_19. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of daclatasvir and asunaprevir for hepatitis C, not av_covid_19. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper studies the anticancer mechanism of 10,11-dehydrocurvularin, not the pharmacokinetics of av_covid_19. |
| popPK | Woods_2021 | irrelevant | 0 | 0 | The paper discusses von Willebrand disease and VWF pharmacokinetics, not the drug av_covid_19. |
| PGx | Woods_2021 | not_relevant | 0 | 0 | The paper discusses von Willebrand disease genetics and pathophysiology, not the pharmacokinetics or pharmacodynamics of a drug (av_covid_19). |
| popPK | Wright_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for colchicine, not av_covid_19. |
| popPK | Wu_2014 | irrelevant | 0 | 0 | The paper is a mechanistic study on viral replication in Drosophila and contains no pharmacokinetic data for av_covid_19. |
| PGx | Wu_2019 | not_relevant | 0 | 0 | The paper reports clinical efficacy (SVR12) for Hepatitis C treatment, not pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| PGx | Yun_2020 | not_relevant | 0 | 0 | The paper is a cost-utility analysis for Hepatitis C treatment and does not report pharmacogenomic effects on PK/PD parameters for av_covid_19. |
| popPK | Zaki_2022 | irrelevant | 0 | 0 | The study focuses on genetic polymorphisms (IL28B) and virological response to Sofosbuvir, not the pharmacokinetics of av_covid_19. |
| popPK | Zappulo_2020 | irrelevant | 0 | 0 | The paper is a review of HCV drugs (asunaprevir, beclabuvir, daclatasvir) and does not study av_covid_19. |
| PGx | Zappulo_2020 | not_relevant | 0 | 0 | The paper discusses Hepatitis C treatment and does not mention av_covid_19. |
| popPK | Zhou_2016 | irrelevant | 0 | 0 | The paper focuses on HCV NS5A polymorphisms and virologic response to daclatasvir, not the pharmacokinetics of av_covid_19. |
| popPK | Zong_2015 | irrelevant | 0 | 0 | The paper studies Daclatasvir (an HCV drug) and its prodrugs, not av_covid_19. |
| PGx | Zong_2015 | not_relevant | 0 | 0 | The paper focuses on the design of prodrugs for Hepatitis C virus (HCV) and does not involve av_covid_19 or pharmacogenomics. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bav_covid_19%5D&amp;body=Drug%3A%20av_covid_19%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_av_covid_19%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
