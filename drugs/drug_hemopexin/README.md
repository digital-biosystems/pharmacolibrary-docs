<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Hemopexin&quot;}]"></div>

# Hemopexin

- **generic name:** Hemopexin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18229](https://go.drugbank.com/drugs/DB18229) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Hemopexin">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Yang_2016_MMP](drugs/drug_hemopexin/pd_Yang_2016_MMP.md) | MMP activity ← hemopexin domain of MMP-2 · inhibition effect | — | Yang JS et al., Pharmacodynamic considerations in the u…, Expert opinion on drug meta… (2016) | [10.1517/17425255.2016.1131820](https://doi.org/10.1517/17425255.2016.1131820) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 19:44 | 40:35 | 0/0/0 | 1/0/0 | 0/0/0 | 1,294,563/92,817 | einfracz / qwen3.8-27b | 41 | 2/39 | 41/0 | 0 |

## Coverage

- **PubMed hits:** 306 matched, 111 returned
- **screened:** 40  ·  **relevant:** 3
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Carmel_1977.pdf` | Carmel N et al., Hemopexin metabolism in mice with trans…, Israel journal of medical s… (1977) | popPK | 9 |  | [598997](https://pubmed.ncbi.nlm.nih.gov/598997) | The paper reports quantitative PK parameters (body half-life of ~8 h, plasma disappearance curves) for hemopexin in mice, but specific clearance or volume values are not explicitly listed in the text. |
| `Liem_1975.pdf` | Liem HH et al., Effect of hemoglobin and hematin on pla…, Proceedings of the Society… (1975) | popPK | 8 | [10.3181/00379727-148-38575](https://doi.org/10.3181/00379727-148-38575) | [1121503](https://pubmed.ncbi.nlm.nih.gov/1121503) | The study reports specific quantitative plasma half-lives (35.5 hr for native, 7.2 hr for cleared) for hemopexin in rabbits. |
| `Liem_1976.pdf` | Liem HH, Catabolism of homologous and heterologo…, Annals of clinical research… (1976) | popPK | 5 |  | [1008495](https://pubmed.ncbi.nlm.nih.gov/1008495) | The study reports quantitative half-life (T1/2) values and liver uptake rates for hemopexin in rats, but lacks full compartmental PK parameters (CL, V) or population modeling. |
| `Higashi_2013.pdf` | Higashi S et al., Molecular design of a highly selective…, The Journal of biological c… (2013) | pd | 5 | [10.1074/jbc.M112.441758](https://doi.org/10.1074/jbc.M112.441758) | [23395821](https://www.ncbi.nlm.nih.gov/pubmed/23395821) | metadata signals extractable PD data (IC50) |
| `Elsabbagh_2023.pdf` | Elsabbagh S et al., Heme b inhibits class III adenylyl cycl…, Cellular signalling (2023) | pd | 4 | [10.1016/j.cellsig.2022.110568](https://doi.org/10.1016/j.cellsig.2022.110568) | [36565898](https://www.ncbi.nlm.nih.gov/pubmed/36565898) | metadata signals extractable PD data (IC50) |
| `Nomura_1997.pdf` | Nomura K et al., Sea urchin hatching enzyme (envelysin):…, Biochemistry (1997) | pd | 4 | [10.1021/bi9629790](https://doi.org/10.1021/bi9629790) | [9188724](https://www.ncbi.nlm.nih.gov/pubmed/9188724) | metadata signals extractable PD data (IC50) |
| `Ugarte-Berzal_2014.pdf` | Ugarte-Berzal E et al., A novel CD44-binding peptide from the p…, The Journal of biological c… (2014) | pd | 4 | [10.1074/jbc.M114.559187](https://doi.org/10.1074/jbc.M114.559187) | [24739387](https://www.ncbi.nlm.nih.gov/pubmed/24739387) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 19:43 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aggarwal_2020 | irrelevant | 0 | 0 | The study focuses on the mechanism of alveolar fluid clearance and ENaC inhibition by heme, using hemopexin only as a therapeutic agent to reduce cell-free heme, without reporting any pharmacokinetic parameters (CL, V, t1/2) for hemopexin itself. |
| popPK | Ascenzi_2005 | irrelevant | 0 | 0 | The paper is a mechanistic review of hemoglobin and heme scavenging pathways and does not report quantitative pharmacokinetic parameters for hemopexin. |
| popPK | Ascenzi_2015 | irrelevant | 0 | 0 | The paper is a review of human serum albumin's catalytic properties and heme scavenging, with no quantitative pharmacokinetic parameters reported for hemopexin. |
| popPK | Ashouri_2021 | irrelevant | 0 | 0 | This is a review of the pathophysiology and cytoprotective mechanisms of hemopexin in sickle cell disease, not a pharmacokinetic study reporting quantitative disposition parameters. |
| PGx | Ashraf_2020 | not_relevant | 0 | 0 | The paper investigates protein associations with Alzheimer's disease pathology and does not report any pharmacokinetic or pharmacodynamic effects of a drug. |
| popPK | Belcher_2013 | irrelevant | 0 | 0 | The paper discusses the mechanistic role of hemopexin in heme clearance and cytoprotective responses but contains no quantitative pharmacokinetic parameters (CL, V, half-life, etc.) for hemopexin. |
| popPK | Belcher_2018 | irrelevant | 0 | 0 | The study is a mechanistic investigation of hemopexin's role in sickle cell disease in mice, focusing on biological effects rather than quantitative pharmacokinetic parameters. |
| popPK | Bozok_2026 | irrelevant | 0 | 0 | The paper is a pharmacological study on endotoxemia in rats using a plant extract, and hemopexin is only mentioned as a target in molecular docking (Table 6), with no pharmacokinetic parameters reported. |
| PGx | Buzzi_2021 | not_relevant | 0 | 0 | The paper describes the development of recombinant hemopexin-haptoglobin fusion biotherapeutics, not the effect of a patient's gene variant on the pharmacokinetic or pharmacodynamic parameters of hemopexin. |
| popPK | Cao_2014 | irrelevant | 1 | 0 | The study reports cross-sectional correlations between hemopexin levels and placental markers in pregnancy, but does not provide pharmacokinetic parameters like clearance or volume for hemopexin. |
| popPK | Carmel_1977 | relevant | 9 | 3 | The paper reports quantitative PK parameters (body half-life of ~8 h, plasma disappearance curves) for hemopexin in mice, but specific clearance or volume values are not explicitly listed in the text. |
| popPK | Chen_2010 | irrelevant | 0 | 0 | The study is a proteomic analysis of liver endosomes in mice and mentions hemopexin only as a protein with altered expression levels, not as a subject of pharmacokinetic modeling. |
| PGx | Chiabrando_2014 | not_relevant | 0 | 0 | The paper is a review on heme pathophysiology and trafficking and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of the drug hemopexin. |
| popPK | Chon_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for fostrox (troxacitabine bralpamide) and lenvatinib, not hemopexin. |
| popPK | Christina_2021 | irrelevant | 0 | 0 | The paper studies a novel compound from seagrass binding to the hemopexin-like domain of MMP2 and does not report pharmacokinetic parameters for the drug hemopexin itself. |
| popPK | Cuevas_2026 | irrelevant | 0 | 0 | The paper studies delphinidin-3-glucoside in glioblastoma and does not report pharmacokinetic parameters for hemopexin. |
| popPK | De_2026 | irrelevant | 0 | 0 | The paper describes the development of a CD69-targeting nanobody immunotracer and does not involve the drug hemopexin. |
| PGx | Delanghe_2013 | not_relevant | 0 | 0 | The paper discusses genetic factors in scurvy and mentions hemopexin only as a backup antioxidant when haptoglobin is insufficient; it does not report a pharmacogenomic effect on the PK/PD of hemopexin as a drug. |
| popPK | Dong_2023 | irrelevant | 0 | 0 | This is a genomic and expression study of fish Wap65 proteins, a homolog of hemopexin, with no pharmacokinetic parameter modeling for hemopexin. |
| popPK | Drieghe_2013 | irrelevant | 0 | 0 | The paper is a case report on the metabolic interaction of a hemoglobin-based oxygen carrier (PHP) and hemopexin, focusing on diagnostic interpretation rather than reporting quantitative pharmacokinetic parameters (CL, V, t1/2) for hemopexin as the subject drug. |
| popPK | Duong_2026 | irrelevant | 0 | 0 | The paper models the PK-PD of cobimetinib (a MEK inhibitor) for cancer treatment, not hemopexin. |
| popPK | Eliaçık_2026 | irrelevant | 0 | 0 | The paper is a computational study on rotigotine derivatives for restless legs syndrome and does not involve hemopexin or any pharmacokinetic data for it. |
| popPK | Elloumi_2026 | irrelevant | 0 | 0 | The paper is a genomics platform for small cell lung cancer and does not contain any pharmacokinetic data for hemopexin. |
| popPK | Elsabbagh_2023 | irrelevant | 0 | 0 | The study investigates the pharmacological inhibition of adenylyl cyclases by heme b, not the pharmacokinetic disposition of hemopexin. |
| popPK | Falayi_2026 | irrelevant | 0 | 0 | The study investigates the therapeutic efficacy of hemopexin in a sepsis model and does not report quantitative pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Fasano_2002 | irrelevant | 0 | 0 | The paper is a mechanistic EPR spectroscopy study of heme binding properties, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Fasano_2004 | irrelevant | 0 | 0 | This is a mechanistic spectroscopic study of hemopexin-NO binding in vitro, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution. |
| popPK | Fell_2026 | irrelevant | 0 | 0 | The paper describes a cell-based delivery platform for monoclonal antibodies (e.g., 3BNC117, ipilimumab) and does not study the pharmacokinetics of hemopexin. |
| popPK | Feret_2025 | irrelevant | 0 | 0 | The paper is a proteomic analysis of tear fluid composition and biomarker discovery for corneal injury, not a pharmacokinetic study; hemopexin is mentioned only as a protein biomarker with fold-change data, not as a drug with disposition parameters. |
| PGx | Fujita_2011 | not_relevant | 0 | 0 | The paper examines pretreatment serum protein profiles as biomarkers for predicting treatment efficacy in chronic hepatitis C, and does not report any gene variants or pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Furlan_1975 | irrelevant | 1 | 0 | The paper reviews the fate of hemoglobin and measures hemoglobin parameters, not the pharmacokinetic disposition parameters (CL, V, t1/2) of hemopexin itself. |
| popPK | Gotardo_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study of intravascular hemolysis in mice and does not report pharmacokinetic parameters for hemopexin. |
| popPK | Griffiths_2020 | irrelevant | 0 | 0 | The paper is a review of pathophysiological mechanisms and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for hemopexin. |
| popPK | Guo_2026 | irrelevant | 0 | 0 | The paper describes the immunological mechanisms and tumor clearance of an oncolytic vaccinia virus in mouse pancreatic cancer models and contains no pharmacokinetic data for hemopexin. |
| popPK | Han_2026 | irrelevant | 0 | 0 | The paper discusses hemopexin as a marker/regulator of hepatic clearance of hemoglobin in a mechanistic study of liver-kidney injury, but does not report pharmacokinetic parameters (CL, V, t1/2) for hemopexin itself. |
| popPK | Hariono_2020 | irrelevant | 0 | 0 | The paper focuses on the design and evaluation of MMP9 inhibitors targeting the hemopexin-like domain (PEX9) in vitro, rather than the pharmacokinetics of hemopexin itself. |
| popPK | Hariono_2020_2 | irrelevant | 0 | 0 | The paper is an in-vitro study on plant extracts targeting the hemopexin-like domain (PEX9) of MMP9, not a pharmacokinetic study of the drug hemopexin. |
| popPK | Higashi_2013 | irrelevant | 0 | 0 | no_text gate: only 110 chars of text extracted (&lt; 400) |
| popPK | Hrubša_2026 | irrelevant | 0 | 0 | The paper focuses on platelet reactivity and antiplatelet drug effects in older patients, with no mention of hemopexin or its pharmacokinetic parameters. |
| popPK | Hvidberg_2005 | irrelevant | 0 | 0 | The paper is a mechanistic study on receptor identification and cellular uptake of hemopexin, reporting no quantitative systemic pharmacokinetic parameters (CL, V, t1/2). |
| popPK | Ito_2026 | irrelevant | 0 | 0 | The study focuses on the role of scavenger receptor BI in heme clearance and mentions hemopexin only as a background context for heme sequestration, providing no pharmacokinetic parameters for hemopexin. |
| popPK | Ito_2026_2 | irrelevant | 0 | 0 | The paper describes the mechanism of heme clearance via scavenger receptor BI and does not report pharmacokinetic parameters (CL, V, t1/2) for hemopexin. |
| popPK | Janus_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the peptide NX210c, not hemopexin. |
| popPK | Ji_2025 | irrelevant | 0 | 0 | The paper studies drug resistance mechanisms in neurofibroma cell cultures and does not mention or report pharmacokinetic parameters for hemopexin. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of CGF (Cyanidin-3-O-glucoside-ferulic acid), not hemopexin. |
| popPK | Jungner_2017 | irrelevant | 1 | 1 | Hemopexin is only measured as an endogenous scavenger response (change in concentration) in a study focused on the pharmacokinetics of cell-free hemoglobin, not as the subject drug with a PK model. |
| popPK | Karageçili_2026 | irrelevant | 0 | 0 | The paper focuses on computational docking of phytochemicals against the CXCR4 receptor and contains no pharmacokinetic data for hemopexin. |
| popPK | Karnaukhova_2021 | irrelevant | 0 | 0 | The paper is a biophysical characterization of heme binding to hemopexin (in vitro/structural) and does not report pharmacokinetic parameters (CL, V, t1/2) for hemopexin disposition in a subject. |
| popPK | Kiger_2026 | irrelevant | 0 | 0 | The paper describes a novel assay for diagnosing hemolytic anemia and reports diagnostic biomarker levels (heme, hemoglobin, hemopexin concentrations) but does not report pharmacokinetic parameters (CL, V, t1/2, ka) or a PK model for hemopexin. |
| popPK | Kim_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for paeonol and paeoniflorin, not hemopexin. |
| popPK | Krikken_2010 | irrelevant | 0 | 0 | The study investigates hemopexin as a prognostic biomarker for graft failure and reports clinical activity values, not pharmacokinetic disposition parameters (CL, V, half-life). |
| popPK | Leclerc_2018 | irrelevant | 0 | 0 | The study is a mechanistic preclinical investigation in mice using gene therapy to overexpress hemopexin for therapeutic benefit in stroke, reporting no pharmacokinetic parameters (CL, V, t1/2, etc.) for exogenous hemopexin administration. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of oxacillin, not hemopexin. |
| PGx | Lekpor_2024 | not_relevant | 0 | 0 | The paper reports biomarker levels in sickle cell disease patients but does not involve a drug or pharmacogenomic effects on drug PK/PD. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study focuses on the mechanistic role of hemopexin in sepsis and cell death in mice, with no pharmacokinetic modeling or quantitative disposition parameters reported. |
| popPK | Li_2025_2 | irrelevant | 0 | 0 | The study focuses on the mechanistic role of heme and STING in sepsis-induced cardiac senescence, using hemopexin expression changes as a therapeutic intervention, but does not report any quantitative pharmacokinetic parameters for hemopexin. |
| popPK | Li_2025_3 | irrelevant | 0 | 0 | This is a mechanistic study on sepsis and heme clearance; it does not report any pharmacokinetic parameters (e.g., CL, V, ka) for hemopexin. |
| popPK | Liao_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for the drug lucitanib, not hemopexin. |
| popPK | Ma_2016 | irrelevant | 0 | 0 | The study is a mechanistic investigation of brain injury following hemoglobin infusion in hemopexin knockout mice, reporting lesion volume and histology rather than pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Maese_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant Erwinia asparaginase (JZP458), not hemopexin. |
| popPK | Mahaney_2020 | irrelevant | 0 | 0 | The study measures hemopexin concentrations in cerebrospinal fluid as a biomarker for iron clearance in neonates, not its pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Mallillin_2026 | irrelevant | 0 | 0 | The paper is a general review on allometric scaling methods and does not report specific pharmacokinetic parameters for the drug hemopexin. |
| popPK | Meegan_2023 | irrelevant | 0 | 0 | The paper studies the clearance of cell-free hemoglobin and its relationship with haptoglobin and other proteins like hemopexin in PAH, but does not perform pharmacokinetic modeling of hemopexin as a drug or report PK parameters for it. |
| PGx | Meegan_2023 | not_relevant | 0 | 0 | The paper studies hemopexin as a plasma protein marker in pulmonary arterial hypertension and does not report pharmacogenomic effects on a drug's pharmacokinetic or pharmacodynamic parameters. |
| popPK | Miao_2026 | irrelevant | 0 | 0 | The paper describes de novo protein design targeting the hemopexin domain of MMP9 and reports in vitro binding affinities (EC50, KD) for these designed binders, containing no pharmacokinetic parameters for the drug hemopexin. |
| popPK | Millot_2017 | irrelevant | 0 | 0 | The study investigates iron metabolism and hepcidin levels in a mouse model, mentioning hemopexin only as a marker of hemolysis (drop in levels) without providing any pharmacokinetic parameters (CL, V, ka, etc.) for hemopexin as the subject drug. |
| popPK | Min_2025 | irrelevant | 0 | 0 | The paper reviews the pharmacokinetics of GLP-1 receptor agonists (exenatide, liraglutide, etc.) and does not contain any data for the drug hemopexin. |
| popPK | Mollan_2013 | irrelevant | 0 | 0 | The paper is a review forum on hemoglobin redox biochemistry and only mentions hemopexin as a protein involved in hemin degradation without providing any pharmacokinetic parameters. |
| popPK | Morgan_1984 | irrelevant | 0 | 0 | The paper describes the domain structure and enzymatic digestion of rabbit hemopexin, not its pharmacokinetic disposition parameters. |
| PGx | Mölzer_2017 | not_relevant | 0 | 0 | The study investigates hemopexin levels (a natural protein, not a drug) in the context of Gilbert's Syndrome and heme catabolism, not a pharmacogenomic effect on a drug's PK or PD. |
| popPK | Nomura_1997 | irrelevant | 0 | 0 | The paper studies the sea urchin hatching enzyme (envelysin) and its structural domain, which is merely homologous to hemopexin; it does not report pharmacokinetic parameters for the drug hemopexin. |
| popPK | Poortmans_1968 | irrelevant | 0 | 0 | The study measures renal clearance (excretion rate) of plasma proteins in urine, not systemic pharmacokinetic parameters (systemic CL, Vd) for hemopexin as a drug. |
| popPK | Qin_2025 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics and pharmacodynamics of ropeginterferon alfa-2b, not hemopexin. |
| popPK | Qin_2025_2 | irrelevant | 0 | 0 | The paper describes a machine learning model for molecular property prediction and does not report pharmacokinetic parameters for hemopexin. |
| PGx | Rodrigues_2011 | not_relevant | 0 | 0 | The paper discusses gene expression changes in a disease model (mycobacterial infection) and does not report pharmacokinetic or pharmacodynamic effects of a drug influenced by a genotype. |
| popPK | Samineni_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for venetoclax, not hemopexin. |
| popPK | Schaer_2010 | irrelevant | 0 | 0 | The paper is a narrative review of hemoglobin toxicity and clearance mechanisms, discussing hemopexin as a biological scavenger rather than providing quantitative pharmacokinetic parameters for the drug hemopexin. |
| popPK | Schaer_2014 | irrelevant | 0 | 0 | The paper is a review of the biology and potential therapeutic applications of hemopexin, not a pharmacokinetic study, and contains no quantitative disposition parameters. |
| popPK | Sears_1970 | irrelevant | 2 | 2 | The study measures the pharmacokinetics of heme (hematin) clearance, using hemopexin only as a binding protein/condition (depleted vs. normal), rather than determining the PK parameters (CL, V, etc.) of hemopexin itself as a drug. |
| popPK | Sharma_2023 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study focused on macrophage function in sickle cell disease, with hemopexin used only as a functional modulator, and no PK parameters are reported. |
| popPK | Shinagawa_1983 | irrelevant | 0 | 0 | The paper is a qualitative immunologic analysis of urinary protein patterns in gestosis patients and does not report quantitative pharmacokinetic parameters (e.g., clearance, volume) for hemopexin. |
| popPK | Siegert_2008 | irrelevant | 0 | 0 | The paper is a literature review focused on the pharmacokinetics of hematin (hemin), not hemopexin. |
| popPK | Simionatto_1993 | irrelevant | 0 | 0 | The paper investigates the clearance of tin-protoporphyrin (Sn-PP) and the impact of hemopexin on Sn-PP distribution, rather than reporting the pharmacokinetic parameters of hemopexin itself. |
| popPK | Siu_2025 | irrelevant | 0 | 0 | The paper is an immunological study of influenza vaccine responses in lymph nodes and contains no pharmacokinetic data for hemopexin. |
| popPK | Solar_1989 | irrelevant | 0 | 0 | The study investigates the mechanism of hemin efflux from red cell membranes using an in vitro resealed ghost model, reporting no quantitative pharmacokinetic parameters such as clearance, volume, or half-life. |
| PGx | Sowa_2025 | not_relevant | 0 | 0 | The paper studies heme oxygenase-1 levels in sickle cell disease and mentions hemopexin depletion as a biomarker, but does not report a pharmacogenomic effect on the PK or PD of a drug. |
| popPK | Strahle_2021 | irrelevant | 0 | 0 | The study measures hemopexin concentrations in CSF as a biomarker for neurodevelopmental outcomes, not as a pharmacokinetic study of dosed hemopexin. |
| popPK | Tanigawa_2026 | irrelevant | 0 | 0 | The paper is a computational study on G-quadruplex structures in coronavirus genomes and contains no pharmacokinetic data for hemopexin. |
| popPK | Tao_2024 | irrelevant | 0 | 0 | This is a multi-omics study on a rat thrombosis model where hemopexin is only a differentially expressed protein marker (comparator), not a subject drug with pharmacokinetic parameters. |
| popPK | Tran_2026 | irrelevant | 0 | 0 | This paper is a genomic and phenomic resource study (VN1K) for the Vietnamese population, containing no pharmacokinetic data or parameters for hemopexin. |
| popPK | Ugarte-Berzal_2012 | irrelevant | 0 | 0 | This paper is an in vitro study of the hemopexin domain of MMP-9 and its binding to integrins in leukemia cells, containing no pharmacokinetic data for the drug hemopexin. |
| popPK | Ugarte-Berzal_2014 | irrelevant | 0 | 0 | no_text gate: only 160 chars of text extracted (&lt; 400) |
| PGx | Vats_2024 | not_relevant | 0 | 0 | The study investigates hemopexin as a diagnostic biomarker for aortic aneurysm, not as a drug with pharmacokinetic or pharmacodynamic properties influenced by genetic variants. |
| popPK | Wagner_2026 | irrelevant | 0 | 0 | The paper is a review on heme and HO-1 in organ transplantation and does not report any pharmacokinetic parameters for hemopexin. |
| popPK | Wan_2025 | irrelevant | 0 | 0 | This is a review article discussing hematoma resolution mechanisms in intracerebral hemorrhage and does not report quantitative pharmacokinetic parameters for hemopexin. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The study is a mechanistic investigation of heme clearance and neuroprotection in a mouse model of intracerebral hemorrhage, reporting biological outcomes rather than pharmacokinetic parameters for hemopexin. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper studies MT1-MMP and LDLR, and mentions hemopexin only as a structural domain name, not as a subject drug with PK parameters. |
| popPK | Wattanakul_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for paracetamol, not hemopexin (which is only mentioned in the context of pathophysiology). |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The study focuses on the development and efficacy of an anti-ITGB5 nanobody for hepatocellular carcinoma, containing no pharmacokinetic data for hemopexin. |
| popPK | Xing_2026 | irrelevant | 0 | 0 | The paper describes a deep-learning platform for drug discovery and reports on novel compounds for cancer and fibrosis, with no mention of hemopexin or its pharmacokinetics. |
| popPK | Yang_2016 | irrelevant | 0 | 0 | This is a review of matrix metalloproteinase inhibitors in cancer treatment where hemopexin is mentioned only as a structural domain of MMP-2, not as the subject drug for pharmacokinetic analysis. |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | The paper describes a study on EGFR TKIs and CAR-T cell therapy in NSCLC and does not involve hemopexin or its pharmacokinetics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhemopexin%5D&amp;body=Drug%3A%20hemopexin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_hemopexin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
