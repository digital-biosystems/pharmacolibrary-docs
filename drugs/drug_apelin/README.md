<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Apelin&quot;}]"></div>

# Apelin

- **generic name:** Apelin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18909](https://go.drugbank.com/drugs/DB18909) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Apelin">Wikipedia</a></small></p>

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
| 2026-12-15 07:18 | 13:45 | 0/0/0 | 0/0/0 | 0/0/0 | 375,979/16,151 | einfracz / qwen3.8-27b | 9 | 5/4 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 147 matched, 118 returned
- **screened:** 7  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Onorato_2019.pdf` | Onorato JM et al., Linking (Pyr)1apelin-13 pharmacokinetic…, Analytical biochemistry (2019) | popPK | 10 | [10.1016/j.ab.2018.12.022](https://doi.org/10.1016/j.ab.2018.12.022) | [30605634](https://pubmed.ncbi.nlm.nih.gov/30605634) | The paper describes a pharmacokinetic study of apelin in rodents, but the provided evidence contains only the abstract and no specific numeric parameter values (CL, V, etc.). |
| `Juhl_2016.pdf` | Juhl C et al., Development of Potent and Metabolically…, ChemMedChem (2016) | popPK | 9 | [10.1002/cmdc.201600307](https://doi.org/10.1002/cmdc.201600307) | [27558296](https://pubmed.ncbi.nlm.nih.gov/27558296) | The abstract reports specific in vivo pharmacokinetic parameters (clearance and half-life) for a lipidated apelin derivative in rats. |
| `Van_2010.pdf` | Van Mieghem T et al., Maternal apelin physiology during rat p…, Placenta (2010) | popPK | 8 | [10.1016/j.placenta.2010.06.001](https://doi.org/10.1016/j.placenta.2010.06.001) | [20580085](https://pubmed.ncbi.nlm.nih.gov/20580085) | The study investigates apelin clearance and pharmacokinetics in rats, but specific quantitative parameter values (e.g., CL, Vd) are not explicitly listed in the provided text, only qualitative trends and percentage changes. |
| `Huang_2011.pdf` | Huang P et al., [Effect of apelin on vasodilatation of…, Zhongguo ying yong sheng li… (2011) | pd | 5 |  | [21560326](https://www.ncbi.nlm.nih.gov/pubmed/21560326) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 07:17 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abdulmuttaleb_2025 | not_relevant | 0 | 0 | The study investigates genetic associations with disease risk and biomarker levels, not the effect of genotypes on the pharmacokinetics or pharmacodynamics of apelin as a drug. |
| PGx | Aboouf_2015 | not_relevant | 0 | 0 | The paper investigates the association between an APLN gene variant and metabolic traits (obesity, insulin resistance), not the pharmacokinetics or pharmacodynamics of apelin as a drug. |
| popPK | Acar_2019 | irrelevant | 0 | 0 | The study investigates the expression and distribution of apelin protein in brain tissue in a mouse model of Parkinson's disease, not the pharmacokinetic disposition parameters (CL, V, etc.) of apelin as a drug. |
| popPK | Anastácio_2026 | irrelevant | 0 | 0 | The study measures apelin concentrations as a biomarker in dairy cows but does not report pharmacokinetic parameters (CL, V, ka, etc.) for apelin. |
| popPK | Azizi_2019 | irrelevant | 0 | 0 | The study evaluates the pharmacodynamic effects of firibastat on blood pressure and hormones, reporting only that apelin concentrations were not modified, without providing any quantitative pharmacokinetic parameters for apelin. |
| popPK | Bozok_2026 | irrelevant | 0 | 0 | The study measures apelin levels as a biomarker of endotoxemia response to a plant extract, not as a pharmacokinetic subject drug with disposition parameters. |
| popPK | Cai_2024 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of apelin-13 on bupivacaine-induced cardiac suppression in rats, reporting hemodynamic and protein expression data rather than quantitative pharmacokinetic parameters (CL, V, t1/2). |
| popPK | Chapman_2024 | irrelevant | 0 | 0 | The study reports hemodynamic and renal functional endpoints (blood pressure, GFR, etc.) rather than pharmacokinetic disposition parameters (CL, V, t1/2) for apelin. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The study is a mechanistic investigation of apelin-13's effect on VSMC proliferation and mitophagy, containing no pharmacokinetic parameters. |
| popPK | Cheng_2003 | irrelevant | 0 | 0 | The study investigates the hemodynamic effects (blood pressure, heart rate) of apelin in rats, not its pharmacokinetic disposition parameters (CL, V, t1/2). |
| PGx | Chernyak_2015 | not_relevant | 0 | 0 | The paper investigates apelin as a biomarker for NAFLD and its association with ApoE genotypes, but does not report pharmacokinetic or pharmacodynamic parameters of apelin as a drug. |
| popPK | Contreras_2025 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology investigation of an apelin analog's effect on ion channels, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Coquerel_2017 | irrelevant | 0 | 0 | The study is a hemodynamic and functional intervention study in rats, not a pharmacokinetic study, and reports no quantitative disposition parameters (CL, V, ka, etc.) for apelin. |
| popPK | Dai_2006 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of apelin on cardiac contractility and calcium transients in rat muscle, not its pharmacokinetic disposition parameters. |
| popPK | Davenport_2026 | irrelevant | 0 | 0 | The paper is a review of apelin receptor pharmacology and clinical applications, not a study reporting quantitative pharmacokinetic parameters (CL, V, etc.) for apelin. |
| popPK | Demirpence_2019 | irrelevant | 0 | 0 | The study measures serum apelin concentrations as a biomarker for diabetic nephropathy and does not report any pharmacokinetic parameters (clearance, volume, half-life, etc.). |
| PGx | Demoures_2025 | not_relevant | 0 | 0 | The paper describes a therapeutic strategy using a modified apelin variant (apelin-dm) and its general pharmacokinetic profile, but it does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Deng_2015 | irrelevant | 0 | 0 | The study focuses on the binding affinity (Kd) and signaling mechanisms of apela (a different peptide) and its interaction with the APJ receptor, not the pharmacokinetic disposition parameters (CL, V, t1/2) of apelin. |
| popPK | Dziobiak_2026 | irrelevant | 0 | 0 | The paper is a narrative review discussing the mechanistic interplay between apelin, cortisol, and doxorubicin-induced cardiotoxicity, with no quantitative pharmacokinetic parameters reported. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a risk assessment for tetrabromobisphenol A (TBBPA) and does not involve the drug apelin or its pharmacokinetics. |
| popPK | Evans_2001 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor trafficking and beta-arrestin interactions, not a pharmacokinetic study reporting disposition parameters for apelin. |
| PGx | Geurts_2011 | not_relevant | 0 | 0 | The paper investigates the regulation of apelin expression by gut microbiota and the endocannabinoid system in obese mice, not the pharmacokinetics or pharmacodynamics of apelin as a drug in response to a specific gene variant. |
| popPK | Gholampour_2020 | irrelevant | 0 | 0 | The study investigates apelin mRNA expression and renal function in a rat model of ischemia-reperfusion injury, not the pharmacokinetic disposition parameters (CL, V, etc.) of apelin as a drug. |
| popPK | Gholampour_2024 | irrelevant | 0 | 0 | The study investigates apelin as a signaling molecule in renal injury, not as a drug subject to pharmacokinetic analysis. |
| popPK | Guo_2009 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of apelin's effect on insulin secretion in cell lines, not a pharmacokinetic study. |
| PGx | Guo_2017 | not_relevant | 0 | 0 | The paper is a review of the apelinergic system in cardiometabolic disease and does not report pharmacogenomic effects on PK or PD parameters. |
| popPK | Guo_2024 | irrelevant | 0 | 0 | The study focuses on the mechanistic role of apelin in mitochondrial dynamics and neuronal apoptosis after spinal cord injury, with no pharmacokinetic parameters reported. |
| popPK | Gómez-Perales_2021 | irrelevant | 0 | 0 | no_text gate: only 59 chars of text extracted (&lt; 400) |
| popPK | Han_2015 | irrelevant | 0 | 0 | The study investigates the physiological role of the apelin-APJ signaling system in pancreatic islets and glucose tolerance, not the pharmacokinetic disposition of apelin. |
| popPK | Han_2026 | irrelevant | 0 | 0 | The study is a mechanistic investigation of apelin-13's neuroprotective effects on neuronal senescence and does not report any pharmacokinetic parameters. |
| popPK | Helenius_2015 | irrelevant | 0 | 0 | The study focuses on the mechanism of CD39/ENTPD1 in pulmonary arterial hypertension and mentions apelin only as a regulator of CD39 activity, without reporting any pharmacokinetic parameters for apelin. |
| PGx | Hou_2026 | not_relevant | 0 | 0 | The paper investigates APELA as a biomarker and therapeutic target in gastric cancer, not as a drug subject to pharmacogenomic analysis of its PK/PD parameters. |
| popPK | Huang_2011 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasodilation mechanisms and does not report pharmacokinetic parameters such as clearance or volume of distribution. |
| PGx | Huang_2025 | not_relevant | 0 | 0 | The paper investigates the genetic basis of polydactyly in chickens and mentions apelin signaling only as a pathway enriched in gene expression data, not as a pharmacogenomic effect on a drug's PK/PD. |
| popPK | Johnson_2021 | irrelevant | 0 | 0 | The study focuses on a small-molecule APJ receptor agonist (pyridinone 14), not the pharmacokinetics of apelin itself, and no quantitative PK parameters for apelin are provided. |
| popPK | Kokotidou_2026 | irrelevant | 0 | 0 | The study is a pharmacodynamic/efficacy trial in mice that reports dose delivery and functional outcomes but does not provide quantitative pharmacokinetic parameters (CL, V, t1/2) for apelin. |
| PGx | Kotanidou_2015 | not_relevant | 0 | 0 | The paper investigates the association between a receptor gene polymorphism and endogenous apelin levels in a disease context, not the pharmacokinetics or pharmacodynamics of apelin as a therapeutic drug. |
| popPK | Lawal_2026 | irrelevant | 0 | 0 | The paper is a neuroinflammation study in mice where apelin is only mentioned as part of a signaling pathway activation, not as a subject drug for pharmacokinetic analysis. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of quercetin on atherosclerosis and apelin signaling pathways, but does not report pharmacokinetic parameters (CL, V, etc.) for apelin itself. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The study investigates the anti-tumor effects of Artemisia argyi, and apelin is only mentioned as a signaling pathway target, not as the subject drug for pharmacokinetic analysis. |
| popPK | Lopes-Gonçalves_2025 | irrelevant | 0 | 0 | The study evaluates the therapeutic effects of apelin-13 on renal injury markers and function (creatinine clearance) in a disease model, but does not report pharmacokinetic disposition parameters (CL, V, t1/2) for apelin itself. |
| popPK | Maguire_2009 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of apelin's vascular and cardiac effects (vasodilation, inotropy) and does not report pharmacokinetic disposition parameters such as clearance, volume of distribution, or half-life. |
| popPK | Malyszko_2010 | irrelevant | 0 | 0 | The study measures apelin levels as a biomarker in dialysis patients but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for apelin. |
| popPK | Meng_2021 | irrelevant | 0 | 0 | The study focuses on small-molecule APJ receptor agonists (synthetic drugs), not the pharmacokinetics of the endogenous peptide apelin itself. |
| popPK | Monnerat_2026 | irrelevant | 0 | 0 | The paper is a review of treatment options for SIAD and mentions apelin only as a potential therapeutic agent without reporting any quantitative pharmacokinetic parameters. |
| popPK | Narayanan_2016 | irrelevant | 0 | 0 | The paper describes the discovery of small molecule agonists for the APJ receptor and reports in vitro pharmacological parameters (EC50, Ki), but contains no pharmacokinetic data (CL, V, t1/2) for apelin. |
| popPK | Narayanan_2020 | irrelevant | 0 | 0 | The paper reports in vitro pharmacological data (EC50, Ki) for small molecule agonists of the apelin receptor, not pharmacokinetic parameters for the apelin peptide itself. |
| popPK | Narayanan_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a synthetic pyrazole agonist (Compound 13), not the endogenous peptide apelin itself. |
| popPK | Narayanan_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for a synthetic small molecule agonist of the apelin receptor, not for the peptide drug apelin itself. |
| popPK | Nozu_2022 | irrelevant | 0 | 0 | The study is a mechanistic investigation of apelin's role in visceral hypersensitivity and gut barrier function in an IBS model, reporting physiological outcomes (pain threshold, permeability) rather than pharmacokinetic parameters (CL, V, t1/2). |
| popPK | Olsvik_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and toxicity of lufenuron in salmon, with apelin mentioned only as a gene expression pathway affected by the treatment, not as the subject drug. |
| popPK | Onorato_2019 | relevant | 10 | 0 | The paper describes a pharmacokinetic study of apelin in rodents, but the provided evidence contains only the abstract and no specific numeric parameter values (CL, V, etc.). |
| popPK | Panel_2026 | irrelevant | 0 | 0 | The paper focuses on neurotensin receptors and small-molecule agonists, not the pharmacokinetics of apelin. |
| popPK | Qi_2026 | irrelevant | 0 | 0 | The paper focuses on the network pharmacology and molecular docking of curcumin in breast cancer, with no mention of apelin or its pharmacokinetics. |
| popPK | Read_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and receptor binding of a small molecule apelin agonist (CMF-019), not the pharmacokinetic disposition parameters of apelin itself. |
| popPK | Read_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics (vasodilation, apoptosis) of a small molecule apelin agonist (CMF-019), not the pharmacokinetic disposition parameters of apelin itself. |
| popPK | Rhee_2026 | irrelevant | 0 | 0 | The paper describes a GPCR antagonism strategy using bispecific antibodies and does not report pharmacokinetic parameters for apelin. |
| popPK | Sainsily_2021 | irrelevant | 0 | 0 | The study investigates the cardiovascular and renal effects of apelin infusion in rats, reporting hemodynamic and molecular data, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for apelin. |
| popPK | Samandari-Bahraseman_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of apelin-13's neuroprotective effects in cell lines, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Sancandi_2020 | irrelevant | 0 | 0 | The paper is a proteomic study on protein deimination in a Parkinson's disease model and does not report pharmacokinetic parameters for apelin. |
| PGx | Sentinelli_2016 | not_relevant | 0 | 0 | The study investigates genetic variants in the apelin gene (APLN) and their association with apelin levels and diabetes traits, but apelin is an endogenous peptide/adipokine, not a drug, so this is not a pharmacogenomic effect on a drug's PK/PD. |
| popPK | Serwin_2026 | irrelevant | 0 | 0 | The study measures serum concentrations of apelin as a biomarker in CKD patients but does not report pharmacokinetic parameters (CL, V, ka, t1/2) or a compartmental model for apelin disposition. |
| popPK | Shen_2026 | irrelevant | 0 | 0 | The paper describes the design and in-vitro biological evaluation of small-molecule apelin receptor agonists, not the pharmacokinetics of the drug apelin itself. |
| PGx | Shestopalov_2023 | not_relevant | 0 | 0 | The paper investigates the association between LPL gene variants and baseline levels of apelin in obese children, not the pharmacokinetic or pharmacodynamic effects of apelin as a drug. |
| PGx | Sierra_2022 | not_relevant | 0 | 0 | The paper studies the effect of ACE and BDKRB2 polymorphisms on exercise-induced cytokine levels (including apelin as a biomarker), not the pharmacokinetics or pharmacodynamics of apelin as a drug. |
| popPK | Sumi_2021 | irrelevant | 0 | 0 | The study measures apelin as a biomarker to predict peritoneal function in dialysis patients and does not report any pharmacokinetic parameters (CL, V, etc.) for apelin. |
| popPK | Szokodi_2002 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of apelin on cardiac contractility in isolated rat hearts and myocytes, not its pharmacokinetic disposition parameters. |
| popPK | Théroux_2023 | irrelevant | 2 | 1 | The study focuses on the synthesis and in vitro pharmacodynamics (binding/signaling) of apelin analogues, reporting only plasma stability half-lives rather than quantitative population pharmacokinetic parameters (CL, V, Q) for apelin itself. |
| popPK | Tran_2022 | irrelevant | 2 | 0 | The study focuses on the pharmacological activity and biased signaling of apelin analogues, reporting only a qualitative in vivo half-life comparison without quantitative population PK parameters (CL, V, Q). |
| popPK | Trivedi_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetics for AMG 986, an apelin receptor agonist, not for the drug apelin itself. |
| popPK | Trivedi_2022_2 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of AMG 986, an apelin receptor agonist, not the drug apelin itself. |
| popPK | Trivedi_2022_3 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of AMG 986, not apelin. |
| popPK | Trivedi_2022_4 | irrelevant | 0 | 0 | The study evaluates AMG 986, an apelin receptor agonist, not the drug apelin itself. |
| popPK | Trân_2021 | irrelevant | 2 | 0 | The study focuses on analogues of apelin-13 and reports only in vitro plasma stability (t1/2) and binding affinities, lacking quantitative disposition parameters (CL, V, Q) for apelin itself. |
| popPK | Van_2010 | relevant | 8 | 2 | The study investigates apelin clearance and pharmacokinetics in rats, but specific quantitative parameter values (e.g., CL, Vd) are not explicitly listed in the provided text, only qualitative trends and percentage changes. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacology and signaling of Elabela (ELA) and apelin-13 in vitro, reporting no pharmacokinetic parameters (CL, V, t1/2) for apelin. |
| popPK | Wang_2018 | irrelevant | 4 | 2 | The study reports a single half-life value for an Fc-fusion analog (Fc-apelin-13) rather than standard PK parameters (CL, V, Q) for native apelin, and the specific numeric values for clearance or volume are not provided in the evidence. |
| PGx | Wang_2019 | not_relevant | 0 | 0 | The paper investigates the association between apelin gene polymorphisms and hypertension risk, not the effect of genetics on the pharmacokinetics or pharmacodynamics of apelin as a drug. |
| popPK | Winkle_2023 | irrelevant | 0 | 0 | The study evaluates AMG 986, an apelin receptor agonist, not the drug apelin itself. |
| popPK | Wong_2023 | irrelevant | 0 | 0 | The study focuses on the discovery of albumin-binding macrocycles to extend the half-life of an apelin-17 analogue, but it does not report quantitative pharmacokinetic parameters (CL, V, etc.) for apelin itself, only qualitative clearance comparisons. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | The paper is a narrative review of Elabela (a different peptide) in pregnancy, not a pharmacokinetic study of apelin, and contains no quantitative PK parameters. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The study focuses on the neuroprotective efficacy of a GLP-1/apelin dual agonist in a mouse model, reporting behavioral and histological outcomes rather than quantitative pharmacokinetic parameters (CL, V, etc.) for apelin. |
| PGx | Yu_2025 | not_relevant | 0 | 0 | The paper discusses the Apelin signaling pathway in the context of tumor biology and lymph node metastasis prediction, not the pharmacokinetics or pharmacodynamics of apelin as a drug. |
| popPK | Yuan_2020 | irrelevant | 0 | 0 | The paper is a network pharmacology and behavioral study on a traditional Chinese medicine formula where apelin is only mentioned as a signaling pathway, not as a subject drug for PK analysis. |
| PGx | Zaiou_2009 | not_relevant | 0 | 0 | The paper is a general review of cardiovascular genomics and mentions apelin only as a potential therapeutic target, without reporting any specific pharmacogenomic effects on its PK or PD parameters. |
| PGx | Zhang_2009 | not_relevant | 0 | 0 | The paper investigates the association between APLN gene variants and disease traits (Type 2 Diabetes, glucose levels), not the pharmacokinetics or pharmacodynamics of apelin as a therapeutic drug. |
| popPK | Zhang_2014 | irrelevant | 0 | 0 | The study focuses on structure-activity relationships (SAR) and plasma stability of apelin analogs, reporting potency (EC50) rather than pharmacokinetic disposition parameters (CL, V, t1/2). |
| PGx | Zheng_2016 | not_relevant | 0 | 0 | The study investigates the association between APLN gene variants and the disease state of diabetes, not the effect of these variants on the pharmacokinetics or pharmacodynamics of apelin as a therapeutic agent. |
| popPK | Zhu_2019 | irrelevant | 0 | 0 | The study investigates the neuroprotective mechanism of Apelin-13 in a Parkinson's disease model, not its pharmacokinetic disposition parameters. |
| popPK | Zhu_2019_2 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of Apelin-36's cytoprotective effects on cell viability and signaling pathways, containing no pharmacokinetic parameters. |
| popPK | Zhu_2020 | irrelevant | 0 | 0 | The study investigates the neuroprotective mechanisms of Apelin-36 in a Parkinson's disease model, focusing on oxidative stress and apoptosis, and does not report any pharmacokinetic parameters. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bapelin%5D&amp;body=Drug%3A%20apelin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_apelin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
