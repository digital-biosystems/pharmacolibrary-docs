<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Quinclorac&quot;}]"></div>

# Quinclorac

- **generic name:** Quinclorac
- **T3DB:** [T3D3918](http://www.t3db.ca/toxins/T3D3918) · **PubChem:** [CID 91739](https://pubchem.ncbi.nlm.nih.gov/compound/91739)

## About

Quinclorac is a selective herbicide used primarily to control weeds in rice crops, but is also used on other agricultural crops and is found in some household herbicides for lawn use.

- **Category:** Pesticide, Household Toxin, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3918">T3DB T3D3918</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 84087-01-4</small></p>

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
| 2026-12-06 23:33 | 1:36:04 | 0/0/0 | 0/0/0 | 0/0/0 | 2,495,195/47,353 | einfracz / qwen3.8-27b | 158 | 21/137 | 158/0 | 0 |

## Coverage

- **PubMed hits:** 1601 matched, 327 returned
- **screened:** 48  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_13 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Begg_2019.pdf` | Begg M et al., Translation of Inhaled Drug Optimizatio…, The Journal of pharmacology… (2019) | pd | 5 | [10.1124/jpet.119.257311](https://doi.org/10.1124/jpet.119.257311) | [30940692](https://www.ncbi.nlm.nih.gov/pubmed/30940692) | metadata signals extractable PD data (exposure-response) |
| `Bi_2019.pdf` | Bi Y et al., Role of Model-Informed Drug Development…, Journal of clinical pharmac… (2019) | pd | 5 | [10.1002/jcph.1478](https://doi.org/10.1002/jcph.1478) | [31502691](https://www.ncbi.nlm.nih.gov/pubmed/31502691) | metadata signals extractable PD data (exposure-response) |
| `Kimko_2017.pdf` | Kimko H et al., Use of statistical and pharmacokinetic-…, Journal of biopharmaceutica… (2017) | pd | 5 | [10.1080/10543406.2017.1289956](https://doi.org/10.1080/10543406.2017.1289956) | [28304215](https://www.ncbi.nlm.nih.gov/pubmed/28304215) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Lim_2026.pdf` | Lim E et al., Optimizing dose selection in oncology:…, Expert opinion on investiga… (2026) | pd | 5 | [10.1080/13543784.2026.2613290](https://doi.org/10.1080/13543784.2026.2613290) | [41610202](https://www.ncbi.nlm.nih.gov/pubmed/41610202) | metadata signals extractable PD data (exposure-response) |
| `Lumen_2024.pdf` | Lumen A et al., Predicting Clinical Pharmacokinetics/Ph…, Clinical pharmacology and t… (2024) | pd | 5 | [10.1002/cpt.3160](https://doi.org/10.1002/cpt.3160) | [38282246](https://www.ncbi.nlm.nih.gov/pubmed/38282246) | metadata signals extractable PD data (PharmacodynamicModel) |
| `Magro_2019.pdf` | Magro F et al., Low Golimumab Trough Levels at Week 6 A…, Journal of Crohn's & colitis (2019) | pd | 5 | [10.1093/ecco-jcc/jjz071](https://doi.org/10.1093/ecco-jcc/jjz071) | [30989180](https://www.ncbi.nlm.nih.gov/pubmed/30989180) | metadata signals extractable PD data (exposure-response) |
| `Prado-Velasco_2025.pdf` | Prado-Velasco M, Modular dynamics paradigm in biosystems…, Computers in biology and me… (2025) | pd | 5 | [10.1016/j.compbiomed.2025.109856](https://doi.org/10.1016/j.compbiomed.2025.109856) | [39986201](https://www.ncbi.nlm.nih.gov/pubmed/39986201) | metadata signals extractable PD data (PK/PD) |
| `Stodtmann_2024.pdf` | Stodtmann S et al., SERENE ER Analysis Part 2 SERENE-UC: Ex…, Clinical pharmacology in dr… (2024) | pd | 5 | [10.1002/cpdd.1437](https://doi.org/10.1002/cpdd.1437) | [38953600](https://www.ncbi.nlm.nih.gov/pubmed/38953600) | metadata signals extractable PD data (Exposure-response) |
| `Van_2017.pdf` | Van Brackle CH et al., Exposure-response modeling of flow-medi…, Journal of applied physiolo… (2017) | pd | 5 | [10.1152/japplphysiol.00734.2016](https://doi.org/10.1152/japplphysiol.00734.2016) | [27979986](https://www.ncbi.nlm.nih.gov/pubmed/27979986) | metadata signals extractable PD data (Exposure-response) |
| `Wei_2022.pdf` | Wei W et al., Responses of anaerobic hydrogen-produci…, Water research (2022) | pd | 5 | [10.1016/j.watres.2022.118680](https://doi.org/10.1016/j.watres.2022.118680) | [35671684](https://www.ncbi.nlm.nih.gov/pubmed/35671684) | metadata signals extractable PD data (exposure-response) |
| `Nehlig_2018.pdf` | Nehlig A, Interindividual Differences in Caffeine…, Pharmacological reviews (2018) | pgx | 8 | [10.1124/pr.117.014407](https://doi.org/10.1124/pr.117.014407) | [29514871](https://www.ncbi.nlm.nih.gov/pubmed/29514871) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Quignot_2021.pdf` | Quignot N et al., Inter-phenotypic differences in CYP2C9…, Toxicology letters (2021) | pgx | 8 | [10.1016/j.toxlet.2020.11.016](https://doi.org/10.1016/j.toxlet.2020.11.016) | [33232775](https://www.ncbi.nlm.nih.gov/pubmed/33232775) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Lu_2023.pdf` | Lu H et al., Genetic polymorphisms of very important…, Personalized medicine (2023) | pgx | 5 | [10.2217/pme-2022-0117](https://doi.org/10.2217/pme-2022-0117) | [37427690](https://www.ncbi.nlm.nih.gov/pubmed/37427690) | metadata signals extractable PGX data (CYP3A5) |

<sub>queue written 2026-12-06 23:29 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Afonso_2027 | irrelevant | 0 | 0 | The paper is a review on monocarboxylate transporters in physiology and cancer and does not report any kinetic parameters for quinclorac. |
| popPK | Ahmed_2023 | irrelevant | 0 | 0 | The paper focuses on in silico screening of phytochemicals from Oroxylum indicum for LDHA inhibition and does not contain data for the subject substance quinclorac. |
| PGx | Al-Saraireh_2023 | not_relevant | 0 | 0 | The paper is a review of CYP enzymes in ovarian cancer and does not report any pharmacogenomic effects on the PK/PD of quinclorac. |
| popPK | Alhassan_2020 | irrelevant | 0 | 0 | The paper is an agricultural economics study on flood adaptation strategies in Ghana and contains no toxicokinetic data for quinclorac. |
| PGx | Amendola_2019 | not_relevant | 0 | 0 | The paper discusses KRAS regulation of Hexokinase 1 in cancer cells and does not mention quinclorac or any pharmacokinetic/pharmacodynamic parameters of a drug. |
| popPK | Anderson_2019 | irrelevant | 0 | 0 | The paper concerns perfluorohexanoic acid (PFHxA) risk characterization and does not report kinetic parameters for quinclorac. |
| popPK | Andra_2015 | irrelevant | 0 | 0 | The paper is a review on chlorinated bisphenol A derivatives and does not report any toxicokinetic parameters for quinclorac. |
| popPK | Androulakis_2025 | irrelevant | 0 | 0 | The paper is a review on AI/ML in QSP modeling and does not report any quantitative kinetic parameters for quinclorac. |
| PGx | Annalora_2020 | not_relevant | 0 | 0 | The paper is a review on alternative splicing in nuclear receptors and does not report specific pharmacogenomic effects on the PK/PD of quinclorac. |
| popPK | Armstrong_2026 | irrelevant | 0 | 0 | The paper investigates the effects of triphenyl phosphate (TPHP) on mouse iPSCs and does not involve quinclorac or report any kinetic parameters for it. |
| PGx | Aryaman_2018 | not_relevant | 0 | 0 | The paper reviews mitochondrial heterogeneity and is not related to the pharmacogenomics of quinclorac. |
| popPK | Bahrami_2026 | irrelevant | 0 | 0 | The paper focuses on the molecular dynamics of LAT1 transporter and its ligands (NSAIDs and JPH203), with no mention or kinetic data for the herbicide quinclorac. |
| popPK | Bailey_2026 | irrelevant | 0 | 0 | The paper is a review on microplastics and carcinogenesis and does not contain any quantitative toxicokinetic parameters for quinclorac. |
| popPK | Balogh_2025 | irrelevant | 0 | 0 | The paper studies levoglucosan, mannosan, and galactosan as biomarkers of wood smoke exposure; quinclorac is not mentioned or studied. |
| PGx | Barchi_2021 | not_relevant | 0 | 0 | The paper focuses on non-coding RNAs and splicing in testicular germ cell tumors, not on quinclorac pharmacology. |
| PGx | Bartolini_2023 | not_relevant | 0 | 0 | The paper studies vitamin D in hepatocyte lipotoxicity and does not involve quinclorac or pharmacogenomic effects on its PK/PD parameters. |
| popPK | Barua_2023 | irrelevant | 0 | 0 | The paper investigates social determinants of health in Bangladesh slums and contains no data regarding quinclorac or any toxicokinetic parameters. |
| popPK | Bashir_2025 | irrelevant | 0 | 0 | The paper focuses on thiazolide analogues as SARS-CoV-2 inhibitors and does not report any toxicokinetic parameters for the subject substance quinclorac. |
| popPK | Basu_2022 | irrelevant | 0 | 0 | The paper is a review on mercury contamination and health impacts in the Arctic, with no mention of quinclorac or its toxicokinetic parameters. |
| popPK | Baudrot_2018 | irrelevant | 0 | 0 | The paper focuses on cadmium exposure in *Lymnaea stagnalis* and discusses model selection, with no mention or data for quinclorac. |
| popPK | Baumert_2023 | irrelevant | 0 | 0 | The paper focuses on PFAS accumulation and does not contain any data or parameters for quinclorac. |
| popPK | Bawalle_2025 | irrelevant | 0 | 0 | The paper is a behavioral finance study regarding investor panic selling and does not contain any toxicokinetic data for quinclorac. |
| popPK | Beattie_2017 | irrelevant | 0 | 0 | The paper focuses on biological monitoring of nickel and chromium in the electroplating industry and does not contain data for quinclorac. |
| popPK | Beccari_2001 | irrelevant | 0 | 0 | The paper investigates the promoter of the human GM2 activator protein gene and contains no data or kinetic parameters for quinclorac. |
| popPK | Begg_2019 | irrelevant | 0 | 0 | no_text gate: only 176 chars of text extracted (&lt; 400) |
| popPK | Berard_2025 | irrelevant | 0 | 0 | The paper focuses on environmental DNA (eDNA) metabarcoding for biodiversity monitoring and does not contain any toxicokinetic data or parameters for quinclorac. |
| popPK | Besnard_2025 | irrelevant | 0 | 0 | The paper focuses on mercury isotopes and bioaccumulation in bivalves, with no mention of quinclorac. |
| popPK | Bi_2019 | irrelevant | 0 | 0 | The paper is a general review of Model-Informed Drug Development in pediatric populations and does not contain any data or parameters specific to quinclorac. |
| popPK | Björntorp_1990 | irrelevant | 0 | 0 | The paper is a review on obesity and disease risk factors and contains no mention of quinclorac or its toxicokinetic parameters. |
| popPK | Blanc_2025 | irrelevant | 0 | 0 | The paper is a sociological study on public attitudes toward end-of-life care and contains no toxicokinetic data for quinclorac. |
| popPK | Booth_2014 | irrelevant | 0 | 0 | The paper is a review of body fat distribution and metabolic disease, with no mention of quinclorac or its toxicokinetic parameters. |
| popPK | Bopp_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Boras_2025 | irrelevant | 0 | 0 | The paper discusses general pharmacokinetic concepts and methods using selected oncology compounds but does not mention or report data for quinclorac. |
| PGx | Bright_2024 | not_relevant | 0 | 0 | The paper describes the workflow and time motion for generating pharmacogenomic consults, not specific gene-drug effects on PK/PD parameters for quinclorac. |
| popPK | Bristy_2026 | irrelevant | 0 | 0 | The paper evaluates the insecticidal efficacy of spinosad against the hide beetle, not the toxicokinetics of quinclorac. |
| popPK | Brugger_2026 | irrelevant | 0 | 0 | The paper is a behavioral study on heat and UV protection intentions and does not mention quinclorac or report any toxicokinetic parameters. |
| popPK | Bury_2014 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Campagne_2018 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for flotetuzumab (MGD006), a bispecific antibody, and does not study quinclorac. |
| PGx | Cario_2016 | not_relevant | 0 | 0 | The paper discusses chemotherapy-induced toxicity and TLRs, but does not mention quinclorac or specific pharmacogenomic effects on its PK/PD parameters. |
| PGx | Caskey_2025 | not_relevant | 0 | 0 | The paper reviews iloperidone for bipolar disorder, not quinclorac, and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Chahine_2011 | irrelevant | 0 | 0 | The paper is a review on voltage-gated sodium channel subunits in sensory neurons and contains no data, parameters, or mentions of quinclorac. |
| popPK | Chang_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for rifapentine and rifabutin, not quinclorac. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper studies mercury bioaccumulation in lancetfish and does not report any kinetic parameters for quinclorac. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper investigates MYST acetyltransferase inhibitors (e.g., PF-9363) and does not contain any data for quinclorac. |
| PGx | Chen_2026_2 | not_relevant | 0 | 0 | The paper discusses therapies for polycystic kidney disease and does not mention quinclorac or its PK/PD pharmacogenomics. |
| popPK | Chen_2026_3 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for olaparib and temozolomide, with no mention of quinclorac. |
| popPK | Cheng_2026 | irrelevant | 0 | 0 | The paper is a methodological study on PDE-based pharmacometrics in NONMEM using hypothetical or general examples, with no mention of quinclorac or any specific chemical substance's toxicokinetic parameters. |
| popPK | Chiorazzi_2012 | irrelevant | 0 | 0 | The paper studies sagopilone, a different substance, and does not report kinetic parameters for quinclorac. |
| popPK | Chu_2016 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Chukwuma_2020 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Chukwuone_2020 | irrelevant | 0 | 0 | The paper focuses on socioeconomic factors affecting indigenous forest management practices and contains no toxicokinetic data for quinclorac. |
| popPK | Chung_2025 | irrelevant | 0 | 0 | The paper is an editorial on Model-Informed Drug Discovery (MID3) and globalization, containing no quantitative kinetic parameters for quinclorac or any specific substance. |
| PGx | Chávez_2024 | not_relevant | 0 | 0 | The paper focuses on GPR75 ciliary localization and obesity in mice, with no mention of quinclorac or any pharmacokinetic/pharmacodynamic parameters of that drug. |
| popPK | Coecke_2013 | irrelevant | 0 | 0 | The paper is a general review of toxicokinetic methodologies and risk assessment concepts; it does not report quantitative kinetic parameters for quinclorac. |
| popPK | Colino_2020 | irrelevant | 0 | 0 | The paper is a review on hepatic macrophages and nanoparticle delivery, with no mention of quinclorac or its toxicokinetic parameters. |
| PGx | Comings_1994 | not_relevant | 0 | 0 | The paper discusses genetic factors in sexual behavior related to Tourette syndrome and ADHD, with no mention of quinclorac or pharmacokinetic/pharmacodynamic parameters. |
| popPK | Connolly_2024 | irrelevant | 0 | 0 | The paper is a review on gene drive field trial design for malaria vector control and does not mention or report toxicokinetic parameters for quinclorac. |
| popPK | Corcoran_2021 | irrelevant | 0 | 0 | The paper is a review regarding the pharmacology of MCC950, an NLRP3 inhibitor, and does not contain data for quinclorac. |
| popPK | Cornaglia_1993 | irrelevant | 0 | 0 | The paper describes a software tool for antimicrobial pharmacokinetics and does not report any kinetic parameters for the herbicide quinclorac. |
| popPK | Coste_2000 | irrelevant | 0 | 0 | The paper discusses corticotropin-releasing hormone receptors in mice and contains no data or parameters related to quinclorac. |
| popPK | Courlet_2023 | irrelevant | 0 | 0 | The paper reports quantitative PK/PD parameters for cabamiquine, not quinclorac. |
| popPK | Dagum_2026 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics of amyloid beta and tau proteins in the context of Alzheimer's disease and sleep, with no mention or analysis of the herbicide quinclorac. |
| popPK | Dalla_2007 | irrelevant | 0 | 0 | The paper studies steroid sulfatase gene expression and does not contain any toxicokinetic data for quinclorac. |
| popPK | Das_2025 | irrelevant | 0 | 0 | The paper focuses on RASGRF genetic fusions in cancer and contains no data regarding quinclorac or its toxicokinetics. |
| popPK | Daughton_2018 | irrelevant | 0 | 0 | The paper is a review on sewage-based health monitoring (SCIM) and does not report any quantitative toxicokinetic parameters for quinclorac. |
| PGx | Dendrou_2016 | not_relevant | 0 | 0 | The paper is a review on big data and neuroinflammation and does not discuss quinclorac or pharmacogenomics. |
| PGx | Desai_2023 | not_relevant | 0 | 0 | The paper discusses the role of the C5a complement system in fungal immunity and does not mention quinclorac or its pharmacokinetics/pharmacodynamics. |
| popPK | DiGangi_2009 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Dixon_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study on drug-drug interaction risk in claims data and does not contain any toxicokinetic parameters for quinclorac. |
| popPK | Domenech_2022 | irrelevant | 0 | 0 | The paper is a review on the genotoxicity of graphene-based materials and contains no data, parameters, or mention of the herbicide quinclorac. |
| popPK | Domínguez-Romero_2019 | irrelevant | 0 | 0 | The paper reviews pharmacokinetics for phthalates, a different class of substances, and does not report kinetic parameters for quinclorac. |
| popPK | Downey_2022 | irrelevant | 0 | 0 | The paper is a survey on public transport use in Scotland and contains no data on quinclorac or any toxicokinetic parameters. |
| popPK | Dubey_2026 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of amoxicillin-clavulanic acid against E. coli and does not report any toxicokinetic parameters for quinclorac. |
| popPK | Díaz-Ruiz_2025 | irrelevant | 0 | 0 | The paper focuses on bacterioplankton community ecology in freshwater ecosystems and contains no data regarding the toxicokinetics of quinclorac. |
| popPK | Favaron_2024 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and in vitro-in vivo correlation of upadacitinib, not quinclorac. |
| popPK | Fell_2026 | irrelevant | 0 | 0 | The paper focuses on the delivery of monoclonal antibodies (e.g., 3BNC117, ipilimumab) via encapsulated cells and does not contain any data for the substance quinclorac. |
| PGx | Franceschini_2024 | not_relevant | 0 | 0 | The paper focuses on the diagnosis of neuroendocrine prostate cancer using DNA methylation and contains no information regarding quinclorac or its pharmacokinetics/pharmacodynamics. |
| PGx | Friedrich_2021 | not_relevant | 0 | 0 | The paper concerns glioma immunology and IDH mutations, not quinclorac pharmacogenomics. |
| popPK | Gajewska_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for alpelisib, not quinclorac. |
| popPK | Gall_2012 | irrelevant | 0 | 0 | The paper investigates metal contamination in oysters and ecological effects, with no mention of quinclorac or any toxicokinetic parameters. |
| popPK | Ganatra_2026 | irrelevant | 0 | 0 | The paper is a machine learning review on pediatric intensive care databases and contains no information or data regarding quinclorac. |
| popPK | Garcia-Cremades_2020 | irrelevant | 0 | 0 | The paper reports a PBPK model for gemcitabine (dFdC), not quinclorac. |
| popPK | Gayrard_2019 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for Bisphenol A and Bisphenol S, not quinclorac. |
| popPK | Gingrich_2020 | irrelevant | 0 | 0 | This is a review paper regarding EDCs and placental development that does not provide specific quantitative toxicokinetic parameters for quinclorac. |
| popPK | Girelli_2026 | irrelevant | 0 | 0 | The paper models brain clearance of gadobutrol (an MRI contrast agent) and albumin in a human subject, not the toxicokinetics of the herbicide quinclorac. |
| popPK | Girelli_2026_2 | irrelevant | 0 | 0 | The paper models the clearance of gadobutrol (an MRI contrast agent) and albumin in the human dura, not quinclorac. |
| PGx | Gonzalez_1990 | not_relevant | 1 | 0 | The text discusses general principles of P450 evolution and variability in animal/plant systems, without specifically investigating the impact of gene variants on the pharmacokinetics or pharmacodynamics of the herbicide quinclorac. |
| popPK | Goulooze_2025 | irrelevant | 0 | 0 | The paper is a simulation study using morphine to discuss pharmacokinetic-pharmacodynamic modeling methods and contains no data for quinclorac. |
| popPK | Grant_2011 | irrelevant | 0 | 0 | The paper focuses on environmental fractionation of PCBs and PBDEs in sediments and does not mention quinclorac or provide any toxicokinetic parameters. |
| popPK | Green_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Grupp_1987 | not_relevant | 0 | 0 | The paper discusses B-cell activation mechanisms and does not mention quinclorac or its pharmacokinetics/pharmacodynamics. |
| popPK | Guo_2022 | irrelevant | 0 | 0 | The paper focuses on travel behavior and mobile apps, containing no toxicokinetic data for quinclorac. |
| popPK | Guo_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic and pharmacodynamic parameters for teclistamab (a bispecific antibody), not quinclorac. |
| popPK | Hartung_2023 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Harwood_2014 | irrelevant | 0 | 0 | The paper is a methodological communication regarding quantitative proteomics and PBPK modeling generally, with no mention of quinclorac or specific kinetic parameters for it. |
| PGx | Harwood_2022 | not_relevant | 0 | 0 | The paper discusses allele-specific expression and evolutionary genomics, but does not mention quinclorac or any pharmacokinetic/pharmacodynamic parameters. |
| PGx | Hausman_2004 | not_relevant | 0 | 0 | The paper is a review on adipose tissue angiogenesis and does not mention quinclorac or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Heimbach_2021 | irrelevant | 0 | 0 | The paper is a methodological review of physiologically based biopharmaceutics modeling for bioequivalence and does not report any specific kinetic parameters or data for the substance quinclorac. |
| popPK | Hellbach_2014 | irrelevant | 0 | 0 | The paper investigates TGFβ-signalling and neurovascular development in mice and contains no data regarding the toxicokinetics or disposition of quinclorac. |
| PGx | Henderson_2019 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics in colorectal cancer chemotherapy (5-FU, irinotecan) and is unrelated to the herbicide quinclorac. |
| popPK | Hickey_2025 | irrelevant | 0 | 0 | The paper focuses on quantum chemistry models for predicting the hydrophobicity and adsorption properties of polymers, with no mention of quinclorac or its toxicokinetic parameters. |
| popPK | Hinderliter_2011 | irrelevant | 0 | 0 | The paper focuses on chlorpyrifos toxicokinetics and does not contain data for quinclorac. |
| popPK | Holzbaur_1986 | irrelevant | 0 | 0 | The paper describes ATP synthesis rates for dynein and myosin, and contains no mention of quinclorac or its toxicokinetics. |
| PGx | Horn_2014 | not_relevant | 0 | 0 | The paper reviews postoperative nausea and vomiting mechanisms and is unrelated to quinclorac. |
| PGx | Hu_2017 | not_relevant | 0 | 0 | The paper studies the pharmacological effects of isoliquiritigenin on oral cancer cells and does not involve quinclorac or pharmacogenomics. |
| PGx | Hu_2025 | not_relevant | 0 | 0 | The paper investigates CYP3A5's role in glioblastoma stemness and temozolomide resistance, not the pharmacogenomics of quinclorac. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the novel compound A36, not quinclorac. |
| popPK | Hull_2023 | irrelevant | 0 | 0 | The paper is a study protocol concerning prenatal DHA supplementation and infant body composition, with no mention of quinclorac or its toxicokinetics. |
| popPK | Hutchinson_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the immunocytokine eciskafusp alfa (PD1-IL2v), not for quinclorac. |
| popPK | Ibrahim_2026 | irrelevant | 0 | 0 | The paper focuses on melanoma tumor microenvironments and immunotherapy resistance, containing no data or parameters for the substance quinclorac. |
| PGx | Ichida_2026 | not_relevant | 0 | 0 | The paper reports drug-drug interactions involving cenobamate and cardiovascular drugs; it does not mention quinclorac or any pharmacogenomic effects. |
| popPK | Ideno_2026 | irrelevant | 0 | 0 | The paper discusses pharmacometric methods for amikacin and eribulin; quinclorac is not the subject substance and no kinetic parameters for it are reported. |
| PGx | Ingelman-Sundberg_2026 | not_relevant | 0 | 0 | The paper discusses general concepts of dietary-driven gene expansion in evolution and does not mention quinclorac or report specific pharmacogenomic effects. |
| popPK | Ireton_2013 | irrelevant | 0 | 0 | The paper focuses on systems biology analyses of host responses to Hepatitis C Virus (HCV) infection and therapy, with no mention of quinclorac or its toxicokinetics. |
| PGx | Isakov_2025 | not_relevant | 0 | 0 | The paper discusses Helicobacter pylori treatment and vonoprazan, not quinclorac, and does not report pharmacogenomic effects on its PK or PD parameters. |
| popPK | Iyaniwura_2025 | irrelevant | 0 | 0 | The paper focuses on mathematical modeling of Hepatitis B virus dynamics and the antiviral drug vebicorvir, with no mention of or data for the herbicide quinclorac. |
| popPK | Jafarova_2025 | irrelevant | 0 | 0 | The paper investigates atmospheric microplastic deposition and contains no data or parameters for quinclorac. |
| PGx | Jawa_2022 | not_relevant | 0 | 0 | The paper discusses immunogenicity in biologics and does not mention quinclorac or report pharmacogenomic effects on its PK/PD parameters. |
| popPK | Jia_2014 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Jiang_2023 | irrelevant | 0 | 0 | The paper reports pharmacodynamic parameters (EC50/EC95) for remifentanil, not toxicokinetic parameters for quinclorac. |
| popPK | Kalema_2022 | irrelevant | 0 | 0 | The paper focuses on agricultural economics and market drivers for sorghum in Tanzania and contains no toxicokinetic data for quinclorac. |
| PGx | Kalow_1982 | not_relevant | 0 | 0 | The paper is a review of ethnic differences in drug metabolism and does not report any data or effects specific to quinclorac. |
| popPK | Kamal_2012 | irrelevant | 0 | 0 | The paper is a review of G protein-coupled receptor kinases in cardiovascular disease and does not mention quinclorac or report any toxicokinetic parameters for it. |
| PGx | Karlin_2014 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics of severe drug hypersensitivity (e.g., SJS/TEN, DILI) and does not mention quinclorac or its PK/PD parameters. |
| popPK | Kashyap_2026 | irrelevant | 0 | 0 | The paper is a review on adenosine A2A receptor biology in cancer immunotherapy and contains no data for quinclorac. |
| PGx | Kaufman_2019 | not_relevant | 0 | 0 | The paper discusses mitochondrial DNA and carcinogenesis, with no mention of quinclorac or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | Kay_2025 | irrelevant | 0 | 0 | The paper investigates the effects of prescription stimulants (e.g., methylphenidate) on brain connectivity and contains no data regarding quinclorac. |
| PGx | Ke_2025 | not_relevant | 0 | 0 | The paper investigates trametinib resistance in melanoma using a C. elegans model and does not mention quinclorac. |
| PGx | Kemény_2026 | not_relevant | 0 | 0 | This paper is an editorial overview of inflammatory skin diseases and does not report data on quinclorac pharmacogenomics. |
| popPK | Kimko_2017 | irrelevant | 0 | 0 | The paper is a general summary report on pharmacokinetic modeling methods and does not report any specific data or parameters for quinclorac. |
| popPK | Klepka_2026 | irrelevant | 0 | 0 | The paper is a botanical study on seed longevity in grassland plants and does not report toxicokinetic parameters for quinclorac. |
| popPK | Kodros_2018 | irrelevant | 0 | 0 | The paper discusses particulate matter deposition in the respiratory tract and does not mention quinclorac or report kinetic parameters for it. |
| popPK | Koele_2025 | irrelevant | 0 | 0 | The paper focuses on the cardiac safety (QTc interval) of tuberculosis drugs (bedaquiline, delamanid, etc.) and does not contain any data or kinetic parameters for quinclorac. |
| popPK | Kohnz_2025 | irrelevant | 0 | 0 | The paper is a review on the use of stable isotope tracers in drug discovery and does not report any kinetic parameters for quinclorac. |
| popPK | Kondapalli_2012 | irrelevant | 0 | 0 | The paper describes the mechanism of a mammalian Na+/H+ antiporter (NHA2) and contains no data regarding the toxicokinetics of quinclorac. |
| popPK | Kortenkamp_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Kuo_2018 | irrelevant | 0 | 0 | The paper focuses on mantle cell lymphoma pathogenesis and SOX11 signaling in mice, with no mention of quinclorac or its toxicokinetics. |
| popPK | Ladumor_2023 | irrelevant | 0 | 0 | The paper focuses on CYP3A probe drugs (e.g., alprazolam, sirolimus) in human hepatic impairment and does not contain data for quinclorac. |
| popPK | Laroche_2016 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Le_2023 | irrelevant | 0 | 0 | The paper investigates the impact of alien fish species on fish community composition and traits in the Rhine river and contains no data regarding the herbicide quinclorac. |
| popPK | Lee_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Lewis_2013 | irrelevant | 0 | 0 | The paper describes a clinical trial design for L-carnitine in sepsis and does not contain any data or parameters for quinclorac. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The paper is a general review of kidney PBPK modeling and does not mention quinclorac or provide specific kinetic parameters for it. |
| popPK | Li_2023 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for prednisolone and prednisone in rats, not for quinclorac. |
| popPK | Li_2025_2 | irrelevant | 0 | 0 | The paper studies the molecular dynamics simulation of aggregation and partition coefficients for PCBs, PAHs, PBDEs, and PCDDs, and does not contain any data for quinclorac. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a general review of skin PBPK modeling methodologies and does not report quantitative toxicokinetic parameters for quinclorac. |
| popPK | Lim_2026 | irrelevant | 0 | 0 | no_text gate: only 146 chars of text extracted (&lt; 400) |
| popPK | Lin_2022 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of vismodegib, not quinclorac. |
| popPK | Lin_2026 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Lin_2026_2 | irrelevant | 0 | 0 | The paper is a review on AI applications in drug discovery and contains no specific kinetic data for quinclorac. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper investigates inflammatory cytokines in diabetic retinopathy and contains no data regarding quinclorac or its toxicokinetics. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper focuses on the molecular characterization of the gonadotropin system in mandarin fish and does not mention or provide any data for the herbicide quinclorac. |
| popPK | Locher_2023 | irrelevant | 0 | 0 | The paper studies prenatal human T cell immunology and cytokine signaling, with no mention of quinclorac or toxicokinetic parameters. |
| PGx | Lorbek_2016 | not_relevant | 0 | 0 | The paper is a review of NAFLD and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of quinclorac. |
| PGx | Lou_2025 | not_relevant | 0 | 0 | The paper focuses on Familial Hypobetalipoproteinemia and liver disease, not the pharmacogenomics of the herbicide quinclorac. |
| PGx | Lu_2023 | not_relevant | 0 | 0 | The study reports genotype distributions for pharmacogenes in a specific population but does not mention the herbicide quinclorac or measure any drug-specific pharmacokinetic or pharmacodynamic effects. |
| popPK | Lu_2026 | irrelevant | 0 | 0 | The paper is a review focusing on systemic insecticides (neonicotinoids, organophosphates, fipronil, anthranilic diamides) and does not mention quinclorac or provide specific kinetic parameters for it. |
| popPK | Lumen_2024 | irrelevant | 0 | 0 | The paper concerns siRNA therapeutics (inclisiran and vutrisiran) and does not mention quinclorac or provide parameters for it. |
| popPK | M_2025 | irrelevant | 0 | 0 | The paper focuses on SARS-CoV-2 pathogenesis and caspase-8 mechanisms in mice, with no data or mention of the herbicide quinclorac. |
| popPK | Macedo_2024 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Magro_2019 | irrelevant | 0 | 0 | no_text gate: only 213 chars of text extracted (&lt; 400) |
| popPK | Maia_2016 | irrelevant | 0 | 0 | The paper investigates the migration of benzophenone, not quinclorac, and provides no kinetic parameters for the subject substance. |
| PGx | Masui_2022 | not_relevant | 0 | 0 | The paper reviews cancer metabolism and omics in glioblastoma and does not mention quinclorac or its pharmacokinetics/pharmacodynamics. |
| popPK | Mathur_2026 | irrelevant | 0 | 0 | The paper focuses on computational methods for analyzing clinical transcriptomic data in autoimmune diseases and does not contain any toxicokinetic parameters or data for quinclorac. |
| popPK | Matsumoto_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study on thermal stress and pediatric seizures, containing no data or parameters for quinclorac. |
| popPK | Maynou_2019 | irrelevant | 0 | 0 | The paper is a health economics study analyzing cancer drug reimbursement decisions in Europe and contains no toxicokinetic data for quinclorac. |
| popPK | McFarlane_2017 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Mellor_2022 | not_relevant | 0 | 0 | The paper describes the metabolic engineering of tobacco plants to produce indigo using P450 enzymes; it does not study quinclorac or human pharmacogenomics. |
| popPK | Miine_2023 | irrelevant | 0 | 0 | The paper discusses the adoption of digital agricultural services in Ghana and contains no data on quinclorac or toxicokinetics. |
| PGx | Milos_2008 | not_relevant | 0 | 0 | The text is a corporate overview of Helicos BioSciences' sequencing technology and does not contain any data regarding quinclorac pharmacokinetics or pharmacodynamics. |
| popPK | Mitra_2016 | irrelevant | 0 | 0 | The paper discusses physiologically based absorption modeling for amorphous solid dispersion formulations of unspecified drugs, with no mention of quinclorac or any specific quantitative kinetic parameters for it. |
| PGx | Mobbs_1993 | not_relevant | 0 | 0 | The paper discusses glucose neurotoxicity and aging in mice and humans, completely unrelated to the herbicide quinclorac. |
| popPK | Monine_2021 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of antisense oligonucleotides (ASOs), not the herbicide quinclorac. |
| popPK | Morales_2026 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Moreno_2021 | irrelevant | 0 | 0 | The paper focuses on cannabis-impaired driving in youth and contains no data for quinclorac. |
| popPK | Moustakas_2022 | irrelevant | 0 | 0 | The paper is a methodological framework for read-across analog selection in fragrance safety assessment and does not contain quantitative toxicokinetic parameters for quinclorac. |
| popPK | Muhitch_2003 | irrelevant | 0 | 0 | The paper reports on the distribution of a plant enzyme (GSp1) in maize tissues and contains no data related to quinclorac. |
| PGx | Mulder_2018 | not_relevant | 0 | 0 | The paper discusses the H3Africa initiative and genotyping infrastructure in Africa; it does not report on pharmacogenomics of quinclorac. |
| popPK | Munz_2017 | irrelevant | 0 | 0 | The paper is an environmental exposure and risk assessment study of micropollutants in surface waters and contains no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for quinclorac or any other substance. |
| popPK | Münzel_2026 | irrelevant | 0 | 0 | The paper is a narrative review on the cardiovascular health effects of extreme temperatures and contains no mention or data regarding quinclorac. |
| popPK | Nakajima_2025 | irrelevant | 0 | 0 | The paper is a historical review of Japanese scientists' contributions to a journal and contains no quantitative toxicokinetic data for quinclorac. |
| PGx | Nehlig_2018 | not_relevant | 0 | 0 | The paper focuses on caffeine metabolism and consumption factors, not the pharmacogenomics of quinclorac. |
| popPK | Nguyen_2011 | irrelevant | 0 | 0 | The paper is an economic analysis of health insurance in Ghana and contains no data regarding the toxicokinetics of quinclorac. |
| popPK | Noble_2013 | irrelevant | 0 | 0 | The paper focuses on therapeutic monoclonal antibodies targeting Lewisy and Lewisb glycans in cancer models and does not mention quinclorac or report any toxicokinetic parameters for it. |
| popPK | Olivo_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for meropenem, not quinclorac. |
| PGx | Omar_2022 | not_relevant | 0 | 0 | The paper investigates the pathology of Cushing's syndrome driven by protein kinase A mutations, with no mention or study of the herbicide quinclorac. |
| popPK | Ottenbros_2021 | irrelevant | 0 | 0 | The paper is a network analysis of exposure biomarkers in human cord blood and does not mention or measure quinclorac. |
| PGx | Ou_2021 | not_relevant | 0 | 0 | The paper reviews gut microbiota in marine fish and contains no information regarding quinclorac or pharmacogenomics. |
| popPK | Ou_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study on infectious diarrhea and ENSO climate factors, containing no toxicokinetic parameters for quinclorac. |
| popPK | Oumer_2025 | irrelevant | 0 | 0 | The paper discusses agricultural technology adoption in Ethiopia and contains no toxicokinetic data for quinclorac. |
| popPK | Palmieri_2021 | irrelevant | 0 | 0 | The paper is a consumer survey on the acceptance of hay milk and contains no data regarding quinclorac or any toxicokinetic parameters. |
| popPK | Peck_2010 | irrelevant | 0 | 0 | The paper is a review of Malcolm Rowland's contributions to quantitative pharmacology and does not contain any data for quinclorac. |
| popPK | Phillips_2024 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Piha-Paul_2025 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of neratinib and palbociclib, not quinclorac, and does not report pharmacogenomic effects. |
| popPK | Polak_2019 | irrelevant | 0 | 0 | The paper is a general review on PBPK/QSP modeling methodologies and does not report any specific kinetic parameters for quinclorac. |
| popPK | Prado-Velasco_2025 | irrelevant | 0 | 0 | no_text gate: only 99 chars of text extracted (&lt; 400) |
| PGx | Quignot_2021 | not_relevant | 0 | 0 | The paper discusses CYP2C9/19 metabolism and chemical risk assessment but does not mention quinclorac. |
| popPK | Rabanel_2021 | irrelevant | 0 | 0 | The paper investigates the transport properties of polymeric nanoparticles in zebrafish and does not contain any kinetic parameters or data for quinclorac. |
| popPK | Rajput_2027 | irrelevant | 0 | 0 | The paper is a review on cyanotoxins (microcystins, etc.) in dietary supplements and does not mention or report any data for quinclorac. |
| PGx | Rinker_2017 | not_relevant | 0 | 0 | The paper discusses pharmacogenetic targets for alcohol use disorder and does not mention quinclorac. |
| popPK | Rose_2014 | irrelevant | 0 | 0 | The paper models the toxicokinetics and pharmacodynamics of rosuvastatin, a statin, and contains no data for quinclorac. |
| popPK | Rower_2026 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of tacrolimus in human children and does not mention or study quinclorac. |
| PGx | Schep_2023 | not_relevant | 0 | 0 | The paper discusses the pharmacology of ketamine, not quinclorac, and does not report pharmacogenomic effects. |
| PGx | Schweitzer_2015 | not_relevant | 0 | 0 | The paper is a review regarding pharmacogenomics in dermatology and does not discuss quinclorac. |
| popPK | Severo_2020 | irrelevant | 0 | 0 | The paper is an ecological biomonitoring study measuring biological effects (biomarkers) in zebrafish, not reporting quantitative toxicokinetic parameters for quinclorac. |
| popPK | Shanmugiah_2026 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics of polylactic acid (PLA) microplastics, not quinclorac. |
| popPK | Shen_2018 | irrelevant | 0 | 0 | The paper focuses on developing a zebrafish transgenic model for detecting dioxins (TCDD) and does not report any toxicokinetic parameters for quinclorac. |
| popPK | Simeon_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for linezolid (an antibiotic for tuberculosis), not quinclorac (a herbicide). |
| popPK | Simon_2009 | irrelevant | 0 | 0 | The paper focuses on the toxicokinetics and cancer potency of TCDD, not quinclorac. |
| popPK | Siqueira_2012 | irrelevant | 0 | 0 | The paper is an ecological study on macroinvertebrate metacommunities and biodiversity indicators in streams, with no mention of quinclorac or any toxicokinetic parameters. |
| PGx | Skourti_2022 | not_relevant | 0 | 0 | The paper is a review of cancer epigenetics and does not mention quinclorac, pharmacokinetics, or specific genetic variants affecting drug parameters. |
| PGx | Skyler_2017 | not_relevant | 0 | 0 | The paper focuses on the pathophysiology and differentiation of diabetes and does not mention quinclorac or any pharmacokinetic/pharmacodynamic pharmacogenomic effects for this drug. |
| popPK | Slaba_2025 | irrelevant | 0 | 0 | The paper discusses a microdosimetric dose-response model for space radiation and does not contain any toxicokinetic data or parameters for quinclorac. |
| popPK | Smith_2018 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics of silver nanoparticles and ions, not quinclorac. |
| PGx | Snider_2024 | not_relevant | 0 | 0 | The paper investigates the mechanism of cardiomyopathy in Barth syndrome using a Tafazzin mutation mouse model, not the pharmacogenomics of the herbicide quinclorac. |
| popPK | Sopasakis_2014 | irrelevant | 0 | 0 | The paper describes a general Model Predictive Control methodology for drug dosing using a hypothetical PBPK model and does not report any specific toxicokinetic parameters for quinclorac. |
| PGx | Stevenson_2016 | not_relevant | 0 | 0 | The paper discusses hepatic steatosis and HCV treatment, and does not mention quinclorac or its pharmacokinetics/pharmacodynamics. |
| popPK | Stodtmann_2024 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and exposure-response of adalimumab (a biologic for ulcerative colitis) and does not contain any data regarding quinclorac. |
| PGx | Sun_2023 | not_relevant | 0 | 0 | The paper studies prostate cancer and androgen receptor variants regarding antiandrogens (enzalutamide), and does not mention the herbicide quinclorac. |
| popPK | Swanson_2002 | irrelevant | 0 | 0 | The paper is a review on biomarker assay validation and variability and does not contain any toxicokinetic data or parameters for quinclorac. |
| PGx | Syeda_2024 | not_relevant | 0 | 0 | The paper discusses the genetic basis of amyotrophic lateral sclerosis (ALS) and sphingolipid metabolism, with no mention of the herbicide quinclorac or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | Takizawa_2014 | irrelevant | 0 | 0 | The paper analyzes Eomesodermin gene expression in fish and does not mention quinclorac or report any toxicokinetic parameters. |
| popPK | Talbi_2026 | irrelevant | 0 | 0 | The paper investigates the neurocircuitry of energy homeostasis (Kisspeptin neurons, melanocortin system) in mice and does not contain any toxicokinetic data for the herbicide quinclorac. |
| popPK | Tamayo-Ortiz_2022 | irrelevant | 0 | 0 | The paper is a policy review on biomonitoring of toxic metals and does not report any data for quinclorac. |
| popPK | Terry_2014 | irrelevant | 0 | 0 | The paper focuses on the toxicokinetics and safety of sulfoxaflor, not quinclorac. |
| PGx | Thomas_2015 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics in pediatric ALL but does not mention quinclorac or any specific pharmacokinetic/pharmacodynamic parameters. |
| popPK | Torow_2023 | irrelevant | 0 | 0 | The paper investigates neonatal immune development in mice and does not contain any data on the herbicide quinclorac. |
| PGx | Toure_2024 | not_relevant | 0 | 0 | The paper discusses a CDK9 degrader for cancer treatment, not quinclorac, and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Ullah_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Vaddady_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for doravirine, not quinclorac. |
| popPK | Vallejo_2025 | irrelevant | 0 | 0 | The paper reports PBPK models for infliximab, ipilimumab, and nivolumab, not quinclorac. |
| popPK | Van_2017 | irrelevant | 0 | 0 | The paper focuses on endothelial function modeling in humans and does not mention or provide any kinetic parameters for quinclorac. |
| popPK | Vaziri_1997 | irrelevant | 0 | 0 | The paper studies VLDL receptor expression in renal failure rats and contains no data on quinclorac. |
| popPK | Veldhuis_2012 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics/pharmacodynamics of recombinant human LH in humans and does not contain any data regarding quinclorac. |
| popPK | Verma_2026 | irrelevant | 0 | 0 | The paper discusses a mathematical model of ocular surface ion and water transport for dry eye disease and does not contain any kinetic parameters for quinclorac. |
| popPK | Verrey_2003 | irrelevant | 0 | 0 | The paper discusses amino acid transporters (System L) and does not contain any data or parameters for quinclorac. |
| popPK | Vucicevic_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for efavirenz, not quinclorac. |
| PGx | Vucicevic_2025 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects for efavirenz, not quinclorac. |
| popPK | Vultaggio_2025 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and mechanism of action of benralizumab, not quinclorac. |
| popPK | Wachuka_2026 | irrelevant | 0 | 0 | The paper reports a mathematical epidemiological model for malaria transmission and drug prophylaxis (artemisinin-piperaquine), containing no kinetic parameters for the substance quinclorac. |
| popPK | Wanamaker_2019 | irrelevant | 0 | 0 | The paper reports metabolomic changes in Dungeness crabs exposed to pH and oxygen stress, and does not mention quinclorac or report any toxicokinetic parameters for it. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of CPX-351 (cytarabine and daunorubicin) and does not contain data for quinclorac. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper reports on the synthesis of a composite material for the adsorption of copper(II) from wastewater and contains no data or kinetic parameters for quinclorac. |
| PGx | Wang_2026 | not_relevant | 0 | 0 | The paper investigates caffeine pharmacokinetics and CYP1A2 ontogeny in neonates; it does not involve quinclorac or pharmacogenomic variants affecting its PK/PD. |
| popPK | Wei_2022 | irrelevant | 0 | 0 | The paper focuses on microplastic exposure in anaerobic granules and does not mention quinclorac or report any toxicokinetic parameters for it. |
| popPK | Wells_2007 | irrelevant | 0 | 0 | The paper discusses sexual dimorphism in human body composition and contains no information regarding quinclorac or its toxicokinetic parameters. |
| popPK | Wheatley_2019 | irrelevant | 0 | 0 | The paper is a sociological study on social networking sites and well-being, containing no data related to quinclorac or toxicokinetics. |
| popPK | Whelan_2022 | irrelevant | 0 | 0 | The paper is a review of environmental fate and transport models for volatile methylsiloxanes (VMS) and does not contain any data or parameters for quinclorac. |
| popPK | Wherry_2003 | irrelevant | 0 | 0 | The paper focuses on immunology and viral persistence in mice and contains no data regarding quinclorac. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper investigates benzene exposure in zebrafish and does not contain any data or parameters for the target substance quinclorac. |
| popPK | Wu_2023 | irrelevant | 0 | 0 | The paper is a workshop summary report on PBPK modeling for generic drug bioequivalence and does not report any kinetic parameters for quinclorac. |
| popPK | Xiao_2022 | irrelevant | 0 | 0 | The paper studies influenza incidence and climate factors, with no mention of quinclorac. |
| popPK | Xiao_2026 | irrelevant | 0 | 0 | The paper is a review of digital twin technology in obstetrics and reproduction and does not report any toxicokinetic parameters for quinclorac. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | The paper is a review on immunology in mosquito-borne diseases and contains no data or parameters for the herbicide quinclorac. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper focuses on neuroinflammation and nanotechnology in mice and does not mention quinclorac or provide any toxicokinetic parameters for it. |
| PGx | Yanus_2024 | not_relevant | 0 | 0 | The paper reviews hereditary renal cancer syndromes and targeted therapies (like belzutifan and MET inhibitors) but does not mention the herbicide quinclorac or its pharmacokinetics/pharmacodynamics. |
| popPK | Yin_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for rhein, not quinclorac. |
| popPK | Yu_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a review of B-cell and plasma-cell targeting therapies in oncology and autoimmunity and contains no kinetic parameters or data for the herbicide quinclorac. |
| popPK | Yuh_2026 | irrelevant | 0 | 0 | The paper focuses on ameloblastoma tumor biology and does not mention quinclorac or report any toxicokinetic parameters. |
| PGx | Zanders_2021 | not_relevant | 0 | 0 | The paper is a review on fungal meiotic drive elements (spore killers) and has no connection to quinclorac or human pharmacogenomics. |
| popPK | Zeng_2026 | irrelevant | 0 | 0 | The paper focuses on the toxicity of reduced organic nitrogen compounds in PM2.5 and does not report quantitative toxicokinetic parameters for quinclorac. |
| popPK | Zhang_2017 | irrelevant | 0 | 0 | The paper focuses on the extraction of phloridzin from fruit and contains no data related to quinclorac or its toxicokinetics. |
| PGx | Zhang_2023 | not_relevant | 0 | 0 | The paper focuses on cranberry proanthocyanidins and transporter expression in an esophageal cancer model and does not mention quinclorac or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Zhang_2023_2 | irrelevant | 0 | 0 | The paper studies urinary amino-PAHs (metabolites of nitrated PAHs) in humans exposed to diesel exhaust and does not mention or measure the subject substance quinclorac. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper reports on the tissue distribution of AAV gene therapy vectors in mice and contains no data on the toxicokinetics of the substance quinclorac. |
| popPK | Zhou_2024 | irrelevant | 0 | 0 | The paper is a proteomics study of human brain microvessels and does not report kinetic parameters for quinclorac. |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | The paper reports proteomic changes in human BBB transporters and does not mention quinclorac or provide kinetic parameters for it. |
| popPK | Zhu_2023 | irrelevant | 0 | 0 | The paper is an epidemiological study on particulate matter and cardiovascular mortality and does not contain any kinetic parameters for quinclorac. |
| popPK | unknown_2020 | irrelevant | 0 | 0 | The paper is an economics study on bargaining power in groundwater markets and contains no toxicokinetic data for quinclorac. |
| popPK | van_2021 | irrelevant | 0 | 0 | The paper is a review of the ontogeny of hepatic drug transporters and enzymes, and does not report any specific quantitative kinetic parameters for the herbicide quinclorac. |
| PGx | van_2025 | not_relevant | 0 | 0 | The paper discusses lenacapavir resistance in HIV and does not mention quinclorac or pharmacogenomic effects on its PK/PD parameters. |
| popPK | van_2025_2 | irrelevant | 0 | 0 | The paper is a perspective on generative AI for drug design and contains no kinetic data for quinclorac. |
| PGx | von_2025 | not_relevant | 0 | 0 | The paper investigates ABCA7 variants in Alzheimer's disease and does not mention quinclorac or its pharmacokinetics/pharmacodynamics. |
| popPK | Çetinbaş-Genç_2025 | irrelevant | 0 | 0 | The paper focuses on the UV-protective properties of pollenkitt and the ADMET profiles of various phenolic compounds, with no mention or data for quinclorac. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquinclorac%5D&amp;body=Drug%3A%20quinclorac%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_quinclorac%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
