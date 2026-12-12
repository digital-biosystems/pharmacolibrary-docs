<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cholesterol&quot;}]"></div>

# Cholesterol

- **generic name:** Cholesterol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04540](https://go.drugbank.com/drugs/DB04540) · **PubChem:** [CID 5997](https://pubchem.ncbi.nlm.nih.gov/compound/5997)
- **molar mass:** 386.6535 g/mol (C27H46O) — DrugBank
- **groups:** approved, investigational, withdrawn

## About

**Description.** The principal sterol of all higher animals, distributed in body tissues, especially the brain and spinal cord, and in animal fats and oils.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB04540">DrugBank DB04540</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| cholesterol | parent | 386.654 | C27H46O | DrugBank | [5997](https://pubchem.ncbi.nlm.nih.gov/compound/5997) | Ahn_2023 |
| pantothenic acid | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ahn_2023_bootstrapped_median](drugs/drug_cholesterol/Cholesterol_Ahn2023_bootstrapped_median.md) | held back | 2-compartment, oral | 4 | Ahn JE et al., A population pharmacokinetic and pharma…, CPT: pharmacometrics & syst… (2023) | [10.1002/psp4.12969](https://doi.org/10.1002/psp4.12969) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [↳ estimates](drugs/drug_cholesterol/Cholesterol_Ahn2023_estimates.md) | held back | 2-compartment, oral | 4 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Wittwer_1985_reference](drugs/drug_cholesterol/Cholesterol_Wittwer1985_reference.md) | — | 1-compartment (no model) | 0 | Wittwer CT et al., Metabolism of pantethine in cystinosis, The Journal of clinical inv… (1985) | [10.1172/JCI112152](https://doi.org/10.1172/JCI112152) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=cholesterol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor, `ABCG2` inducer | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor, `ABCG2` inducer | DrugBank actor |
| distribution | mammary gland | `ABCG2` inducer | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor, `ABCG2` inducer | DrugBank actor |
| excretion | kidney | `ABCB1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor, `ABCG2` inducer | DrugBank actor |

<sub>Actors without a tissue in the table: CLEC4E (target), NR1I3 (unknown), PCYT1B (activator), RORA (unknown), VDR (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 20:56 | 28:38 | 2/1/0 | 0/0/0 | 0/0/0 | 625,238/76,500 | einfracz / qwen3.8-27b | 41 | 9/32 | 41/0 | 0 |

## Coverage

- **PubMed hits:** 1842 matched, 136 returned
- **screened:** 39  ·  **relevant:** 0
- **records:** 3  ·  extracted 2  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hopkins_1981.pdf` | Hopkins PN et al., A simplified approach to lipoprotein ki…, The American journal of cli… (1981) | popPK | 8 | [10.1093/ajcn/34.11.2560](https://doi.org/10.1093/ajcn/34.11.2560) | [7030050](https://pubmed.ncbi.nlm.nih.gov/7030050) | The paper presents compartmental models for lipoprotein/cholesterol kinetics in humans, but the provided evidence contains only the abstract and lacks specific quantitative parameter values (CL, V, etc.) which are likely in the main text or figures not included here. |

<sub>queue written 2026-12-11 20:56 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aggarwal_2024 | irrelevant | 0 | 0 | The study models the dose-response of statins (atorvastatin, simvastatin, rosuvastatin) on LDL-C levels, not the pharmacokinetic disposition parameters (CL, V, ka) of cholesterol itself. |
| popPK | Akdag_2016 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of rosiglitazone's effect on endothelial relaxation in rabbit corpus cavernosum, using cholesterol only as a dietary agent to induce a hypercholesterolemic model, and does not report pharmacokinetic parameters for cholesterol. |
| popPK | Arad_1990 | irrelevant | 0 | 0 | The study reports metabolic rates of apolipoprotein B (apoB) and lipoprotein fluxes, not pharmacokinetic disposition parameters (CL, V, t1/2) for the chemical drug cholesterol itself. |
| popPK | Ashry_2021 | irrelevant | 0 | 0 | The study investigates the effect of canagliflozin on diet-induced hypercholesterolemia, not the pharmacokinetics of cholesterol itself. |
| popPK | Bachmann_2004 | irrelevant | 0 | 0 | The paper is a pharmacodynamic/mechanistic study of PXR regulation of HDL-cholesterol and apoA1, not a pharmacokinetic study reporting disposition parameters for cholesterol. |
| popPK | Baldini_2022 | irrelevant | 0 | 0 | The paper uses total cholesterol and HDL-cholesterol as clinical biomarkers to correlate with Alzheimer's disease severity, not as a subject drug for pharmacokinetic parameter estimation (e.g., clearance, volume of distribution). |
| popPK | Boghossian_2017 | irrelevant | 0 | 0 | The study examines associations between maternal lipid levels and neonatal anthropometry, not the pharmacokinetics or disposition parameters of cholesterol. |
| popPK | Brooks_1991 | irrelevant | 0 | 0 | This is a review of skin lipid structure and barrier function, not a pharmacokinetic study reporting disposition parameters for cholesterol. |
| popPK | Brown_1979 | irrelevant | 0 | 0 | This is a mechanistic in-vitro study of cholesterol metabolism in macrophages, not a pharmacokinetic study of cholesterol as a drug. |
| popPK | Cautela_2019 | irrelevant | 0 | 0 | The paper analyzes the phytochemical composition of bergamot juice and does not report pharmacokinetic parameters for cholesterol. |
| popPK | Chang_2023 | irrelevant | 0 | 0 | The paper is an epidemiological study on metabolic syndrome in military personnel, reporting associations between fitness tests and clinical markers (like HDL cholesterol levels), not pharmacokinetic parameters (CL, V, ka) for cholesterol as a drug. |
| popPK | Chhatwal_1992 | irrelevant | 0 | 0 | The paper describes the isolation and characterization of a fish toxin (dracotoxin) and mentions cholesterol only as a negative comparator in a mechanism study, with no pharmacokinetic data for cholesterol. |
| popPK | Chojnacka_2020 | irrelevant | 0 | 0 | The paper is a review of phytochemicals (e.g., quercetin, flavonoids) for antiviral activity against coronaviruses and does not report pharmacokinetic parameters for cholesterol. |
| popPK | Chow_1995 | irrelevant | 0 | 0 | The paper is a physicochemical/mechanistic study on the oxidation of phospholipid liposomes, where cholesterol acts only as a stabilizing co-component, not as the subject of a pharmacokinetic study. |
| popPK | Civra_2023 | irrelevant | 0 | 0 | The study focuses on the antiviral activity of oxysterol analogs against HSV-2 and does not report pharmacokinetic parameters for cholesterol. |
| popPK | Collins_2002 | irrelevant | 0 | 0 | The study reports the pharmacodynamics of an LXR agonist (GW3965) on cholesterol levels, not the pharmacokinetic parameters (CL, V, etc.) of cholesterol itself. |
| popPK | Convertino_2018 | irrelevant | 1 | 1 | The study models the pharmacokinetics of PFOA, with cholesterol serving only as a biomarker for toxicity assessment rather than the subject drug for PK parameter extraction. |
| popPK | Courlet_2021 | irrelevant | 0 | 0 | The study models the pharmacokinetics of rosuvastatin (the subject drug) and its pharmacodynamic effect on non-HDL-cholesterol, but does not report quantitative PK parameters for cholesterol itself as a dosed substance. |
| popPK | Desai_2024 | irrelevant | 0 | 0 | The paper models the pharmacokinetics of LNP/mRNA/sgRNA components for CRISPR therapy, where LDL-cholesterol is only a pharmacodynamic target, not the subject drug. |
| popPK | Druzin_2011 | irrelevant | 0 | 0 | The study investigates the electrophysiological effects of estradiol on potassium channels in rat neurons, using cholesterol only as an inactive comparator, and contains no pharmacokinetic data. |
| popPK | Dunn_2024 | irrelevant | 0 | 0 | The study characterizes the pharmacokinetics of obicetrapib, not cholesterol, as the subject drug. |
| popPK | Ezzet_2001 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and exposure-response of the drug ezetimibe, not the pharmacokinetic parameters of cholesterol itself. |
| popPK | Ficker_2010 | irrelevant | 0 | 0 | The study measures the clearance of an artificial LDL-like nanoemulsion tracer to estimate LDL receptor-mediated clearance, not the pharmacokinetic parameters (CL, V, ka) of cholesterol as a dosed drug substance. |
| popPK | Friedrich_2014 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug evacetrapib, not for cholesterol. |
| popPK | Garza-Flores_1987 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of contraceptive hormones (DMPA, estradiol cypionate) and only lists HDL-cholesterol as a measured outcome, not as the subject drug for PK modeling. |
| popPK | Gohda_2021 | irrelevant | 0 | 0 | The paper focuses on the design of an FXR partial agonist and its receptor binding properties, not the pharmacokinetics of cholesterol. |
| popPK | Gomez_2018 | irrelevant | 0 | 0 | The study focuses on Alzheimer's disease and amyloid-beta accumulation, using cholesterol only as a diagnostic criterion for metabolic syndrome, not as the subject drug for pharmacokinetic modeling. |
| popPK | He_2019 | irrelevant | 0 | 0 | The study focuses on the synthesis and neuroprotective activity of bivalent compounds containing cholesterol in a cell model, not on the pharmacokinetic disposition of cholesterol itself. |
| popPK | Herbert-Doctor_2023 | irrelevant | 0 | 0 | The study investigates the vasorelaxant activity and phytochemical composition of Salvia hispanica extracts, not the pharmacokinetics of cholesterol. |
| popPK | Hodis_2001 | irrelevant | 0 | 0 | The study investigates the effect of estrogen on atherosclerosis progression and uses cholesterol levels only as an inclusion criterion, not as a pharmacokinetic subject drug. |
| popPK | Hopkins_1981 | relevant | 8 | 0 | The paper presents compartmental models for lipoprotein/cholesterol kinetics in humans, but the provided evidence contains only the abstract and lacks specific quantitative parameter values (CL, V, etc.) which are likely in the main text or figures not included here. |
| popPK | Hougaku_2006 | irrelevant | 0 | 0 | The study examines the relationship between androgenic hormones and arterial stiffness, with cholesterol mentioned only as a covariate, and provides no pharmacokinetic parameters for cholesterol. |
| popPK | Hsu_2026 | irrelevant | 0 | 0 | This is a epidemiological study on cognitive decline where high cholesterol is a risk factor, not a pharmacokinetic study. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | This is an in vitro mechanistic study on cholesterol's allosteric modulation of a receptor, not a pharmacokinetic study. |
| popPK | Hulmán_2014 | irrelevant | 0 | 0 | This is an epidemiological study of secular trends in cardiovascular risk factors (including total cholesterol levels) and does not report pharmacokinetic parameters (CL, V, ka, etc.) for cholesterol. |
| popPK | Hutcheson_1994 | irrelevant | 0 | 0 | The study investigates the effects of hypercholesterolemia on endothelium-dependent relaxation and EDRF release in rabbit aorta, not the pharmacokinetics or disposition parameters of cholesterol itself. |
| popPK | Hägg_2021 | irrelevant | 0 | 0 | The paper is a genetic association study on mitochondrial DNA abundance and only mentions cholesterol markers as correlates, providing no pharmacokinetic parameters for cholesterol. |
| popPK | Ibarra-Alvarado_2007 | irrelevant | 0 | 0 | The paper focuses on the pharmacological characterization of toxins from fire coral, where cholesterol is only used as a reagent to modulate hemolysis, not as a subject drug for PK analysis. |
| popPK | Jadhav_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of bempedoic acid, with cholesterol (LDL-C) serving as a pharmacodynamic biomarker rather than the subject drug for PK characterization. |
| popPK | Janež_2024 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on NOD2 agonists where cholesterol is used as a structural linker for a specific conjugate (26), not as a subject drug for pharmacokinetic evaluation. |
| popPK | Jha_2008 | irrelevant | 0 | 0 | The paper describes a biochemical characterization of a protein (AI-BP) in sperm capacitation, not a pharmacokinetic study of cholesterol disposition parameters. |
| popPK | Jiang_2024 | irrelevant | 0 | 0 | The study is an observational cohort analyzing the decline of estimated glomerular filtration rate (eGFR) with age, where cholesterol (TC, LDL-C, HDL-C) is only a measured covariate and not the subject of a pharmacokinetic model. |
| popPK | Jung_2015 | irrelevant | 2 | 1 | The study focuses on the pharmacodynamic activity (γ-secretase modulation) of cholestenoic acid (a cholesterol metabolite) and does not report quantitative pharmacokinetic parameters like clearance, volume of distribution, or compartmental modeling; the only PK-related value is a single reported half-life (90 min) in humans, without accompanying volume data, and the subject is a specific metabolite, not cholesterol itself. |
| popPK | Kato_2023 | irrelevant | 0 | 0 | The paper studies PPARδ agonists and only mentions a change in cholesterol levels, not the pharmacokinetics of cholesterol itself. |
| popPK | Kennedy_2003 | irrelevant | 0 | 0 | This is a mechanistic in vitro study comparing LDL uptake in porcine cells, not a pharmacokinetic study with quantitative disposition parameters (CL, V, half-life) for cholesterol. |
| popPK | Kerr_2017 | irrelevant | 0 | 0 | The paper investigates squalene synthase inhibitors as drugs, with cholesterol used only as a structural reference or negative control, and no PK parameters for cholesterol are reported. |
| popPK | Klinefelter_1991 | irrelevant | 0 | 0 | The study investigates Leydig cell toxicity and testosterone biosynthesis, using cholesterol only as a precursor in a mechanistic pathway, and does not report pharmacokinetic parameters for cholesterol. |
| popPK | Klingenstein_2006 | irrelevant | 0 | 0 | The study is a mechanistic investigation of prion clearance via membrane destabilization where cholesterol acts as a biological component rather than the subject drug for PK characterization, and no quantitative disposition parameters (CL, V, t1/2) are reported. |
| popPK | Kubatova_2023 | irrelevant | 0 | 0 | The paper is a biophysical study of cholesterol analog binding to a receptor using DEER spectroscopy, not a pharmacokinetic study of cholesterol disposition. |
| popPK | Lee_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug AM580, not cholesterol; cholesterol is only measured as a biomarker of efficacy. |
| popPK | Levine_2023 | irrelevant | 0 | 0 | The study is an epidemiological analysis of the association between vascular risk factors (including LDL cholesterol levels) and cognitive decline, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for cholesterol. |
| popPK | Li_2014 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of a ligand (IMB-170) affecting cholesterol efflux and gene expression, not a pharmacokinetic study of cholesterol itself. |
| popPK | Li_2014_2 | irrelevant | 0 | 0 | The paper is a mechanistic/pharmacological study on LXRα agonists in cell lines (in vitro) and does not report pharmacokinetic parameters (CL, V, etc.) for cholesterol. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of an anti-HIV peptide (PEG40-NC) in monkeys and rats, mentioning cholesterol only as a structural modifier class rather than as the subject drug. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The study measures membrane biophysics (flip-flop kinetics) in a model system and single cells, not systemic pharmacokinetic parameters like clearance, volume, or half-life for cholesterol disposition. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dabigatran, not cholesterol; cholesterol is mentioned only as a covariate (HDL-C). |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The study investigates the epidemiological association between remnant cholesterol levels and cognitive function, providing no pharmacokinetic parameters (CL, V, ka, etc.) for cholesterol. |
| popPK | Liu_2024_2 | irrelevant | 0 | 0 | Cholesterol is used only as a lipophilic chemical tag for membrane anchoring of a G-quadruplex structure, not as a pharmacokinetic subject drug. |
| popPK | Loddervik_2026 | irrelevant | 0 | 0 | The study is a dietary intervention trial analyzing changes in lipid biomarkers (LDL-C, HDL-C) as outcomes, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for cholesterol. |
| popPK | Lu_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of glycyrrhetinic acid liposomes, where cholesterol is only an excipient in the formulation, not the subject drug. |
| popPK | Luu_2025 | irrelevant | 0 | 0 | The study evaluates clinical outcomes (carotid plaque regression) and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for cholesterol. |
| popPK | Machleidt_1989 | irrelevant | 0 | 0 | The study investigates platelet aggregation and mentions serum cholesterol only as a correlating variable in nephrotic patients, not as the subject of a pharmacokinetic analysis. |
| popPK | Malmendier_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Apolipoprotein C-II and C-III, not cholesterol. |
| popPK | Merk_2014 | irrelevant | 0 | 0 | The paper is an in-vitro study on FXR ligand development (anthranilic acid derivatives) and does not report pharmacokinetic parameters for cholesterol. |
| popPK | Mesmar_2024 | irrelevant | 0 | 0 | The study investigates the toxicological effects of acetochlor on zebrafish and uses a high-cholesterol diet only as a co-exposure factor to observe lipid accumulation; it does not report pharmacokinetic parameters for cholesterol. |
| popPK | Methaneethorn_2022 | irrelevant | 0 | 0 | The paper is a systematic review of sirolimus pharmacokinetics, where cholesterol is mentioned only as a covariate, not as the subject drug. |
| popPK | Mogane_2019 | irrelevant | 0 | 0 | The study investigates the cardiovascular effects of a high-fat diet on blood pressure in rats and measures triglyceride clearance, but it does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for cholesterol as a subject drug. |
| popPK | Monda_2009 | irrelevant | 0 | 0 | This is an epidemiological study examining the association between physical activity and plasma lipid levels, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for cholesterol as a drug. |
| popPK | Mukerji_2016 | irrelevant | 0 | 0 | The study is an observational epidemiological analysis linking lipid levels (cholesterol) to cognitive decline in HIV patients; it does not report pharmacokinetic disposition parameters (CL, V, etc.) for cholesterol. |
| popPK | Naderian_2025 | irrelevant | 0 | 0 | The paper is a clinical trial investigating the effect of polygenic risk score disclosure on cardiovascular events and LDL levels, not a pharmacokinetic study of cholesterol. |
| popPK | Natarajan_2004 | irrelevant | 0 | 0 | The study focuses on dietary assessment methods for carotenoids and only uses plasma cholesterol as a covariate, not as the subject drug for PK analysis. |
| popPK | Nawarathna_2013 | irrelevant | 0 | 0 | The paper is a statistical methodology study on method comparison using cholesterol assay data as an illustrative example, not a pharmacokinetic study reporting disposition parameters for cholesterol. |
| popPK | Neubauer_2008 | irrelevant | 0 | 0 | The study characterizes the pharmacokinetics of a targeted perfluorocarbon nanoparticle contrast agent in rabbits, not the pharmacokinetic parameters of cholesterol itself. |
| popPK | Oi-Yo_2024 | irrelevant | 0 | 0 | The study examines the effects of growth hormone replacement therapy on lipid levels (LDL-C, HDL-C) in patients with growth hormone deficiency, not the pharmacokinetic parameters (CL, V, etc.) of cholesterol itself. |
| popPK | Okazaki_2016 | irrelevant | 0 | 0 | The study focuses on the structure-activity relationship of PPAR agonists and does not report pharmacokinetic parameters for cholesterol. |
| popPK | Paige_2018 | irrelevant | 0 | 0 | The study is a statistical analysis of electronic health records for cardiovascular risk prediction using cholesterol as a clinical marker, not a pharmacokinetic study of cholesterol disposition. |
| popPK | Papadopoulos_1990 | irrelevant | 0 | 0 | The paper investigates the functional role of the peripheral-type benzodiazepine receptor in steroidogenesis and cholesterol transport into mitochondria, rather than reporting pharmacokinetic parameters (CL, V, etc.) for cholesterol as a drug. |
| popPK | Pichardo-Almarza_2016 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetic models for cholesterol-lowering drugs (statins and PCSK9 inhibitors), not a study reporting quantitative PK parameters for cholesterol itself. |
| popPK | Pu_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug evinacumab, not for cholesterol (LDL-C is a pharmacodynamic endpoint in this context). |
| popPK | Python_1995 | irrelevant | 0 | 0 | The study investigates the mechanism of steroidogenesis in bovine cells, not the pharmacokinetic disposition (absorption, distribution, metabolism, or excretion) of cholesterol as a drug. |
| popPK | Qiao_2023 | irrelevant | 0 | 0 | The paper studies synthetic phenyl ketone derivatives for NAFLD treatment and mentions cholesterol levels as a biomarker of efficacy, but does not report pharmacokinetic parameters for cholesterol itself. |
| popPK | Raines_1993 | irrelevant | 0 | 0 | The study investigates the anesthetic cutoff theory in tadpoles using lipid bilayers containing cholesterol as a structural component, rather than measuring the pharmacokinetic parameters (CL, V, etc.) of cholesterol as a drug. |
| popPK | Rajpathak_2010 | irrelevant | 0 | 0 | The study evaluates the effect of calcium and vitamin D supplementation on circulating lipid levels (clinical trial) rather than determining the pharmacokinetic disposition parameters (clearance, volume, etc.) of cholesterol as a subject drug. |
| popPK | Rauma_2020 | irrelevant | 0 | 0 | The study is an observational clinical trial assessing the effect of fingolimod on lipid levels, not a pharmacokinetic study of cholesterol as a drug subject (no PK parameters like CL, V, or t1/2 for cholesterol itself are modeled). |
| popPK | Repellin_2026 | irrelevant | 0 | 0 | The study focuses on the antiviral efficacy and cellular uptake of 27-hydroxycholesterol (a metabolite) delivered via nanoparticles, not the pharmacokinetic disposition (CL, Vd, etc.) of cholesterol itself. |
| popPK | Russell_1998 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of captopril on atherosclerosis and myocardial lesions in rats, where cholesterol is a lipid biomarker/comparator, not the subject of a pharmacokinetic modeling study. |
| popPK | Santamore_1993 | irrelevant | 0 | 0 | The study investigates vascular mechanics and hemodynamics in arteries, using cholesterol only as a dietary component to induce hypercholesterolemia, rather than modeling the pharmacokinetics of cholesterol itself. |
| popPK | Schafer_2022 | irrelevant | 0 | 0 | The paper studies the effect of antiretroviral therapy switching (TDF to TAF) on cholesterol levels as a clinical endpoint, not the pharmacokinetics of cholesterol itself. |
| popPK | Shafi_2025 | irrelevant | 0 | 0 | The paper focuses on the PPAR gamma agonistic activity of dillapiole, and cholesterol is only mentioned as a lipid profile outcome in diabetic mice, not as the subject drug for pharmacokinetic analysis. |
| popPK | Shefer_1995 | irrelevant | 4 | 1 | The paper describes a four-compartment model for LDL removal and cholesterol levels in rabbits, but the specific numeric parameter values (CL, V, Q, ka) are not provided in the evidence, only the existence of the model and its fit to experimental data. |
| popPK | Shi_1991 | irrelevant | 0 | 0 | The study investigates the effect of the antibiotic aureofuscin on lipid bilayers containing cholesterol as a structural component, not the pharmacokinetics of cholesterol. |
| popPK | Shindea_2004 | irrelevant | 0 | 0 | The study investigates the metabolic effects of chromium picolinate on cholesterol levels in diabetic rats, not the pharmacokinetic parameters (CL, V, etc.) of cholesterol as a subject drug. |
| popPK | Shinzawa_2025 | irrelevant | 0 | 0 | The study investigates kidney toxicity associated with red yeast rice (containing monacolin K) and reports clinical/pathological outcomes, not the pharmacokinetic parameters (CL, V, etc.) of cholesterol itself. |
| popPK | Siedner_2021 | irrelevant | 0 | 0 | The study examines carotid atherosclerosis progression in HIV patients and uses cholesterol only as a covariate, not as the subject of pharmacokinetic analysis. |
| popPK | Sierra_2007 | irrelevant | 0 | 0 | This paper is a medicinal chemistry discovery report on novel PPARalpha agonists (drugs), not a pharmacokinetic study of cholesterol as a subject drug. |
| popPK | Sikorska_2026 | irrelevant | 0 | 0 | The study evaluates the clinical outcomes of tirzepatide treatment, with cholesterol listed only as a laboratory marker and not as the subject of a pharmacokinetic analysis. |
| popPK | Singh_2018 | irrelevant | 0 | 0 | The study focuses on the synthesis and anti-obesity efficacy of GPR109a agonists, with cholesterol used only as a biomarker, not as the subject of pharmacokinetic analysis. |
| popPK | Soulele_2019 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of ezetimibe (a cholesterol absorption inhibitor), not the drug cholesterol itself. |
| popPK | Sturdevant_2021 | irrelevant | 0 | 0 | The paper discusses statistical methods for testing carryover effects in hypertension trials and does not involve the drug cholesterol or report any pharmacokinetic parameters. |
| popPK | Takahashi_1995 | irrelevant | 0 | 0 | The study is a behavioral neuroscience investigation where cholesterol is used only as a control substance for corticosterone infusions, not as a subject drug for PK analysis. |
| popPK | Teshima_2006 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of the drug Pal-PLS (palmitoyl prednisolone); cholesterol (Chol) is used only as a structural component of the liposome formulation, not as the subject drug. |
| popPK | Thompson_2023 | irrelevant | 0 | 0 | This is an epidemiological study analyzing cholesterol as a disease biomarker for ALS, not a pharmacokinetic study of cholesterol as a drug. |
| popPK | Tran_2023 | irrelevant | 0 | 0 | This is a biophysical study on P-glycoprotein ATPase activity where cholesterol is used as a lipid component to modulate enzyme function, not as a subject drug for pharmacokinetic analysis. |
| popPK | Ugajin_2025 | irrelevant | 0 | 0 | The study focuses on in vitro drug-drug interaction profiling of soticlestat, a cholesterol 24S-hydroxylase inhibitor, rather than the pharmacokinetic parameters of cholesterol itself. |
| popPK | Varghese_2022 | irrelevant | 0 | 0 | This is an in-vitro virology study examining the antiviral mechanism of posaconazole on alphaviruses; cholesterol is used as a rescue agent to probe the mechanism, not as the subject drug for pharmacokinetic profiling. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | This is a mechanistic in vitro study on a compound's effect on cholesterol efflux, not a pharmacokinetic study of cholesterol. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study investigates cholestenoic acid (a metabolite) as an epigenetic regulator in lipid metabolism and does not report pharmacokinetic parameters (CL, V, etc.) for cholesterol. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper describes a novel HNF4α agonist affecting lipid metabolism, but does not report pharmacokinetic parameters (CL, V, etc.) for cholesterol itself. |
| popPK | Watts_2006 | irrelevant | 1 | 0 | The paper is a review of lipoprotein (apoB/apoA-I) kinetics in metabolic syndrome, not a population-pharmacokinetic study of cholesterol as a subject drug with extractable numeric parameter values. |
| popPK | Watts_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the protein apo(a) in Lp(a) particles following PCSK9 inhibition, not the disposition of the drug cholesterol itself. |
| popPK | Wittwer_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pantethine (a hypolipemic agent) and its metabolites pantothenate and cysteamine; cholesterol is only mentioned as a clinical endpoint that decreased, not as the subject drug for PK modeling. |
| popPK | Wright_2018 | irrelevant | 0 | 0 | The study is a genetic epidemiology analysis of lipid levels (total cholesterol) and does not report any pharmacokinetic parameters such as clearance, volume, or rate constants. |
| popPK | Wrona_2015 | irrelevant | 1 | 0 | The paper describes a mathematical model for cholesterol homeostasis as a teaching tool and does not report quantitative pharmacokinetic parameters (CL, V, ka) for exogenous dosing of cholesterol. |
| popPK | Xu_2011 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on the regulation of the ABCA1 transporter by dehydroxytrichostatin A, not a pharmacokinetic study reporting disposition parameters for cholesterol. |
| popPK | Xu_2022 | irrelevant | 0 | 0 | The paper is an epidemiological study on air pollution and lipid levels, not a pharmacokinetic study, and reports no disposition parameters (CL, V, t1/2) for cholesterol. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of 10 specific compounds (e.g., hesperetin, quercetin) from Wendan Decoction, not cholesterol itself, which is only a component of the hyperlipidemia model diet. |
| popPK | Yancey_1995 | irrelevant | 0 | 0 | The study examines cellular cholesterol efflux mechanisms in vitro, which is not a pharmacokinetic study of cholesterol disposition parameters (CL, V, etc.) in a whole organism. |
| popPK | Yin_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug soticlestat (a cholesterol 24-hydroxylase inhibitor), not for cholesterol itself. |
| popPK | Yin_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for soticlestat, a drug that inhibits cholesterol synthesis, not the pharmacokinetics of cholesterol itself. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug atorvastatin, not cholesterol itself, which serves only as a therapeutic target. |
| popPK | Zhao_2014 | irrelevant | 0 | 0 | The study evaluates the lipid-lowering effects of a plant extract on cholesterol levels but does not report pharmacokinetic parameters (CL, V, t1/2) for cholesterol itself. |
| popPK | Zhao_2024 | irrelevant | 0 | 0 | The study is an in vitro toxicology investigation of the phycotoxin azaspiracid-2 on Caco-2 cells, where cholesterol metabolism is only mentioned as an affected KEGG pathway, and no pharmacokinetic parameters for cholesterol are reported. |
| popPK | de_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lidocaine (a local anesthetic) in liposomes, where cholesterol is used only as a structural component of the liposome formulation, not as the subject drug. |
| popPK | van_2003 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of pyrazole derivatives as nicotinic acid receptor agonists, not a pharmacokinetic study of cholesterol. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcholesterol%5D&amp;body=Drug%3A%20cholesterol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cholesterol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-11 20:54 UTC</sub>
