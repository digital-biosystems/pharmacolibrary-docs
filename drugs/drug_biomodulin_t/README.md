<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Biomodulin T&quot;}]"></div>

# Biomodulin T

- **generic name:** Biomodulin T
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16529](https://go.drugbank.com/drugs/DB16529) · **PubChem:** none

## popPK records

_not available_

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2C19** | `Q27` · CL/F | metabolism | [Feldman_2022](drugs/drug_biomodulin_t/pgx_Feldman_2022_CYP2C19_Q27.md) | Feldman K et al., Utility of the 13 C-pantoprazole breath…, Clinical and translational… (2022) | [10.1111/cts.13232](https://doi.org/10.1111/cts.13232) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=biomodulin_t).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP2C19` metabolism | PGx paper |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 07:50 | 40:28 | 0/0/0 | 0/0/0 | 0/0/1 | 1,355,464/79,052 | einfracz / qwen3.8-27b | 37 | 16/21 | 37/0 | 0 |

## Coverage

- **PubMed hits:** 1171 matched, 349 returned
- **screened:** 30  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_16 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hansson_2016.pdf` | Hansson KM et al., Recombinant human prothrombin (MEDI8111…, Haemophilia : the official… (2016) | pd | 5 | [10.1111/hae.12861](https://doi.org/10.1111/hae.12861) | [26635073](https://www.ncbi.nlm.nih.gov/pubmed/26635073) | metadata signals extractable PD data (EC50) |
| `Li_2013.pdf` | Li Q et al., Effects of fluoride and chloride on the…, Water science and technolog… (2013) | pd | 5 | [10.2166/wst.2013.279](https://doi.org/10.2166/wst.2013.279) | [23925203](https://www.ncbi.nlm.nih.gov/pubmed/23925203) | metadata signals extractable PD data (EC50) |
| `Sow_2026.pdf` | Sow AY et al., Free Gd3+ concentration drives the accu…, Environmental toxicology an… (2026) | pd | 5 | [10.1093/etojnl/vgag107](https://doi.org/10.1093/etojnl/vgag107) | [42018761](https://www.ncbi.nlm.nih.gov/pubmed/42018761) | metadata signals extractable PD data (EC50) |
| `Wang_2008.pdf` | Wang Y et al., Semiparametric mixed-effects analysis o…, Journal of pharmacokinetics… (2008) | pd | 5 | [10.1007/s10928-008-9096-2](https://doi.org/10.1007/s10928-008-9096-2) | [18781382](https://www.ncbi.nlm.nih.gov/pubmed/18781382) | metadata signals extractable PD data (PK/PD) |
| `Bai_2016.pdf` | Bai W et al., Composition- and temperature-driven pha…, Dalton transactions (Cambri… (2016) | pd | 4 | [10.1039/c6dt00906a](https://doi.org/10.1039/c6dt00906a) | [27125262](https://www.ncbi.nlm.nih.gov/pubmed/27125262) | metadata signals extractable PD data (Emax) |
| `Chamberland_1991.pdf` | Chamberland S et al., Comparative activity of macrolides agai…, Antimicrobial agents and ch… (1991) | pd | 4 | [10.1128/AAC.35.5.903](https://doi.org/10.1128/AAC.35.5.903) | [1854172](https://www.ncbi.nlm.nih.gov/pubmed/1854172) | metadata signals extractable PD data (IC50) |
| `Höss_2011.pdf` | Höss S et al., Assessing the risk posed to free-living…, The Science of the total en… (2011) | pd | 4 | [10.1016/j.scitotenv.2011.03.041](https://doi.org/10.1016/j.scitotenv.2011.03.041) | [21511326](https://www.ncbi.nlm.nih.gov/pubmed/21511326) | metadata signals extractable PD data (EC50) |
| `Levine_2016.pdf` | Levine SL et al., Assessing the potential for interaction…, Regulatory toxicology and p… (2016) | pd | 4 | [10.1016/j.yrtph.2016.05.003](https://doi.org/10.1016/j.yrtph.2016.05.003) | [27155596](https://www.ncbi.nlm.nih.gov/pubmed/27155596) | metadata signals extractable PD data (EC50) |
| `Maliang_2021.pdf` | Maliang H et al., Bamboo Tar as a Novel Fungicide: Its Ch…, Plant disease (2021) | pd | 4 | [10.1094/PDIS-06-20-1157-RE](https://doi.org/10.1094/PDIS-06-20-1157-RE) | [32772833](https://www.ncbi.nlm.nih.gov/pubmed/32772833) | metadata signals extractable PD data (EC50) |
| `Santos_2018.pdf` | Santos FO et al., In vitro acaricide and anticholinestera…, Veterinary parasitology (2018) | pd | 4 | [10.1016/j.vetpar.2018.04.003](https://doi.org/10.1016/j.vetpar.2018.04.003) | [29773129](https://www.ncbi.nlm.nih.gov/pubmed/29773129) | metadata signals extractable PD data (EC50) |
| `Shen_2023.pdf` | Shen C et al., Establishment of monoclonal antibody an…, Analytical biochemistry (2023) | pd | 4 | [10.1016/j.ab.2023.115270](https://doi.org/10.1016/j.ab.2023.115270) | [37531991](https://www.ncbi.nlm.nih.gov/pubmed/37531991) | metadata signals extractable PD data (IC50) |
| `Simões-Silva_2016.pdf` | Simões-Silva MR et al., Phenotypic Screening In Vitro of Novel…, Antimicrobial agents and ch… (2016) | pd | 4 | [10.1128/AAC.01788-15](https://doi.org/10.1128/AAC.01788-15) | [27216059](https://www.ncbi.nlm.nih.gov/pubmed/27216059) | metadata signals extractable PD data (EC50) |
| `Singh_2007.pdf` | Singh G et al., Acute, sublethal and combination effect…, Bulletin of entomological r… (2007) | pd | 4 | [10.1017/S0007485307005019](https://doi.org/10.1017/S0007485307005019) | [17645816](https://www.ncbi.nlm.nih.gov/pubmed/17645816) | metadata signals extractable PD data (EC50) |
| `Yoneya_2005.pdf` | Yoneya T et al., Identification of a novel, orally bioav…, Anti-cancer drugs (2005) | pd | 4 | [10.1097/01.cad.0000171515.27439.de](https://doi.org/10.1097/01.cad.0000171515.27439.de) | [16027525](https://www.ncbi.nlm.nih.gov/pubmed/16027525) | metadata signals extractable PD data (IC50) |
| `Ángeles-López_2024.pdf` | Ángeles-López GE et al., Pharmacological disadvantages in the sp…, Journal of ethnopharmacology (2024) | pd | 4 | [10.1016/j.jep.2023.116978](https://doi.org/10.1016/j.jep.2023.116978) | [37524233](https://www.ncbi.nlm.nih.gov/pubmed/37524233) | metadata signals extractable PD data (EC50) |
| `Safgren_2015.pdf` | Safgren SL et al., Evaluation of CYP2D6 enzyme activity us…, Pharmacogenetics and genomi… (2015) | pgx | 8 | [10.1097/FPC.0000000000000121](https://doi.org/10.1097/FPC.0000000000000121) | [25714002](https://www.ncbi.nlm.nih.gov/pubmed/25714002) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |

<sub>queue written 2026-12-14 07:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Adavi_2021 | not_relevant | 0 | 0 | The paper studies the effect of elevated CO2 on nitrogen metabolism in wheat plants, not the pharmacogenomics of a drug. |
| popPK | Ahmadi_2026 | irrelevant | 0 | 0 | The paper is a clinical trial analysis of cognitive-behavioral therapy for insomnia and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| popPK | Ahn_2026 | irrelevant | 0 | 0 | The paper describes a geometric framework for antifungal screening and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Alatawi_2026 | irrelevant | 0 | 0 | The study focuses on the drug DH20931 and its mechanism in breast cancer, with no mention of biomodulin_t or its pharmacokinetic parameters. |
| popPK | Albernaz_2013 | irrelevant | 0 | 0 | The paper is an entomological study on insect susceptibility to a Bt toxin, not a pharmacokinetic study of biomodulin_t. |
| popPK | Aljahdali_2022 | irrelevant | 0 | 0 | The paper is an epidemiological study on sedentary behavior and cardiometabolic risk factors in Mexican youth, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Ammons_2003 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of ING-1(heMAb), a monoclonal antibody, not the drug biomodulin_t. |
| popPK | Ampratwum_1995 | irrelevant | 0 | 0 | The paper describes a fluid resuscitation model for burn injury in humans and does not involve the drug biomodulin_t or its pharmacokinetics. |
| popPK | An_2026 | irrelevant | 0 | 0 | The paper describes the structural design and in vitro binding kinetics of a protease-activatable antibody construct, not the pharmacokinetics of biomodulin_t. |
| popPK | Anderson_2021 | irrelevant | 0 | 0 | The paper studies the cortisol awakening response in humans and does not involve the drug biomodulin_t. |
| popPK | Antczak_2026 | irrelevant | 0 | 0 | The paper describes a genetic tool for protein depletion in mice and does not report pharmacokinetic parameters for the drug biomodulin_t. |
| PGx | Arnst_2026 | not_relevant | 0 | 0 | The paper reports in vitro metabolic profiling of novel cathinones and does not investigate the impact of specific gene variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Atbasoglu_2018 | not_relevant | 0 | 0 | The paper investigates the association between schizotypy and insulin resistance in schizophrenia siblings, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of biomodulin_t. |
| PGx | Bahnassy_2023 | not_relevant | 0 | 0 | The paper focuses on the mechanisms of endocrine therapy resistance in HER2+/ER+ breast cancer cell lines and does not report pharmacogenomic effects on the PK or PD of biomodulin_t. |
| PGx | Bahnassy_2023_2 | not_relevant | 0 | 0 | The paper investigates mechanisms of endocrine therapy resistance in breast cancer cell lines and does not report pharmacogenomic effects on the PK or PD of biomodulin_t. |
| popPK | Bai_2016 | irrelevant | 0 | 0 | The paper describes the electromechanical properties of lead-free ceramics (Bi0.5Na0.5TiO3-based) and contains no pharmacokinetic data for the drug biomodulin_t. |
| popPK | Bai_2016_2 | irrelevant | 0 | 0 | The paper is a materials science study on perovskite ceramics and contains no pharmacokinetic data for biomodulin_t. |
| popPK | Barfod_2010 | irrelevant | 0 | 0 | The study investigates the toxicological effects of Bacillus thuringiensis biopesticides in mice and does not report pharmacokinetic parameters for the drug biomodulin_t. |
| popPK | Bhatnagar_2026 | irrelevant | 0 | 0 | The paper is a study protocol for a clinical trial on vitamin D supplementation and preterm birth, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Bhattacharyya_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of panitumumab, not biomodulin_t. |
| popPK | Bielski_2025 | irrelevant | 0 | 0 | The paper describes the efficacy of a bispecific antibody in cancer cell lines and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Birg_2021 | irrelevant | 0 | 0 | The paper is a clinical study on traumatic brain injury focusing on brain temperature and intracranial pressure, and does not contain any pharmacokinetic data for biomodulin_t. |
| popPK | Blomley_1996 | irrelevant | 0 | 0 | The paper is a review on renal function quantification using CT contrast media and does not study the pharmacokinetics of biomodulin_t. |
| PGx | Boaventura_2020 | not_relevant | 0 | 0 | The paper reports insecticide resistance in an insect pest (Spodoptera frugiperda) due to a target-site mutation, which is not a pharmacogenomic effect on a PK or PD parameter in humans or a relevant biological model for the drug biomodulin_t. |
| popPK | Bozok_2026 | irrelevant | 0 | 0 | The study investigates the effects of a Juniperus oxycedrus extract on endotoxemia in rats and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Brévault_2009 | irrelevant | 0 | 0 | The paper is an entomological study on insect susceptibility to Bt toxins, not a pharmacokinetic study of biomodulin_t. |
| popPK | Cao_2026 | irrelevant | 0 | 0 | The paper studies gadolinium-based contrast agents for MRI, not the pharmacokinetics of biomodulin_t. |
| PGx | Caprio_2019 | not_relevant | 0 | 0 | The paper discusses insect resistance to Bt toxins in an agroecosystem, not human pharmacogenomics or PK/PD parameters. |
| popPK | Chandrasena_2018 | irrelevant | 0 | 0 | The paper studies insect resistance to a Bt toxin (Cry1F) and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| popPK | Chen_2019 | irrelevant | 0 | 0 | The paper describes the synthesis and biological activity of novel chemical compounds, not the pharmacokinetics of biomodulin_t. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper is a study on heat stress in dairy cows and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| popPK | Chen_2024_2 | irrelevant | 0 | 0 | The paper describes the design and target identification of novel phenylalanine derivatives for antibacterial activity in bacteria, not the pharmacokinetics of biomodulin_t. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study focuses on thermoregulation and immunity in Holstein calves and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper is a behavioral study on accelerometer wear time in preschoolers and caregivers, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Chien_2016 | irrelevant | 0 | 0 | The paper is a statistical genetics study on rare variant association tests and contains no pharmacokinetic data for biomodulin_t. |
| popPK | Claußen_2025 | irrelevant | 0 | 0 | The paper is a clinical trial on resistance training and cognitive performance in older adults, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Conklin_2017 | irrelevant | 0 | 0 | The paper is a clinical trial on cognitive training in childhood cancer survivors and contains no pharmacokinetic data for biomodulin_t. |
| popPK | Conway_2019 | irrelevant | 0 | 0 | The paper is a clinical study on sexual adjustment in cervical cancer patients and does not report any pharmacokinetic parameters for biomodulin_t. |
| popPK | Cook_1982 | irrelevant | 0 | 0 | The study investigates hepatic function using bromsulphthalein (BSP) as a probe in leprosy patients and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Courtney_2021 | irrelevant | 0 | 0 | The paper is a study on sleep tracking algorithms using the activPAL device and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| PGx | Cousillas-Boam_2020 | not_relevant | 0 | 0 | The paper studies the effect of Holstein genotype on immune responses to LPS, not the pharmacokinetics or pharmacodynamics of biomodulin_t. |
| popPK | Cruz_1994 | irrelevant | 0 | 0 | The paper investigates bacterial translocation across Caco-2 cell monolayers and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Dai_2022 | irrelevant | 0 | 0 | The paper describes the synthesis and biological activity of ferulic acid derivatives as pesticides, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Dai_2022_2 | irrelevant | 0 | 0 | The paper describes the synthesis and antiviral activity of sclareolide derivatives against plant viruses, with no pharmacokinetic data for biomodulin_t. |
| popPK | Di_2025 | irrelevant | 0 | 0 | The study focuses on sorafenib delivery via nanoparticles and does not report pharmacokinetic parameters for biomodulin_t. |
| PGx | Dively_2023 | not_relevant | 0 | 0 | The paper reports on insect resistance to Bt toxins in corn, not human pharmacogenomics or PK/PD parameters of a drug. |
| popPK | Dobosz_2026 | irrelevant | 0 | 0 | The paper is a study on augmented-reality head-mounted displays for endoscopy and contains no pharmacokinetic data for biomodulin_t. |
| PGx | Drag_2017 | not_relevant | 0 | 0 | The paper investigates gene expression biomarkers for boar taint in pigs, not the pharmacogenomic effect of a gene variant on the PK/PD of a specific drug. |
| PGx | Durán_2025 | not_relevant | 0 | 0 | The paper investigates the role of the protein MAGMAS in docetaxel resistance in prostate cancer, not the effect of a human gene variant on the PK or PD of biomodulin_t. |
| popPK | Dyer_2013 | irrelevant | 0 | 0 | The paper is an entomological study on the rearing of western bean cutworm and its susceptibility to Bt toxins, containing no pharmacokinetic data for biomodulin_t. |
| PGx | El_2009 | not_relevant | 0 | 0 | The paper investigates viral mutations (HCV IRES) affecting treatment response, not human host pharmacogenomics (gene variants affecting drug PK/PD). |
| popPK | Eldefrawy_2013 | irrelevant | 0 | 0 | The paper is a cost-effectiveness analysis of prostate cancer treatments and contains no pharmacokinetic data for biomodulin_t. |
| PGx | Fantoukh_2019 | not_relevant | 0 | 0 | The paper investigates the inhibitory effects of plant metabolites on CYP enzymes but does not report any pharmacogenomic effects (gene variants) on the PK or PD of a specific drug. |
| popPK | Farhan_2018 | irrelevant | 0 | 0 | The paper reports insecticidal toxicity (LC50/EC50) of Vip3A protein in moths, not pharmacokinetic parameters for biomodulin_t. |
| popPK | Faxon_1982 | irrelevant | 0 | 0 | The study investigates the hemodynamic effects of captopril in heart failure patients and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Fay_2022 | irrelevant | 0 | 0 | The study focuses on the radiolabeling and PET imaging of a DARPin protein, not the pharmacokinetics of the drug biomodulin_t. |
| PGx | Ferraccioli_2007 | not_relevant | 2 | 1 | The text is a general review of pharmacogenetics in rheumatology and does not report specific pharmacokinetic or pharmacodynamic effects of gene variants on the drug biomodulin_t. |
| popPK | First_2023 | irrelevant | 0 | 0 | The paper describes immunological mechanisms of Bordetella infection and does not report any pharmacokinetic parameters for biomodulin_t. |
| popPK | Fleming_2025 | irrelevant | 0 | 0 | The paper investigates the immunological mechanisms of extracellular vesicles in infection models and does not report any pharmacokinetic parameters for biomodulin_t. |
| popPK | Fonseca-Berzal_2016 | irrelevant | 0 | 0 | The paper describes in-vitro mechanistic studies on Trypanosoma cruzi and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Fukuoka_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of midazolam, not biomodulin_t. |
| popPK | García-Quiroz_2016 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of calcitriol on cathelicidin gene expression in breast cancer cells and mice, not the pharmacokinetics of biomodulin_t. |
| popPK | Gaspari_1987 | irrelevant | 0 | 0 | The study focuses on aspirin (ASA) pharmacokinetics and hemostasis in uremia, not biomodulin_t. |
| PGx | Gassmann_2012 | not_relevant | 0 | 0 | The paper discusses pest resistance evolution to Bt toxins and fitness costs, not human pharmacogenomics or PK/PD parameters of a drug. |
| popPK | Ghalib_1985 | irrelevant | 0 | 0 | The paper describes virological and clinical responses to bluetongue virus infection in sheep and does not report pharmacokinetic parameters for the drug biomodulin_t. |
| popPK | Goeyvaerts_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug mosnodenvir, not biomodulin_t. |
| PGx | Gong_2010 | not_relevant | 0 | 0 | The paper investigates tumor-initiating cell markers and chemoresistance mechanisms, not the effect of a specific gene variant on the pharmacokinetics or pharmacodynamics of biomodulin_t. |
| popPK | Guizani_2023 | irrelevant | 0 | 0 | The paper is a plant physiology study on wheat drought stress and contains no pharmacokinetic data for biomodulin_t. |
| popPK | Guo_2019 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial/antiviral activity of chalcone derivatives, not the pharmacokinetics of biomodulin_t. |
| popPK | Guo_2024 | irrelevant | 0 | 0 | The paper describes a fluorescent probe for bacterial detection and antibacterial activity, not the pharmacokinetics of biomodulin_t. |
| popPK | Gustafson_2006 | irrelevant | 0 | 0 | The paper is an ecological modeling study on insect resistance to Bt cotton and contains no pharmacokinetic data for biomodulin_t. |
| popPK | Gutierrez-Moreno_2020 | irrelevant | 0 | 0 | The paper reports on insect susceptibility to Bt proteins (LC50/EC50) and does not contain pharmacokinetic data for biomodulin_t. |
| popPK | Habra_2023 | irrelevant | 0 | 0 | The paper describes a protocol for generating 3D cancer cell spheroids and testing carnosine efficacy, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Hallenbeck_2026 | irrelevant | 0 | 0 | The paper is a study on physical activity and sleep in postpartum women and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| popPK | Hansson_2016 | irrelevant | 0 | 0 | The study evaluates the pharmacodynamic effects of recombinant human prothrombin (MEDI8111) on bleeding in mice, not the pharmacokinetics of biomodulin_t. |
| PGx | Harvey_2016 | not_relevant | 0 | 0 | The paper studies the effect of PPIs on CYP2C19 activity and clopidogrel response, not the pharmacogenomics of biomodulin_t. |
| popPK | Hebra_1994 | irrelevant | 0 | 0 | The paper describes a study on bacterial translocation in piglets and does not report any pharmacokinetic parameters for biomodulin_t. |
| PGx | Heckel_1999 | not_relevant | 0 | 0 | The paper discusses insect resistance to Bt toxins, not human pharmacogenomics or PK/PD parameters of a drug. |
| popPK | Ho_2025 | irrelevant | 0 | 0 | The paper focuses on pharmacodynamic modeling of antibiotic efficacy against bacteria, not the pharmacokinetics of the drug biomodulin_t. |
| popPK | Hochhalter_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of clindamycin, not biomodulin_t. |
| popPK | Horikoshi_2019 | irrelevant | 0 | 0 | The paper is a toxicology study on insecticide resistance in insects, not a pharmacokinetic study of the drug biomodulin_t. |
| popPK | Hossain_2022 | irrelevant | 0 | 0 | The study focuses on sydnone compounds (MC-182, MC-454, etc.) and does not involve the drug biomodulin_t. |
| PGx | Huang_2015 | not_relevant | 0 | 0 | The paper investigates the association between a PPARD polymorphism and disease risk (ICH/brain tumors) and lipid levels, not the pharmacokinetic or pharmacodynamic parameters of a specific drug (biomodulin_t). |
| popPK | Höss_2011 | irrelevant | 0 | 0 | The paper is an ecological risk assessment of a genetically modified maize protein (Cry3Bb1) on soil nematodes, not a pharmacokinetic study of the drug biomodulin_t. |
| PGx | Iwabuchi_2023 | not_relevant | 0 | 0 | The paper studies insect susceptibility to Bt toxins, not human pharmacogenomics or the PK/PD of biomodulin_t. |
| popPK | Jeng_1992 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on the estrogenic potential of progestins in breast cancer cells and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Jia_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the drug TAK-071, not biomodulin_t. |
| popPK | Jiang_2020 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial activity of myricetin derivatives, not the pharmacokinetics of biomodulin_t. |
| popPK | Jiao_2016 | irrelevant | 0 | 0 | The paper reports toxicity (EC50) of Bt proteins to insects, not pharmacokinetic parameters for biomodulin_t. |
| popPK | Jin_2026 | irrelevant | 0 | 0 | The paper is a psychosocial intervention study for colorectal cancer patients and spouses, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Jing_2024 | irrelevant | 0 | 0 | The paper describes a drug delivery system for a TGF-β inhibitor in osteoarthritis and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Jung_2024 | irrelevant | 0 | 0 | The paper describes an MRI-based probe for ROS imaging and doxorubicin delivery, not the pharmacokinetics of biomodulin_t. |
| PGx | Karbownik_2020 | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (elacridar modulating lapatinib PK) in rats, not a pharmacogenomic effect (gene variant/genotype) on a PK/PD parameter. |
| PGx | Karmakar_2015 | not_relevant | 0 | 0 | The study investigates food-drug interactions (beverages) affecting carbamazepine, not pharmacogenomic effects of gene variants. |
| PGx | Kasperowicz_2026 | not_relevant | 0 | 0 | The paper discusses the effect of fluorination on the physicochemical properties and inhibitory activity of benzotriazole derivatives, not the effect of a human gene variant on the PK/PD of a specific drug. |
| popPK | Ketchemen_2023 | irrelevant | 0 | 0 | The paper studies anti-HER2 antibody-drug conjugates (trastuzumab and pertuzumab), not the drug biomodulin_t. |
| PGx | Khattab_2021 | not_relevant | 0 | 0 | The paper studies plant resistance to fungal disease and stilbene metabolism, not human pharmacogenomics or the PK/PD of a drug. |
| popPK | Khorrami_2019 | irrelevant | 0 | 0 | The paper describes the synthesis of silver nanoparticles and their in-vitro cytotoxicity/antioxidant activity, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Klingelhoeffer_2012 | irrelevant | 0 | 0 | The paper is an in-vitro study on ascorbic acid and catalase in cancer cells, unrelated to the pharmacokinetics of biomodulin_t. |
| popPK | Kong_2025 | irrelevant | 0 | 0 | The paper describes a software framework (PKPy) and uses Theophylline as a test case, not biomodulin_t. |
| popPK | Kozak_2025 | irrelevant | 0 | 0 | The paper is a longitudinal observational study on sleep duration and obesity risk in college students, containing no pharmacokinetic data or mention of the drug biomodulin_t. |
| popPK | Kozak_2026 | irrelevant | 0 | 0 | The study examines sleep duration and body composition in college students and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| PGx | Kumar_2010 | not_relevant | 0 | 0 | The paper describes a computational method for predicting MHC-peptide binding affinity and does not report pharmacogenomic effects on the PK or PD of a specific drug. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The paper describes a machine learning framework for molecular representation and does not contain any pharmacokinetic data for biomodulin_t. |
| popPK | Kwack_2026 | irrelevant | 0 | 0 | The study focuses on warfarin, theophylline, and tobramycin, not biomodulin_t. |
| popPK | Kölmel_2026 | irrelevant | 0 | 0 | The paper is a radiobiological modeling study of prostate cancer response to radiotherapy and does not report pharmacokinetic parameters for the drug biomodulin_t. |
| popPK | Künnert_1988 | irrelevant | 0 | 0 | The paper is a study on dietary fats and aortic lipid deposits in pigs, with no mention of biomodulin_t or pharmacokinetic parameters. |
| PGx | Labourel_2019 | not_relevant | 0 | 0 | The paper describes the structural and functional analysis of a microbial enzyme (GH138) and does not report any pharmacogenomic effects on the PK or PD of a drug. |
| popPK | Lai_2026 | irrelevant | 0 | 0 | The paper describes electrochemical COF membranes and proton transport, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Lane_2022 | irrelevant | 0 | 0 | The paper is a clinical trial analyzing quality of life outcomes for prostate cancer treatments and does not contain any pharmacokinetic data for biomodulin_t. |
| popPK | Langton_2020 | irrelevant | 0 | 0 | The paper is a clinical study on bronchial thermoplasty for asthma and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Larimer_2014 | irrelevant | 0 | 0 | The paper describes a peptide for SPECT imaging of breast cancer and does not involve the drug biomodulin_t or its pharmacokinetics. |
| popPK | Latourette_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of MRI contrast agents (gadoxetate disodium and gadobenate dimeglumine) in dogs and pigs, not biomodulin_t. |
| PGx | Le_2022 | not_relevant | 0 | 0 | The paper investigates microbiome interactions with dietary cholesterol, not the pharmacogenomics of a specific drug (biomodulin_t). |
| popPK | Leber_2019 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for the drug BT-11, not biomodulin_t. |
| popPK | Leber_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of BT-11, not biomodulin_t. |
| PGx | Lei_2014 | not_relevant | 0 | 0 | The paper studies insect transcriptome response to a Bt toxin, not human pharmacogenomics or PK/PD parameters of a drug. |
| popPK | Leite_2018 | irrelevant | 0 | 0 | The paper reports insecticidal susceptibility (LC50/EC50) of moths to Vip3Aa20, not pharmacokinetic parameters for biomodulin_t. |
| popPK | Levine_2016 | irrelevant | 0 | 0 | The paper describes insecticidal activity of genetically engineered cotton proteins against cotton bollworms and contains no pharmacokinetic data for biomodulin_t. |
| popPK | Li_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Rhein (a component of rhubarb), not biomodulin_t. |
| popPK | Li_2013_2 | irrelevant | 0 | 0 | The paper studies the toxic effects of fluoride and chloride on algae growth, not the pharmacokinetics of biomodulin_t. |
| PGx | Li_2022 | not_relevant | 0 | 0 | The paper studies insecticide susceptibility in Spodoptera frugiperda, not the pharmacokinetics or pharmacodynamics of biomodulin_t. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper describes the discovery of FtsZ inhibitors (compound B6) and their in vitro/in vivo antibacterial activity, not the pharmacokinetics of biomodulin_t. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study reports PK parameters for BT-114143, not biomodulin_t. |
| popPK | Liang_2017 | irrelevant | 0 | 0 | The study investigates the toxicological effects of benzotriazole in fish, not the pharmacokinetics of biomodulin_t. |
| popPK | Lim_1993 | irrelevant | 0 | 0 | The paper reports clinical efficacy and safety of multidrug therapy for leprosy, not pharmacokinetic parameters for biomodulin_t. |
| popPK | Lin_2026 | irrelevant | 0 | 0 | The paper is a methodological simulation study for pharmacometric modeling and does not report PK parameters for the specific drug biomodulin_t. |
| popPK | Liu_2014 | irrelevant | 0 | 0 | The paper describes the in vitro potency and in vivo antitumor efficacy of immunoRNases, but does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for biomodulin_t. |
| PGx | Liu_2019 | not_relevant | 0 | 0 | The paper studies genetic associations with fat deposition traits in cattle, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Liu_2021 | irrelevant | 0 | 0 | The paper describes the design and synthesis of myricetin derivatives for antibacterial/antiviral activity, not the pharmacokinetics of biomodulin_t. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper studies insect susceptibility to Bt toxins, not the pharmacokinetics of biomodulin_t. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The study focuses on the clinical efficacy and safety of tirofiban in stroke patients, not the pharmacokinetics of biomodulin_t. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial activity of novel compounds against a bacterial pathogen, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Liénard_2006 | irrelevant | 0 | 0 | The paper is a study on physician communication skills and patient anxiety, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Locchi_2001 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of parathyroid hormone (PTH), not biomodulin_t. |
| popPK | Loges_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for bemcentinib, not biomodulin_t. |
| popPK | Lucchesi_2013 | irrelevant | 0 | 0 | The paper is a review on viral infections and autoimmune diseases, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Luo_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro anti-virulence activity of acylhydrazone derivatives against bacteria, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Lyu_2021 | irrelevant | 0 | 0 | The paper describes a nanotheranostic platform for cancer brachytherapy and does not report pharmacokinetic parameters for the drug biomodulin_t. |
| popPK | Maass_2016 | irrelevant | 0 | 0 | The study focuses on the cellular processing kinetics of a Trastuzumab-Maytansinoid ADC in cell lines, not the pharmacokinetics of biomodulin_t. |
| PGx | MacPherson_2023 | not_relevant | 0 | 0 | The paper describes the synthesis and pharmacokinetics of a radioimmunoconjugate in mice but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Maldonado-Montoro_2016 | not_relevant | 0 | 0 | The paper reports pharmacogenomic associations with clinical response (EULAR, DAS28) for tocilizumab, not for the drug biomodulin_t. |
| popPK | Maliang_2021 | irrelevant | 0 | 0 | The paper studies bamboo tar as a fungicide in plants and contains no pharmacokinetic data for biomodulin_t. |
| popPK | Mallick_2007 | irrelevant | 0 | 0 | The paper describes an immunological study on a Brucella vaccine in mice and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Marent_2026 | irrelevant | 0 | 0 | The paper is an observational study on movement behaviors and cognitive function, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Marwaha_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of pemetrexed (PMX), not biomodulin_t. |
| popPK | Maskevich_2022 | irrelevant | 0 | 0 | The paper is a behavioral study on adolescent sleep planning and does not involve the drug biomodulin_t or any pharmacokinetic analysis. |
| PGx | Mavridis_2025 | not_relevant | 0 | 0 | The paper reports insecticide resistance mutations in a pest species, not a pharmacogenomic effect on a PK/PD parameter for a drug. |
| popPK | Mbougnia_2026 | irrelevant | 0 | 0 | The paper is a systematic review of African medicinal plants for breast cancer and does not contain pharmacokinetic data for biomodulin_t. |
| popPK | McCarthy_2026 | irrelevant | 0 | 0 | The study focuses on vancomycin pharmacokinetics, not biomodulin_t. |
| popPK | McCulloch_2009 | irrelevant | 0 | 0 | The paper is a developmental biology study on mouse syndactyly and ADAMTS proteases, containing no pharmacokinetic data for biomodulin_t. |
| PGx | McCulloch_2009 | not_relevant | 0 | 0 | The paper describes developmental biology mechanisms involving ADAMTS proteases and versican, not the pharmacogenomics of a drug. |
| popPK | Merckaert_2008 | irrelevant | 0 | 0 | The paper is a study on physician communication skills and distress detection, containing no pharmacokinetic data for biomodulin_t. |
| PGx | Michiels_2007 | not_relevant | 0 | 0 | The paper discusses the treatment of von Willebrand disease subtypes with DDAVP and concentrates, but does not report pharmacogenomic effects of gene variants on the PK/PD parameters of the specific drug 'biomodulin_t'. |
| popPK | Miller_2011 | irrelevant | 0 | 0 | The study investigates the toxicological effects of selenium on cortisol secretion in fish cells and does not involve the drug biomodulin_t or its pharmacokinetics. |
| PGx | Miuma_2016 | not_relevant | 0 | 0 | The paper reports clinical efficacy and safety outcomes of a drug regimen in liver transplant recipients but does not investigate the impact of host gene variants on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Morandini_2010 | not_relevant | 0 | 0 | The paper discusses genetic engineering of plants to reduce allergens and toxins, not human pharmacogenomics or the PK/PD of a specific drug. |
| popPK | Morgan_2010 | irrelevant | 0 | 0 | The paper is a clinical outcome study for chronic hepatitis C treatment and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Müller_2013 | irrelevant | 0 | 0 | The paper is a review of endoscopic treatments for achalasia and does not contain any pharmacokinetic data for biomodulin_t. |
| PGx | Naik_2018 | not_relevant | 0 | 0 | The paper investigates the mechanism of chemoresistance in breast cancer cells involving NRP-1 and TNC, but does not report pharmacogenomic effects on the PK or PD parameters of biomodulin_t. |
| popPK | Nakai_2026 | irrelevant | 0 | 0 | The paper studies PSA kinetics in prostate cancer patients and does not involve the drug biomodulin_t. |
| PGx | Ngona_2026 | not_relevant | 0 | 0 | The paper discusses insect resistance to Bt corn (Cry1F protein) and does not involve human pharmacogenomics or the drug biomodulin_t. |
| popPK | Nyangwa_2021 | irrelevant | 0 | 0 | The paper is a study protocol for tuberculosis drugs and does not mention biomodulin_t or provide any pharmacokinetic data for it. |
| popPK | Nyangwa_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of anti-tuberculosis drugs (bedaquiline, pretomanid, linezolid, moxifloxacin, clofazimine) and does not mention or measure biomodulin_t. |
| popPK | Nyangwa_2026_2 | irrelevant | 0 | 0 | The study investigates pharmacokinetics of tuberculosis drugs (bedaquiline, pretomanid, linezolid, etc.) and does not mention or report data for biomodulin_t. |
| popPK | Ollivier_2020 | irrelevant | 0 | 0 | The paper is a clinical study on prostate brachytherapy dosimetry and toxicity, containing no pharmacokinetic data for biomodulin_t. |
| PGx | Opdam_2015 | not_relevant | 0 | 0 | The paper studies CYP2D6 metabolism using dextromethorphan as a probe, not the drug biomodulin_t. |
| popPK | Oreskovic_2015 | irrelevant | 0 | 0 | The paper is a study on adolescent physical activity and built environment use, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Padhye_2010 | irrelevant | 0 | 0 | The paper focuses on the synthesis and in-vitro antioxidant/anticancer activity of fluorinated chalcones, not the pharmacokinetics of biomodulin_t. |
| popPK | Pandey_2026 | irrelevant | 0 | 0 | The paper is a mathematical modeling study of the COVID-19 pandemic using fractional calculus and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| popPK | Peng_2021 | irrelevant | 0 | 0 | The paper describes the antibacterial and antiviral activities of chemical derivatives and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| popPK | Pereira_2021 | irrelevant | 0 | 0 | The paper studies the toxicity of a bioinsecticide (Hv1a/Spear) on insects, not the pharmacokinetics of biomodulin_t. |
| popPK | Pereira_2022 | irrelevant | 0 | 0 | The paper reports toxicity (LC50/EC50) of a biopesticide against corn rootworms, not pharmacokinetic parameters for biomodulin_t. |
| popPK | Podoprigora_2015 | irrelevant | 0 | 0 | The paper is a review on bacterial translocation and intestinal barrier mechanisms, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Polanco_2022 | irrelevant | 0 | 0 | The paper describes an in-vitro imaging method for breast cancer cell lines and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Porz_2016 | irrelevant | 0 | 0 | The paper is a study on brain tumor image segmentation methods and contains no pharmacokinetic data for biomodulin_t. |
| PGx | Qi_2015 | not_relevant | 0 | 0 | The paper studies the effect of RNAi silencing of the arginine kinase gene on larval development in Helicoverpa armigera, which is a pest control study and does not involve the pharmacokinetics or pharmacodynamics of the drug biomodulin_t. |
| popPK | Randell_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of furosemide, not biomodulin_t. |
| popPK | Rao_2020 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial activity of 1,4-benzoxazin-3-one derivatives against plant pathogens, not the pharmacokinetics of biomodulin_t. |
| popPK | Rao_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial activity of benzisothiazolinone derivatives for plant disease management, not the pharmacokinetics of biomodulin_t. |
| popPK | Raymenants_2026 | irrelevant | 0 | 0 | The paper is a diagnostic study on retrograde cricopharyngeus dysfunction using manometry and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| popPK | Reeves_2023 | irrelevant | 0 | 0 | The paper focuses on the pharmacodynamics and mathematical modeling of the monoclonal antibody VRC01 in HIV-1, not the pharmacokinetics of biomodulin_t. |
| popPK | Rerksuppaphol_2004 | irrelevant | 0 | 0 | The paper is a clinical study on the natural history of Hepatitis C in children and does not report pharmacokinetic parameters for biomodulin_t. |
| PGx | Resutik_2023 | not_relevant | 0 | 0 | The paper evaluates forensic ancestry inference panels and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Rosu_2015 | not_relevant | 0 | 0 | The paper is a case report of spontaneous clearance of acute Hepatitis C and does not report any pharmacokinetic or pharmacodynamic effects of a drug (biomodulin_t) or any pharmacogenomic analysis. |
| popPK | Safgren_2015 | irrelevant | 0 | 0 | The study focuses on CYP2D6 activity and tamoxifen/endoxifen pharmacokinetics, not biomodulin_t. |
| popPK | Sakr_1997 | irrelevant | 0 | 0 | The paper studies chylomicron size and fatty acid composition in humans, not the pharmacokinetics of biomodulin_t. |
| popPK | Santos-Amaya_2017 | irrelevant | 0 | 0 | The paper studies insect resistance to a Bt protein (Cry1F) and contains no pharmacokinetic data for the drug biomodulin_t. |
| PGx | Santos-Amaya_2017 | not_relevant | 0 | 0 | The paper discusses insect resistance to a Bt toxin (Cry1F), not human pharmacogenomics or PK/PD parameters of a drug. |
| popPK | Santos_2017 | irrelevant | 0 | 0 | The study is an in vitro pharmacological evaluation of plant extracts for anthelmintic activity and does not involve the drug biomodulin_t or any pharmacokinetic modeling. |
| popPK | Santos_2018 | irrelevant | 0 | 0 | The paper describes in vitro acaricide activity of plant extracts against ticks and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| popPK | Sato-Takada_2022 | irrelevant | 0 | 0 | The paper is a retrospective cohort study on parvovirus enteritis in dogs and does not contain any pharmacokinetic data for biomodulin_t. |
| popPK | Seeland_2012 | irrelevant | 0 | 0 | The paper is an ecotoxicological study on benzotriazoles in aquatic organisms and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| popPK | Seledtsov_2017 | irrelevant | 0 | 0 | The paper discusses immunological mechanisms of immune memory and B-T cell interactions, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Sethiya_2026 | irrelevant | 0 | 0 | The paper describes the design and in-vitro antiviral evaluation of ProTide analogues, not the pharmacokinetics of biomodulin_t. |
| popPK | Shao_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial activity of quinazolinone derivatives, not the pharmacokinetics of biomodulin_t. |
| PGx | Shifon_2025 | not_relevant | 0 | 0 | The paper analyzes transcriptomic changes in a cell line to understand resistance mechanisms, but does not report pharmacogenomic effects on PK or PD parameters for biomodulin_t. |
| popPK | Si_2024 | irrelevant | 0 | 0 | The paper describes a pretargeting delivery platform for HER2+ breast cancer using trastuzumab and uSPIO, and does not report pharmacokinetic parameters for the drug biomodulin_t. |
| popPK | Siegfried_2005 | irrelevant | 0 | 0 | The paper studies the susceptibility of western corn rootworm to a Bacillus thuringiensis toxin, not the pharmacokinetics of biomodulin_t. |
| popPK | Siegfried_2014 | irrelevant | 0 | 0 | The paper is about insect resistance to Bt toxins in corn, not the pharmacokinetics of biomodulin_t. |
| popPK | Simões-Silva_2016 | irrelevant | 0 | 0 | The paper is an in vitro phenotypic screening study of novel amidines against Trypanosoma cruzi and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Singh_2007 | irrelevant | 0 | 0 | The paper studies the toxicological effects of insecticides on larvae and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| PGx | Singh_2025 | not_relevant | 0 | 0 | The paper describes the discovery and mechanism of a new antiviral compound (TMD) but does not report any pharmacogenomic effects (gene variants) on its PK or PD parameters. |
| popPK | Sinha_1990 | irrelevant | 0 | 0 | The study investigates the effects of fish oil on glomerular function in diabetic rats and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Sow_2026 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| popPK | Spaan_2015 | irrelevant | 0 | 0 | The paper is an immunological study on T and B cell interactions in HCV infection and contains no pharmacokinetic data for biomodulin_t. |
| popPK | Straathof_2024 | irrelevant | 0 | 0 | The paper describes multibody dynamic modeling of brachytherapy instruments and contains no pharmacokinetic data for biomodulin_t. |
| PGx | Strauss_2020 | not_relevant | 0 | 0 | The paper describes the pathophysiology and management of Crigler-Najjar Syndrome Type 1 (a genetic disorder affecting bilirubin metabolism) but does not report pharmacogenomic effects on the PK/PD of a specific drug named 'biomodulin_t'. |
| popPK | Streeper_2006 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic/cytotoxicity study of AZD3409, not a pharmacokinetic study of biomodulin_t. |
| popPK | Su_2021 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial activity of novel pyrimidine derivatives, not the pharmacokinetics of biomodulin_t. |
| popPK | Suthahar_2026 | irrelevant | 0 | 0 | The paper is a systematic review of 5-fluorouracil pharmacokinetics, not biomodulin_t. |
| popPK | Szpunar_2021 | irrelevant | 0 | 0 | The paper is a study on physical activity in children and does not contain any pharmacokinetic data for biomodulin_t. |
| PGx | Tabashnik_2023 | not_relevant | 0 | 0 | The paper discusses insect resistance to Bt crops, not human pharmacogenomics or PK/PD parameters of a drug. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements in breast cancer and does not mention biomodulin_t or report any pharmacokinetic parameters for it. |
| popPK | Tanaka_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vancomycin, not biomodulin_t. |
| PGx | Tandy_2023 | not_relevant | 0 | 0 | The paper discusses insect resistance to Bt crops (Cry1F) via gene sequencing, which is unrelated to human pharmacogenomics or the drug biomodulin_t. |
| PGx | Tay_2015 | not_relevant | 0 | 0 | The paper describes insect resistance to a Bt toxin, not a pharmacogenomic effect on a PK/PD parameter of the drug biomodulin_t. |
| popPK | Tayabali_2011 | irrelevant | 0 | 0 | The paper is an immunology study on Bacillus strains in mice and does not report pharmacokinetic parameters for the drug biomodulin_t. |
| popPK | Taylor_2023 | irrelevant | 0 | 0 | The paper describes in vitro methods for measuring trogocytosis of monoclonal antibodies (rituximab/ofatumumab) and does not involve the drug biomodulin_t or report any pharmacokinetic parameters. |
| popPK | Teng_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial activity of chiral pyranone fused indole derivatives, not the pharmacokinetics of biomodulin_t. |
| PGx | Thomas_2001 | not_relevant | 0 | 0 | The paper investigates immune responses to malaria vaccine peptides in mice and does not report pharmacogenomic effects on the PK or PD of biomodulin_t. |
| PGx | Tian_2015 | not_relevant | 0 | 0 | The paper describes the transcriptome of an insect pest and does not report any pharmacogenomic effects on the PK or PD of biomodulin_t. |
| popPK | Tran_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the monoclonal antibody CIS43LS, not for the drug biomodulin_t. |
| popPK | Tsoi_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on breast cancer drug resistance involving doxorubicin and BQ323636.1, and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Usenko_2022 | irrelevant | 0 | 0 | The paper is a clinical study on the efficacy of high-frequency chest wall oscillation for pneumonia in children and does not report any pharmacokinetic parameters for biomodulin_t. |
| popPK | Van_2026 | irrelevant | 0 | 0 | The study focuses on vancomycin, not biomodulin_t, and reports clinical outcomes (AKI risk) rather than PK parameters for the target drug. |
| popPK | Varshitha_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of timolol maleate and brimonidine tartrate, not biomodulin_t. |
| popPK | Vergara-Hernandez_2024 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of clodronate disodium on bone metabolism in sheep, not the pharmacokinetics of biomodulin_t. |
| popPK | Verreydt_2026 | irrelevant | 0 | 0 | The paper is a study on physical activity and sedentary behavior in children with cerebral palsy and does not contain any pharmacokinetic data for biomodulin_t. |
| PGx | Vincent_2021 | not_relevant | 0 | 0 | The paper investigates the physiological effects of a DREADD system in mice, not the pharmacogenomics of a specific drug named 'biomodulin_t'. |
| popPK | Vlastara_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of a radiolabeled antibody (trastuzumab) in mice, not the drug biomodulin_t. |
| popPK | Wallage_2022 | irrelevant | 0 | 0 | The study investigates thermoregulation in Wagyu bulls and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| popPK | Wang_1990 | irrelevant | 0 | 0 | The study measures indocyanine green (ICG) clearance to assess liver function in rats, not the pharmacokinetics of biomodulin_t. |
| popPK | Wang_2008 | irrelevant | 0 | 0 | The paper is a methodological study using cefamandole as an example, not a study of biomodulin_t. |
| popPK | Wang_2008_2 | irrelevant | 0 | 0 | The paper is a methodological study on PK/PD modeling techniques using simulated data and does not report pharmacokinetic parameters for the drug biomodulin_t. |
| PGx | Wang_2017 | not_relevant | 0 | 0 | The paper reports insect resistance to a Bt toxin, not a pharmacogenomic effect on the PK/PD of the drug biomodulin_t. |
| PGx | Wang_2018 | not_relevant | 0 | 0 | The paper describes a genetic mutation in an insect pest causing resistance to a Bt toxin, which is not a pharmacogenomic effect on a PK/PD parameter of the drug biomodulin_t. |
| PGx | Wang_2019 | not_relevant | 0 | 0 | The paper reports insect resistance to a Bt toxin, not a pharmacogenomic effect on the PK/PD of the drug biomodulin_t. |
| PGx | Wang_2020 | not_relevant | 0 | 0 | The paper describes a genetic mutation in a pest insect causing resistance to a Bt toxin, which is not a pharmacogenomic study of a drug's PK/PD in humans. |
| PGx | Wang_2024 | not_relevant | 0 | 0 | The paper describes insect resistance to a Bt toxin (Cry1Ac) via a receptor mutation, which is not a pharmacogenomic effect on a PK/PD parameter of the drug biomodulin_t. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (EC50) of ropivacaine, not the pharmacokinetics of biomodulin_t. |
| popPK | Watterworth_2021 | irrelevant | 0 | 0 | The paper is a study on physical activity in preschool children and does not contain any pharmacokinetic data for biomodulin_t. |
| PGx | Wei_2025 | not_relevant | 0 | 0 | The paper focuses on genetic biomarkers for beta-thalassemia diagnosis and iron metabolism, not on the pharmacokinetics or pharmacodynamics of a specific drug (biomodulin_t). |
| popPK | Welch_2015 | irrelevant | 0 | 0 | The paper is an entomology study on insect resistance to Bt toxins and contains no pharmacokinetic data for biomodulin_t. |
| popPK | Widiandani_2026 | irrelevant | 0 | 0 | The paper studies pinostrobin pentanoate, not biomodulin_t, and reports in vitro cytotoxicity and docking data rather than pharmacokinetic parameters. |
| popPK | Wong_2009 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of anticoagulants (apixaban, rivaroxaban, dabigatran) in rabbits and does not involve the drug biomodulin_t. |
| popPK | Xiong_2017 | irrelevant | 0 | 0 | The paper focuses on the development of Selective Estrogen Receptor Downregulators (SERDs) for breast cancer and does not report pharmacokinetic parameters for the drug biomodulin_t. |
| popPK | Xu_2015 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of a Chinese medicine recipe for angina pectoris and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The study focuses on polymyxin B, not biomodulin_t. |
| PGx | Yang_2018 | not_relevant | 0 | 0 | The paper focuses on transcriptomic mechanisms of growth heterosis in rubber trees and does not involve pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| PGx | Yang_2019 | not_relevant | 0 | 0 | The paper reports a genetic mechanism of resistance to a Bt toxin in an insect, which is not a pharmacogenomic effect on a PK/PD parameter of the drug biomodulin_t. |
| PGx | Yang_2020 | not_relevant | 0 | 0 | The paper reports insecticide resistance in a pest species (Helicoverpa zea), not a pharmacogenomic effect on a human PK/PD parameter. |
| PGx | Yang_2022 | not_relevant | 0 | 0 | The paper discusses insect resistance to Bt proteins in crops, which is unrelated to human pharmacogenomics or the drug biomodulin_t. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial activity of new chemical compounds, not the pharmacokinetics of biomodulin_t. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and anti-bacterial activity of indole derivatives against Xanthomonas oryzae, with no mention of biomodulin_t or pharmacokinetic parameters. |
| popPK | Yao_2009 | irrelevant | 0 | 0 | The paper investigates the efficacy of GDC-0941 in breast cancer cell lines and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Yao_2025 | irrelevant | 0 | 0 | The study investigates the effect of Botrychium ternatum on CYP enzymes using probe drugs in rats, and does not report pharmacokinetic parameters for the drug biomodulin_t. |
| popPK | Yarrow_2008 | irrelevant | 0 | 0 | The study investigates neuroendocrine responses to resistance training and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| popPK | Yoshimura_2005 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50/EC50) of antiparasitic drugs to freshwater organisms and does not contain pharmacokinetic data for biomodulin_t. |
| popPK | Yu_2026 | irrelevant | 0 | 0 | The paper is a toxicology study on Bt maize resistance in Helicoverpa armigera and does not report pharmacokinetic parameters for biomodulin_t. |
| popPK | Yuan_2025 | irrelevant | 0 | 0 | The paper studies the antiviral mechanism of paeonol in vitro and does not involve the drug biomodulin_t or any pharmacokinetic parameters. |
| popPK | Yudistiro_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bevacizumab, not biomodulin_t. |
| popPK | Zhang_2010 | irrelevant | 0 | 0 | The paper studies the desorption of toluene and pyrene from soils, not the pharmacokinetics of biomodulin_t. |
| PGx | Zhang_2012 | not_relevant | 0 | 0 | The paper characterizes a bacterial strain for mosquito control and does not report pharmacogenomic effects on human PK/PD parameters. |
| PGx | Zhang_2012_2 | not_relevant | 0 | 0 | The paper reports on insect resistance to a Bt toxin (biological control agent), not a pharmacogenomic effect on the PK/PD of a drug in humans. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial activity of chemical compounds against rice pathogens, not the pharmacokinetics of biomodulin_t. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and biological activity of tryptanthrin analogues as agricultural pesticides, not the pharmacokinetics of biomodulin_t. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper describes the antibacterial activity and mechanism of action of a new compound (C19) against plant pathogens, containing no pharmacokinetic data for biomodulin_t. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper describes an antibacterial mechanotherapy platform (ZBT) and does not report pharmacokinetic parameters for the drug biomodulin_t. |
| popPK | Zhang_2026_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a radiolabeled antibody ([177Lu]Lu-DOTA-48HZ810) for breast cancer, not the drug biomodulin_t. |
| PGx | Zhou_2020 | not_relevant | 0 | 0 | The paper discusses insect resistance to a Bt toxin, not a pharmacogenomic effect on a PK/PD parameter of the drug biomodulin_t. |
| PGx | Zhou_2026 | not_relevant | 0 | 0 | The paper studies insecticide metabolism and Bt toxin binding in the pest Plutella xylostella, not the pharmacogenomics of the drug biomodulin_t. |
| PGx | Zhu_2020 | not_relevant | 0 | 0 | The paper studies the mechanism of insect resistance to a Bt toxin via miRNA regulation, which is not a pharmacogenomic effect on a PK/PD parameter of the drug biomodulin_t. |
| PGx | Zuo_2018 | not_relevant | 0 | 0 | The paper studies insecticide susceptibility in beet armyworms, not the pharmacogenomics of biomodulin_t in humans. |
| PGx | unknown_2014 | not_relevant | 0 | 0 | The paper is a clinical practice guideline for Hepatitis C management and does not report pharmacogenomic effects on PK/PD parameters for biomodulin_t. |
| popPK | van_2020 | irrelevant | 0 | 0 | The paper is a clinical study on health-related quality of life after prostate cancer brachytherapy and does not contain any pharmacokinetic data for biomodulin_t. |
| popPK | van_2023 | irrelevant | 0 | 0 | The paper studies physical activity and sleep in breast cancer survivors and contains no pharmacokinetic data for biomodulin_t. |
| popPK | Ángeles-López_2024 | irrelevant | 0 | 0 | no_text gate: only 122 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbiomodulin_t%5D&amp;body=Drug%3A%20biomodulin_t%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_biomodulin_t%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
