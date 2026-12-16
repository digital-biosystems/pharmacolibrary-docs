<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Factor IX Complex (Human)&quot;}]"></div>

# Factor IX Complex (Human)

- **generic name:** Factor IX Complex (Human)
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11330](https://go.drugbank.com/drugs/DB11330) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Prothrombin_complex_concentrate">Wikipedia</a></small></p>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Preijers_2018 · V1 ·/kg</text><circle cx="445.5" cy="30.0" r="4" fill="#ef6c00"><title>Preijers_2018 · V1 ·/kg: 5.37 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Preijers_2018 · V1 ·/kg</text><circle cx="447.7" cy="46.0" r="4" fill="#ef6c00"><title>Preijers_2018 · V1 ·/kg: 5.45 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. ·/kg: given per kg in the paper, shown for a 70 kg adult. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Poon_1995_reference](drugs/drug_factor_ix_complex_human/FactorIxComplexHuman_Poon1995_reference.md) | — | 1-compartment (no model) | 1 | Poon MC et al., Comparison of the recovery and half-lif…, Transfusion (1995) | [10.1046/j.1537-2995.1995.35495216081.x](https://doi.org/10.1046/j.1537-2995.1995.35495216081.x) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Clearance (CL; m…</sub><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Preijers_2018_base](drugs/drug_factor_ix_complex_human/FactorIxComplexHuman_Preijers2018_base.md) | — | 2-compartment (no model) | 5 | Preijers T et al., Population pharmacokinetics of factor I…, Journal of thrombosis and h… (2018) | [10.1111/jth.14292](https://doi.org/10.1111/jth.14292) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Clearance (CL; m…</sub><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [↳ final](drugs/drug_factor_ix_complex_human/FactorIxComplexHuman_Preijers2018_final.md) | — | 2-compartment (no model) | 5 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Yohe_2019_INR](drugs/drug_factor_ix_complex_human/pd_Yohe_2019_INR.md) | INR after reversal ← 4F-PCC Dose · direct linear effect | — | Yohe AS et al., Four-factor prothrombin complex concent…, The American journal of eme… (2019) | [10.1016/j.ajem.2019.05.017](https://doi.org/10.1016/j.ajem.2019.05.017) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Muczynski_2026_Residual_intact_antibody](drugs/drug_factor_ix_complex_human/pd_Muczynski_2026_Residual_intact_antibody.md) | Residual intact antibody biomarker turnover ← thrombin | — | Muczynski V et al., Thrombin-mediated AutoRegulation of FVI…, Blood (2026) | [10.1182/blood.2026034428](https://doi.org/10.1182/blood.2026034428) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 01:47 | 21:16 | 3/0/0 | 1/1/0 | 0/0/0 | 551,184/38,833 | einfracz / qwen3.8-27b | 17 | 3/14 | 17/0 | 0 |

## Coverage

- **PubMed hits:** 105 matched, 78 returned
- **screened:** 19  ·  **relevant:** 10
- **records:** 3  ·  extracted 0  ·  needs review 3  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_10 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Herzog_2014.pdf` | Herzog E et al., Biodistribution of the recombinant fusi…, Thrombosis research (2014) | popPK | 10 | [10.1016/j.thromres.2014.02.010](https://doi.org/10.1016/j.thromres.2014.02.010) | [24680550](https://pubmed.ncbi.nlm.nih.gov/24680550) | The study investigates the pharmacokinetics and biodistribution of rIX-FP (a factor IX fusion protein) in rats, but the provided text contains only qualitative descriptions and relative comparisons without specific quantitative PK parameters (CL, V, t1/2 values). |
| `Poon_1995.pdf` | Poon MC et al., Comparison of the recovery and half-lif…, Transfusion (1995) | popPK | 10 | [10.1046/j.1537-2995.1995.35495216081.x](https://doi.org/10.1046/j.1537-2995.1995.35495216081.x) | [7701550](https://pubmed.ncbi.nlm.nih.gov/7701550) | The study reports compartmental half-life and recovery for the subject drug, factor IX complex (Bebulin), in human subjects. |
| `Santagostino_2016_2.pdf` | Santagostino E et al., Long-acting recombinant coagulation fac…, Blood (2016) | popPK | 10 | [10.1182/blood-2015-09-669234](https://doi.org/10.1182/blood-2015-09-669234) | [26755710](https://pubmed.ncbi.nlm.nih.gov/26755710) | The study reports the half-life of rIX-FP (a Factor IX formulation) but specific clearance (CL), volume (V), and other compartmental parameters are not numerically detailed in the provided text. |
| `Santagostino_2013.pdf` | Santagostino E, PROLONG-9FP clinical development progra…, Thrombosis research 131 Sup… (2013) | popPK | 9 | [10.1016/S0049-3848(13)70151-8](https://doi.org/10.1016/S0049-3848(13)70151-8) | [23537724](https://pubmed.ncbi.nlm.nih.gov/23537724) | The paper reports a Phase I clinical PK study for rIX-FP (Factor IX-FP complex) and provides semi-quantitative changes (5-fold half-life, 7-fold slower clearance) relative to recombinant FIX, but lacks explicit absolute numeric parameter values (e.g., specific CL, V, or t1/2 in hours) in the provided evidence. |
| `You_2021.pdf` | You CW et al., Safety, pharmacokinetics, and pharmacod…, Journal of thrombosis and h… (2021) | popPK | 9 | [10.1111/jth.15259](https://doi.org/10.1111/jth.15259) | [33540485](https://pubmed.ncbi.nlm.nih.gov/33540485) | The paper reports quantitative PK parameters (MRT, bioavailability, t1/2, Tmax) for a Factor IX variant (dalcinonacog alfa) in humans, which serves as a relevant proxy for factor IX complex pharmacokinetics, though exact CL/V values are not explicitly listed in the text. |
| `Makino_2013.pdf` | Makino S et al., [Anesthetic management of a patient wit…, Masui. The Japanese journal… (2013) | popPK | 8 |  | [24228466](https://pubmed.ncbi.nlm.nih.gov/24228466) | The paper describes a PK-based dosing regimen for recombinant Factor IX (a form of factor_ix_complex_human) in a hemophilia B patient, but specific numeric parameter values (CL, V) are not explicitly listed in the abstract, though the target levels and duration imply a PK model was used. |
| `Sinauridze_2010.pdf` | Sinauridze EI et al., A new drug form of blood coagulation fa…, Medical science monitor : i… (2010) | popPK | 7 |  | [20885362](https://pubmed.ncbi.nlm.nih.gov/20885362) | Reports quantitative pharmacokinetic parameters (half-life) for a specific formulation of factor IX (RBC-entrapped) in human volunteers, providing direct numerical values in the abstract. |
| `Brooks_2013.pdf` | Brooks AR et al., Glycoengineered factor IX variants with…, Journal of thrombosis and h… (2013) | popPK | 6 | [10.1111/jth.12300](https://doi.org/10.1111/jth.12300) | [23692404](https://pubmed.ncbi.nlm.nih.gov/23692404) | The paper reports PK parameters (clearance reduction, bioavailability increase) for factor IX variants in mice, but only provides relative fold-changes compared to wild-type rather than absolute numeric population-PK parameter values (CL, V, ka). |
| `Brekkan_2016.pdf` | Brekkan A et al., Population pharmacokinetics of plasma-d…, Journal of thrombosis and h… (2016) | popPK | 5 | [10.1111/jth.13271](https://doi.org/10.1111/jth.13271) | [26806557](https://pubmed.ncbi.nlm.nih.gov/26806557) | The study describes a three-compartment PK model for plasma-derived factor IX in humans, but no specific numeric parameter values (CL, V, etc.) are provided in the extracted evidence. |
| `Fischer_2017.pdf` | Fischer K et al., Recombinant factor IX Fc fusion protein…, The Lancet. Haematology (2017) | popPK | 5 | [10.1016/S2352-3026(16)30193-4](https://doi.org/10.1016/S2352-3026(16)30193-4) | [28159192](https://pubmed.ncbi.nlm.nih.gov/28159192) | The paper reports PK parameters (half-life) for recombinant factor IX Fc fusion protein (rFIXFc), which is a distinct molecule from the native factor_ix_complex_human, and specific clearance/volume values are not present in the text. |

<sub>queue written 2026-12-13 01:42 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahlskog_2010 | irrelevant | 0 | 0 | The paper investigates the molecular mechanism of heat shock factor 2 degradation via APC/C in cell biology, which is unrelated to the pharmacokinetics of factor_ix_complex_human. |
| popPK | Ankrom_2016 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics and pharmacodynamics of novel anticoagulant compounds (CPD1 and apixaban) in rats, using factor IX as a biological target rather than as the subject drug for PK parameter estimation. |
| popPK | Brekkan_2016 | relevant | 5 | 0 | The study describes a three-compartment PK model for plasma-derived factor IX in humans, but no specific numeric parameter values (CL, V, etc.) are provided in the extracted evidence. |
| popPK | Brooks_2013 | relevant | 6 | 2 | The paper reports PK parameters (clearance reduction, bioavailability increase) for factor IX variants in mice, but only provides relative fold-changes compared to wild-type rather than absolute numeric population-PK parameter values (CL, V, ka). |
| popPK | Chang_2014 | irrelevant | 0 | 0 | The paper describes a quality control method for detecting residual porcine DNA in factor IX products, not a pharmacokinetic study. |
| popPK | Chen_2013 | irrelevant | 0 | 0 | The paper is a review on fusion protein linkers and does not contain any quantitative pharmacokinetic data for factor_ix_complex_human. |
| popPK | Cho_2026 | irrelevant | 0 | 0 | The paper focuses on the physicochemical properties of PMPC-conjugated aptamers, not the pharmacokinetic parameters of Factor IX itself. |
| popPK | Crispim_2024 | irrelevant | 0 | 0 | The paper investigates the isoprenoid metabolism and prenol kinase activity in *Plasmodium falciparum* malaria parasites and contains no pharmacokinetic data for factor IX. |
| popPK | Dishy_2026 | irrelevant | 0 | 0 | The study focuses on the reversal of milvexian (a Factor XIa inhibitor) using 4F-PCC and rFVIIa, not on the pharmacokinetic parameters of factor_ix_complex_human. |
| popPK | Dou_2025 | irrelevant | 1 | 0 | The study evaluates the pharmacokinetics of a gene therapy product (AAV8 vector) for hemophilia B, not the PK parameters (CL, V, half-life) of the Factor IX complex drug itself, and no numeric PK values are provided. |
| popPK | Du_2025 | irrelevant | 0 | 0 | The paper is a cell biology study on protein aggregate clearance during mitosis and does not involve the drug factor_ix_complex_human. |
| PGx | Esposito_2022 | not_relevant | 0 | 0 | The paper investigates wheat genomic traits for biofuel production and is unrelated to the pharmacogenomics of factor_ix_complex_human. |
| popPK | Fischer_2017 | relevant | 5 | 2 | The paper reports PK parameters (half-life) for recombinant factor IX Fc fusion protein (rFIXFc), which is a distinct molecule from the native factor_ix_complex_human, and specific clearance/volume values are not present in the text. |
| popPK | Ghasemi_2021 | irrelevant | 0 | 0 | The study focuses on in vitro expression efficiency and glyco-engineering of Factor IX mutants in CHO cells, not in vivo pharmacokinetic disposition parameters. |
| popPK | Gómez-Perales_2021 | irrelevant | 0 | 0 | no_text gate: only 59 chars of text extracted (&lt; 400) |
| popPK | Hart_2022 | irrelevant | 1 | 0 | The paper is a clinical consensus guideline and review for the management of haemophilia B, not a primary pharmacokinetic study, and it does not contain specific quantitative PK parameter values for Factor IX in the provided evidence. |
| popPK | Herzog_2014 | relevant | 10 | 2 | The study investigates the pharmacokinetics and biodistribution of rIX-FP (a factor IX fusion protein) in rats, but the provided text contains only qualitative descriptions and relative comparisons without specific quantitative PK parameters (CL, V, t1/2 values). |
| popPK | Horwith_1999 | irrelevant | 0 | 0 | The paper describes viral clearance methods for activated prothrombin complex concentrates and does not report pharmacokinetic parameters for factor_ix_complex_human. |
| PGx | Jay_2008 | not_relevant | 0 | 0 | The provided text is a conference title and does not contain any pharmacogenomic data or study results. |
| popPK | Koch_2019 | irrelevant | 0 | 0 | The paper is a review on nuclear membrane protein degradation and does not contain any pharmacokinetic data for factor_ix_complex_human. |
| popPK | Kurachi_2000 | irrelevant | 0 | 0 | The study investigates genetic mechanisms of age regulation of gene expression in transgenic mice, not pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Kuwabara_1995 | irrelevant | 0 | 0 | The study focuses on the pharmacology of calreticulin as an antithrombotic agent, using Factor IX only as a ligand for binding studies, and does not report pharmacokinetic parameters for factor_ix_complex_human. |
| popPK | Lan_2012 | irrelevant | 0 | 0 | The paper describes the pharmacology of a Plk1 kinase inhibitor (CBB2001) in cancer cells and is completely unrelated to the pharmacokinetics of factor IX complex. |
| popPK | Lenting_2010 | irrelevant | 0 | 0 | The paper is a review of Factor VIII and Von Willebrand Factor, not Factor IX, and contains no quantitative pharmacokinetic data for the target drug. |
| PGx | Maine-Timbs_2026 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction between ribociclib and warfarin, not a pharmacogenomic effect on factor_ix_complex_human. |
| popPK | Makino_2013 | relevant | 8 | 2 | The paper describes a PK-based dosing regimen for recombinant Factor IX (a form of factor_ix_complex_human) in a hemophilia B patient, but specific numeric parameter values (CL, V) are not explicitly listed in the abstract, though the target levels and duration imply a PK model was used. |
| popPK | Mannucci_2014 | irrelevant | 1 | 0 | This is a review article summarizing clinical trials for engineered Factor IX variants, but it contains no original quantitative pharmacokinetic parameter values (CL, V, ka) for the standard factor_ix_complex_human in the provided text. |
| popPK | Martinowitz_2013 | irrelevant | 2 | 0 | The drug is a specific albumin fusion protein (rIX-FP), not factor_ix_complex_human, and no numeric PK parameters are provided. |
| popPK | McLean_2018 | irrelevant | 0 | 0 | The paper is a review of NSAID toxicology in dogs and cats and does not contain data for factor_ix_complex_human. |
| popPK | Morfini_2020 | irrelevant | 1 | 0 | This is a narrative review discussing general PK characteristics without reporting specific quantitative population PK parameter values for factor_ix_complex_human in the provided text. |
| popPK | Muczynski_2026 | irrelevant | 0 | 0 | The study focuses on emicizumab (a Factor VIII mimetic antibody), not Factor IX complex human, and does not report PK parameters for the target drug. |
| popPK | Muir_2024 | irrelevant | 0 | 0 | This paper is a computational mechanistic study modeling coagulation pathways and prothrombin complex concentrate effects on clotting times, not a pharmacokinetic study reporting disposition parameters for factor IX. |
| popPK | Nazeef_2016 | irrelevant | 0 | 0 | The paper is a review article discussing the management of hemophilia B and novel FIX products, but it does not report original quantitative pharmacokinetic parameter values for factor_ix_complex_human. |
| popPK | Nguyen_2005 | irrelevant | 0 | 0 | The paper describes the cell biology and protein degradation mechanism of Aurora-B in tumor cells and contains no pharmacokinetic data for factor_ix_complex_human. |
| popPK | Oh_2025 | irrelevant | 0 | 0 | The paper is about a machine learning method for analyzing mouse behavior in depression models and does not report pharmacokinetic parameters for factor_ix_complex_human. |
| popPK | Okabe_2025 | irrelevant | 0 | 0 | The paper investigates neuronal circuits and rehabilitation after stroke in mice and contains no pharmacokinetic data for factor_ix_complex_human. |
| popPK | Pernod_2013 | irrelevant | 0 | 0 | The paper is a clinical management guideline regarding bleeding complications in patients taking direct oral anticoagulants (dabigatran, rivaroxaban), not a pharmacokinetic study of factor_ix_complex_human (Factor IX). |
| PGx | Rafiq_2024 | not_relevant | 0 | 0 | The paper discusses GSK3β regulation of Six1 transcription factor in cancer and cell cycles, unrelated to factor_ix_complex_human pharmacogenomics. |
| popPK | Rajabi_2026 | irrelevant | 0 | 0 | The paper is a review of RNA therapeutics and delivery methods for hemophilia and does not report quantitative pharmacokinetic parameters for factor_ix_complex_human. |
| popPK | Reed_2006 | irrelevant | 0 | 0 | The paper discusses cell cycle control and the ubiquitin-proteasome pathway, containing no pharmacokinetic data for factor_ix_complex_human. |
| popPK | Sampei_2015 | irrelevant | 0 | 0 | The paper describes structural optimization of a bispecific antibody (ACE910) for hemophilia A and does not report pharmacokinetic parameters for factor_ix_complex_human. |
| popPK | Santagostino_2012 | irrelevant | 1 | 1 | The study analyzes a different recombinant fusion product (rIX-FP) rather than the standard factor IX complex. |
| popPK | Santagostino_2016 | irrelevant | 2 | 0 | The paper is a narrative review/overview describing the pharmacokinetic profile of rIX-FP (a recombinant fusion protein of factor IX) in qualitative terms (e.g., "5-fold longer half-life", "lower clearance") without reporting specific numeric values for CL, V, Q, ka, or half-life in the provided text. |
| popPK | Santagostino_2016_2 | relevant | 10 | 3 | The study reports the half-life of rIX-FP (a Factor IX formulation) but specific clearance (CL), volume (V), and other compartmental parameters are not numerically detailed in the provided text. |
| popPK | Sarode_2020 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of Factor X (FX) and Factor II (FII) following 4-factor prothrombin complex concentrate (4F-PCC) administration, not the pharmacokinetics of factor_ix_complex_human (Factor IX). |
| popPK | Schulte_2009 | irrelevant | 2 | 0 | The study focuses on a modified fusion protein (rIX-FP) in animal models and provides no quantitative PK parameters (CL, V, ka) for the specific drug entity factor_ix_complex_human. |
| popPK | Sheffield_2004 | irrelevant | 2 | 1 | The study reports relative comparisons of AUC and half-life for genetic fusion constructs (MIX-albumin) in mice and rabbits rather than standard quantitative PK parameters (CL, V, ka) for the commercial drug Factor IX Complex. |
| popPK | Sinauridze_2010 | relevant | 7 | 4 | Reports quantitative pharmacokinetic parameters (half-life) for a specific formulation of factor IX (RBC-entrapped) in human volunteers, providing direct numerical values in the abstract. |
| popPK | Stoffman_2019 | irrelevant | 0 | 0 | The paper is a review of hemophilia care management themes and does not report any quantitative pharmacokinetic parameters for factor IX. |
| popPK | Su_2026 | irrelevant | 0 | 0 | The paper studies the role of the host protein GRAMD1C in coronavirus replication and viral lipid metabolism, containing no pharmacokinetic data or parameters for factor_ix_complex_human. |
| PGx | Sun_2023 | not_relevant | 0 | 0 | The paper studies plant biology (soybean genetics) and is unrelated to human pharmacogenomics or the drug factor_ix_complex_human. |
| popPK | Tegenge_2020 | irrelevant | 2 | 0 | The study evaluates sparse sampling methods for Factor IX using a population PK model, but the abstract and provided evidence do not contain the specific numeric parameter values (CL, V, Q, etc.) required for extraction. |
| popPK | Vogt_2008 | irrelevant | 0 | 0 | The paper discusses the spindle assembly checkpoint in mammalian oocytes and is completely unrelated to the pharmacokinetics of factor_ix_complex_human. |
| PGx | Wolkow_2000 | not_relevant | 0 | 0 | The paper focuses on fungal cell biology (Aspergillus nidulans) and has no relevance to human pharmacogenomics or factor_ix_complex_human. |
| popPK | Yohe_2019 | irrelevant | 0 | 0 | The paper evaluates the dose-response relationship of 4F-PCC on INR reversal, reporting no quantitative PK parameters (CL, V, t1/2) for factor IX. |
| popPK | Yu_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic analysis of thrombin generation and activation kinetics of FIX concentrates, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Zhang_2016 | irrelevant | 1 | 0 | The study reports population PK parameters for a specific recombinant albumin fusion protein (rIX-FP/Idelvion), not the standard factor_ix_complex_human, and no numeric parameter values are provided in the evidence. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The study focuses on AAV vector transduction efficiency and hemostasis in mice, not on the pharmacokinetic parameters (CL, V, etc.) of the drug factor_ix_complex_human itself. |
| popPK | Zhao_2013 | irrelevant | 0 | 0 | The paper discusses the degradation of the protein MIWI in mouse germ cells, which is unrelated to the pharmacokinetics of the drug factor_ix_complex_human. |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfactor_ix_complex_human%5D&amp;body=Drug%3A%20factor_ix_complex_human%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_factor_ix_complex_human%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 01:43 UTC</sub>
