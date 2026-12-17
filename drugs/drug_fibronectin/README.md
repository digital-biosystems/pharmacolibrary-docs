<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Fibronectin&quot;}]"></div>

# Fibronectin

- **generic name:** Fibronectin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15150](https://go.drugbank.com/drugs/DB15150) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Fibronectin">Wikipedia</a></small></p>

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
| 2026-12-14 21:49 | 49:48 | 0/0/0 | 0/0/0 | 0/0/0 | 1,813,655/49,760 | einfracz / qwen3.8-27b | 49 | 2/47 | 49/0 | 0 |

## Coverage

- **PubMed hits:** 1235 matched, 307 returned
- **screened:** 49  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_16 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Deno_1983.pdf` | Deno DC et al., Kinetics of endogenously labeled plasma…, The American journal of phy… (1983) | popPK | 10 | [10.1152/ajpregu.1983.245.4.R564](https://doi.org/10.1152/ajpregu.1983.245.4.R564) | [6624952](https://pubmed.ncbi.nlm.nih.gov/6624952) | The study reports quantitative pharmacokinetic parameters (half-lives, pool size, turnover rate) for fibronectin in rats using a two-compartment model. |
| `Hayes_1999.pdf` | Hayes TS et al., Binding of GM-CSF to adherent neutrophi…, Cellular signalling (1999) | pd | 5 | [10.1016/s0898-6568(98)00066-7](https://doi.org/10.1016/s0898-6568(98)00066-7) | [10353694](https://www.ncbi.nlm.nih.gov/pubmed/10353694) | metadata signals extractable PD data (EC50) |
| `Abratt_2002.pdf` | Abratt RP et al., Lung toxicity following chest irradiati…, Lung cancer (Amsterdam, Net… (2002) | pd | 4 | [10.1016/s0169-5002(01)00334-8](https://doi.org/10.1016/s0169-5002(01)00334-8) | [11804681](https://www.ncbi.nlm.nih.gov/pubmed/11804681) | metadata signals extractable PD data (sigmoid) |
| `Brown_1988.pdf` | Brown PJ, Phorbol ester stimulation of fibronecti…, Biochemical and biophysical… (1988) | pd | 4 | [10.1016/s0006-291x(88)80537-0](https://doi.org/10.1016/s0006-291x(88)80537-0) | [2971352](https://www.ncbi.nlm.nih.gov/pubmed/2971352) | metadata signals extractable PD data (EC50) |
| `Dumont_1992.pdf` | Dumont JA et al., Inhibition of experimental metastasis a…, Cancer research (1992) | pd | 4 |  | [1737379](https://www.ncbi.nlm.nih.gov/pubmed/1737379) | metadata signals extractable PD data (IC50) |
| `Guller_1994.pdf` | Guller S et al., Negative regulation of placental fibron…, Annals of the New York Acad… (1994) | pd | 4 | [10.1111/j.1749-6632.1994.tb21741.x](https://doi.org/10.1111/j.1749-6632.1994.tb21741.x) | [7978910](https://www.ncbi.nlm.nih.gov/pubmed/7978910) | metadata signals extractable PD data (EC50) |
| `Li_2006.pdf` | Li R et al., Identification of prostaglandin E2 rece…, Circulation research (2006) | pd | 4 | [10.1161/01.RES.0000207394.39249.fc](https://doi.org/10.1161/01.RES.0000207394.39249.fc) | [16456101](https://www.ncbi.nlm.nih.gov/pubmed/16456101) | metadata signals extractable PD data (EC50) |
| `Mårdh_1984.pdf` | Mårdh S et al., Preparation of cells from pig gastric m…, Acta physiologica Scandinav… (1984) | pd | 4 | [10.1111/j.1748-1716.1984.tb07550.x](https://doi.org/10.1111/j.1748-1716.1984.tb07550.x) | [6524398](https://www.ncbi.nlm.nih.gov/pubmed/6524398) | metadata signals extractable PD data (EC50) |
| `Patel_1998.pdf` | Patel Y et al., Functional characterization of PM6/13,…, Thrombosis and haemostasis (1998) | pd | 4 |  | [9459345](https://www.ncbi.nlm.nih.gov/pubmed/9459345) | metadata signals extractable PD data (EC50) |
| `Raimondi_2000.pdf` | Raimondi L et al., Sedum telephium L. polysaccharide conte…, The Journal of pharmacy and… (2000) | pd | 4 | [10.1211/0022357001774237](https://doi.org/10.1211/0022357001774237) | [10864148](https://www.ncbi.nlm.nih.gov/pubmed/10864148) | metadata signals extractable PD data (EC50) |
| `Ren_2020.pdf` | Ren D et al., Saikosaponin B2 attenuates kidney fibro…, Phytomedicine : internation… (2020) | pd | 4 | [10.1016/j.phymed.2019.153163](https://doi.org/10.1016/j.phymed.2019.153163) | [31901891](https://www.ncbi.nlm.nih.gov/pubmed/31901891) | metadata signals extractable PD data (IC50) |
| `Timmons_1986.pdf` | Timmons S et al., Mechanism of human platelet activation…, Blood (1986) | pd | 4 |  | [3768528](https://www.ncbi.nlm.nih.gov/pubmed/3768528) | metadata signals extractable PD data (IC50) |
| `Towle_1993.pdf` | Towle MJ et al., Inhibition of urokinase by 4-substitute…, Cancer research (1993) | pd | 4 |  | [8495419](https://www.ncbi.nlm.nih.gov/pubmed/8495419) | metadata signals extractable PD data (IC50) |
| `Tsuchida_1997.pdf` | Tsuchida J et al., Classification of 'activation' antibodi…, FEBS letters (1997) | pd | 4 | [10.1016/s0014-5793(97)01206-4](https://doi.org/10.1016/s0014-5793(97)01206-4) | [9369217](https://www.ncbi.nlm.nih.gov/pubmed/9369217) | metadata signals extractable PD data (EC50) |
| `Wertheimer_2013.pdf` | Wertheimer C et al., EGF receptor inhibitor erlotinib as a p…, Graefe's archive for clinic… (2013) | pd | 4 | [10.1007/s00417-013-2257-z](https://doi.org/10.1007/s00417-013-2257-z) | [23329402](https://www.ncbi.nlm.nih.gov/pubmed/23329402) | metadata signals extractable PD data (IC50) |
| `Qiao_2017.pdf` | Qiao Y et al., [High throughput-targeted sequencing pa…, Zhonghua zhong liu za zhi [… (2017) | pgx | 5 | [10.3760/cma.j.issn.0253-3766.2017.08.005](https://doi.org/10.3760/cma.j.issn.0253-3766.2017.08.005) | [28835080](https://www.ncbi.nlm.nih.gov/pubmed/28835080) | metadata signals extractable PGX data (CYP2C19) |

<sub>queue written 2026-12-14 21:46 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abdelkarim_2011 | not_relevant | 0 | 0 | The paper studies the effect of the extracellular matrix environment on breast cancer cell metastasis and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Akassoglou_2002 | irrelevant | 0 | 0 | The paper is a mechanistic study on nerve remyelination where fibronectin is mentioned only as a suppressed protein, not as a subject of pharmacokinetic analysis. |
| popPK | Alfaia-Silva_2026 | irrelevant | 0 | 0 | The paper is a histopathological study of extracellular matrix markers (including fibronectin expression) in lip lesions, not a pharmacokinetic study of fibronectin as a drug. |
| popPK | Almokadem_2012 | irrelevant | 0 | 0 | The paper is a review of volociximab, where fibronectin is mentioned only as a biological ligand/target, not as the subject drug for pharmacokinetic analysis. |
| popPK | Augustin-Voss_1992 | irrelevant | 0 | 0 | The paper is an in-vitro cell migration study where fibronectin is used as a matrix coating, not as a subject drug for pharmacokinetic analysis. |
| popPK | Augustin_2026 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of a TCR-like T cell bispecific antibody (MAGE-A4-TCB), not the drug fibronectin. |
| popPK | Ayat_2019 | irrelevant | 0 | 0 | The study focuses on the efficacy of a gadolinium-based contrast agent for molecular imaging, not the pharmacokinetic parameters of fibronectin itself. |
| popPK | Barnes_1991 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cell migration and does not report any pharmacokinetic parameters for fibronectin. |
| popPK | Bertschinger_2004 | irrelevant | 0 | 0 | The paper describes an in vitro method for directed evolution of proteins using fibronectin domains as a model system, not a pharmacokinetic study. |
| popPK | Bhaskar_2007 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of an anti-integrin antibody (339.1) and its effect on tumor growth, not the pharmacokinetics of fibronectin. |
| PGx | Bhattarai_2024 | not_relevant | 0 | 0 | The paper investigates the role of fibronectin (FN1) as a disease biomarker and therapeutic target in Alzheimer's disease, not as a drug subject to pharmacokinetic or pharmacodynamic analysis. |
| popPK | Bhattarai_2024_2 | irrelevant | 0 | 0 | The paper investigates the genetic association of fibronectin (FN1) variants with Alzheimer's disease risk and pathology, not the pharmacokinetic disposition of fibronectin as a drug. |
| PGx | Bhattarai_2024_2 | not_relevant | 0 | 0 | The paper investigates the genetic association between FN1 variants and Alzheimer's disease risk/pathology, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Borsi_1998 | irrelevant | 0 | 0 | The paper describes the preparation of antibody reagents for detecting fibronectin, not the pharmacokinetics of fibronectin itself. |
| popPK | Brooks_2026 | irrelevant | 0 | 0 | The paper describes an in vitro liver-on-a-chip model and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Brown_1988 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cell adhesion kinetics, not a pharmacokinetic study of fibronectin disposition. |
| PGx | Brown_2018 | not_relevant | 0 | 0 | The paper investigates the effect of scaffold materials (collagen vs fibronectin) on hepatocyte function, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Bruijnen_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and biodistribution of the antibody fragment F8-IL10, using fibronectin only as a binding target, not as the subject drug. |
| popPK | Cai_2026 | irrelevant | 0 | 0 | The paper is a review of UPP1 in cancer metabolism and mentions fibronectin only as a matrix protein affected by UPP1 activity in a metastasis model, not as a subject drug for pharmacokinetic analysis. |
| PGx | Cambier_1988 | not_relevant | 0 | 0 | The paper studies a protein engineering variant of t-PA, not a human genetic variant affecting the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Campbell_1994 | irrelevant | 0 | 0 | The study investigates the mechanism of bacterial binding to macrophages where fibronectin is used as an inhibitory agent, not as the subject of pharmacokinetic analysis. |
| PGx | Cao_2022 | not_relevant | 0 | 0 | The paper investigates the role of a metabolite (1-methoxypyrene) in fibrosis pathogenesis via AhR signaling and does not report any pharmacogenomic effects on the PK or PD of fibronectin. |
| popPK | Cao_2023 | irrelevant | 0 | 0 | The study investigates the renoprotective mechanism of glycyrrhizic acid, and fibronectin is only mentioned as a fibrosis-related protein marker, not as a subject drug for pharmacokinetic analysis. |
| popPK | Chai_2018 | irrelevant | 0 | 0 | The study focuses on AAV9 gene therapy and the effect of serum proteins (including fibronectin) on viral transduction, not on the pharmacokinetic parameters of fibronectin itself. |
| popPK | Chen_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of STAT1 modification in lung cancer cells, where fibronectin is only measured as a protein marker via western blotting, not as a subject drug for pharmacokinetic analysis. |
| popPK | Chen_2020 | irrelevant | 0 | 0 | The paper is a microbiology study on bacterial adhesion to fibronectin, not a pharmacokinetic study of fibronectin as a drug. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study focuses on the therapeutic effects of ARC-18 in Duchenne Muscular Dystrophy, where fibronectin is only mentioned as a fibrosis marker whose expression is downregulated, not as a subject drug for pharmacokinetic analysis. |
| popPK | Chuluyan_2026 | irrelevant | 0 | 0 | The paper is a review of pancreatic ductal adenocarcinoma (PDAC) biology and therapeutic stratification, containing no pharmacokinetic data for fibronectin. |
| popPK | Clarion_2014 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of C-glycoside mimetics on glioma cells, where fibronectin is used as a substrate/coating for cell migration assays, not as the subject drug for pharmacokinetic analysis. |
| popPK | Cohler_1985 | irrelevant | 2 | 2 | The study measures plasma and lymph fibronectin concentrations in a lung injury model but does not report pharmacokinetic parameters (CL, V, ka, t1/2) or a compartmental model for fibronectin disposition. |
| PGx | Collen_1988 | not_relevant | 0 | 0 | The paper studies engineered protein variants of t-PA, not human genetic variants affecting the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Crouch_1990 | irrelevant | 0 | 0 | The paper is a review of the pathobiology of pulmonary fibrosis and does not report any pharmacokinetic parameters for fibronectin. |
| popPK | Cruz_1994 | irrelevant | 0 | 0 | The study investigates bacterial translocation mechanisms using fibronectin as a receptor inhibitor, not the pharmacokinetics of fibronectin. |
| popPK | Cui_2026 | irrelevant | 0 | 0 | The paper investigates gene expression (SERINC1, TDO2) in diabetic kidney disease and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Czekay_2003 | irrelevant | 0 | 0 | The paper describes a mechanistic cell biology study regarding PAI-1 and cell detachment from extracellular matrices, not a pharmacokinetic study of fibronectin. |
| PGx | Das_2021 | not_relevant | 0 | 0 | The paper describes an in vitro tissue engineering model for alcoholic liver disease and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Dekkers_2007 | irrelevant | 0 | 0 | The study investigates the mechanistic effects of fibronectin on airway smooth muscle contractility and proliferation in vitro, not its pharmacokinetic disposition. |
| popPK | Del_2018 | irrelevant | 0 | 0 | The paper is a neuroregeneration study using fibronectin as an extracellular matrix component to guide axon growth, not a pharmacokinetic study of fibronectin as a drug. |
| PGx | Dendooven_2011 | not_relevant | 0 | 0 | The paper investigates the role of BMP-6 in renal fibrosis and reports increased fibronectin expression in BMP-6 null mice, but it does not report a pharmacogenomic effect on the PK or PD of a specific drug. |
| popPK | Desai_2026 | irrelevant | 0 | 0 | The paper is a study on cancer resistance mechanisms in lung cancer models and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Deshmukh_2027 | irrelevant | 0 | 0 | The paper is a review of electrospun nanofibers for biomedical applications and does not contain pharmacokinetic data for fibronectin. |
| PGx | Di_2023 | not_relevant | 0 | 0 | The paper describes a novel antibody-fusion protein targeting fibronectin but does not report any pharmacogenomic effects (gene variants) on its PK or PD parameters. |
| popPK | Di_2025 | irrelevant | 0 | 0 | The paper is a perspective on TDP-43 in Alzheimer's disease and mentions fibronectin only as a protein affected by TDP-43 loss, not as a subject drug for pharmacokinetic analysis. |
| popPK | Dihazi_2008 | irrelevant | 0 | 0 | The study investigates protein adsorption during LDL-apheresis and identifies fibronectin as a protein lost from the column, but it does not report pharmacokinetic parameters (CL, V, t1/2) for fibronectin as a dosed drug. |
| popPK | Dobaczewski_2012 | irrelevant | 0 | 0 | The paper is a review of the role of fibronectin in cardiac fibroblast biology and does not report any pharmacokinetic parameters for fibronectin. |
| PGx | Donato_2008 | not_relevant | 0 | 0 | The paper describes a quality control assay for hepatocyte preparations and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Douglas_1986 | irrelevant | 0 | 0 | The paper is a review of phagocytic defects and mentions fibronectin only as a ligand for cell surface receptors, containing no pharmacokinetic data. |
| popPK | Driscoll_1991 | irrelevant | 0 | 0 | The study investigates pulmonary toxicity and macrophage release of fibronectin as a biomarker in rats, not the pharmacokinetic disposition of fibronectin as a drug. |
| PGx | Edwards_1995 | not_relevant | 0 | 0 | The paper describes antibody generation against CYP450 enzymes and mentions fibronectin only as a negative control for antibody specificity, reporting no pharmacogenomic effects on PK/PD parameters. |
| popPK | Fairweather_2009 | irrelevant | 0 | 0 | The paper is a review of macrophage biology and mentions fibronectin only as a profibrotic factor, containing no pharmacokinetic data. |
| popPK | Fedorova_2019 | irrelevant | 0 | 0 | The study investigates the mechanism of vascular fibrosis in rats and measures fibronectin as a fibrosis marker, not as a subject drug for pharmacokinetic analysis. |
| popPK | Feria_2003 | irrelevant | 0 | 0 | The study measures fibronectin mRNA expression levels as a biomarker of renal injury, not the pharmacokinetic disposition parameters (CL, V, t1/2) of fibronectin as a drug. |
| popPK | Filippatos_1997 | irrelevant | 0 | 0 | The study investigates fluid flux across alveolar epithelial cells where fibronectin is used only as a coating agent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Flach_2011 | irrelevant | 0 | 0 | The paper is a mechanistic study on tumor-stromal interactions and fibronectin's role in melanoma growth, not a pharmacokinetic study of fibronectin as a drug. |
| PGx | Frame_2017 | not_relevant | 0 | 0 | The paper studies the vasoactive effects of fibronectin-derived peptides in a hamster model and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Gabr_2021 | not_relevant | 0 | 0 | The paper investigates fibronectin as a biomarker for liver fibrosis and malnutrition in Hepatitis C patients, not as a drug subject to pharmacogenomic analysis. |
| popPK | Galletti_2014 | irrelevant | 0 | 0 | The paper describes the synthesis and biological activity of integrin-targeting molecules, using fibronectin only as a substrate for cell adhesion assays, not as a subject drug for pharmacokinetic analysis. |
| popPK | Gapizov_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of an engineered protein fusion (JCL-ABD) based on a fibronectin domain, not the pharmacokinetics of fibronectin itself as a drug. |
| popPK | García_1998 | irrelevant | 0 | 0 | The study uses fibronectin as a histological marker for diabetic nephropathy in rats, not as a subject drug for pharmacokinetic analysis. |
| popPK | Gerwin_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of LNA043, not fibronectin, which is only mentioned as a receptor ligand. |
| popPK | Gong_2004 | irrelevant | 0 | 0 | The study focuses on the anti-angiogenic properties of erianin, and fibronectin is only mentioned as a substrate for cell adhesion assays, not as the subject drug for pharmacokinetic analysis. |
| popPK | Gong_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of doxorubicin and vinorelbine encapsulated in micelles, using fibronectin only as a targeting ligand, not as the subject drug. |
| popPK | Graninger_1986 | irrelevant | 0 | 0 | The study measures plasma concentrations of fibronectin as a biomarker of thyroid status, not pharmacokinetic disposition parameters (CL, V, t1/2) following dosing. |
| popPK | Greenlee_2026 | irrelevant | 0 | 0 | The paper describes a single-domain antibody targeting amyloid-beta in Alzheimer's disease and contains no pharmacokinetic data for fibronectin. |
| popPK | Grither_2018 | irrelevant | 0 | 0 | The paper is a mechanistic study on ovarian cancer metastasis where fibronectin is mentioned only as a substrate for matrix remodeling, not as a subject drug for pharmacokinetic analysis. |
| popPK | Grossmann_2007 | irrelevant | 0 | 0 | The paper investigates the mechanism of aldosterone-induced EGFR expression and fibronectin production, not the pharmacokinetics of fibronectin. |
| popPK | Guller_1993 | irrelevant | 0 | 0 | The study investigates the regulation of fibronectin expression in placental cells (in vitro) and does not report pharmacokinetic parameters such as clearance or volume. |
| popPK | Guller_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of fibronectin gene expression regulation in placental cells, not a pharmacokinetic study of fibronectin as a drug. |
| PGx | Haagdorens_2019 | not_relevant | 0 | 0 | The paper investigates cell culture substrates and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Hall_2019 | irrelevant | 0 | 0 | The paper is an in-vitro study on cell adhesion to electrospun polymer scaffolds, where fibronectin is mentioned only as a mechanism for cell attachment, not as a subject drug for pharmacokinetic analysis. |
| popPK | Hallahan_2001 | irrelevant | 0 | 0 | The paper discusses radiation-mediated drug delivery and mentions fibronectin only as a ligand for integrin receptors, not as a subject drug for pharmacokinetic analysis. |
| popPK | Hamzeh-Cognasse_2015 | irrelevant | 0 | 0 | The paper is a review on platelet-bacteria interactions where fibronectin is mentioned only as a binding ligand, not as a subject of pharmacokinetic analysis. |
| popPK | Hart_2010 | irrelevant | 0 | 0 | The paper studies chemerin-induced macrophage adhesion to fibronectin as a substrate, not the pharmacokinetics of fibronectin as a drug. |
| popPK | Harvey_2017 | irrelevant | 0 | 0 | The paper is a mechanistic study on vascular dysfunction in hypertensive rats where fibronectin is measured as a marker of fibrosis, not as a subject drug for pharmacokinetic analysis. |
| popPK | Hayes_1999 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on GM-CSF signaling in neutrophils, where fibronectin is only mentioned as a coating agent, and no pharmacokinetic parameters are reported. |
| PGx | He_2020 | not_relevant | 0 | 0 | The paper describes the creation of a liver organoid model and mentions fibronectin as a structural component of the extracellular matrix, but it does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Heinzelman_2015 | irrelevant | 0 | 0 | The paper describes in vitro engineering and binding affinity characterization of fibronectin domains, not in vivo pharmacokinetic disposition parameters. |
| popPK | Herriott_2026 | irrelevant | 0 | 0 | The paper is a systematic review of QSP models for anti-amyloid Alzheimer's treatments and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Honoré_2012 | irrelevant | 0 | 0 | The study investigates the protective effects of yacon leaves on diabetic nephropathy in rats, using fibronectin only as a molecular marker of kidney damage, not as a subject drug for pharmacokinetic analysis. |
| PGx | Hooper_2022 | not_relevant | 0 | 0 | The paper describes the pharmacology of an antibody-drug conjugate targeting fibronectin but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Hoosein_1988 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of antiproliferative effects where fibronectin is only mentioned as a cellular protein whose levels were induced, not as a drug subject to pharmacokinetic analysis. |
| popPK | Hoosein_1988_2 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of fibronectin expression in cell lines, not a pharmacokinetic study of fibronectin as a drug. |
| popPK | Hoover-Plow_1998 | irrelevant | 0 | 0 | The study investigates the binding of lipoprotein(a) to fibronectin in an in-vitro model, not the pharmacokinetics of fibronectin itself. |
| popPK | Hu_2022 | irrelevant | 0 | 0 | The study focuses on cyclosporin A-induced nephropathy and the role of the (pro)renin receptor, with fibronectin mentioned only as a marker of fibrotic response in cell culture, not as a subject drug for PK analysis. |
| popPK | Huang_2021 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of triptolide on NAFLD, and fibronectin is only mentioned as a marker of fibrosis, not as the subject of a pharmacokinetic analysis. |
| popPK | Hui_2015 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro analysis of osteopontin binding to integrins, using fibronectin only as a comparator ligand, and contains no pharmacokinetic parameters. |
| PGx | Hur_2022 | not_relevant | 0 | 0 | The paper studies a genetic mutation in the Fga gene affecting fibrinogen levels and hemostasis, not the pharmacokinetics or pharmacodynamics of the drug fibronectin. |
| popPK | Jacobs_1987 | irrelevant | 0 | 0 | The study measures plasma fibronectin levels as a marker of nutritional status, not as a pharmacokinetic parameter (clearance, volume, half-life) for fibronectin as a dosed drug. |
| popPK | Jadhav_2009 | irrelevant | 0 | 0 | The paper studies the effect of hemin on kidney injury in rats, where fibronectin is mentioned only as a biomarker of histopathological lesions, not as a subject drug for pharmacokinetic analysis. |
| popPK | Jeske_2009 | irrelevant | 0 | 0 | The study investigates the mechanistic role of fibronectin in TRPV1 receptor translocation in sensory neurons, not its pharmacokinetic disposition. |
| popPK | Johannessen_1990 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of t-PA analogues, not fibronectin, which is only mentioned as a consensus sequence used for substitution in one analogue. |
| popPK | Jonckx_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and tissue effects of ocriplasmin, mentioning fibronectin only as a histological marker for extracellular matrix, not as a subject drug for PK analysis. |
| popPK | Jullienne_2014 | irrelevant | 0 | 0 | The study investigates fibronectin as a structural basement membrane protein in a traumatic brain injury model, not as a drug subject to pharmacokinetic analysis. |
| popPK | Kalugin_2026 | irrelevant | 0 | 0 | The paper describes a method for tracking neuromodulators in mice and does not involve fibronectin pharmacokinetics. |
| PGx | Karaosmanoğlu_2018 | not_relevant | 0 | 0 | The paper investigates biomarkers for EMT in cancer cells and does not report pharmacogenomic effects on the PK or PD of fibronectin as a drug. |
| PGx | Keable_2020 | not_relevant | 0 | 0 | The paper investigates the effect of ApoE genotype on astrocyte biology and fibronectin secretion in the context of Alzheimer's disease, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Kelley_1992 | irrelevant | 0 | 0 | The paper is an in-vitro cell biology study on cytokine modulation of cell proliferation, not a pharmacokinetic study of fibronectin. |
| popPK | Kempuraj_2022 | irrelevant | 0 | 0 | The paper is a review of autophagy and extracellular matrix in corneal wound healing, with no pharmacokinetic data for fibronectin. |
| popPK | Khan_2003 | irrelevant | 0 | 0 | The study investigates the therapeutic effect of an anti-VLA-4 antibody on glomerulonephritis in rats, where fibronectin is mentioned only as a ligand for the integrin, not as the subject drug for pharmacokinetic analysis. |
| popPK | Kim_2023 | irrelevant | 0 | 0 | The paper studies the mechanism of irisin (a fibronectin type-III domain-containing protein) in Alzheimer's disease, not the pharmacokinetics of fibronectin. |
| popPK | Konig_2025 | irrelevant | 0 | 0 | The paper studies the delivery of antisense oligonucleotides (MAPT-ASO) across a blood-brain barrier model and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Kosaka_2008 | irrelevant | 0 | 0 | The study investigates the effect of an NF-kB inhibitor on glomerulonephritis in rats, using fibronectin only as an immunohistochemical marker for mesangial matrix deposition, not as a subject drug for pharmacokinetic analysis. |
| popPK | Koschinsky_1997 | irrelevant | 0 | 0 | Fibronectin is used as a labeled probe for detecting AGE crosslinking, not as the subject drug for pharmacokinetic analysis. |
| PGx | Kramerov_2015 | not_relevant | 0 | 0 | The paper studies the effect of diabetes on limbal epithelial cell markers and wound healing, not the pharmacogenomic effect of a gene variant on the PK/PD of fibronectin. |
| popPK | Kucukbagriacik_2026 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of coffee-derived exosome-like nanoparticles in an Alzheimer's disease rat model and does not report pharmacokinetic parameters for fibronectin. |
| PGx | Kumar_2018 | not_relevant | 0 | 0 | The paper investigates the regenerative potential of corneal stem cells and their secretome's effect on fibronectin expression, but it does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The paper is a proteomics study of tau protein in neurodegenerative diseases and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Kumawat_2013 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on WNT-5A signaling and extracellular matrix production, not a pharmacokinetic study of fibronectin. |
| popPK | Kuželová_2014 | irrelevant | 0 | 0 | The study investigates the effects of the PAK inhibitor IPA-3 on cell adhesion to fibronectin, where fibronectin is used as a substrate/coating rather than the subject drug for pharmacokinetic analysis. |
| popPK | La_1990 | irrelevant | 2 | 0 | The study measures plasma fibronectin concentrations over time in burned rats to assess binding to collagenous debris, but does not report quantitative pharmacokinetic parameters (CL, V, t1/2) or a compartmental model for fibronectin disposition. |
| PGx | Laing_2026 | not_relevant | 0 | 0 | The paper investigates the effect of the APOE4 genotype on blood-brain barrier integrity and vascular morphology, not the pharmacokinetics or pharmacodynamics of the protein fibronectin. |
| PGx | Langer-Safer_1991 | not_relevant | 0 | 0 | The paper describes a protein engineering study of a t-PA chimera, not a pharmacogenomic study of fibronectin. |
| PGx | Larsen_1988 | not_relevant | 0 | 0 | The paper studies t-PA variants and their fibrinolytic activity, not the pharmacokinetics or pharmacodynamics of the drug fibronectin. |
| PGx | Larsen_1989 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of tissue-type plasminogen activator (t-PA) variants, not the drug fibronectin. |
| PGx | Li_1989 | not_relevant | 0 | 0 | The paper studies cell growth and signaling pathways in transformed cells, not the pharmacokinetics or pharmacodynamics of fibronectin as a drug. |
| popPK | Li_2006 | irrelevant | 0 | 0 | The paper investigates the receptor mechanism of OxPAPC and fibronectin deposition in atherosclerosis, not the pharmacokinetics of fibronectin. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for immunoglobulin G (IgG), not fibronectin. |
| PGx | Lima-Filho_2023 | not_relevant | 0 | 0 | The paper investigates the association between a genetic variant and brain glucose metabolism/amyloid deposition, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Lin_2023 | not_relevant | 0 | 0 | The paper analyzes the genomics of a bacterial pathogen (Lactococcus garvieae) and its virulence factors, not the pharmacogenomics of a drug's PK/PD parameters in a host. |
| PGx | Lockwood_1990 | not_relevant | 0 | 0 | The paper studies fibronectin as a biomarker for preeclampsia, not as a drug, and does not report pharmacogenomic effects on its PK/PD. |
| popPK | Loose_1981 | irrelevant | 0 | 0 | The paper is an immunotoxicology study in mice where fibronectin is mentioned only as a serum protein whose levels decreased, with no pharmacokinetic parameters (CL, V, t1/2) reported for fibronectin. |
| popPK | Lum_1991 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of endothelial permeability where fibronectin is used as a test protein to modulate albumin flux, not as the subject drug for pharmacokinetic parameter estimation. |
| PGx | Luo_2013 | not_relevant | 0 | 0 | The paper discusses fibronectin as a biomarker for epithelial-mesenchymal transition in nasopharyngeal carcinoma, not as a drug subject to pharmacogenomic analysis of PK/PD parameters. |
| PGx | Ma_2014 | not_relevant | 0 | 0 | The paper describes the histological and immunohistochemical phenotype of corneal epithelium in sclerocornea, not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Manetti_2010 | not_relevant | 0 | 0 | The paper studies bacterial gene expression and biofilm formation in response to environmental pH, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Manjunath_1995 | irrelevant | 0 | 0 | The paper studies CD43 knockout mice and T-cell adhesion, using fibronectin only as a ligand for binding assays, not as a drug for pharmacokinetic analysis. |
| PGx | Mathó_2022 | not_relevant | 0 | 0 | The paper investigates the pathogenicity of VHL gene variants on fibronectin deposition in a disease context, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | McColl_2009 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on phagocytosis where fibronectin is only mentioned as a potential opsonin that was ruled out, with no pharmacokinetic data. |
| popPK | McCutcheon_1998 | irrelevant | 0 | 0 | The paper investigates the mechanistic role of fibronectin in macrophage phagocytosis and does not report any pharmacokinetic parameters for fibronectin. |
| popPK | Mengoni_2011 | irrelevant | 0 | 0 | The study focuses on the anti-inflammatory effects of Rosmarinus officinalis compounds, mentioning fibronectin only as a gene expression marker, not as a subject drug for PK analysis. |
| popPK | Mitchell_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacology of BMS-962476 (a PCSK9 inhibitor), and fibronectin is only mentioned as the structural scaffold source for the drug, not as the subject drug for PK analysis. |
| PGx | Miyazaki_2007 | not_relevant | 0 | 0 | The paper describes stem cell differentiation and transplantation for liver failure, with no mention of gene variants affecting the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Mohammadgholi_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a radiolabeled aptamer (99mTc-HYNIC-APTEDB) targeting fibronectin, not the pharmacokinetics of fibronectin itself. |
| popPK | Molina_2025 | irrelevant | 0 | 0 | The paper is an antimicrobial study on ENOblock against bacteria and does not report pharmacokinetic parameters for fibronectin. |
| PGx | Monckton_2021 | not_relevant | 0 | 0 | The paper investigates the effect of extracellular matrix composition and stiffness on hepatocyte function, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of fibronectin. |
| PGx | Monckton_2022 | not_relevant | 0 | 0 | The paper investigates the effect of extracellular matrix composition on iPSC-derived hepatocyte function, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of fibronectin. |
| PGx | Montaner_2006 | not_relevant | 0 | 0 | The paper discusses fibronectin as a stroke biomarker and mentions genetic background in general terms, but does not report a specific pharmacogenomic effect on the PK or PD of fibronectin. |
| popPK | Muddather_2026 | irrelevant | 0 | 0 | The paper is a review of DPP4 inhibitors in female cancers and does not contain any pharmacokinetic data for fibronectin. |
| PGx | Mulim_2024 | not_relevant | 0 | 0 | The paper studies genetic associations with walking ability in turkeys and mentions fibronectin binding as a gene ontology term, but it does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Mårdh_1984 | irrelevant | 0 | 0 | The study is an in-vitro cell isolation and culture method paper where fibronectin is used only as a substrate for cell adhesion, not as a subject drug for pharmacokinetic analysis. |
| popPK | Narla_2001 | irrelevant | 0 | 0 | The study is an in-vitro investigation of a vanadium compound's anticancer activity, where fibronectin is only mentioned as a substrate for cell adhesion assays, not as the subject drug for pharmacokinetic analysis. |
| popPK | Nathan_1987 | irrelevant | 0 | 0 | The study investigates the respiratory burst of PMNs on fibronectin-coated surfaces, not the pharmacokinetics of fibronectin. |
| popPK | Ndisang_2015 | irrelevant | 0 | 0 | The study investigates the effect of heme-arginate on renal fibrosis markers (including fibronectin levels) in rats, but does not report pharmacokinetic parameters (CL, V, t1/2) for fibronectin as a drug. |
| popPK | Nelson_2026 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of IL-10 on SO2-induced lung injury in mice, using fibronectin only as a biomarker for tissue repair/injury via ELISA, not as a subject drug for pharmacokinetic analysis. |
| popPK | Oba_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on diabetic kidney disease in mice where fibronectin is a biomarker of fibrosis, not a drug subject to pharmacokinetic analysis. |
| popPK | Obr_2014 | irrelevant | 0 | 0 | The paper studies cell adhesion to fibronectin (an extracellular matrix protein) and the effects of kinase inhibitors, not the pharmacokinetics of fibronectin as a drug. |
| popPK | Okada_2004 | irrelevant | 0 | 0 | The study investigates liver regeneration and fibronectin levels as a biomarker of tissue injury, not the pharmacokinetic disposition parameters (CL, V, t1/2) of fibronectin as a drug. |
| popPK | Orloff_1996 | irrelevant | 0 | 0 | The study investigates the cellular signaling effects of PTHrP on fibronectin secretion in vitro, not the pharmacokinetics of fibronectin. |
| PGx | Pan_2017 | not_relevant | 0 | 0 | The paper analyzes genetic variability of a parasite antigen (EG95) for vaccine design, not the pharmacogenomics of a drug's PK/PD. |
| popPK | Parihar_2025 | irrelevant | 0 | 0 | The paper is a review on extracellular vesicles in cancer and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Park_2016 | irrelevant | 0 | 0 | The study focuses on the mechanism of cyclosporine nephrotoxicity and fibronectin is only mentioned as a marker of fibrosis in cultured cells, not as a subject drug for PK analysis. |
| popPK | Park_2026 | irrelevant | 0 | 0 | The paper focuses on CRIP2 as a regulator of pulmonary fibrosis and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Patel_1998 | irrelevant | 0 | 0 | The paper characterizes a monoclonal antibody's effect on platelet aggregation and ligand binding, with no pharmacokinetic parameters for fibronectin. |
| popPK | Peerschke_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of fibrinogen distribution on platelets, not a pharmacokinetic study of fibronectin. |
| popPK | Petrovskaya_2012 | irrelevant | 0 | 0 | The paper describes the construction of TNF-binding proteins using a fibronectin domain scaffold and evaluates their binding/neutralizing activity in vitro, containing no pharmacokinetic data. |
| popPK | Pottratz_1990 | irrelevant | 0 | 0 | The study investigates the mechanism of Pneumocystis carinii attachment to macrophages using fibronectin as a receptor/ligand, not the pharmacokinetics of fibronectin as a drug. |
| PGx | Prescott_2015 | not_relevant | 0 | 0 | The paper discusses stem cell isolation from giant pandas and mentions fibronectin only as a cell marker, not as a drug subject to pharmacogenomic analysis. |
| popPK | Probst_2018 | irrelevant | 0 | 0 | The paper is a study on bone marrow microenvironment and myeloid cell function in mice, where fibronectin is mentioned only as a component of the extracellular matrix, not as a subject drug for pharmacokinetic analysis. |
| PGx | Qiao_2017 | not_relevant | 0 | 0 | The paper investigates genetic associations with radiosensitivity in esophageal cancer and mentions fibronectin 1 (FN1) as a mutated gene, but it does not report any pharmacokinetic or pharmacodynamic parameters of fibronectin or any drug. |
| popPK | Raimondi_2000 | irrelevant | 0 | 0 | The study investigates the effect of Sedum telephium polysaccharides on cell adhesion to fibronectin in vitro, not the pharmacokinetics of fibronectin. |
| popPK | Ramakrishnan_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and mechanism of action of an anti-integrin antibody, not the pharmacokinetics of fibronectin. |
| popPK | Ramakrishnan_2019 | irrelevant | 0 | 0 | The paper describes the engineering of a fibronectin type 3 (FN3) domain-based binder for PD-L1 imaging, not the pharmacokinetics of the protein fibronectin itself. |
| popPK | Ramaswamy_2019 | irrelevant | 0 | 0 | The paper is a review on tissue engineering and matricellular proteins, containing no pharmacokinetic data or quantitative disposition parameters for fibronectin. |
| popPK | Rani_2026 | irrelevant | 0 | 0 | The paper is a review of quercetin in burn wound healing and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Raufi_2026 | irrelevant | 0 | 0 | The paper is a clinical trial for pancreatic cancer and mentions fibronectin only as a biological adhesion molecule in the context of T-cell exclusion, not as a drug subject to pharmacokinetic analysis. |
| popPK | Rega_2026 | irrelevant | 0 | 0 | The paper investigates the therapeutic effects of integrin inhibitors on thoracic aortic aneurysms and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Ren_2019 | irrelevant | 0 | 0 | The study investigates the effect of sitagliptin on Wnt/β-catenin signaling and fibrosis markers (including fibronectin expression) in diabetic nephropathy, but does not report pharmacokinetic parameters for fibronectin. |
| PGx | Ren_2021 | not_relevant | 0 | 0 | The paper investigates the pharmacological effects of fisetin on hyperuricemic nephropathy and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Reno_2016 | irrelevant | 0 | 0 | The study focuses on the anti-tumor effects of MRx102, and fibronectin is only used as a coating material for in vitro migration assays, not as the subject drug for PK analysis. |
| popPK | Rezek_2026 | irrelevant | 0 | 0 | The paper describes an in-vitro antisense oligonucleotide therapy for Doyne honeycomb retinal dystrophy and does not report pharmacokinetic parameters for fibronectin. |
| PGx | Rezgui_2009 | not_relevant | 0 | 0 | The paper investigates the IGF2R gene and its interaction with IGF2, not the pharmacokinetics or pharmacodynamics of the drug fibronectin. |
| popPK | Rieu_2000 | irrelevant | 0 | 0 | The paper describes the binding of exosomes to fibronectin in an in vitro mechanistic study and does not report any pharmacokinetic parameters for fibronectin. |
| popPK | Rizk_1993 | irrelevant | 0 | 0 | The study measures fibronectin flux and concentration in lung lymph during an infection model, not pharmacokinetic disposition parameters (CL, V, t1/2) for fibronectin as a dosed drug. |
| popPK | Rozalska_1993 | irrelevant | 0 | 0 | The study investigates the immunological opsonic activity of antibodies against bacterial fibronectin-binding proteins, not the pharmacokinetics of fibronectin as a drug. |
| popPK | Sachan_2024 | irrelevant | 0 | 0 | The study evaluates fibronectin as a diagnostic biomarker for preeclampsia and does not report pharmacokinetic parameters such as clearance or volume of distribution. |
| PGx | Saheli_2018 | not_relevant | 0 | 0 | The paper describes a tissue engineering study using liver-derived ECM hydrogels and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Salesa_2021 | irrelevant | 0 | 0 | The paper is an in-vitro study on nanomaterial cytotoxicity and gene expression, not a pharmacokinetic study of fibronectin. |
| PGx | Schlötzer-Schrehardt_2007 | not_relevant | 0 | 0 | The paper characterizes extracellular matrix components in the limbal stem cell niche and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Schuderer_2026 | irrelevant | 0 | 0 | The paper studies radiopharmaceuticals for glioblastoma and mentions fibronectin only as a coating for in vitro cell culture, not as the subject drug for PK analysis. |
| PGx | Shen_2014 | not_relevant | 0 | 0 | The paper discusses fibronectin expression as a marker of EMT in docetaxel resistance, but does not report a pharmacogenomic effect (gene variant) on the PK or PD of fibronectin itself. |
| popPK | Shi_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of pirfenidone derivatives (specifically YZQ17), not fibronectin, which is only mentioned as a fibrotic marker whose expression is inhibited. |
| popPK | Singh_2022 | irrelevant | 0 | 0 | The study investigates the mechanism of diesel exhaust-induced pulmonary fibrosis in mice, using fibronectin as a biomarker of tissue remodeling rather than as a subject drug for pharmacokinetic analysis. |
| PGx | Skerra_2007 | not_relevant | 0 | 0 | The paper reviews protein scaffolds for molecular recognition and does not report pharmacogenomic effects on the PK or PD of fibronectin. |
| popPK | Soetikno_2013 | irrelevant | 0 | 0 | The study investigates the effect of curcumin on renal fibrosis in rats, where fibronectin is mentioned only as a marker of fibrosis accumulation, not as a subject drug for pharmacokinetic analysis. |
| popPK | Soler_2009 | irrelevant | 0 | 0 | The paper describes the binding specificity of vedolizumab to fibronectin as a ligand, not the pharmacokinetics of fibronectin as a drug. |
| popPK | Starodubtseva_2023 | irrelevant | 0 | 0 | The study is a proteomic analysis of protein abundance in plasma, not a pharmacokinetic study of fibronectin as a drug. |
| popPK | Sterenczak_2023 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on the antifibrotic effects of kitasamycin, where fibronectin is measured as a protein marker of fibrosis, not as a drug subject to pharmacokinetic analysis. |
| PGx | Stoffels_2013 | not_relevant | 0 | 0 | The paper discusses fibronectin as an extracellular matrix protein in tissue regeneration and disease, not as a drug subject to pharmacogenomic analysis of PK/PD parameters. |
| PGx | Sullivan_2010 | not_relevant | 0 | 0 | The paper describes the generation of hepatic endoderm from iPSCs and mentions fibronectin secretion as a marker of function, but it does not report a pharmacogenomic effect on the PK or PD of fibronectin. |
| popPK | Swanson_2022 | irrelevant | 0 | 0 | The paper studies kidney fibrosis in mice where fibronectin is a biomarker of tissue damage, not a drug subject to pharmacokinetic analysis. |
| popPK | Takahashi_1995 | irrelevant | 0 | 0 | The study measures urinary excretion of fibronectin as a biomarker for diabetic nephropathy, not pharmacokinetic disposition parameters (CL, V, t1/2) following dosing. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements in breast cancer and does not contain pharmacokinetic data for fibronectin. |
| popPK | Tang_2021 | irrelevant | 0 | 0 | The paper is a review of Chinese medicines for diabetic nephropathy and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Tarli_1999 | irrelevant | 0 | 0 | The study investigates the biodistribution of an antibody targeting fibronectin, not the pharmacokinetics of fibronectin itself. |
| PGx | Teplitsky_2023 | not_relevant | 0 | 0 | The study compares the pharmacodynamic effects of two drugs (SB-431542 and Mitomycin C) on fibroblasts but does not investigate the influence of any gene variant or genotype on these parameters. |
| PGx | Teramura_2008 | not_relevant | 0 | 0 | The paper describes the isolation of stem cells and uses fibronectin as a culture supplement, but does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Thompson_1992 | irrelevant | 0 | 0 | The study investigates phagocytic function and fibronectin levels as a modulator, not the pharmacokinetic disposition parameters (CL, V, t1/2) of fibronectin itself. |
| popPK | Torre_1994 | irrelevant | 0 | 0 | The study investigates the binding interaction between fibronectin and HIV proteins, not the pharmacokinetic disposition of fibronectin. |
| PGx | Toschi_1992 | not_relevant | 0 | 0 | The paper studies the structural and functional properties of the endogenous protein fibronectin in a disease state, not the pharmacokinetics or pharmacodynamics of a drug administered to patients. |
| popPK | Trelford_2024 | irrelevant | 0 | 0 | The paper is a mechanistic study on ovarian cancer cell invasion where fibronectin is used as a coating/extracellular matrix component, not as a drug subject to pharmacokinetic analysis. |
| popPK | Tsuchida_1997 | irrelevant | 0 | 0 | The study investigates cell adhesion mechanisms and antibody binding to integrins, not the pharmacokinetics of fibronectin. |
| popPK | Vaheri_1980 | irrelevant | 0 | 0 | The paper is a review of fibronectin's biological functions and does not report any quantitative pharmacokinetic parameters. |
| PGx | Vaughn_2022 | not_relevant | 0 | 0 | The paper investigates genetic associations with feed efficiency in cattle and mentions fibronectin (FN1) only as a candidate gene for breed effects, not as a drug subject to pharmacokinetic or pharmacodynamic analysis. |
| popPK | Vernon-Wilson_2007 | irrelevant | 0 | 0 | The paper describes a mechanistic study of CD31 signaling and phagocytosis where fibronectin is used only as a coating for beads, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wang_2014 | irrelevant | 0 | 0 | The paper is a mechanistic study on diabetic nephropathy where fibronectin is mentioned only as a histological marker of renal structure, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for pertuzumab and trastuzumab, not fibronectin. |
| popPK | Watts_2012 | irrelevant | 0 | 0 | The study is a proteomic analysis of microparticles in a rat model of pulmonary embolism, not a pharmacokinetic study of fibronectin. |
| PGx | Wu_1990 | not_relevant | 0 | 0 | The paper studies engineered protein variants of t-PA, not human genetic polymorphisms affecting the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Wu_2001 | irrelevant | 0 | 0 | The study investigates the effect of endothelins on corneal endothelial cells and mentions fibronectin only as a protein whose synthesis is increased, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wu_2004 | irrelevant | 0 | 0 | The study is a mechanistic/toxicology investigation of fibronectin's protective effect on liver failure in mice, reporting no pharmacokinetic parameters (CL, V, t1/2, etc.). |
| PGx | Wu_2015 | not_relevant | 0 | 0 | The paper investigates the molecular mechanisms of rosmarinic acid in leukemia cells and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of fibronectin. |
| popPK | Xing_2026 | irrelevant | 0 | 0 | The paper describes a deep-learning platform for drug discovery and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Xiong_2026 | irrelevant | 0 | 0 | The paper is a narrative review on DNA nanostructures in cancer immunotherapy and does not report pharmacokinetic parameters for fibronectin. |
| popPK | Xu_2016 | irrelevant | 0 | 0 | The paper is a review on platelets and hemostasis that mentions fibronectin only as a plasma protein involved in the "protein wave" of hemostasis, without reporting any pharmacokinetic parameters. |
| popPK | Xue_2016 | irrelevant | 0 | 0 | The study investigates the effect of resveratrol on renal fibrosis markers (including fibronectin expression) in rats, but does not report pharmacokinetic parameters (CL, V, t1/2) for fibronectin as a drug. |
| PGx | Yahara_1994 | not_relevant | 0 | 0 | The paper reports on engineered recombinant variants of t-PA, not the effect of a patient's genetic variant on the pharmacokinetics or pharmacodynamics of fibronectin. |
| PGx | Yin_2023 | not_relevant | 0 | 0 | The paper describes a bioanalytical method for quantifying an antibody-drug conjugate and does not report any pharmacogenomic effects on PK or PD parameters. |
| PGx | Yin_2023_2 | not_relevant | 0 | 0 | The paper describes a bioanalytical method for quantifying an antibody drug conjugate targeting fibronectin, but it does not report any pharmacogenomic effects or genetic variants influencing PK/PD parameters. |
| PGx | You_2011 | not_relevant | 0 | 0 | The paper investigates the effect of a c-Met inhibitor on HCC cells and does not report any pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of fibronectin. |
| PGx | Yu_2021 | not_relevant | 0 | 0 | The paper investigates cell adhesion-mediated drug resistance mechanisms involving ECM proteins and integrins, but does not report pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Yue_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of osteopontin-stimulated cell migration where fibronectin is used only as a control agent, not as the subject of pharmacokinetic analysis. |
| popPK | Yuh_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on ameloblastoma tumor microenvironment and EMT, where fibronectin is only mentioned as a gene/protein marker, not as a drug subject to pharmacokinetic analysis. |
| popPK | Zambrana_2026 | irrelevant | 0 | 0 | The paper is a computational study on pan-viral disease mechanisms and drug repurposing, containing no pharmacokinetic data for fibronectin. |
| popPK | Zang_2026 | irrelevant | 0 | 0 | The paper is a review of viral mechanisms in pulmonary fibrosis and mentions fibronectin only as a mesenchymal marker, containing no pharmacokinetic data. |
| PGx | Zbyszynski_2018 | not_relevant | 0 | 0 | The paper describes the chemical synthesis and in vitro binding/assembly inhibition of a fibronectin inhibitor, containing no pharmacogenomic data or human PK/PD parameters. |
| popPK | Zemel_1993 | irrelevant | 2 | 0 | The study reports qualitative trends in fibronectin clearance during peritonitis but provides no specific quantitative PK parameter values (e.g., CL in mL/min, V in L) for fibronectin. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of Astragaloside IV on diabetic nephropathy in rats, using fibronectin only as a biomarker for fibrosis, not as the subject drug for pharmacokinetic analysis. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is an in-vitro cancer biology study investigating EGFR-TKI resistance mechanisms where fibronectin (FN1) is a signaling target/knockdown subject, not a drug with pharmacokinetic parameters. |
| popPK | Zhao_2020 | irrelevant | 0 | 0 | The paper describes a drug delivery system (liposomal doxorubicin) that targets fibronectin, but does not report pharmacokinetic parameters for fibronectin itself. |
| PGx | Zhong_2014 | not_relevant | 0 | 0 | The paper studies PAI-1 variants and their effect on fibrosis and fibronectin levels, but does not report a pharmacogenomic effect on the PK or PD of a drug. |
| popPK | Zhou_2016 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of phagocytosis in cartilage cells using fibronectin fragments as a substrate, not a pharmacokinetic study of fibronectin disposition. |
| popPK | Zhou_2019 | irrelevant | 0 | 0 | The study focuses on the antimicrobial efficacy of linezolid and rifampicin against MRSA, using fibronectin only as a substrate for bacterial binding assays, not as a pharmacokinetic subject. |
| popPK | Zhu_2025 | irrelevant | 0 | 0 | The paper is a clinical biomarker study for Parkinson's disease prognosis, not a pharmacokinetic study, and reports no disposition parameters (CL, V, etc.) for fibronectin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfibronectin%5D&amp;body=Drug%3A%20fibronectin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fibronectin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
