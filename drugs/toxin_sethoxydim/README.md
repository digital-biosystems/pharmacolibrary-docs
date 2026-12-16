<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Sethoxydim&quot;}]"></div>

# Sethoxydim

- **generic name:** Sethoxydim
- **T3DB:** [T3D3921](http://www.t3db.ca/toxins/T3D3921) · **PubChem:** none

## About

Sethoxydim is a selective postemergence herbicide used to control annual and perennial grass weeds in broad-leaved vegetable, fruit, field and ornamental crops. It also has indoor uses. Sethoxydim is moderately toxic by ingestion, and not toxic by dermal absorption. …

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3921">T3DB T3D3921</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 74051-80-2</small></p>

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
| 2026-12-07 00:04 | 37:26 | 0/0/0 | 0/0/0 | 0/0/0 | 594,262/17,239 | einfracz / qwen3.8-27b | 58 | 5/53 | 58/0 | 0 |

## Coverage

- **PubMed hits:** 1047 matched, 149 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hamuro_2022.pdf` | Hamuro L et al., Exposure-Response Analysis to Support N…, Clinical cancer research :… (2022) | pd | 5 | [10.1158/1078-0432.CCR-21-3149](https://doi.org/10.1158/1078-0432.CCR-21-3149) | [34980597](https://www.ncbi.nlm.nih.gov/pubmed/34980597) | metadata signals extractable PD data (Exposure-Response) |
| `Zhao_2024.pdf` | Zhao Y et al., Model-based population pharmacokinetic…, British journal of clinical… (2024) | pd | 5 | [10.1111/bcp.16188](https://doi.org/10.1111/bcp.16188) | [39054780](https://www.ncbi.nlm.nih.gov/pubmed/39054780) | metadata signals extractable PD data (exposureresponse) |

<sub>queue written 2026-12-07 00:04 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Albiges_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for nivolumab (an antibody), not sethoxydim. |
| popPK | Alexander_2021 | irrelevant | 0 | 0 | The paper reviews JAK inhibitors for human diseases and contains no data, parameters, or mentions of the herbicide sethoxydim. |
| popPK | Alqahtani_2022 | irrelevant | 0 | 0 | The paper is a review on nanocarriers for cancer therapy and does not report kinetic parameters for sethoxydim. |
| popPK | An_2015 | irrelevant | 0 | 0 | The paper discusses the drug ABT-384 and target-mediated drug disposition, with no mention or data for sethoxydim. |
| popPK | An_2017 | irrelevant | 0 | 0 | The paper is a review on target-mediated drug disposition and does not provide specific quantitative toxicokinetic parameters for sethoxydim. |
| popPK | Anderson_2023 | irrelevant | 0 | 0 | The paper is a review on antimicrobial resistance and host-pathogen interactions, with no mention or kinetic data for sethoxydim. |
| popPK | Balestrini_2018 | irrelevant | 0 | 0 | The paper is a review of pharmacogenomics in epilepsy focusing on antiepileptic drugs (e.g., valproate, phenytoin) and contains no mention or data for sethoxydim. |
| popPK | Bandeira_2017 | irrelevant | 0 | 0 | The paper focuses on romosozumab for osteoporosis and does not contain any data or parameters for sethoxydim. |
| popPK | Banno_2015 | irrelevant | 0 | 0 | The paper is a review on drug repositioning for gynecologic tumors and does not mention or provide any toxicokinetic data for sethoxydim. |
| popPK | Blue_2019 | irrelevant | 0 | 0 | The paper discusses radiation-induced pharmaceutical stability in space and does not contain any toxicokinetic data for sethoxydim. |
| popPK | Bonifacio_2022 | irrelevant | 0 | 0 | The paper concerns the toxicokinetics and immunogenicity of an influenza vaccine (LAIV) in mice and is completely unrelated to the herbicide sethoxydim. |
| popPK | Cabrera_2022 | irrelevant | 0 | 0 | The paper is a review of novel antifungal agents for invasive fungal infections and does not contain any data regarding sethoxydim. |
| popPK | Campara_2021 | irrelevant | 0 | 0 | The paper is a review regarding pharmacokinetics in organ transplant patients and does not contain any data or parameters for sethoxydim. |
| popPK | Carrara_2026 | irrelevant | 0 | 0 | The paper is a general review on therapeutic drug monitoring technologies and does not contain any data or parameters for sethoxydim. |
| popPK | Cartun_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Casanova-Acebes_2013 | irrelevant | 0 | 0 | The paper studies neutrophil clearance and bone marrow physiology in mice and contains no data or mention of sethoxydim. |
| popPK | Castelló-Sanjuán_2025 | irrelevant | 0 | 0 | The paper studies viral infections in Drosophila and contains no data or mention of sethoxydim. |
| popPK | Chai_2025 | irrelevant | 0 | 0 | The paper describes a novel immune cell type in planarians and does not contain any toxicokinetic data or parameters for sethoxydim. |
| popPK | Chai_2026 | irrelevant | 0 | 0 | The paper describes immune cell mechanisms in planarians and contains no data or mention of sethoxydim. |
| popPK | Chait_1983 | irrelevant | 0 | 0 | The paper is a review of lipoprotein receptors and lipid transport, containing no mention or data regarding sethoxydim. |
| popPK | Chandrashekar_2021 | irrelevant | 0 | 0 | The paper is a review on chemical glycosylation of glucose homeostasis-regulating peptides (insulin, glucagon, GLP-1) and contains no mention or data for sethoxydim. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper is a study on T cell dysfunction in cancer and does not mention or report any data for sethoxydim. |
| popPK | Cohen_2021 | irrelevant | 0 | 0 | The paper discusses capsule endoscopy in children and contains no information regarding sethoxydim or its toxicokinetics. |
| popPK | Cornetta_1989 | irrelevant | 0 | 0 | The paper discusses gene therapy using retroviral vectors for ADA deficiency in primates and does not mention or report any toxicokinetic parameters for sethoxydim. |
| popPK | Cornu_2025 | irrelevant | 0 | 0 | The paper is a review on PROTAC technology and does not contain any data or parameters for sethoxydim. |
| popPK | Cota_2016 | irrelevant | 0 | 0 | The paper is a review of antibiotic and antifungal pharmacokinetics in burn patients and does not mention or provide data for sethoxydim. |
| popPK | Cupit_1981 | irrelevant | 0 | 0 | The paper is a review of the role of clinical pharmacists in institutional settings and contains no data, parameters, or mentions of sethoxydim. |
| popPK | Daurio_2017 | irrelevant | 0 | 0 | The paper is a general review on stable isotope tracer kinetics and pharmacodynamic concepts, with no mention of sethoxydim or specific kinetic parameters for it. |
| popPK | Deutsch_2024 | irrelevant | 0 | 0 | The paper is a clinical oncology study on lung cancer pathologic response and survival, with no mention or data regarding the substance sethoxydim. |
| popPK | Doruk_2018 | irrelevant | 0 | 0 | The paper reviews neuromodulation therapies in children and contains no data regarding the toxicokinetics of sethoxydim. |
| popPK | Dostalek_2013 | irrelevant | 0 | 0 | The paper discusses pharmacokinetics of monoclonal antibodies and does not mention sethoxydim or provide any kinetic parameters for it. |
| popPK | Dull_2025 | irrelevant | 0 | 0 | The paper discusses fluid physiology and interstitial pressure mechanisms in the context of crystalloid fluid therapy and inflammation, with no mention of sethoxydim or its toxicokinetics. |
| popPK | Dunkel_2023 | irrelevant | 0 | 0 | The paper investigates the clinical efficacy and pharmacokinetics of nivolumab and ipilimumab in pediatric cancer patients, and contains no data for sethoxydim. |
| popPK | Dutta_2024 | irrelevant | 0 | 0 | The paper studies triamcinolone acetonide, not sethoxydim. |
| popPK | Erdélyi_2024 | irrelevant | 0 | 0 | The paper is a general review of Continuous Renal Replacement Therapy (CRRT) mechanisms and clinical indications, with no specific mention of sethoxydim or its toxicokinetic parameters. |
| popPK | Forde_2025 | irrelevant | 0 | 0 | The paper is a clinical trial regarding nivolumab and chemotherapy for lung cancer and contains no data on sethoxydim or its toxicokinetics. |
| popPK | Gardner_2020 | irrelevant | 0 | 0 | The paper is a review on cellular micropharmacies and cancer immunotherapy and contains no mention of sethoxydim or any toxicokinetic parameters for it. |
| popPK | Gilligan_2018 | irrelevant | 0 | 0 | The paper discusses definitions of pathogen eradication in cystic fibrosis and contains no data on sethoxydim toxicokinetics. |
| popPK | Grazioli_2020 | irrelevant | 0 | 0 | The paper describes a novel hemofiltration technique for general solute clearance (using creatinine as a marker) and does not report any toxicokinetic parameters for the specific substance sethoxydim. |
| popPK | Gu_2023 | irrelevant | 0 | 0 | The paper focuses on the metabolite phenylpyruvate from Candida albicans and sepsis, containing no data for sethoxydim. |
| popPK | Gómez-Gómez_2015 | irrelevant | 0 | 0 | The paper is a review on inflammatory bowel disease treatment and contains no kinetic data for sethoxydim. |
| popPK | Hamblet_2016 | irrelevant | 0 | 0 | The paper investigates NK cell biology and SPPL3 protease in mice and does not mention sethoxydim or any toxicokinetic parameters. |
| popPK | Hamuro_2022 | irrelevant | 0 | 0 | no_text gate: only 130 chars of text extracted (&lt; 400) |
| PGx | He_2023 | not_relevant | 0 | 0 | The paper evaluates tumor mutational burden (TMB) as a biomarker for immune checkpoint inhibitor therapy and does not mention sethoxydim or its pharmacokinetics. |
| popPK | He_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of radiolabeled antibody/peptide conjugates for radiotherapy and does not mention sethoxydim. |
| popPK | Hendler_2016 | irrelevant | 0 | 0 | The paper describes a library collection development pilot project and contains no toxicokinetic data for sethoxydim. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for Tanshinone IIA, not sethoxydim. |
| popPK | Irby_2021 | irrelevant | 0 | 0 | The paper is a methodological tutorial on handling missing data in pharmacokinetic modeling and does not contain any specific data or parameters for sethoxydim. |
| popPK | Jang_2024 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for loxoprofen, a different substance, and does not contain data for sethoxydim. |
| popPK | Jiao_2024 | irrelevant | 0 | 0 | The paper studies zirconium-hematoporphyrin nanosonosensitizers, not sethoxydim. |
| popPK | Jiménez-Gastelum_2025 | irrelevant | 0 | 0 | The paper is a review on hydrogels and microbiome modulation for tissue regeneration and does not contain any toxicokinetic data for sethoxydim. |
| popPK | Kearns_1993 | irrelevant | 0 | 0 | The paper is a review of drug metabolism in cystic fibrosis and does not mention sethoxydim or provide kinetic parameters for it. |
| popPK | Kim_2019 | irrelevant | 0 | 0 | The paper investigates miR-181a deficiency in antiviral T cell responses and does not mention sethoxydim or provide any toxicokinetic parameters for it. |
| popPK | Kirouac_2024 | irrelevant | 0 | 0 | The paper discusses the quantitative pharmacology of CAR-T cell therapies (living drugs) and contains no data, parameters, or mentions of the herbicide sethoxydim. |
| popPK | Kirst_1989 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of macrolide antibiotics (e.g., erythromycin) and does not contain any data for sethoxydim. |
| popPK | Kurup_2023 | irrelevant | 0 | 0 | The paper is a review on lymphatic signaling in cardiac and intestinal tissues and does not mention sethoxydim or provide any toxicokinetic parameters. |
| popPK | Ledvin_2023 | irrelevant | 0 | 0 | The paper investigates neurodevelopment and chromatin regulation in APC mutants and contains no information regarding sethoxydim or its toxicokinetics. |
| popPK | Li_2013 | irrelevant | 0 | 0 | The paper focuses on the cytotoxic activity of T-cells against influenza virus-infected cells and contains no data or parameters for the herbicide sethoxydim. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of traditional Chinese medicine components (baicalin, oroxindin, corynoline) in a syrup formulation and does not mention or measure sethoxydim. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper describes a clinical endoscopic technique for gallbladder stone removal and does not report any toxicokinetic parameters or data for sethoxydim. |
| popPK | Lim_2017 | irrelevant | 0 | 0 | The paper is a commentary on mitophagy mechanisms and contains no data on sethoxydim. |
| popPK | Lindemann_2024 | irrelevant | 0 | 0 | The paper is a review of normothermic machine perfusion for liver transplantation and contains no data, parameters, or even mention of the substance sethoxydim. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper is a review focused on the anti-fibrotic mechanisms of quercetin and contains no kinetic parameters for sethoxydim. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper discusses antibody-siRNA conjugates and their pharmacokinetics in mice, but contains no data, parameters, or mentions of the substance sethoxydim. |
| popPK | Liyanage_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for maraviroc, not sethoxydim. |
| popPK | Lovell_2024 | irrelevant | 0 | 0 | The paper is a review of dapsone in dermatology and does not contain any kinetic data or parameters for sethoxydim. |
| popPK | Low_1995 | irrelevant | 0 | 0 | The paper reviews the antibiotic quinupristin/dalfopristin and contains no data for sethoxydim. |
| popPK | Lowenstein_2017 | irrelevant | 0 | 0 | The paper discusses renal physiology and uremic toxins in dialysis patients but does not contain any data or parameters for sethoxydim. |
| popPK | Luo_2024 | irrelevant | 0 | 0 | The paper is a clinical case report regarding a diabetic ulcer progressing to squamous cell carcinoma and contains no mention or data for sethoxydim. |
| popPK | Malki_2026 | irrelevant | 0 | 0 | The paper is a review of cell-free DNA biology and contains no data or kinetic parameters for sethoxydim. |
| popPK | Malve_2016 | irrelevant | 0 | 0 | The paper is a review on forensic pharmacology in India and does not report any quantitative toxicokinetic parameters for sethoxydim. |
| popPK | Malviya_2023 | irrelevant | 0 | 0 | The paper is a review on TCR-based therapeutics and does not mention sethoxydim or any toxicokinetic parameters for it. |
| popPK | Martin_2018 | irrelevant | 0 | 0 | The paper is a review of respiratory drug delivery models and does not report any kinetic parameters for sethoxydim. |
| popPK | Mathmann_2024 | irrelevant | 0 | 0 | The paper discusses Toll-like receptor signaling and myddosomes, with no mention or data regarding sethoxydim. |
| popPK | Moammeri_2023 | irrelevant | 0 | 0 | The paper is a review on niosome drug delivery systems and does not report any toxicokinetic parameters for the herbicide sethoxydim. |
| popPK | Modi_2017 | irrelevant | 0 | 0 | The paper is a review on carbidopa-levodopa product life cycle management and contains no data or parameters for sethoxydim. |
| popPK | Myers_2021 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of six anthelmintics (levamisole, albendazole, fenbendazole, moxidectin, doramectin, and ivermectin) and does not mention or test sethoxydim. |
| popPK | Nagree_2022 | irrelevant | 0 | 0 | The paper focuses on gene therapy for lysosomal storage disorders and does not mention sethoxydim or report any toxicokinetic parameters for it. |
| popPK | Nizialek_2020 | irrelevant | 0 | 0 | The paper discusses PARP inhibitors in prostate cancer and contains no data or mention of sethoxydim. |
| popPK | Northey_2023 | irrelevant | 0 | 0 | The paper discusses a surgical treatment for corneal disease and does not report any toxicokinetic parameters for sethoxydim. |
| popPK | Occhibove_2022 | irrelevant | 0 | 0 | The paper focuses on eco-epidemiological modeling of tick-borne diseases (Borrelia and Babesia) in rodents and contains no data on sethoxydim. |
| popPK | Okeagu_2022 | irrelevant | 0 | 0 | The paper reports bioaccumulation data for organochlorine pesticides in amphibians and parasites, not toxicokinetic parameters for sethoxydim. |
| popPK | Otis_2026 | irrelevant | 0 | 0 | The paper is a clinical review on adjuvant immunotherapy for urothelial carcinoma and contains no data regarding the substance sethoxydim. |
| popPK | Oyama_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for deschloroclozapine (DCZ), not sethoxydim. |
| popPK | Pi_2025 | irrelevant | 0 | 0 | The paper focuses on tuberculosis treatment using exosomes, circRNA, and rifampicin, and contains no data regarding the herbicide sethoxydim. |
| popPK | Pinheiro_2020 | irrelevant | 0 | 0 | The paper is a general review of obstetrical pharmacology and does not report specific kinetic parameters for sethoxydim. |
| popPK | Piotrowski-Daspit_2020 | irrelevant | 0 | 0 | The paper discusses polymeric vehicles for nucleic acid delivery and does not mention sethoxydim or report any kinetic parameters for it. |
| popPK | Pipiya_2020 | irrelevant | 0 | 0 | The paper focuses on the engineering of lantibiotics (antibiotics) and does not contain any data regarding sethoxydim or its toxicokinetics. |
| popPK | Pule_2019 | irrelevant | 0 | 0 | The paper studies RNA interference and ribosome dynamics in C. elegans and contains no data on sethoxydim. |
| popPK | Rahman_2017 | irrelevant | 0 | 0 | The paper discusses atherosclerosis and immune system regulation and contains no data, parameters, or mentions of sethoxydim. |
| popPK | Rakhshandehroo_2025 | irrelevant | 0 | 0 | The paper focuses on CAR T cell therapy for multiple myeloma and contains no data regarding sethoxydim. |
| popPK | Rasmussen_2022 | irrelevant | 0 | 0 | The paper discusses brain fluid dynamics and the glymphatic system in general and does not mention sethoxydim or provide any kinetic parameters for it. |
| popPK | Rejili_2025 | irrelevant | 0 | 0 | The paper is a review on PROTACs for ovarian cancer and does not contain any kinetic data or mention of sethoxydim. |
| popPK | Riviere_2016 | irrelevant | 0 | 0 | The paper is a general review on mathematical modeling in animal health and does not contain any specific quantitative kinetic parameters for sethoxydim. |
| popPK | Rochon_1995 | irrelevant | 0 | 0 | The paper is a general review on drug therapy in the elderly and contains no data for sethoxydim. |
| popPK | Ryoo_2023 | irrelevant | 0 | 0 | The paper is a dermatology case report on porokeratosis ptychotropica and contains no data on sethoxydim or its toxicokinetics. |
| popPK | Sanghavi_2021 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and exposure-response relationships of the antibody nivolumab, not sethoxydim. |
| popPK | Sangro_2023 | irrelevant | 0 | 0 | The paper analyzes the pharmacokinetics and exposure-response of nivolumab and ipilimumab in human cancer patients, containing no data for sethoxydim. |
| popPK | Sanz_2021 | irrelevant | 0 | 0 | The paper is a review of antibody-based immunotoxins for colorectal cancer and does not contain any data or parameters for the herbicide sethoxydim. |
| popPK | Savla_2017 | irrelevant | 0 | 0 | The paper discusses hemodialysis frequency and urea clearance in humans, with no mention or data for sethoxydim. |
| PGx | Scarabel_2011 | not_relevant | 4 | 1 | The paper reports phenotypic resistance (efficacy) to sethoxydim in plants, which is a toxicodynamic/pd effect, not a change in pharmacokinetic (PK) parameters or specific pharmacodynamic (PD) dose-response parameters fitted quantitatively for sethoxydim in the context of pharmacogenomics (usually implying human drug response). |
| popPK | Scott-Browne_2016 | irrelevant | 0 | 0 | The paper is an immunology study on T-cell chromatin accessibility and contains no data regarding sethoxydim. |
| popPK | Sergazy_2025 | irrelevant | 0 | 0 | The paper is a review of cell-based drug delivery systems and does not contain any kinetic parameters for sethoxydim. |
| popPK | Shan_2020 | irrelevant | 0 | 0 | The paper is a review of Tetradium ruticarpum (Evodia) pharmacokinetics and does not report any kinetic parameters for the herbicide sethoxydim. |
| popPK | Shatz_2024 | irrelevant | 0 | 0 | The paper investigates autophagy mechanisms in yeast and does not report any toxicokinetic parameters for sethoxydim. |
| popPK | Sheppard_2021 | irrelevant | 0 | 0 | The paper is a review on NK cell memory and contains no information regarding the herbicide sethoxydim or its toxicokinetics. |
| popPK | Shi_2023 | irrelevant | 0 | 0 | The paper is a review on augmented renal clearance regarding antibiotic dosing and does not contain any data or parameters for the herbicide sethoxydim. |
| popPK | Shilatifard_2025 | irrelevant | 0 | 0 | The paper describes a lysosomal isolation method for Batten disease and does not mention sethoxydim or provide any toxicokinetic parameters. |
| popPK | Shokri-Kojori_2018 | irrelevant | 0 | 0 | The paper investigates the effect of sleep deprivation on amyloid-beta accumulation in the human brain and contains no data regarding sethoxydim. |
| popPK | Straw_1987 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for leucovorin and its metabolites, not for sethoxydim. |
| popPK | Sun_2021 | irrelevant | 0 | 0 | The paper describes a method for intravitreal injection in mice using a model drug (Cy5.5) and does not mention or test the substance sethoxydim. |
| popPK | Sørensen_2011 | irrelevant | 0 | 0 | The paper reviews the pharmacokinetics of pemetrexed, not sethoxydim. |
| popPK | Tabrizi_2025 | irrelevant | 0 | 0 | The paper is an opinion article on cell-free DNA biology and liquid biopsies, containing no data or kinetic parameters for sethoxydim. |
| popPK | Takenaka_2018 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for perampanel, not sethoxydim. |
| popPK | Tan_2020 | irrelevant | 0 | 0 | The paper is a methodological template for PBPK reporting and does not report kinetic parameters for sethoxydim. |
| popPK | Tang_2023 | irrelevant | 0 | 0 | The paper focuses on the development of fluorinated MRI probes in mice and does not contain any data regarding the toxicokinetics of sethoxydim. |
| popPK | Tonn_1995 | irrelevant | 0 | 0 | The paper is a review chapter focusing on general methods for studying drug disposition in pregnant sheep and does not report quantitative kinetic parameters for sethoxydim. |
| popPK | Tran_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic and exposure-response data for cabozantinib, not sethoxydim. |
| popPK | Tucker_2024 | irrelevant | 0 | 0 | The paper discusses concussion management and physical therapy guidelines for children and contains no data or kinetic parameters for sethoxydim. |
| popPK | Uritsky_2018 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Wall_2017 | irrelevant | 0 | 0 | The paper focuses on immunotherapy for amyloidosis and contains no information or kinetic parameters for sethoxydim. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper discusses xenophagocytosis in interspecies chimeras and contains no data related to the toxicokinetics of the herbicide sethoxydim. |
| popPK | Ward_2024 | irrelevant | 0 | 0 | The paper studies the transcription factor Nrf1 and autophagy mechanisms in cell lines; sethoxydim is not mentioned. |
| popPK | Weiss_1991 | irrelevant | 0 | 0 | The paper is a review of spleen barrier cells and contains no data for sethoxydim. |
| popPK | Willrich_2015 | irrelevant | 0 | 0 | The paper is a review of TNF inhibitors (biologics) in autoimmune diseases and does not mention sethoxydim or its toxicokinetics. |
| popPK | Xin_2023 | irrelevant | 0 | 0 | The paper focuses on a liposomal drug delivery system for melanoma and does not mention or study sethoxydim. |
| popPK | Yan_2023 | irrelevant | 0 | 0 | The paper is a review on gold nanoclusters and does not contain any data regarding sethoxydim. |
| popPK | Yang_2016 | irrelevant | 0 | 0 | The paper is a review on autophagy in cardiac metabolic control and contains no data, parameters, or mention of sethoxydim. |
| popPK | Yang_2019 | irrelevant | 0 | 0 | The paper is a review of the toxicokinetics of inorganic nanoparticles (quantum dots, silica, etc.) and does not mention sethoxydim. |
| popPK | Yao_2024 | irrelevant | 0 | 0 | The paper focuses on Ytterbium-doped Prussian Blue nanoparticles for tumor therapy and does not mention or report any data for sethoxydim. |
| popPK | Zhang_2004 | irrelevant | 0 | 0 | The paper discusses renal MR angiography techniques and contains no data for sethoxydim. |
| PGx | Zhao_2019 | not_relevant | 0 | 0 | The paper reports resistance to fenoxaprop-P-ethyl in weeds, not a pharmacogenomic effect of a gene variant on a PK/PD parameter of sethoxydim in humans or the specific target species context requested. |
| popPK | Zhao_2024 | irrelevant | 0 | 0 | The paper analyzes the pharmacokinetics of nivolumab (an immunotherapy drug), not the herbicide sethoxydim. |
| popPK | Zhao_2025 | irrelevant | 0 | 0 | The paper focuses entirely on the pharmacokinetics of nivolumab (a monoclonal antibody) and does not contain any data or parameters for sethoxydim. |
| popPK | Zhou_2017 | irrelevant | 0 | 0 | The paper focuses on Fc fusion protein technology for human growth hormone delivery and does not contain any data for sethoxydim. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The paper is a review on LYTAC therapeutics and does not contain any data for the herbicide sethoxydim. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsethoxydim%5D&amp;body=Drug%3A%20sethoxydim%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_sethoxydim%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
