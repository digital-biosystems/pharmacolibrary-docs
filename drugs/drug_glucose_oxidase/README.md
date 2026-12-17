<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Glucose oxidase&quot;}]"></div>

# Glucose oxidase

- **generic name:** Glucose oxidase
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12862](https://go.drugbank.com/drugs/DB12862) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Glucose_oxidase">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Cirincione_2017_HR](drugs/drug_glucose_oxidase/pd_Cirincione_2017_HR.md) | heart rate ← glucose · indirect response — drug stimulates the production of heart rate | — | Cirincione B et al., Influence of Meals and Glycemic Changes…, Journal of clinical pharmac… (2017) | [10.1002/jcph.933](https://doi.org/10.1002/jcph.933) |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Cirincione_2017_QT](drugs/drug_glucose_oxidase/pd_Cirincione_2017_QT.md) | QT interval ← glucose · delayed effect through transit (transduction) compartments | — | Cirincione B et al., Influence of Meals and Glycemic Changes…, Journal of clinical pharmac… (2017) | [10.1002/jcph.933](https://doi.org/10.1002/jcph.933) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 04:42 | 36:37 | 0/0/0 | 2/0/0 | 0/0/0 | 1,266,095/30,874 | einfracz / qwen3.8-27b | 36 | 16/20 | 36/0 | 0 |

## Coverage

- **PubMed hits:** 157 matched, 162 returned
- **screened:** 36  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_11 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Demignot_1987.pdf` | Demignot S et al., Effect of prosthetic sugar groups on th…, Drug design and delivery (1987) | popPK | 9 |  | [2855567](https://pubmed.ncbi.nlm.nih.gov/2855567) | The study reports quantitative pharmacokinetic parameters (half-lives, uptake constants) for glucose oxidase in mice, with specific values provided in the abstract. |
| `Zhang_2023.pdf` | Zhang Y et al., Two-dimensional metal-organic framework…, Talanta (2023) | pd | 5 | [10.1016/j.talanta.2023.124748](https://doi.org/10.1016/j.talanta.2023.124748) | [37271006](https://www.ncbi.nlm.nih.gov/pubmed/37271006) | metadata signals extractable PD data (IC50) |
| `Barbarakis_1993.pdf` | Barbarakis MS et al., Observation of "hook effects" in the in…, Analytical chemistry (1993) | pd | 4 | [10.1021/ac00052a024](https://doi.org/10.1021/ac00052a024) | [8439012](https://www.ncbi.nlm.nih.gov/pubmed/8439012) | metadata signals extractable PD data (sigmoid) |
| `Krämer_2010.pdf` | Krämer PM et al., Analysis of DDT isomers with enzyme-lin…, Journal of AOAC Internation… (2010) | pd | 4 |  | [20334165](https://www.ncbi.nlm.nih.gov/pubmed/20334165) | metadata signals extractable PD data (IC50) |
| `Liang_2014.pdf` | Liang RP et al., Highly sensitive electrogenerated chemi…, Analytica chimica acta (2014) | pd | 4 | [10.1016/j.aca.2013.12.037](https://doi.org/10.1016/j.aca.2013.12.037) | [24491761](https://www.ncbi.nlm.nih.gov/pubmed/24491761) | metadata signals extractable PD data (IC50) |
| `Niu_2023.pdf` | Niu X et al., Preparation of a novel glucose oxidase-…, International journal of bi… (2023) | pd | 4 | [10.1016/j.ijbiomac.2022.12.171](https://doi.org/10.1016/j.ijbiomac.2022.12.171) | [36549621](https://www.ncbi.nlm.nih.gov/pubmed/36549621) | metadata signals extractable PD data (EC50) |
| `Sheliya_2015.pdf` | Sheliya MA et al., Inhibition of α-glucosidase by new pren…, Journal of ethnopharmacology (2015) | pd | 4 | [10.1016/j.jep.2015.10.018](https://doi.org/10.1016/j.jep.2015.10.018) | [26477374](https://www.ncbi.nlm.nih.gov/pubmed/26477374) | metadata signals extractable PD data (IC50) |
| `Ye_1989.pdf` | Ye WN et al., The relationship between the glucose ox…, Biochimica et biophysica ac… (1989) | pd | 4 | [10.1016/0167-4838(89)90034-4](https://doi.org/10.1016/0167-4838(89)90034-4) | [2553126](https://www.ncbi.nlm.nih.gov/pubmed/2553126) | metadata signals extractable PD data (concentrationeffect) |
| `Zeravik_2003.pdf` | Zeravik J et al., A highly sensitive flow-through amperom…, Biosensors & bioelectronics (2003) | pd | 4 | [10.1016/s0956-5663(03)00076-9](https://doi.org/10.1016/s0956-5663(03)00076-9) | [12896832](https://www.ncbi.nlm.nih.gov/pubmed/12896832) | metadata signals extractable PD data (IC50) |
| `Zhang_2012.pdf` | Zhang M et al., Large-scale expression, purification, a…, Applied microbiology and bi… (2012) | pd | 4 | [10.1007/s00253-011-3427-8](https://doi.org/10.1007/s00253-011-3427-8) | [21713513](https://www.ncbi.nlm.nih.gov/pubmed/21713513) | metadata signals extractable PD data (EC50) |
| `Zhu_2014.pdf` | Zhu ZY et al., Comparative evaluation of polysaccharid…, Chinese journal of natural… (2014) | pd | 4 | [10.1016/S1875-5364(14)60056-X](https://doi.org/10.1016/S1875-5364(14)60056-X) | [24863354](https://www.ncbi.nlm.nih.gov/pubmed/24863354) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 04:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmed_2026 | irrelevant | 0 | 0 | The paper is a review of insulin delivery systems where glucose oxidase is mentioned only as a component for glucose-responsive sensing, not as the subject drug for pharmacokinetic analysis. |
| popPK | Amare_2020 | irrelevant | 0 | 0 | The study evaluates the antidiabetic activity of Aloe pulcherrima latex, using glucose oxidase only as a reagent in an assay, not as the subject drug for pharmacokinetic analysis. |
| popPK | Amendola_2019 | irrelevant | 0 | 0 | The paper is a mechanistic study on KRAS4A and Hexokinase 1 in cancer cells, and glucose oxidase is only mentioned as a reagent for glucose measurement, not as a subject drug for pharmacokinetic analysis. |
| popPK | Amitai_2009 | irrelevant | 0 | 0 | The paper describes the use of glucose oxidase as a component in a synthetic antimicrobial material, not as a drug subject to pharmacokinetic analysis. |
| popPK | Bakare-Odunola_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chlorpropamide, and glucose oxidase is only mentioned as a diagnostic method for measuring plasma glucose levels. |
| popPK | Barbarakis_1993 | irrelevant | 0 | 0 | The paper describes in-vitro binding kinetics and assay development for biotinylated glucose oxidase, not pharmacokinetic disposition parameters in a biological system. |
| popPK | Beishenaliev_2025 | irrelevant | 0 | 0 | The paper describes gold nanoparticles with glucose oxidase-like activity for cancer therapy, not the pharmacokinetics of the enzyme glucose oxidase itself. |
| popPK | Bird_2026 | irrelevant | 0 | 0 | The paper describes a hardware-in-the-loop platform for testing cybersecurity of diabetes devices and does not report pharmacokinetic parameters for glucose oxidase. |
| popPK | Boehm_2019 | irrelevant | 0 | 0 | The study is an in-vitro analysis of sensor interference and enzyme kinetics for glucose oxidase as a diagnostic reagent, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Bordbar_2006 | irrelevant | 0 | 0 | The paper studies the binding of a chemical compound to the enzyme glucose oxidase in vitro, not the pharmacokinetics of glucose oxidase as a drug. |
| popPK | Bradley_1989 | irrelevant | 0 | 0 | The paper describes radiometric assays for measuring glycerol, glucose, and glycogen concentrations, and glucose oxidase is only mentioned as a comparator method for glucose measurement, not as a subject drug for pharmacokinetic analysis. |
| popPK | Bratov_2008 | irrelevant | 0 | 0 | The paper describes a biosensor transducer using glucose oxidase as a detection reagent, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Braun_2026 | irrelevant | 0 | 0 | The paper describes a materials science study on lactate-triggered hydrogel formation using lactate oxidase and horseradish peroxidase, with no pharmacokinetic data for glucose oxidase. |
| popPK | Brudzynski_2021 | irrelevant | 0 | 0 | The paper is a review on the colloidal structure of honey and its antibacterial activity, using glucose oxidase only as a mechanistic example of H2O2 production, not as a subject for pharmacokinetic analysis. |
| popPK | Burmeister_2001 | irrelevant | 0 | 0 | The paper describes an electrochemical sensor for L-glutamate using glutamate oxidase, with glucose oxidase mentioned only as a potential alternative enzyme for a different analyte, not as a subject drug for pharmacokinetic study. |
| popPK | Burne_1999 | irrelevant | 2 | 5 | The study measures renal fractional clearance of glucose oxidase as a probe molecule to characterize glomerular filtration, not the systemic pharmacokinetic disposition (CL, V, t1/2) of the drug. |
| popPK | Bustamante_1991 | irrelevant | 0 | 0 | The paper uses glucose oxidase as a tool to generate hydrogen peroxide for cytotoxicity assays in melanoma cells, rather than studying the pharmacokinetics of glucose oxidase itself. |
| PGx | CHANG_1960 | not_relevant | 0 | 0 | The paper studies carbohydrate variants in cell cultures and mentions glucose oxidase only as a stressor in cytotoxicity assays, not as a drug whose PK/PD is modulated by a specific gene variant. |
| popPK | Cai_2025 | irrelevant | 0 | 0 | The study focuses on the in vitro release kinetics of insulin from microspheres where glucose oxidase is a component of the delivery system, not a subject drug for PK analysis. |
| popPK | Cai_2026 | irrelevant | 0 | 0 | The paper describes a drug delivery system (Janus microspheres) where glucose oxidase is a component for insulin release, not a study of the pharmacokinetics of glucose oxidase itself. |
| popPK | Callahan_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of glucose oxidase's effect on endothelial cell function, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Cao_2025 | irrelevant | 0 | 0 | The paper describes a nanomaterial for photodynamic therapy where glucose oxidase is used as a catalytic component, not as a drug subject to pharmacokinetic analysis. |
| popPK | Carlson_1984 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of antithrombin III (AT) in rabbits, using glucose oxidase only as a reagent in the Enzymobead labeling technique, not as the subject drug. |
| popPK | Chae_2012 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for metformin, not glucose_oxidase. |
| popPK | Chen_2020 | irrelevant | 0 | 0 | The paper describes the construction of artificial protocells using glucose oxidase as a model enzyme for in-vitro enzymatic reactions, not a pharmacokinetic study of the drug. |
| popPK | Cirincione_2017 | irrelevant | 0 | 0 | The study models the pharmacokinetics of glucose (a nutrient) and its effect on QT intervals, using glucose oxidase only as an assay method for measuring glucose, not as the subject drug. |
| popPK | Dai_2022 | irrelevant | 0 | 0 | The paper describes glucose oxidase as a catalytic enzyme component in a nanoparticle formulation for biofilm treatment, not as a drug subject to pharmacokinetic analysis. |
| popPK | Deng_2022 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro performance of enzyme-loaded microcapsules, not the pharmacokinetics of glucose oxidase as a drug. |
| popPK | Desai_2026 | irrelevant | 0 | 0 | The paper is an in-vitro cytocompatibility study of a living biomaterial (Corynebacterium glutamicum in PVA) and does not report pharmacokinetic parameters for glucose oxidase. |
| popPK | Deshmukh_2027 | irrelevant | 0 | 0 | The paper is a review of electrospun nanofibers for biomedical applications and does not contain pharmacokinetic data for glucose oxidase. |
| popPK | Dietrich_2022 | irrelevant | 0 | 0 | The paper models glucose and insulin homeostasis, and glucose oxidase is only mentioned as a diagnostic method for measuring glucose, not as the subject drug. |
| popPK | Doulias_2005 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of tropolones' protective effects against oxidative stress, where glucose oxidase is used only as a tool to generate hydrogen peroxide, not as the subject drug for pharmacokinetic analysis. |
| popPK | Dubourg_2010 | irrelevant | 0 | 0 | The paper describes an analytical assay for inulin clearance where glucose oxidase is used as a reagent to remove interfering glucose, not as the subject drug for pharmacokinetic evaluation. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper is a safety assessment of erythritol (a food additive) and does not contain pharmacokinetic data for the drug glucose_oxidase. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is an EFSA safety assessment of microorganisms (QPS list) and contains no pharmacokinetic data for glucose oxidase. |
| popPK | Elgebaly_1987 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study using glucose oxidase as a reagent to generate hydrogen peroxide for corneal injury, not a pharmacokinetic study of glucose oxidase. |
| popPK | Fillenz_1998 | irrelevant | 0 | 0 | Glucose oxidase is used as a diagnostic biosensor to measure glucose levels, not as the subject drug for pharmacokinetic analysis. |
| popPK | Fortier_1991 | irrelevant | 0 | 0 | The paper describes the biochemical characterization and stability of immobilized glucose oxidase in an in vitro electrochemical system, not its pharmacokinetics in a biological subject. |
| popPK | Frey_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of gliclazide, not glucose_oxidase. |
| popPK | Fukuda_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant human granulocyte colony-stimulating factor (rhG-CSF), not glucose oxidase. |
| popPK | Gao_2022 | irrelevant | 0 | 0 | The paper describes a nanomedicine delivery system for cancer therapy where glucose oxidase is a therapeutic enzyme component, not a drug subject to pharmacokinetic analysis. |
| popPK | García-Escudero_2008 | irrelevant | 0 | 0 | The paper describes an in vitro and in vivo antitumor therapy where glucose oxidase is used as a therapeutic agent to generate hydrogen peroxide, not as a subject drug for pharmacokinetic analysis. |
| popPK | Ghorbanizamani_2026 | irrelevant | 0 | 0 | The paper is a review of upconversion nanoparticles (UCNPs) and does not contain pharmacokinetic data for the drug glucose_oxidase. |
| PGx | Ginsburg_1997 | not_relevant | 0 | 0 | The paper studies cell toxicity mechanisms involving glucose oxidase as a reagent, not the pharmacokinetics or pharmacodynamics of glucose oxidase as a drug, and contains no pharmacogenomic data. |
| popPK | Gorski_1987 | irrelevant | 0 | 0 | The paper studies the toxicological effects of TCDD on thyroid and insulin levels in rats, using glucose oxidase only as an analytical method for measuring glucose, not as the subject drug for pharmacokinetic analysis. |
| popPK | Hagemann_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and metabolic effects of LEAP2 (a peptide hormone), not glucose oxidase. |
| popPK | Halperin_1985 | irrelevant | 0 | 0 | The paper uses glucose oxidase as an analytical method to measure glucose kinetics in erythrocytes, not as the subject drug for pharmacokinetic analysis. |
| popPK | Hao_2020 | irrelevant | 0 | 0 | The paper describes glucose oxidase as a component of a therapeutic hydrogel for antitumor therapy, not as a subject drug for pharmacokinetic analysis, and no PK parameters are reported. |
| popPK | He_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant human insulin, using glucose oxidase only as an analytical method for measuring serum glucose, not as the subject drug. |
| popPK | Hoetzel_2026 | irrelevant | 0 | 0 | The paper describes the mechanism of a doxycycline-binding RNA aptamer (riboswitch) and contains no pharmacokinetic data for glucose oxidase. |
| popPK | Hosoda_1989 | irrelevant | 0 | 0 | The provided evidence contains only metadata and software version information, with no scientific content, pharmacokinetic data, or mention of glucose oxidase. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The paper describes a nanomedicine using glucose oxidase (GOx) as a component to deplete glucose for anti-metastatic effects, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Huang_2020 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of acarbose using the glucose oxidase method for glucose measurement, but does not report pharmacokinetic parameters for glucose oxidase itself. |
| popPK | Huber_2008 | irrelevant | 0 | 0 | The paper studies the antioxidant and anticancer activities of silybin and 2,3-dehydrosilybin, using glucose oxidase only as a reagent in an in-vitro ROS generation system, not as the subject drug for pharmacokinetic analysis. |
| popPK | Iijima_1994 | irrelevant | 0 | 0 | Glucose oxidase is used as a diagnostic probe/antigen in an immune complex clearance assay, not as the subject drug for pharmacokinetic characterization. |
| PGx | Ishiguro_1992 | not_relevant | 0 | 0 | The paper investigates transferrin receptor expression in leukemia cells and mentions glucose oxidase only as a reagent for labeling, not as a drug subject to pharmacogenomic analysis. |
| popPK | Kasabri_2011 | irrelevant | 0 | 0 | The paper studies the antihyperglycemic effects of plant extracts, and glucose oxidase is only mentioned as a method for measuring blood glucose, not as the subject drug for PK analysis. |
| popPK | Kotanen_2012 | irrelevant | 0 | 0 | The paper describes the stability and kinetic parameters (Km, Imax) of glucose oxidase immobilized in a hydrogel for biosensor applications, not the pharmacokinetics of the enzyme as a drug. |
| popPK | Kotze_2003 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on nematodes where glucose oxidase is used as a reagent to generate hydrogen peroxide, not as the subject drug for pharmacokinetic analysis. |
| popPK | Krzyzanski_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of dexamethasone and betamethasone, using glucose oxidase only as an analytical method for measuring glucose biomarkers, not as the subject drug. |
| popPK | Krämer_2010 | irrelevant | 0 | 0 | The paper describes the use of glucose oxidase as an enzyme tracer in an immunoassay for DDT, not as a subject drug for pharmacokinetic analysis. |
| popPK | Kumar_2021 | irrelevant | 0 | 0 | The paper is a review of I-124 production and immunoPET imaging, containing no pharmacokinetic data for glucose oxidase. |
| popPK | Kura_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gliclazide, and glucose oxidase is only mentioned as the enzymatic method used to measure blood glucose levels, not as the subject drug. |
| PGx | Kura_2018 | not_relevant | 0 | 0 | The paper investigates a drug-drug interaction (aprepitant and gliclazide) in animals, not a pharmacogenomic effect on glucose oxidase. |
| popPK | König_2011 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on trypanocidal drugs where glucose oxidase is used only as a tool to generate hydrogen peroxide, not as the subject of pharmacokinetic analysis. |
| popPK | Kızılkurtlu_2026 | irrelevant | 0 | 0 | The paper is a review of wearable biosensor frameworks and does not report pharmacokinetic parameters for glucose oxidase. |
| popPK | Lakshmikanthan_2026 | irrelevant | 0 | 0 | The paper is a review on the bioengineering synthesis of silver nanoparticles, and glucose oxidase is mentioned only as a biological reducing agent for nanoparticle fabrication, not as a subject drug for pharmacokinetic analysis. |
| popPK | Lee_2025 | irrelevant | 0 | 0 | The paper describes glucose oxidase as a catalytic enzyme component of a nanomotor for cancer therapy, not as a drug subject to pharmacokinetic analysis. |
| PGx | Li_2009 | not_relevant | 0 | 0 | The paper is a review on nanomaterials for electrochemical biosensors and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of glucose oxidase. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper describes a nanocatalyst for cancer therapy where glucose oxidase is a component, not a study of glucose oxidase pharmacokinetics. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper describes a nanomedicine therapeutic strategy using glucose oxidase as a functional enzyme component, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper describes glucose oxidase as a catalytic component of a nanozyme hydrogel for bone healing, not as a drug subject to pharmacokinetic analysis. |
| popPK | Li_2026_2 | irrelevant | 0 | 0 | The paper describes glucose oxidase as a catalytic enzyme in a nanoplatform for antimicrobial therapy, not as a drug subject to pharmacokinetic analysis. |
| popPK | Li_2026_3 | irrelevant | 0 | 0 | The paper describes a therapeutic hydrogel using glucose oxidase as a catalytic component for wound healing, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Liang_2014 | irrelevant | 0 | 0 | The paper describes an electrogenerated chemiluminescence biosensor using glucose oxidase as a catalytic enzyme for signal amplification, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Lin_2025 | irrelevant | 0 | 0 | The paper is an ecological study on alpine meadows where glucose oxidase (GOD) is measured as a soil enzyme activity, not as a pharmacokinetic parameter for a drug. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper describes a nanomedicine formulation using glucose oxidase (GOx) as a catalytic component for cancer therapy, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper describes an electrochemical biosensor for zearalenone detection where glucose oxidase is used as a reagent for signal amplification, not as a subject drug for pharmacokinetic analysis. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The study focuses on the in vitro pharmacodynamic evaluation of a nanodelivery system where glucose oxidase is a therapeutic component, not a pharmacokinetic study of glucose oxidase as a subject drug. |
| popPK | Lowry_1998 | irrelevant | 0 | 0 | The paper uses glucose oxidase as a component of a biosensor to measure extracellular glucose levels in rat striatum, rather than studying the pharmacokinetics of glucose oxidase itself. |
| popPK | Ma_2023 | irrelevant | 0 | 0 | The paper describes a nanozyme material with glucose oxidase-like activity for antimicrobial treatment, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Ma_2026 | irrelevant | 0 | 0 | The paper is a review on chemodynamic therapy and nanosystems for cancer, and glucose oxidase is mentioned only as a component in nanoplatforms for starvation therapy, not as a subject drug for pharmacokinetic analysis. |
| popPK | Malak_2026 | irrelevant | 0 | 0 | The paper is a phytochemical and pharmacological study on antidiabetic compounds from Bauhinia tomentosa, using glucose oxidase only as a diagnostic reagent in an assay kit, not as the subject drug for pharmacokinetic analysis. |
| popPK | Matsumoto_1990 | irrelevant | 0 | 0 | Glucose oxidase is used as a diagnostic probe/antigen in an immune complex clearance assay, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Matsumoto_1990_2 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assay using glucose oxidase as a model antigen for immune complex binding, not a pharmacokinetic study of glucose oxidase disposition. |
| popPK | Matsumoto_2002 | irrelevant | 0 | 0 | The paper describes the use of glucose oxidase as an immobilized enzyme in a biosensor for glucose quantification and alpha-glucosidase inhibition assays, not as a drug subject to pharmacokinetic analysis. |
| popPK | Mehta_2026 | irrelevant | 0 | 0 | The study focuses on the antibacterial efficacy and wound healing properties of a glucose-oxidase conjugated nanoparticle, not the pharmacokinetic disposition parameters of glucose oxidase itself. |
| popPK | Meier_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of GLP-1 and GIP, using glucose oxidase only as a diagnostic reagent for measuring glucose levels. |
| popPK | Mu_2023 | irrelevant | 0 | 0 | The paper describes a nanoreporter system using glucose oxidase as a catalytic component for tumor detection, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Muzykantov_1989 | irrelevant | 2 | 0 | The study reports qualitative tissue distribution and localization ratios for a glucose oxidase conjugate in rats, but does not provide quantitative pharmacokinetic parameters (CL, V, ka) or a compartmental model for glucose oxidase itself. |
| popPK | Møller_2011 | irrelevant | 0 | 0 | The study models GLP-1 secretion following glucose administration, not the pharmacokinetics of the drug glucose_oxidase. |
| popPK | Nagano_2023 | irrelevant | 0 | 0 | no_text gate: only 98 chars of text extracted (&lt; 400) |
| popPK | Nagaraju_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for glimepiride, not glucose oxidase, which is only used as an enzymatic method for measuring blood glucose levels. |
| popPK | Neerati_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of glimepiride, using glucose oxidase only as a reagent for blood glucose measurement, not as the subject drug. |
| popPK | Nie_2011 | irrelevant | 0 | 0 | The study focuses on the mechanistic modeling of PDK4 mRNA expression in diabetic rats, not the pharmacokinetics of glucose oxidase. |
| popPK | Niu_2023 | irrelevant | 0 | 0 | The paper describes the preparation and antifungal mechanism of glucose oxidase nanospheres, not the pharmacokinetics of glucose oxidase as a drug. |
| popPK | Parra_1979 | irrelevant | 0 | 0 | The paper uses the glucose-oxidase method as an analytical assay for measuring plasma glucose levels, not as the subject drug for pharmacokinetic evaluation. |
| popPK | Pelassy_2001 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study using glucose oxidase as a tool to generate hydrogen peroxide, not a pharmacokinetic study of glucose oxidase itself. |
| popPK | Perez_2012 | irrelevant | 0 | 0 | The paper describes an in-vitro enzymatic mechanism and sensor design using glucose oxidase, not a pharmacokinetic study of the drug's disposition in a biological system. |
| popPK | Platel_2010 | irrelevant | 0 | 0 | The study is an in-vitro gene expression analysis where glucose oxidase is used as a tool to generate hydrogen peroxide, not as the subject drug for pharmacokinetic evaluation. |
| popPK | Pradeepkumar_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pioglitazone, using glucose oxidase only as a diagnostic reagent for blood glucose measurement. |
| PGx | Pradeepkumar_2022 | not_relevant | 0 | 0 | The paper investigates a drug-drug interaction (trazodone and pioglitazone) and does not report any pharmacogenomic effects (gene variants) on the PK/PD of glucose oxidase or any other drug. |
| PGx | Rager-Zisman_1982 | not_relevant | 0 | 0 | The paper studies viral resistance in macrophages and uses glucose oxidase as a reagent to generate hydrogen peroxide, not as a drug subject to pharmacogenomic analysis. |
| popPK | Raig_2025 | irrelevant | 0 | 0 | The paper describes the development of LRRK2 kinase inhibitors and reports in vitro potency (IC50) and structural data, but contains no pharmacokinetic parameters for glucose oxidase. |
| popPK | Romay_1998 | irrelevant | 0 | 0 | The study investigates the antioxidant properties of phycocyanin, using glucose oxidase only as an agent to induce inflammation in mice, not as the subject drug for pharmacokinetic analysis. |
| popPK | Roome_2008 | irrelevant | 0 | 0 | The study evaluates plant extracts for antioxidant and anti-inflammatory properties, using glucose oxidase only as a tool to induce paw edema, not as the subject drug for pharmacokinetic analysis. |
| popPK | Rydberg_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of glibenclamide, not glucose_oxidase. |
| popPK | Saudek_1997 | irrelevant | 0 | 0 | The paper is a review of insulin delivery methods and mentions glucose oxidase only as a component for glucose sensors, not as a drug subject to pharmacokinetic analysis. |
| popPK | Sezgintürk_2008 | irrelevant | 0 | 0 | The paper describes the development of a biosensor using glucose oxidase as a detection tool for beta-galactosidase, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Sheliya_2015 | irrelevant | 0 | 0 | The study focuses on the alpha-glucosidase inhibitory activity of flavonoids, and glucose oxidase is only mentioned as a method for measuring blood glucose levels, not as the subject drug for PK analysis. |
| popPK | Shen_2025 | irrelevant | 0 | 0 | The paper describes the use of glucose oxidase as a therapeutic enzyme in a biomaterial for wound healing, not a pharmacokinetic study of the enzyme's disposition. |
| popPK | Shetty_2021 | irrelevant | 0 | 0 | The paper describes the use of glucose oxidase as an enzyme in a microfluidic artificial cell system for studying reaction kinetics, not as a drug subject to pharmacokinetic analysis. |
| popPK | Sié_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Heparin Cofactor II, using glucose oxidase only as a reagent for radiolabeling, not as the subject drug. |
| popPK | Sperry_2001 | irrelevant | 0 | 0 | The paper is a mechanistic enzymology study on farnesol oxidation in insects where glucose oxidase is used only as an inhibitor, not as the subject drug for pharmacokinetic analysis. |
| popPK | Sun_1994 | irrelevant | 0 | 0 | Glucose oxidase is used only as a component of a model immune complex (GAG) to test the biological activity of a polysaccharide, not as the subject drug for pharmacokinetic analysis. |
| popPK | Sun_2025 | irrelevant | 0 | 0 | The paper is a review of gold nanoclusters and does not report pharmacokinetic parameters for the enzyme glucose oxidase. |
| PGx | Taha_2024 | not_relevant | 0 | 0 | The paper investigates the role of the NCLX gene in hepatic calcium signaling and gluconeogenesis, using glucose oxidase only as a biochemical assay tool, not as a drug subject to pharmacogenomic analysis. |
| popPK | Tan_2023 | irrelevant | 0 | 0 | The paper describes a material science study on a hydrogel dressing for wound healing where glucose oxidase is a component, not a pharmacokinetic study of the enzyme as a drug. |
| PGx | Tanaka_1982 | not_relevant | 0 | 0 | The paper uses glucose oxidase as a tool to generate H2O2 in cell lines to study parasite killing, not as a drug subject to pharmacogenomic analysis. |
| PGx | Tanaka_1983 | not_relevant | 0 | 0 | The paper studies the killing of Trypanosoma cruzi by macrophages and uses glucose oxidase as a reagent to generate hydrogen peroxide, not as a drug subject to pharmacogenomic analysis. |
| popPK | Tang_2025 | irrelevant | 0 | 0 | The paper describes a nanozyme that mimics glucose oxidase activity for tumor therapy, not the pharmacokinetics of the enzyme glucose oxidase itself. |
| popPK | Tian_2023 | irrelevant | 0 | 0 | The paper describes the synthesis of MOF microreactors using glucose oxidase as a catalytic enzyme in an in-vitro reaction, not a pharmacokinetic study of the drug. |
| popPK | Toma_2014 | irrelevant | 0 | 0 | The paper is an in-vitro study on enzyme inhibition by a plant extract, and glucose oxidase is used only as a reagent for glucose quantification, not as the subject drug for PK analysis. |
| popPK | Uriostegui-Pena_2025 | irrelevant | 0 | 0 | The paper is an in-vitro study on the immobilization of glucose oxidase on nanoparticles and its cytotoxic effects on cancer cells, reporting no pharmacokinetic parameters (CL, V, t1/2) for the enzyme. |
| popPK | Varshosaz_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of insulin, and glucose oxidase is only mentioned as a method for measuring serum glucose levels. |
| popPK | Villalta_1984 | irrelevant | 0 | 0 | The study is an in-vitro immunology paper regarding Trypanosoma cruzi, where glucose oxidase is used only as a reagent to generate hydrogen peroxide, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wang_2012 | irrelevant | 0 | 0 | The paper describes an in-vitro enzymatic assay and microreactor development for glucose oxidase, not a pharmacokinetic study of the enzyme as a drug. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The paper describes a nanomedicine delivery system using glucose oxidase as a catalytic component for cancer therapy, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper describes a nanomedicine delivery system using glucose oxidase as a catalytic enzyme for therapy, not a pharmacokinetic study of glucose oxidase as a drug. |
| popPK | Wesson_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of signal transduction where glucose oxidase is used as a tool to generate oxidant stress, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wu_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of insulin-liposomes, using the glucose oxidase method only as an assay technique for measuring blood glucose, not as the subject drug. |
| popPK | Xiao_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of isoflavonoids from Pueraria lobata, using glucose oxidase only as an analytical method for measuring glucose concentrations, not as the subject drug. |
| popPK | Yan_2026 | irrelevant | 0 | 0 | The paper is a review on nanozyme biomaterials for diabetic wound regeneration and does not report pharmacokinetic parameters for glucose oxidase. |
| popPK | Ye_1989 | irrelevant | 0 | 0 | The paper studies the thermostability and subunit structure of glucose oxidase in vitro, not its pharmacokinetic disposition parameters. |
| popPK | Yu_2019 | irrelevant | 0 | 0 | The paper describes the use of glucose oxidase as an enzyme label in an immunoassay for detecting amantadine, not a pharmacokinetic study of glucose oxidase. |
| popPK | Zeravik_2003 | irrelevant | 0 | 0 | The paper describes an in vitro biosensor for environmental pollutants where glucose oxidase is used as a reagent, not as a subject drug for pharmacokinetic analysis. |
| popPK | Zhan_2019 | irrelevant | 0 | 0 | The paper describes the use of glucose oxidase as a label/enzyme in an immunoassay for fumonisin B1, not a pharmacokinetic study of glucose oxidase. |
| popPK | Zhang_2012 | irrelevant | 0 | 0 | The paper describes the production and in-vitro activity of recombinant FGF21, using glucose oxidase only as a reagent in an assay, not as the subject drug for PK analysis. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper describes an in-vitro chemiluminescent assay for glucose detection and alpha-glucosidase inhibitor screening, where glucose oxidase is used as a reagent, not as a subject drug for pharmacokinetic analysis. |
| popPK | Zheng_2022 | irrelevant | 0 | 0 | The paper describes a nanomotor system using glucose oxidase as a catalytic component for drug delivery, not a pharmacokinetic study of glucose oxidase as a subject drug. |
| popPK | Zheng_2025 | irrelevant | 0 | 0 | The paper describes glucose oxidase as a component of a therapeutic nanogel for oral ulcers, not as a subject drug for pharmacokinetic analysis, and no PK parameters are reported. |
| popPK | Zhu_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of repaglinide, using glucose oxidase only as an analytical method for measuring blood glucose, not as the subject drug. |
| PGx | Zhu_2013 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of repaglinide, not glucose_oxidase, which is only mentioned as an assay method for measuring glucose. |
| popPK | Zhu_2014 | irrelevant | 0 | 0 | The paper is an in-vitro study on enzyme inhibition where glucose oxidase is used as a diagnostic reagent/method, not as the subject drug for pharmacokinetic analysis. |
| popPK | el-Sayed_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of glibenclamide, and glucose oxidase is only mentioned as the analytical method for measuring serum glucose, not as the subject drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bglucose_oxidase%5D&amp;body=Drug%3A%20glucose_oxidase%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_glucose_oxidase%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
