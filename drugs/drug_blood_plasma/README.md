<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B05A&quot;,&quot;href&quot;:&quot;atc/B05A.md&quot;},{&quot;label&quot;:&quot;blood plasma&quot;}]"></div>

# blood plasma

- **generic name:** blood plasma
- **ATC codes:** `B05AX03`
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## About

Blood plasma is a liquid blood product used to treat trauma and other conditions involving significant blood loss. It is universally stocked in medical facilities capable of treating trauma or posing a risk of patient blood loss.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q79749](https://www.wikidata.org/wiki/Q79749), [Wikipedia](https://en.wikipedia.org/wiki/Blood_plasma?oldid=1385576367) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="" data-sim="no"></span><span class="pk-badge pk-badge--neutral">None</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>stale — current check: </sub> | [Alshehri_2023_reference](drugs/drug_blood_plasma/BloodPlasma_Alshehri2023_reference.md) | — | — (no model) | 0 | Alshehri A et al., Population pharmacokinetic model of ive…, PLoS neglected tropical dis… (2023) | [10.1371/journal.pntd.0011319](https://doi.org/10.1371/journal.pntd.0011319) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="" data-sim="no"></span><span class="pk-badge pk-badge--neutral">None</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>stale — current check: </sub> | [Cherkaoui-Rbati_2023_reference](drugs/drug_blood_plasma/BloodPlasma_CherkaouiRbati2023_reference.md) | — | — (no model) | 0 | Cherkaoui-Rbati MH et al., A pharmacokinetic-pharmacodynamic model…, CPT: pharmacometrics & syst… (2023) | [10.1002/psp4.12875](https://doi.org/10.1002/psp4.12875) |
| <span class="pk-rf" hidden data-species="cattle" data-age="unknown" data-status="" data-sim="no"></span><span class="pk-badge pk-badge--neutral">None</span> <span class="pk-badge pk-badge--stale">stale</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">cattle</span><br><sub>stale — current check: </sub> | [Kong_2022_reference](drugs/drug_blood_plasma/BloodPlasma_Kong2022_reference.md) | — | — (no model) | 0 | Kong J et al., The pharmacokinetics of buserelin after…, BMC veterinary research (2022) | [10.1186/s12917-022-03237-0](https://doi.org/10.1186/s12917-022-03237-0) |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="" data-sim="no"></span><span class="pk-badge pk-badge--neutral">None</span> <span class="pk-badge pk-badge--stale">stale</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span><br><sub>stale — current check: </sub> | [Tang_2017_reference](drugs/drug_blood_plasma/BloodPlasma_Tang2017_reference.md) | — | — (no model) | 0 | Tang Z et al., Liver, blood microdialysate and plasma…, Die Pharmazie (2017) | [10.1691/ph.2017.6101](https://doi.org/10.1691/ph.2017.6101) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="" data-sim="no"></span><span class="pk-badge pk-badge--neutral">None</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>stale — current check: </sub> | [Yu_2022_reference](drugs/drug_blood_plasma/BloodPlasma_Yu2022_reference.md) | — | — (no model) | 0 | Yu H et al., Population Pharmacokinetic-B Cell Model…, CNS drugs (2022) | [10.1007/s40263-021-00895-w](https://doi.org/10.1007/s40263-021-00895-w) |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="" data-sim="no"></span><span class="pk-badge pk-badge--neutral">None</span> <span class="pk-badge pk-badge--stale">stale</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span><br><sub>stale — current check: </sub> | [Yuan_2017_reference](drugs/drug_blood_plasma/BloodPlasma_Yuan2017_reference.md) | — | — (no model) | 0 | Yuan J et al., A pharmacokinetic study of diclofenac s…, Biomedical reports (2017) | [10.3892/br.2017.942](https://doi.org/10.3892/br.2017.942) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **UGT1A1** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [Lauritzen_2024](drugs/drug_blood_plasma/pgx_Lauritzen_2024_UGT1A1_safety.md) | Lauritzen T et al., The atorvastatin metabolite pattern in…, Atherosclerosis plus (2024) | [10.1016/j.athplu.2024.01.001](https://doi.org/10.1016/j.athplu.2024.01.001) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ABCB11** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | transport | [Baier_2019](drugs/drug_blood_plasma/pgx_Baier_2019_ABCB11_Q100.md) | Baier V et al., A Physiology-Based Model of Human Bile…, Frontiers in physiology (2019) | [10.3389/fphys.2019.01192](https://doi.org/10.3389/fphys.2019.01192) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **APOE** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Bi_2022](drugs/drug_blood_plasma/pgx_Bi_2022_APOE_Q100.md) | Bi Q et al., Polymorphisms of the apolipoprotein E g…, Frontiers in cardiovascular… (2022) | [10.3389/fcvm.2022.1024014](https://doi.org/10.3389/fcvm.2022.1024014) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **UGT1A3** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Lauritzen_2024](drugs/drug_blood_plasma/pgx_Lauritzen_2024_UGT1A3_Q100.md) | Lauritzen T et al., The atorvastatin metabolite pattern in…, Atherosclerosis plus (2024) | [10.1016/j.athplu.2024.01.001](https://doi.org/10.1016/j.athplu.2024.01.001) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ABCB1** | `Q27` · CL/F | transport | [Starodubtseva_2023](drugs/drug_blood_plasma/pgx_Starodubtseva_2023_ABCB1_Q27.md) | Starodubtseva N et al., Transplacental Therapeutic Drug Monitor…, International journal of mo… (2023) | [10.3390/ijms24031848](https://doi.org/10.3390/ijms24031848) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2E1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Ulanova_2024](drugs/drug_blood_plasma/pgx_Ulanova_2024_CYP2E1_Q100.md) | Ulanova V et al., Effect of NAT2, GSTM1 and CYP2E1 geneti…, Frontiers in pharmacology (2024) | [10.3389/fphar.2024.1332752](https://doi.org/10.3389/fphar.2024.1332752) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **NAT2** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Ulanova_2024](drugs/drug_blood_plasma/pgx_Ulanova_2024_NAT2_Q100.md) | Ulanova V et al., Effect of NAT2, GSTM1 and CYP2E1 geneti…, Frontiers in pharmacology (2024) | [10.3389/fphar.2024.1332752](https://doi.org/10.3389/fphar.2024.1332752) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2D6** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Vizeli_2021](drugs/drug_blood_plasma/pgx_Vizeli_2021_CYP2D6_Q100.md) | Vizeli P et al., Genetic influence of CYP2D6 on pharmaco…, Scientific reports (2021) | [10.1038/s41598-021-90343-y](https://doi.org/10.1038/s41598-021-90343-y) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=blood_plasma).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` transport | PGx paper |
| distribution | blood-brain barrier | `ABCB1` transport | PGx paper |
| distribution | placenta | `ABCB1` transport | PGx paper |
| distribution | testis | `ABCB1` transport | PGx paper |
| metabolism | brain | `CYP2D6` metabolism | PGx paper |
| metabolism | liver | `CYP2D6` metabolism, `CYP2E1` metabolism, `NAT2` metabolism, `UGT1A1` safety_allele, `UGT1A3` metabolism | PGx paper |
| metabolism | small intestine | `NAT2` metabolism, `UGT1A1` safety_allele | PGx paper |
| excretion | kidney | `ABCB1` transport | PGx paper |
| excretion | liver | `ABCB1` transport, `ABCB11` transport | PGx paper |

<sub>Actors without a tissue in the table: APOE (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-05 21:46 | 22:16 | 0/0/6 | 0/0/0 | 1/0/7 | 875,031/24,089 | ollama / qwen3.8:27b-mtp-q8_0 | 81 | 8/80 | 80/1 | 0 |

## Coverage

- **PubMed hits:** 1112 matched, 222 returned
- **screened:** 13  ·  **relevant:** 3
- **records:** 6  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 6
- **scholar-agent fallback query used:** True

## Full-text requests

_13 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gahane_2024.pdf` | Gahane AY et al., Evaluation of Pharmacokinetic and Pharm…, Pharmaceutical research (2024) | pd | 5 | [10.1007/s11095-024-03690-6](https://doi.org/10.1007/s11095-024-03690-6) | [38519814](https://www.ncbi.nlm.nih.gov/pubmed/38519814) | metadata signals extractable PD data (PK/PD) |
| `Luo_2021.pdf` | Luo K et al., Environmental exposure to per- and poly…, Environment international (2021) | pd | 5 | [10.1016/j.envint.2021.106496](https://doi.org/10.1016/j.envint.2021.106496) | [33744484](https://www.ncbi.nlm.nih.gov/pubmed/33744484) | metadata signals extractable PD data (exposureresponse) |
| `Panossian_2000.pdf` | Panossian A et al., Pharmacokinetic and oral bioavailabilit…, Phytomedicine : internation… (2000) | pd | 5 | [10.1016/S0944-7113(00)80054-9](https://doi.org/10.1016/S0944-7113(00)80054-9) | [11081986](https://www.ncbi.nlm.nih.gov/pubmed/11081986) | metadata signals extractable PD data (EC50) |
| `Valade_2017.pdf` | Valade E et al., Population Pharmacokinetic Modeling of…, Antimicrobial agents and ch… (2017) | pd | 5 | [10.1128/AAC.02062-16](https://doi.org/10.1128/AAC.02062-16) | [27956420](https://www.ncbi.nlm.nih.gov/pubmed/27956420) | metadata signals extractable PD data (effectcompartment) |
| `Fernández_2026.pdf` | Fernández A et al., Cabotegravir and Rilpivirine Concentrat…, The Journal of infectious d… (2026) | pd | 4 | [10.1093/infdis/jiaf551](https://doi.org/10.1093/infdis/jiaf551) | [41172282](https://www.ncbi.nlm.nih.gov/pubmed/41172282) | metadata signals extractable PD data (EC50) |
| `Imaz_2017.pdf` | Imaz A et al., Elvitegravir concentrations in seminal…, HIV medicine (2017) | pd | 4 | [10.1111/hiv.12417](https://doi.org/10.1111/hiv.12417) | [27477062](https://www.ncbi.nlm.nih.gov/pubmed/27477062) | metadata signals extractable PD data (EC50) |
| `Gareeva_2025.pdf` | Gareeva AE et al., [Personalized Pharmacotherapy with Sert…, Molekuliarnaia biologiia (2025) | pgx | 8 | [10.7868/S3034555325060041](https://doi.org/10.7868/S3034555325060041) | [41477714](https://www.ncbi.nlm.nih.gov/pubmed/41477714) | metadata signals extractable PGX data (CYP2D6*2, PK/PD-context) |
| `Prakash_2019.pdf` | Prakash C et al., Pharmacokinetics, absorption, metabolis…, Cancer chemotherapy and pha… (2019) | pgx | 8 | [10.1007/s00280-019-03793-7](https://doi.org/10.1007/s00280-019-03793-7) | [30758648](https://www.ncbi.nlm.nih.gov/pubmed/30758648) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Mizushima_2007.pdf` | Mizushima H et al., Stereoselective pharmacokinetics of oxy…, Xenobiotica; the fate of fo… (2007) | pgx | 7 | [10.1080/00498250600976088](https://doi.org/10.1080/00498250600976088) | [17178634](https://www.ncbi.nlm.nih.gov/pubmed/17178634) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Sychev_2020.pdf` | Sychev D et al., Drug-drug interaction of rivaroxaban an…, Drug metabolism and persona… (2020) | pgx | 7 | [10.1515/dmdi-2020-0127](https://doi.org/10.1515/dmdi-2020-0127) | [32887180](https://www.ncbi.nlm.nih.gov/pubmed/32887180) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Waldmeier_2010.pdf` | Waldmeier F et al., Pharmacokinetics, metabolism, and dispo…, Drug metabolism and disposi… (2010) | pgx | 7 | [10.1124/dmd.109.030833](https://doi.org/10.1124/dmd.109.030833) | [20097723](https://www.ncbi.nlm.nih.gov/pubmed/20097723) | metadata signals extractable PGX data (CYP1A, PK/PD-context) |
| `de_2019.pdf` | de Vries R et al., Apalutamide Absorption, Metabolism, and…, Drug metabolism and disposi… (2019) | pgx | 7 | [10.1124/dmd.118.084517](https://doi.org/10.1124/dmd.118.084517) | [30787101](https://www.ncbi.nlm.nih.gov/pubmed/30787101) | metadata signals extractable PGX data (CYP2C8, PK/PD-context) |
| `Estrela_2009.pdf` | Estrela Rde C et al., ABCB1 polymorphisms and the concentrati…, Pharmacogenomics (2009) | pgx | 5 | [10.2217/14622416.10.2.311](https://doi.org/10.2217/14622416.10.2.311) | [19207033](https://www.ncbi.nlm.nih.gov/pubmed/19207033) | metadata signals extractable PGX data (ABCB1) |

<sub>queue written 2026-10-05 21:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbas_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of paraoxon in rainbow trout, not blood_plasma. |
| popPK | Ahmed_2025 | irrelevant | 0 | 0 | The paper is a general tutorial on rare disease drug development and does not report specific pharmacokinetic parameters for blood_plasma. |
| PD | Ahmed_2025 | not_relevant | 1 | 0 | The paper is a general tutorial/review on rare disease drug development that mentions PK/PD modeling as a tool but does not report specific numeric PD parameters or exposure-response data for any drug. |
| PGx | Alday-Montañez_2025 | not_relevant | 0 | 0 | The paper investigates miRNA expression as a diagnostic biomarker for endometriosis, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a drug. |
| PD | Alsegiani_2024 | not_relevant | 0 | 0 | The paper describes the development and validation of an HPLC-PDA analytical method for quantifying drug concentrations in plasma, but it does not report any pharmacodynamic data, exposure-response relationships, or PD parameters. |
| popPK | Alshehri_2023 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for ivermectin, not blood_plasma. |
| PD | Alshehri_2023 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (PopPK) model for ivermectin, focusing on exposure parameters (AUC, Cmax) and covariates, but does not include any pharmacodynamic (PD) or exposure-response analysis. |
| PD | Anthony_1995 | not_relevant | 0 | 0 | The paper describes chemical reaction kinetics (formation of metabolites) via NMR, not a pharmacodynamic exposure-response or dose-response relationship for a drug effect. |
| PGx | Antoni_2020 | not_relevant | 0 | 0 | The paper describes the synthesis and characterization of new chemical compounds (ABCG2 inhibitors) and their stability in plasma, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Antoni_2021 | not_relevant | 0 | 0 | The paper describes the chemical synthesis and in vitro characterization of ABCG2 inhibitors, focusing on solubility and potency, but does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Aran_2011 | irrelevant | 0 | 0 | The paper describes a microfluidic device for plasma separation and is not a pharmacokinetic study of a drug. |
| PGx | Azarova_2021 | not_relevant | 0 | 0 | The paper investigates the association between GSR gene variants and Type 2 Diabetes risk/redox status, not the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Baalbaki_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for imatinib, not blood_plasma. |
| PGx | Balakina_2017 | not_relevant | 0 | 0 | The study investigates the effects of dietary curcumin and quercetin on enzyme activity and gene expression in rats, but does not report pharmacogenomic effects (gene variant/genotype differences) on PK or PD parameters. |
| PD | Benet_1984 | not_relevant | 1 | 0 | The text is a conceptual review of pharmacokinetic parameters and their relationship to pharmacodynamics, but it does not report any specific drug data, numeric PD parameters, or exposure-response curves. |
| popPK | Bonanno_2021 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of cyanide/thiocyanate in fish, not the drug blood_plasma. |
| PGx | Brennan_1984 | not_relevant | 0 | 0 | The paper describes a rare genetic variant affecting proalbumin cleavage and does not report pharmacokinetic or pharmacodynamic parameters of a specific drug. |
| popPK | Brocks_2010 | irrelevant | 0 | 0 | The paper is a review of general pharmacokinetic principles regarding drug accumulation and does not report specific quantitative PK parameters for the drug blood_plasma. |
| popPK | Butterworth_2002 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for protamine, not blood_plasma. |
| PD | Cenajek_1977 | not_relevant | 2 | 1 | The text describes qualitative changes in pharmacodynamics and pharmacokinetics (inhibition of response, prevention of disturbances) but does not provide numeric PD parameters, concentration-effect curves, or quantitative dose-response data. |
| popPK | Chapman_2022 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of nicotine, not the drug blood_plasma. |
| PD | Chapman_2022 | not_relevant | 3 | 2 | The study reports PK parameters and qualitative PD outcomes (urge to smoke) but does not provide a quantitative exposure-response model or numeric PD parameters (e.g., Emax, EC50) linking plasma nicotine concentrations to the effect. |
| popPK | Chen_1978 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of salicylate, not blood_plasma. |
| PD | Chen_2023 | not_relevant | 2 | 2 | The paper reports in vitro IC50 values and a single in vivo concentration observation, but lacks a formal exposure-response or dose-response analysis with derivable PD parameters (e.g., Emax, EC50) for plasma. |
| popPK | Cherkaoui-Rbati_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug DSM265, not for blood_plasma. |
| PD | Chernev_1984 | not_relevant | 0 | 0 | The provided text is only a title and does not contain any data, analysis, or numeric parameters regarding pharmacodynamic or exposure-response relationships. |
| popPK | Cody_2025 | irrelevant | 0 | 0 | The paper investigates the temporal dynamics of Alzheimer's disease biomarkers (amyloid PET and plasma p-tau217) and does not report pharmacokinetic parameters (CL, V, ka) for the drug blood_plasma. |
| PGx | Contreras-Correa_2024 | not_relevant | 0 | 0 | The paper studies physiological and metabolic differences in cattle due to a hair coat gene, not the effect of a genotype on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Dallmann_2026 | irrelevant | 0 | 0 | The paper is a review of PBPK modeling methodologies for fetal drug exposure and does not report specific quantitative pharmacokinetic parameters for the drug blood_plasma. |
| PD | Dallmann_2026 | not_relevant | 0 | 0 | The paper is a review of PBPK modeling for fetal exposure and does not report any pharmacodynamic or exposure-response relationships or numeric PD parameters. |
| PGx | De-Paula_2026 | not_relevant | 0 | 0 | The paper investigates the causal link between genetic variants and lipid metabolites in Parkinson's disease, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| PD | Decker_2024 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (PK) model for baricitinib in pediatric patients, focusing on exposure metrics (AUC, Cmax) and weight-based dosing, but does not report any pharmacodynamic (PD) or exposure-response relationship. |
| popPK | Decker_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for baricitinib, not for the subject drug blood_plasma. |
| PGx | Demus_2022 | not_relevant | 0 | 0 | The paper reports a diagnostic biomarker (glycan fucosylation) for a genetic disease (HNF1A-MODY), not a pharmacokinetic or pharmacodynamic effect of a drug. |
| popPK | Devireddy_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of favipiravir, not blood_plasma. |
| popPK | Dezzutti_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dapivirine and maraviroc, not blood_plasma (which is a biological matrix, not a drug). |
| PGx | Dohr_2023 | not_relevant | 0 | 0 | The paper describes a genetic cause of a metabolic disease (X-ALD) and its effect on endogenous metabolites (VLCFA), not the pharmacokinetics or pharmacodynamics of an exogenous drug. |
| PGx | Duncan_2013 | not_relevant | 0 | 0 | The paper models endogenous folate metabolism and the effects of MTHFR/TS polymorphisms on plasma homocysteine/folate levels, but does not report pharmacokinetic or pharmacodynamic parameters for a specific drug. |
| popPK | Duskaev_2020 | irrelevant | 0 | 0 | The study assesses the effects of gamma-octalactone on blood parameters (hematology/biochemistry) in broiler chickens, not the pharmacokinetics of blood_plasma. |
| PGx | Dürr_2000 | not_relevant | 0 | 0 | The study investigates the mechanism of a drug-herb interaction (St John's Wort inducing enzymes) rather than the effect of a specific gene variant/genotype on pharmacokinetics. |
| popPK | Eiki_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of MK-0941, not blood_plasma. |
| popPK | El-Khateeb_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tacrolimus, not blood_plasma. |
| PD | El-Khateeb_2023 | not_relevant | 0 | 0 | The paper focuses on pharmacokinetic (PK) modeling of tacrolimus clearance in chronic kidney disease and does not report any pharmacodynamic (PD) or exposure-response relationship for a biological effect. |
| PGx | Estrela_2009 | not_relevant | 0 | 0 | The study explicitly reports no influence of ABCB1 genotypes on drug concentrations in plasma. |
| popPK | Fernández_2026 | irrelevant | 0 | 0 | no_text gate: only 199 chars of text extracted (&lt; 400) |
| PD | Fernández_2026 | not_relevant | 0 | 0 | The provided text is only the title of the paper and does not contain the full text, results, or any numeric data regarding pharmacodynamic parameters or exposure-response relationships. |
| PD | Forssmann_2016 | not_relevant | 3 | 2 | The paper reports qualitative dose-dependent effects on serum calcium and PK parameters, but does not provide numeric PD parameters (e.g., Emax, EC50) or a quantitative concentration-effect model. |
| PD | Freye_1986 | not_relevant | 2 | 1 | The study reports a lack of correlation between plasma levels and EEG/respiratory effects and provides no numeric PD parameters or concentration-effect curves. |
| popPK | Frybortova_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ozanimod, not blood_plasma. |
| PD | Frybortova_2026 | not_relevant | 0 | 0 | The paper reports pharmacokinetic changes (AUC) and enzyme activity/expression but does not report a pharmacodynamic (exposure-response or dose-response) relationship or numeric PD parameters. |
| popPK | Gahane_2024 | irrelevant | 0 | 0 | no_text gate: only 126 chars of text extracted (&lt; 400) |
| PD | Gahane_2024 | not_relevant | 0 | 0 | The provided text is only the title of the paper and does not contain the full text, abstract, or data required to determine if numeric PD parameters are reported or derivable. |
| popPK | Galli_1997 | irrelevant | 0 | 0 | The paper is a review of radionuclide imaging techniques for liver function and does not report pharmacokinetic parameters for the drug blood_plasma. |
| popPK | Galtier_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of albendazole in sheep, not blood_plasma. |
| popPK | Gauvin_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vinorelbine, not blood_plasma. |
| PGx | Gazo_1975 | not_relevant | 0 | 0 | The paper studies the effects of physical stressors (acceleration, hypokinesia) on protein metabolism in quails, not the effect of genetic variants on drug pharmacokinetics or pharmacodynamics. |
| PGx | Gebhardt_2024 | not_relevant | 0 | 0 | The paper investigates metabolite biomarkers for genetic disease diagnosis, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Giroux_2024 | irrelevant | 0 | 0 | The study models the turnover dynamics of endogenous proteins in blood plasma and CSF, not the pharmacokinetics of a specific drug. |
| PGx | Goncharova_1980 | not_relevant | 0 | 0 | The paper describes steroid hormone metabolism in leukemia patients but does not report a pharmacogenomic effect (gene variant) on the PK/PD of a specific drug. |
| popPK | Gong_2023 | irrelevant | 0 | 0 | The study is a cohort analysis of one-carbon metabolism metabolites (choline, betaine, DMG, methionine) and fetal growth, not a pharmacokinetic study of the drug blood_plasma. |
| PGx | Grassmann_2014 | not_relevant | 0 | 0 | The paper investigates circulating microRNA profiles associated with Age-Related Macular Degeneration (AMD) and does not report pharmacokinetic or pharmacodynamic parameters of a drug. |
| PGx | Greuel_2020 | not_relevant | 0 | 0 | The study investigates GBA variants in Parkinson's disease and their association with disease phenotypes (metabolomics, neuroimaging), not the pharmacokinetics or pharmacodynamics of a specific drug. |
| PGx | Gusev_1985 | not_relevant | 0 | 0 | The paper studies amino acid levels in MS patients treated with polyamine but does not report any gene variants or pharmacogenomic effects on PK/PD parameters. |
| PGx | Gvaldin_2022 | not_relevant | 2 | 5 | The paper reports a genetic association with a clinical outcome (cardiotoxicity) and a biomarker level (PON1), but does not report a pharmacokinetic or pharmacodynamic parameter of the drug itself. |
| popPK | Haarhuis_2026 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of TMAO, L-carnitine, and TMA, not the drug blood_plasma. |
| PGx | Hart_2026 | not_relevant | 2 | 0 | The paper is a consensus guideline for therapeutic drug monitoring (TDM) reference ranges and does not report specific quantitative pharmacogenomic effect sizes on PK/PD parameters. |
| popPK | Hendrikx_2017 | irrelevant | 0 | 0 | The paper is a review discussing dosing strategies for monoclonal antibodies, not a pharmacokinetic study of the drug "blood_plasma". |
| popPK | Herriott_2026 | irrelevant | 0 | 0 | The paper is a systematic review of QSP models for Alzheimer's disease and does not report pharmacokinetic parameters for the drug blood_plasma. |
| PD | Herriott_2026 | not_relevant | 2 | 1 | The paper is a systematic review of QSP models and does not report original experimental data or a specific pharmacodynamic model with extractable numeric PD parameters (e.g., Emax, EC50) for a drug. |
| popPK | Hinow_2016 | irrelevant | 0 | 0 | The study is a mathematical modeling paper focused on drug delivery mechanisms across the blood-brain barrier for levodopa and doxorubicin, not a pharmacokinetic study of blood_plasma as a subject drug. |
| popPK | Huang_1991 | irrelevant | 0 | 0 | The paper describes a methodological approach for PET tracers (FDOPA, 15O) and does not report pharmacokinetic parameters for the drug blood_plasma. |
| popPK | Iannuzzi_2026 | irrelevant | 1 | 1 | The paper reports pharmacokinetic parameters for tenofovir (TFV) and emtricitabine (FTC), not for the drug "blood_plasma". |
| popPK | Imaz_2017 | irrelevant | 0 | 0 | no_text gate: only 67 chars of text extracted (&lt; 400) |
| PD | Imaz_2017 | not_relevant | 0 | 0 | The paper reports pharmacokinetic concentrations of elvitegravir in seminal plasma, not a pharmacodynamic or exposure-response relationship with numeric PD parameters. |
| popPK | Imaz_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of bictegravir, not blood_plasma. |
| PD | Imaz_2021 | not_relevant | 3 | 2 | The study reports PK concentrations and viral load decay kinetics separately, but does not perform a concentration-effect analysis or fit a PD model to derive numeric parameters like Emax or EC50 from the data. |
| popPK | Inglese_2022 | irrelevant | 0 | 0 | The paper focuses on deep learning for PET diagnostic accuracy in breast cancer and does not report pharmacokinetic parameters for the drug blood_plasma. |
| PGx | James_2023 | not_relevant | 0 | 0 | The paper describes standard ADME/PK in healthy volunteers without reporting any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Johnson_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug migalastat, not blood_plasma. |
| PD | Johnson_2024 | not_relevant | 4 | 2 | The paper uses PK/PBPK modeling to select dose regimens based on exposure metrics (Cmax, Ctrough, time above EC50) but does not report a fitted PD model or numeric PD parameters (like Emax or a specific EC50 value) derived from the study data; the EC50 is referenced as a known threshold for simulation rather than estimated here. |
| popPK | Jostell_1978 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for clomethiazole, not blood_plasma. |
| popPK | Kapuruge_2022 | irrelevant | 0 | 0 | The study investigates the stability of blood plasma proteins and a specific marker (ΔS-Cys-Albumin) regarding specimen handling, not the pharmacokinetics of a drug. |
| PGx | Karbownik_2020 | not_relevant | 0 | 0 | The study investigates the effect of a drug-drug interaction (elacridar inhibiting P-gp/BCRP) on lapatinib pharmacokinetics, not the effect of a gene variant or genotype. |
| popPK | Kavanagh_2026 | irrelevant | 2 | 1 | The study focuses on the drug lithium, not blood_plasma, and does not report PK parameters for blood_plasma. |
| PD | Kavanagh_2026 | not_relevant | 0 | 0 | The paper focuses exclusively on pharmacokinetic (PK) dose prediction and concentration modeling, with no analysis of pharmacodynamic (PD) effects or exposure-response relationships. |
| popPK | Keller_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of BI 836880 (a bispecific nanobody), not blood_plasma, and explicitly states that PK data are published elsewhere. |
| popPK | Khandelwal_2022 | irrelevant | 0 | 0 | The study focuses on the drug M5717 (an anti-malarial), not blood_plasma, which is only mentioned as a biological matrix for concentration measurements. |
| PGx | Kikas_2020 | not_relevant | 0 | 0 | The paper investigates a genetic risk factor for preeclampsia and its effect on FLT1 expression/sFlt-1 levels, which is a disease biomarker/pathophysiological mechanism, not a pharmacokinetic or pharmacodynamic parameter of a drug. |
| PD | Kim_2024 | not_relevant | 2 | 1 | The paper reports PK data (dose-dependent plasma concentrations) and qualitative PD outcomes (reduction in E. coli and symptoms) but does not provide a quantitative exposure-response or dose-response model with numeric PD parameters (e.g., Emax, EC50) linking plasma levels to effect. |
| popPK | Kir_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for atenolol and metoprolol in rats, not for the subject drug blood_plasma. |
| PD | Kir_2025 | not_relevant | 0 | 0 | The paper focuses exclusively on pharmacokinetic (PK) modeling (absorption, distribution, clearance) of atenolol and metoprolol in rats; it does not report any pharmacodynamic (PD) or exposure-response relationships, nor does it provide numeric PD parameters such as Emax or EC50. |
| popPK | Klotz_1975 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for diazepam, not blood_plasma. |
| popPK | Klumpp_2022 | irrelevant | 0 | 0 | The study models the pharmacokinetics of plutonium, not the drug blood_plasma. |
| popPK | Kolodziejczyk-Czepas_2016 | irrelevant | 0 | 0 | The study is an in vitro antioxidant efficacy assay of a plant extract in blood plasma, not a pharmacokinetic study of a drug. |
| popPK | Kolodziejczyk-Czepas_2017 | irrelevant | 0 | 0 | The study is an in vitro investigation of the antioxidant and antiplatelet properties of clovamide in blood plasma, not a pharmacokinetic study of blood_plasma as a drug. |
| popPK | Kong_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for buserelin, not blood_plasma. |
| popPK | Krzyzanowska-Kowalczyk_2017 | irrelevant | 0 | 0 | The study is an in-vitro antioxidant/cytotoxicity assay of yunnaneic acid B in blood plasma, not a pharmacokinetic study of blood_plasma as a drug. |
| popPK | Kölle_1983 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for diltiazem, not for the drug blood_plasma. |
| PGx | Lazar_2023 | not_relevant | 0 | 0 | The paper focuses on plasma proteome epitome profiling for cancer biomarker discovery and does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| PD | Li_2020 | not_relevant | 0 | 0 | The paper focuses exclusively on physiologically based pharmacokinetic (PBPK) modeling of prednisolone and prednisone, reporting PK parameters like clearance and binding constants, but contains no pharmacodynamic (PD) or exposure-response analysis. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug toripalimab, not for blood_plasma. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for hydroxychloroquine (HCQ), not for the drug "blood_plasma". |
| popPK | Lloberas_2025 | irrelevant | 0 | 0 | The paper is a review of tacrolimus pharmacokinetics, which is a different drug from the subject drug blood_plasma. |
| PD | Lloberas_2025 | not_relevant | 1 | 0 | The paper is a review of pharmacokinetic (PK) modeling and therapeutic drug monitoring (TDM) strategies for tacrolimus, focusing on dose-concentration relationships and software tools, but it does not report or derive any pharmacodynamic (PD) or exposure-response parameters (e.g., Emax, EC50) for blood plasma. |
| popPK | Loesche_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of LYS006, not blood_plasma. |
| popPK | Maccecchini_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of Posiphen, not blood_plasma. |
| PD | Maccecchini_2024 | not_relevant | 0 | 0 | The paper reports comparative pharmacokinetics (PK) and population PK parameters (dose-dependent Km, Ka, F) but does not report any pharmacodynamic (PD) or exposure-response relationship for a biological effect. |
| PGx | Malik_2026 | not_relevant | 0 | 0 | The paper investigates metabolomic biomarkers for Parkinson's disease diagnosis and does not report pharmacokinetic or pharmacodynamic effects of a drug. |
| popPK | Mani_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of ixabepilone, not the pharmacokinetics of blood_plasma. |
| popPK | Mapanao_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of terbium-149 radiopeptides in mice, not the drug blood_plasma. |
| popPK | Marques_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propranolol (PROP) and omeprazole (OME), not blood_plasma. |
| PD | Marques_2026 | not_relevant | 0 | 0 | The paper focuses exclusively on pharmacokinetic (PK) modeling (PBPK and popPK) and drug-drug interactions, with no analysis of pharmacodynamic (PD) effects or exposure-response relationships. |
| PGx | Martsinkevich_1977 | not_relevant | 0 | 0 | The study examines serotonin levels in children with mental retardation and does not report a pharmacogenomic effect of a gene variant on the PK or PD of a specific drug. |
| popPK | McIntosh_1974 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of radioactive calcium (45Ca/47Ca) in rabbits, not the drug blood_plasma. |
| popPK | McLeod_2019 | irrelevant | 0 | 0 | The study focuses on PI3K inhibitors (e.g., Idelalisib, MSD-496486311) in animal models, not the pharmacokinetics of blood_plasma. |
| popPK | Melander_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cetirizine in breast milk, not for the subject drug blood_plasma. |
| PD | Melander_2025 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (popPK) model for cetirizine in breast milk to estimate infant exposure (RID), but it does not report any pharmacodynamic (PD) or exposure-response relationship for a biological effect. |
| PD | Melrose_1983 | not_relevant | 3 | 2 | The paper describes a qualitative dose-response for a biological factor (MGF) in slugs, not a pharmacodynamic model for a drug in blood plasma with extractable numeric PD parameters like Emax or EC50. |
| popPK | Mikhailova_2026 | irrelevant | 0 | 0 | The study focuses on dapagliflozin, not blood_plasma. |
| PD | Mikhailova_2026 | not_relevant | 0 | 0 | The paper focuses exclusively on developing and validating a minimal physiologically-based pharmacokinetic (mPBPK) model for dapagliflozin; it does not report any pharmacodynamic (PD) or exposure-response relationship, nor does it provide numeric PD parameters such as Emax or EC50. |
| PGx | Mizushima_2007 | not_relevant | 0 | 0 | The paper investigates stereoselective pharmacokinetics (enantiomer differences) rather than pharmacogenomic effects (gene variant/genotype differences). |
| popPK | Morgan_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amlodipine, not blood_plasma. |
| popPK | Morozova_2024 | irrelevant | 0 | 0 | The study investigates the correlation between brain perivascular spaces and blood plasma osmolality, not the pharmacokinetics of a drug. |
| popPK | Morse_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of propofol, not blood_plasma. |
| PGx | Naber_2024 | not_relevant | 0 | 0 | The paper investigates the association between apolipoprotein-CIII glycosylation and diabetes complications, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Ng_2015 | irrelevant | 0 | 0 | The study evaluates DCE-MRI analysis algorithms for tumor perfusion biomarkers in rats, not the pharmacokinetics of the drug blood_plasma. |
| PD | Niederalt_2018 | not_relevant | 0 | 0 | The paper describes a physiologically based pharmacokinetic (PBPK) model for protein distribution and clearance, but it does not report any pharmacodynamic (PD) or exposure-response relationships, nor does it provide numeric PD parameters. |
| popPK | Nielsen-Kudsk_1980 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for naproxen, not for the target drug blood_plasma. |
| popPK | Nolte_2001 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of aluminium, not blood_plasma. |
| PD | Nordberg_2012 | not_relevant | 3 | 0 | The text describes qualitative dose-response relationships and factors influencing them but does not provide numeric PD parameters, specific concentration-effect curves, or a formal PK/PD model fit. |
| popPK | Panossian_2000 | irrelevant | 0 | 0 | no_text gate: only 133 chars of text extracted (&lt; 400) |
| PD | Panossian_2000 | not_relevant | 0 | 0 | The paper focuses on pharmacokinetics and bioavailability of andrographolide, with no mention of pharmacodynamic modeling, exposure-response relationships, or dose-effect analysis. |
| popPK | Parrot_2026 | irrelevant | 0 | 0 | The paper is a review of nanoparticle pharmacokinetic modeling frameworks and does not report quantitative PK parameters for the specific drug blood_plasma. |
| PD | Parrot_2026 | not_relevant | 1 | 0 | The text is a review article discussing the conceptual framework of model-informed nanoparticle development (MIND) and PK modeling types (PBPK, PopPK) without reporting specific numeric PD parameters or exposure-response data. |
| popPK | Patlak_1985 | irrelevant | 0 | 0 | The paper describes a mathematical method for analyzing blood-to-brain transfer of test substances and does not report pharmacokinetic parameters for the drug blood_plasma. |
| popPK | Peigné_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ivabradine, not blood_plasma. |
| PD | Peigné_2016 | not_relevant | 4 | 2 | The paper assesses PK/PD using an existing adult model and concludes the relationship is conserved, but does not report new numeric PD parameters or a derived curve for the pediatric population in the provided text. |
| PGx | Perneczky_2013 | not_relevant | 0 | 0 | The paper reports biomarker concentrations in disease states, not pharmacogenomic effects on PK/PD parameters. |
| PGx | Peters_2017 | not_relevant | 0 | 0 | The study investigates the association between Type 2 Diabetes and plasma Amyloid-beta levels, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Piena_2022 | irrelevant | 0 | 0 | The study models the pharmacokinetics of aripiprazole, not blood_plasma. |
| PD | Pollard_2024 | not_relevant | 3 | 1 | The paper reports qualitative dose-response trends and significant changes in proteomic profiles at different concentrations, but it does not provide numeric PD parameters (e.g., EC50, Emax) or a quantitative concentration-effect curve for a specific pharmacodynamic endpoint. |
| popPK | Port_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a PET tracer (2C8v144), not the drug blood_plasma. |
| PGx | Prakash_2019 | not_relevant | 0 | 0 | The study explicitly states that CYP2D6 genotype had no effect on ivosidenib exposure, reporting a null result rather than a pharmacogenomic effect. |
| PGx | Purohit_2025 | not_relevant | 0 | 0 | The paper reports drug-drug interactions (DDIs) involving CYP3A inhibitors/inducers, not pharmacogenomic effects based on gene variants or genotypes. |
| popPK | Ramakrishnan_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 1α,25-Dihydroxyvitamin D3, not the drug blood_plasma. |
| popPK | Rivera_2020 | irrelevant | 0 | 0 | The paper describes an in-vitro bioassay for glucose consumption in 3T3-L1 cells and does not report pharmacokinetic parameters for the drug blood_plasma. |
| popPK | Ruiz_2019 | irrelevant | 0 | 0 | The study investigates the adsorption of proteins to gold nanoparticles, not the pharmacokinetics of a drug. |
| PD | Ruiz_2019 | not_relevant | 0 | 0 | The paper reports binding affinity (Kd) for protein adsorption to gold nanoparticles, which is a physicochemical binding parameter, not a pharmacodynamic (drug effect) or exposure-response relationship. |
| popPK | San_2019 | irrelevant | 2 | 5 | The study reports PK parameters (AUC, Cmax, Tmax) for florfenicol in Atlantic salmon, not for the subject drug blood_plasma. |
| PGx | Sawada_2025 | not_relevant | 0 | 0 | The paper reports a pharmacokinetic case study involving drug-drug interactions but does not investigate the effect of any gene variant or genotype on PK/PD parameters. |
| popPK | Schlachter_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for atogepant, not blood_plasma. |
| PD | Schlachter_2026 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (popPK) model for atogepant, detailing absorption, distribution, and elimination parameters, but it does not include a pharmacodynamic (PD) model or exposure-response analysis with numeric PD parameters (e.g., Emax, EC50). |
| popPK | Shah_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for clarithromycin, not blood_plasma. |
| PD | Shah_2025 | not_relevant | 3 | 2 | The study is a population pharmacokinetic (PK) analysis that uses simulations to assess PK/PD target attainment (AUC:MIC), but it does not fit a pharmacodynamic model or report numeric PD parameters (e.g., Emax, EC50, MIC distribution for effect). |
| PGx | Shchukin_1978 | not_relevant | 0 | 0 | The study investigates the effect of helminth metabolites on corticosterone levels in different rat lines, which is a toxicological or physiological response study, not a pharmacogenomic study of a specific drug's PK/PD. |
| PD | Silva_2024 | not_relevant | 0 | 0 | The paper focuses exclusively on population pharmacokinetic (PopPK) and semi-mechanistic absorption modeling, with no pharmacodynamic (PD) or exposure-response analysis reported. |
| PD | Silvola_2025 | not_relevant | 0 | 0 | The paper reports population pharmacokinetic (PK) models for gabapentin transfer to breast milk but does not model or report any pharmacodynamic (PD) or exposure-response relationships (e.g., pain scores vs. concentration). |
| popPK | Simeoli_2022 | irrelevant | 0 | 0 | The paper is a review of antibiotic pharmacokinetics in preterm newborns and does not contain data for the drug "blood_plasma". |
| PD | Simeoli_2022 | not_relevant | 1 | 0 | The paper is a review focusing on pharmacokinetic (PK) modeling approaches (popPK, PBPK) and physiological factors in preterm neonates; it does not report specific pharmacodynamic (PD) models, exposure-response relationships, or numeric PD parameters (e.g., Emax, EC50) for any drug. |
| popPK | Singh_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacological efficacy of a GPR109a agonist in mice, not the pharmacokinetics of blood_plasma. |
| PD | Singh_2018 | not_relevant | 2 | 1 | The paper reports an in vitro EC50 for receptor binding and qualitative in vivo efficacy (weight loss, reduced leptin/cholesterol) but does not provide a pharmacokinetic profile or an exposure-response/dose-response analysis with numeric PD parameters for plasma concentrations. |
| PD | Singh_2024 | not_relevant | 3 | 2 | The paper reports in vitro IC50 values and qualitative in vivo biochemical changes, but lacks a formal PK/PD model, exposure-response analysis, or dose-effect curve with numeric PD parameters (e.g., Emax, EC50) for the drug in vivo. |
| popPK | Sohn_2023 | irrelevant | 0 | 0 | The paper is a review of PET radiopharmaceuticals for myocardial imaging, not a pharmacokinetic study of the drug blood_plasma. |
| PGx | Stevelink_2019 | not_relevant | 0 | 0 | The paper investigates the genetic association between epilepsy and vitamin B6 metabolism, not the pharmacokinetic or pharmacodynamic effects of a specific drug. |
| PGx | Suhre_2017 | not_relevant | 0 | 0 | The paper reports protein quantitative trait loci (pQTLs) in blood plasma, which are genetic associations with protein levels, not pharmacokinetic or pharmacodynamic effects of a specific drug. |
| PD | Sun_2020 | not_relevant | 2 | 1 | The paper reports PK parameters and qualitative antitumor efficacy but does not provide numeric PD parameters (e.g., Emax, EC50) or a quantitative exposure-response/dose-response curve for the drug. |
| PGx | Sychev_2020 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (rivaroxaban with calcium channel blockers) and age, but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| PGx | Sychev_2020_2 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (rivaroxaban with calcium channel blockers) and age, but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| PGx | Sychev_2020_3 | not_relevant | 5 | 5 | The study explicitly states that none of the genetic markers affected rivaroxaban equilibrium concentration in blood plasma, and no quantitative PK/PD effect sizes are reported. |
| PGx | Takano_2016 | not_relevant | 0 | 0 | The paper investigates the relationship between one-carbon metabolism components (serine, methionine) and MTHFR genotypes in schizophrenia, but does not report a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of a specific drug. |
| PGx | Takusagawa_2012 | not_relevant | 0 | 0 | The paper identifies metabolic enzymes (CYP3A4, BChE) in vitro but does not report pharmacogenomic effects of specific gene variants on PK/PD parameters. |
| popPK | Tang_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug matrine, not blood_plasma. |
| popPK | Thomas_2022 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic studies for isoniazid, not blood_plasma. |
| PD | Thomas_2022 | not_relevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic (PopPK) models focusing on clearance and NAT2 genotype; it does not report any pharmacodynamic (PD) or exposure-response relationships. |
| PD | Titulaer_1993 | not_relevant | 2 | 1 | The paper reports PK parameters and qualitative efficacy comparisons at fixed doses, but does not provide a concentration-effect curve or numeric PD parameters (e.g., EC50, Emax) for plasma. |
| PGx | Tokar_1990 | not_relevant | 0 | 0 | The paper investigates age-related changes in prostaglandin levels in hypertension patients and healthy subjects, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Tompkins_2025 | irrelevant | 0 | 0 | The paper describes a data repository and standardization framework for HIV pharmacokinetics, not a specific study reporting quantitative PK parameters for the drug blood_plasma. |
| PD | Tompkins_2025 | not_relevant | 0 | 0 | The paper describes a data repository and standard for pharmacokinetic (PK) data, not a pharmacodynamic (PD) or exposure-response analysis with numeric parameters. |
| popPK | Ulanova_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of isoniazid (INH), not blood_plasma. |
| popPK | Valade_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for emtricitabine, not blood_plasma. |
| popPK | Valade_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of emtricitabine, not blood_plasma. |
| PD | Valade_2015 | not_relevant | 2 | 0 | The paper reports population pharmacokinetics (PK) and uses ROC/logistic regression to assess the impact of exposure on viral load detection, but it does not report a formal pharmacodynamic (PD) model or numeric PD parameters (e.g., EC50, Emax) for the exposure-response relationship. |
| popPK | Valade_2017 | irrelevant | 0 | 0 | no_text gate: only 99 chars of text extracted (&lt; 400) |
| PD | Valade_2017 | not_relevant | 0 | 0 | The paper focuses on population pharmacokinetic (PK) modeling of tenofovir in the genital tract and does not report pharmacodynamic (PD) or exposure-response relationships with numeric PD parameters. |
| PGx | Valade_2017 | not_relevant | 0 | 0 | The paper focuses on population pharmacokinetics in the genital tract and does not report pharmacogenomic effects (gene variants) on PK parameters. |
| PGx | Van_2023 | not_relevant | 0 | 0 | The paper investigates age-dependent pharmacokinetics using CYP3A4 ontogeny profiles, not specific gene variants or genotypes. |
| popPK | Veng-Pedersen_1984 | irrelevant | 0 | 0 | The paper presents a theoretical framework for pulmonary absorption and excretion of inhaled compounds, not a study of the pharmacokinetics of the drug blood_plasma. |
| popPK | Wahyulaksana_2018 | irrelevant | 0 | 0 | The study is an in-vitro phantom study using a gadolinium-based contrast agent to validate DCE-MRI acquisition protocols, not a pharmacokinetic study of the drug blood_plasma. |
| PGx | Waldmeier_2010 | not_relevant | 0 | 0 | The paper describes the pharmacokinetics of deferasirox in beta-thalassemic patients but does not report any pharmacogenomic effects (gene variants) on PK parameters. |
| PGx | Walsh_2016 | not_relevant | 0 | 0 | The paper develops a PBPK model for actinomycin D in children but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of the metabolic pathway of harmaline to harmine, not a pharmacokinetic study of blood_plasma. |
| PD | Wang_2022 | not_relevant | 0 | 0 | The paper describes in vitro metabolic kinetics (Hill equation for enzyme reaction) rather than a pharmacodynamic exposure-response or dose-response relationship for the drug in a biological system. |
| PGx | Wang_2025 | not_relevant | 0 | 0 | The paper reports a proteome-wide association study (PWAS) for cardiovascular diseases, not a pharmacogenomic effect on a drug's pharmacokinetic or pharmacodynamic parameter. |
| popPK | Wei_2017 | irrelevant | 0 | 0 | The study uses blood plasma as a compartment in a DCE-MRI pharmacokinetic model for tumor imaging, not as the subject drug for which disposition parameters are being characterized. |
| PD | Wei_2024 | not_relevant | 2 | 0 | The study reports pharmacokinetic parameters (AUC, Cmax) and qualitative spectrum-effect correlations, but does not provide a quantitative concentration-effect model or numeric PD parameters (e.g., EC50, Emax) for the plasma exposure-response relationship. |
| PGx | Williams_1976 | not_relevant | 0 | 0 | The study investigates the metabolism of an endogenous amino acid (cystine) in sheep, not the pharmacokinetics or pharmacodynamics of an exogenous drug. |
| popPK | Wójcicki_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propranolol and atenolol, not blood_plasma. |
| PD | Xing_2025 | not_relevant | 2 | 1 | The study is an epidemiological case-control analysis reporting odds ratios for disease association, not a pharmacodynamic model of drug exposure-response with parameters like Emax or EC50. |
| popPK | Yang_2016 | irrelevant | 0 | 0 | The study models the pharmacokinetics of an MRI contrast agent (tracer) in tumor tissue, not the drug blood_plasma. |
| popPK | Yang_2018 | irrelevant | 0 | 0 | The study focuses on 1α,25-dihydroxyvitamin D3 in mice, not the drug blood_plasma. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper is a review of PBPK modeling trends in China and does not report specific quantitative pharmacokinetic parameters for the drug blood_plasma. |
| PD | Yang_2025 | not_relevant | 1 | 0 | The paper is a bibliometric review of PBPK modeling trends in China and does not report specific pharmacodynamic data, exposure-response relationships, or numeric PD parameters for any drug. |
| popPK | Yanovskaya_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug IQ-1 (indenoquinoxalinone derivative), not for blood_plasma. |
| PD | Yao_2023 | not_relevant | 4 | 2 | The paper analyzes a dose-response relationship using regression models (GLM, RCS) but the provided text does not contain the specific numeric coefficients, beta values, or curve parameters required to extract a quantitative PD relationship. |
| popPK | Yu_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ofatumumab, not blood_plasma. |
| popPK | Yuan_1993 | irrelevant | 0 | 0 | The study focuses on a computer model for predicting concentrations of test chemicals (oxazepam, pentachlorophenol) in toxicology studies, not on the pharmacokinetics of the drug blood_plasma. |
| popPK | Yuan_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for diclofenac sodium, not blood_plasma. |
| PD | Zaghloul_1987 | not_relevant | 0 | 0 | The study focuses on blood protein binding and partitioning (PK parameters) rather than pharmacodynamic effects or exposure-response relationships. |
| PGx | Zhou_2025 | not_relevant | 0 | 0 | The paper investigates oxidative stress features in SLE using multi-omics and machine learning, but does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of a specific drug. |
| popPK | de_2015 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro pharmacological activity (vasodilation, platelet aggregation) of new organic nitrate derivatives, not the pharmacokinetics of blood_plasma. |
| PGx | de_2019 | not_relevant | 0 | 0 | The study evaluates the pharmacokinetics of apalutamide in healthy men but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | de_2023 | irrelevant | 0 | 0 | The study is an ecotoxicological assessment of atrazine in bullfrog tadpoles, not a pharmacokinetic study of blood_plasma. |
| PD | van_2021 | not_relevant | 1 | 1 | The paper reports an in vitro IC50 for receptor binding affinity, which is a pharmacological property, but does not report a pharmacodynamic (exposure-response) relationship or PK/PD model for the drug in vivo. |
| PGx | Špaková_2020 | not_relevant | 0 | 0 | The paper investigates biomarkers (HIF-1α, NADH) for melanoma progression and a VDR polymorphism, but does not report a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of a specific drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bblood_plasma%5D&amp;body=Drug%3A%20blood_plasma%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_blood_plasma%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-05 21:31 UTC</sub>
