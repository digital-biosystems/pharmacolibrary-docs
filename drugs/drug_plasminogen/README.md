<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Plasminogen&quot;}]"></div>

# Plasminogen

- **generic name:** Plasminogen
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16701](https://go.drugbank.com/drugs/DB16701) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Plasmin">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Collen_1972_reference](drugs/drug_plasminogen/Plasminogen_Collen1972_reference.md) | — | 1-compartment (no model) | 4 (+1 cov.) | Collen D et al., Metabolism of plasminogen in healthy su…, The Journal of clinical inv… (1972) | [10.1172/JCI106927](https://doi.org/10.1172/JCI106927) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Gu_2022_reference](drugs/drug_plasminogen/Plasminogen_Gu2022_reference.md) | — | general linear (no model) | 0 | Gu B et al., Multiphysics Modelling and Simulation o…, Pharmaceutical research (2022) | [10.1007/s11095-021-03161-2](https://doi.org/10.1007/s11095-021-03161-2) |
| <span class="pk-rf" hidden data-species="rabbit" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Hatton_1994_reference](drugs/drug_plasminogen/Plasminogen_Hatton1994_reference.md) | — | 1-compartment (no model) | 0 | Hatton MW et al., Catabolism of plasminogen glycoforms I…, Metabolism: clinical and ex… (1994) | [10.1016/0026-0495(94)90040-x](https://doi.org/10.1016/0026-0495(94)90040-x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 09:18 | 32:32 | 0/3/0 | 0/0/0 | 0/0/0 | 1,650,002/101,878 | einfracz / qwen3.8-27b | 49 | 46/3 | 49/0 | 0 |

## Coverage

- **PubMed hits:** 826 matched, 157 returned
- **screened:** 50  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 0  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chelle_2024.pdf` | Chelle P et al., Development of a Plasminogen Population…, Haemophilia : the official… (2024) | popPK | 10 | [10.1111/hae.15027](https://doi.org/10.1111/hae.15027) | [38698539](https://pubmed.ncbi.nlm.nih.gov/38698539) | The paper describes a population PK model for plasminogen, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |
| `Hatton_1994.pdf` | Hatton MW et al., Catabolism of plasminogen glycoforms I…, Metabolism: clinical and ex… (1994) | popPK | 10 | [10.1016/0026-0495(94)90040-x](https://doi.org/10.1016/0026-0495(94)90040-x) | [7968599](https://pubmed.ncbi.nlm.nih.gov/7968599) | The study reports quantitative pharmacokinetic parameters (fractional catabolic rates, half-lives, and compartmental distributions) for plasminogen glycoforms in rabbits using a three-compartment model. |

<sub>queue written 2026-12-14 09:11 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | An_2025 | irrelevant | 0 | 0 | The study investigates the effect of PM2.5 exposure on cardiovascular biomarkers, including tissue-type plasminogen activator (t-PA), but does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen as a dosed drug. |
| popPK | Anand_1996 | irrelevant | 0 | 0 | The paper is a computer simulation/mechanistic study of clot lysis dynamics, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for plasminogen. |
| popPK | Arbatli_2026 | irrelevant | 0 | 0 | The study measures biomarkers (ICAM-1, VCAM-1, PAI-1) in a clinical trial and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Bajzar_1996 | irrelevant | 0 | 0 | The study focuses on the mechanism of TAFI and APC in fibrinolysis, not the pharmacokinetics of plasminogen. |
| popPK | Basu_2017 | irrelevant | 0 | 0 | The study investigates the association between temperature and serum biomarkers (including tPA and PAI-1) but does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen. |
| popPK | Berry_2013 | irrelevant | 0 | 0 | The study investigates seasonal associations between vitamin D and hemostatic markers (including tPA) in a cohort, but does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen. |
| popPK | Bhat_2025 | irrelevant | 0 | 0 | The paper is a review of Model-Informed Drug Development (MIDD) and discusses PK for drugs like nivolumab and atezolizumab, but does not report pharmacokinetic parameters for plasminogen. |
| popPK | Bigarré_2023 | irrelevant | 0 | 0 | The paper models breast cancer metastasis dynamics (growth and dissemination rates) and does not report pharmacokinetic parameters for the drug plasminogen. |
| popPK | Bolliger_2009 | irrelevant | 0 | 0 | The study is an in vitro investigation of fibrinogen replacement and coagulation parameters, not a pharmacokinetic study of plasminogen. |
| popPK | Braun_2026 | irrelevant | 0 | 0 | The paper describes a materials science study on lactate-responsive hydrogels and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Buchholz_2026 | irrelevant | 0 | 0 | The study investigates the antiplatelet effects of isothiocyanates and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Buet_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for desmopressin (DDAVP), not plasminogen. |
| popPK | Chandler_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tissue plasminogen activator (TPA) and its complexes, not plasminogen itself. |
| popPK | Chee_2026 | irrelevant | 0 | 0 | The study investigates vascular and molecular outcomes of diabetes medications (dapagliflozin/metformin) and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Chelle_2024 | relevant | 10 | 0 | The paper describes a population PK model for plasminogen, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The study investigates the effects of air pollution on cardiovascular biomarkers (including tPA and D-dimer) in humans, but does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen. |
| popPK | Chuang_2007 | irrelevant | 0 | 0 | The study measures plasminogen activator inhibitor-1 (PAI-1) and tissue-type plasminogen activator (tPA) as biomarkers of inflammation/coagulation in response to air pollution, not the pharmacokinetics of the drug plasminogen. |
| popPK | Chung_2023 | irrelevant | 0 | 0 | The paper is a review of QSP models for the coagulation cascade and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for plasminogen as a subject drug. |
| popPK | Chung_2026 | irrelevant | 0 | 0 | The paper investigates the role of extracellular enolase-1 in multiple myeloma tumor microenvironment and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Collen_1993 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro analysis of fibrinolytic activation kinetics (catalytic efficiency, clot lysis) rather than a pharmacokinetic study reporting disposition parameters like clearance or volume for plasminogen. |
| popPK | Coupland_2026 | irrelevant | 0 | 0 | The paper is a statistical analysis plan for a proteomic study of sepsis and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Danilkovitch_1999 | irrelevant | 0 | 0 | The paper describes the structural biology and receptor binding of macrophage-stimulating protein (MSP), not the pharmacokinetics of plasminogen. |
| popPK | Desai_2026 | irrelevant | 0 | 0 | The study examines associations between green space and cardio-inflammatory biomarkers (including tPA-antigen) but does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen. |
| popPK | Fong_2025 | irrelevant | 0 | 0 | The paper is an in silico study on montelukast binding to calcium channels and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Frederiksen_1984 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for epsilon-aminocaproic acid (EACA), not plasminogen, which is only mentioned as a binding partner in the mechanism of action. |
| popPK | Fu_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant tissue plasminogen activator (tPA), not plasminogen itself. |
| popPK | Garabedian_1987 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tissue-type plasminogen activator (t-PA), not plasminogen. |
| popPK | Garcia_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for garadacimab, not plasminogen. |
| popPK | Gebrin_2025 | irrelevant | 0 | 0 | The paper is a meta-analysis of tranexamic acid efficacy in traumatic brain injury and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Geretti_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of RO7239958 (an antisense oligonucleotide), not plasminogen. |
| popPK | Gilliot_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tranexamic acid (TXA), not plasminogen. |
| popPK | Godfrey_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tissue-type plasminogen activator (tPA), not plasminogen. |
| popPK | Gurunathan_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tranexamic acid, not plasminogen. |
| popPK | Haupt_2023 | irrelevant | 0 | 0 | The study measures suPAR (a receptor) as a biomarker for inflammation in depression, not the pharmacokinetics of the drug plasminogen. |
| popPK | Hennebert_2004 | irrelevant | 0 | 0 | The study investigates the role of t-PA in a neurotoxicity model and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Herriott_2026 | irrelevant | 0 | 0 | The paper is a systematic review of QSP models for Alzheimer's disease therapies (anti-amyloid mAbs) and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Hill_2014 | irrelevant | 0 | 0 | The study examines the variability of haemostatic factors (fibrinogen, factor VII, PAI-1) in response to diet and menstrual cycle, but does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen. |
| popPK | Homma_2005 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of coagulation and fibrinolysis modulation by polyamines, not a pharmacokinetic study of plasminogen disposition. |
| popPK | Hulshof_2024 | irrelevant | 0 | 0 | The study investigates hemostatic biomarkers (PT, fibrinogen, D-dimer, ROTEM) in COVID-19 patients and does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen. |
| popPK | Ishida_2018 | irrelevant | 0 | 0 | The study characterizes the pharmacokinetics of Hepatitis B Virus (HBV) in chimeric mice, not the drug plasminogen. |
| popPK | Johannesson_2014 | irrelevant | 0 | 0 | The study measures plasminogen activator inhibitor-1 (PAI-1) as a biomarker of coagulation in response to air pollution, not the pharmacokinetics of the drug plasminogen. |
| popPK | Jovin_2003 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of PAI-1 secretion by endothelial cells, not a pharmacokinetic study of plasminogen disposition. |
| popPK | Kemme_2003 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tissue plasminogen activator (t-PA), not plasminogen. |
| popPK | Koh_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for pegaspargase (asparaginase), not plasminogen. |
| popPK | Koster_1991 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for t-PA (duteplase), not plasminogen. |
| popPK | Kristensson_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of plasminogen binding inhibitors' effects on neuronal receptors, not a pharmacokinetic study of plasminogen. |
| popPK | Kubincová_2026 | irrelevant | 0 | 0 | The paper is a computational study on protein-ligand docking protocols and does not report any pharmacokinetic parameters for plasminogen. |
| popPK | Köhler_1991 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for urokinase (scu-PA/tcu-PA), not plasminogen, which is only mentioned as a substrate whose decrease was observed. |
| popPK | Lapchak_2017 | irrelevant | 0 | 0 | The study is an in-vitro protease assay investigating drug interactions with tissue plasminogen activator (tPA), not a pharmacokinetic study of plasminogen. |
| popPK | Lesage_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of deucrictibant (a bradykinin B2 receptor antagonist), not plasminogen. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study reports PK parameters for the drug BT-114143, not for plasminogen itself, which is the target protein. |
| popPK | Lijnen_1993 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme kinetics and complex formation, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Lin_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tissue plasminogen activator (tPA), not plasminogen, and does not report quantitative PK parameters for plasminogen. |
| popPK | Luo_2025 | irrelevant | 0 | 0 | The study focuses on a nanomedicine targeting the urokinase plasminogen activator receptor (uPAR) for imaging and therapy, not the pharmacokinetics of the drug plasminogen. |
| popPK | Lönsjö_2025 | irrelevant | 0 | 0 | The study is a proteomic analysis of synovial fluid protein expression levels in osteoarthritis, not a pharmacokinetic study of plasminogen disposition. |
| popPK | Ma_2003 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of a plasminogen fragment's anti-angiogenic activity, not a pharmacokinetic study of plasminogen disposition. |
| popPK | Maeda_2005 | irrelevant | 0 | 0 | The study focuses on the efficacy of FK419 and rt-PA in a stroke model, not the pharmacokinetic parameters of plasminogen. |
| popPK | Martin_1991 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for a recombinant plasminogen activator (BM 06.022), not for plasminogen itself. |
| popPK | Martin_1993 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic evaluation of a recombinant plasminogen activator's clot-lysis efficacy, not a pharmacokinetic study of plasminogen disposition. |
| popPK | Martin_1999 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of reteplase (a thrombolytic agent), not plasminogen, and does not report quantitative disposition parameters for plasminogen. |
| popPK | Matsumoto_1989 | irrelevant | 0 | 0 | The study measures plasma levels of plasminogen activator (PA) and fibrinogen turnover, but does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen itself. |
| popPK | Mays_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of plasminogen's role as a cofactor in prion propagation, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Miao_2026 | irrelevant | 0 | 0 | The study measures endothelial injury biomarkers (including t-PaiC) in pediatric sepsis patients but does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen. |
| popPK | Mochan_1989 | irrelevant | 0 | 0 | The paper studies signal transduction and enzyme activity (plasminogen activator) in cell culture, not the pharmacokinetics of plasminogen. |
| popPK | Molina_2025 | irrelevant | 0 | 0 | The paper investigates the antimicrobial activity of ENOblock against bacteria and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Mukhina_2000 | irrelevant | 0 | 0 | The study investigates the chemotactic mechanism of urokinase plasminogen activator (uPA) on smooth muscle cells, not the pharmacokinetics of plasminogen. |
| popPK | Ng_2012 | irrelevant | 0 | 0 | The paper investigates the proteolytic cleavage of the NMDA receptor by tissue plasminogen activator (tPA), not the pharmacokinetics of plasminogen. |
| popPK | Niazi_2026 | irrelevant | 0 | 0 | The paper is a conceptual framework for immune senolysis targeting uPAR and GPNMB, and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Niemetz_1988 | irrelevant | 0 | 0 | The paper describes a mechanistic study of a plasma factor (SKDF) inducing tissue factor activity in leucocytes and does not report any pharmacokinetic parameters for plasminogen. |
| popPK | Ning_2014 | irrelevant | 0 | 0 | The study investigates the antithrombotic effects of prazosin and anisodamine, mentioning plasminogen activator inhibitors only as secondary biomarkers, and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Nykjaer_1994 | irrelevant | 0 | 0 | The paper describes in vitro binding kinetics of urokinase and its complexes to receptors, not the pharmacokinetic disposition parameters of plasminogen. |
| popPK | Ochoa_2016 | irrelevant | 0 | 0 | The paper studies the modulation of nicotinic acetylcholine receptors by LYPD6B (a protein related to the urokinase receptor) and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Olson_1991 | irrelevant | 0 | 0 | The study investigates the secretion of plasminogen activator inhibitor 1 (PAI-1) from astrocytes, not the pharmacokinetics of plasminogen itself. |
| popPK | Oyekan_1988 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of cryptolepine on platelets and fibrinolysis, not the pharmacokinetic parameters of plasminogen. |
| popPK | P_2026 | irrelevant | 0 | 0 | The paper is a review of medical implants and biofilm infections, containing no pharmacokinetic data for plasminogen. |
| popPK | Piebalgs_2018 | irrelevant | 2 | 5 | The paper is a computational model of tPA thrombolysis where plasminogen is a co-substrate/endogenous protein, not the subject drug for which PK parameters are being reported. |
| popPK | Ren_2026 | irrelevant | 0 | 0 | The study is a clinical trial comparing anticoagulants (rivaroxaban, LMWH, fondaparinux) for DVT prevention and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Riediker_2007 | irrelevant | 0 | 0 | The study investigates the cardiovascular and inflammatory effects of particulate matter exposure, mentioning plasminogen activator inhibitor 1 only as a biomarker, and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Rijken_2002 | irrelevant | 0 | 0 | The study focuses on the binding of urokinase-type plasminogen activator (u-PA) to the asialoglycoprotein receptor, not the pharmacokinetics of plasminogen. |
| popPK | Rios_2008 | irrelevant | 0 | 0 | The study measures plasminogen levels as a biomarker of fibrinolytic activity in response to isoflavone supplementation, but does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen. |
| popPK | Rotbain_2023 | irrelevant | 0 | 0 | The study measures the biomarker soluble urokinase plasminogen activator receptor (suPAR), not the pharmacokinetics of the drug plasminogen. |
| popPK | Rozen_2015 | irrelevant | 0 | 0 | The study is an in-vitro investigation of tranexamic acid's effect on fibrinolysis, not a pharmacokinetic study of plasminogen. |
| popPK | Ryu_2024 | irrelevant | 0 | 0 | The study measures prothrombotic markers (fibrinogen, PAI-1) and eicosanoids in response to diesel exhaust, not the pharmacokinetic parameters (CL, V, etc.) of plasminogen. |
| popPK | Sauser_2014 | irrelevant | 0 | 0 | The paper is a clinical trial analyzing door-to-imaging times for stroke patients treated with tissue-type plasminogen activator (tPA), not a pharmacokinetic study of plasminogen. |
| popPK | Schlott_1994 | irrelevant | 0 | 0 | The study focuses on the functional properties and catalytic efficiency of staphylokinase variants in activating plasminogen, not on the pharmacokinetic disposition parameters (CL, V, etc.) of plasminogen itself. |
| popPK | Schwerdt_1990 | irrelevant | 0 | 0 | The study focuses on pharmacokinetic modeling of creatine kinase and CK-MB (biomarkers) following thrombolytic therapy, not the pharmacokinetics of plasminogen itself. |
| popPK | Seifried_1988 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for recombinant tissue-type plasminogen activator (rt-PA), not plasminogen. |
| popPK | Seifried_1988_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant tissue-type plasminogen activator (rt-PA), not plasminogen, and only reports in vitro decreases in plasminogen activity without quantitative PK parameters for plasminogen itself. |
| popPK | Sharma_2012 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tranexamic acid, not plasminogen. |
| popPK | Soo_2025 | irrelevant | 0 | 0 | The paper is a review on tranexamic acid delivery for melasma; plasminogen is mentioned only as a biological target/mechanism, not as a drug subject of PK study. |
| popPK | South_2016 | irrelevant | 0 | 0 | The paper investigates the proteolytic activity of ADAMTS-13 on fibrinogen and fibrin, not the pharmacokinetics of plasminogen. |
| popPK | Spinale_2015 | irrelevant | 0 | 0 | The paper studies soluble urokinase plasminogen activator receptor (suPAR) as a biomarker for FSGS, not the pharmacokinetics of the drug plasminogen. |
| popPK | Storgaard_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gentamicin, not plasminogen. |
| popPK | Stump_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of urokinase-type plasminogen activator (scu-PA), not plasminogen. |
| popPK | Su_2006 | irrelevant | 0 | 0 | The study measures plasma levels of plasminogen activator inhibitor-1 (PAI-1) in response to air pollution, not the pharmacokinetic parameters (CL, V, etc.) of the drug plasminogen. |
| popPK | Sulaimon_2026 | irrelevant | 0 | 0 | The paper is a computational study on Botulinum neurotoxin A inhibitors and does not involve plasminogen pharmacokinetics. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements in breast cancer and does not mention plasminogen or report any pharmacokinetic parameters for it. |
| popPK | Tang_2023 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for tenecteplase (a thrombolytic drug), not for plasminogen (the substrate/protein). |
| popPK | Tanigawara_1990 | irrelevant | 0 | 0 | The provided evidence contains only software metadata and no scientific content regarding plasminogen pharmacokinetics. |
| popPK | Tanswell_1991 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of tissue-type plasminogen activator (rt-PA), not plasminogen. |
| popPK | Thinnes_2015 | irrelevant | 0 | 0 | The paper discusses VDAC-1 structure and apoptosis, mentioning plasminogen only as a modulator, and contains no pharmacokinetic data. |
| popPK | To_2013 | irrelevant | 0 | 0 | The study focuses on the mechanism of PAI-1 elevation in COPD and does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen. |
| popPK | Treichel_1998 | irrelevant | 0 | 0 | The study investigates the regulation of PAI-1 mRNA expression in vitro, not the pharmacokinetics of plasminogen. |
| popPK | Verstraete_1985 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for recombinant human tissue-type plasminogen activator (rt-PA), not for plasminogen itself. |
| popPK | Verstraete_1986 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for recombinant tissue-type plasminogen activator (rt-PA), not plasminogen; plasminogen is only mentioned as a coagulation parameter that decreased due to rt-PA administration. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper reports in-vitro fibrinolytic activity (EC50) of synthetic derivatives, not pharmacokinetic parameters (CL, V, t1/2) for plasminogen. |
| popPK | Wen_2023 | irrelevant | 0 | 0 | The study is a transcriptomic and proteomic analysis identifying plasminogen as a biomarker for kidney injury, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Wesołowski_2026 | irrelevant | 0 | 0 | The paper is a review on Acanthamoeba keratitis and redox biology, containing no pharmacokinetic data for plasminogen. |
| popPK | Wu-Wong_2006 | irrelevant | 0 | 0 | The study investigates the expression of plasminogen activator inhibitor-1 (PAI-1) in human vascular cells, not the pharmacokinetics of plasminogen. |
| popPK | Wu-Wong_2007 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of gene expression (PAI-1, THBS1, TM) in human aortic smooth muscle cells, not a pharmacokinetic study of plasminogen. |
| popPK | Wu_2012 | irrelevant | 0 | 0 | The study measures plasminogen activator inhibitor type 1 (PAI-1) and tissue-type plasminogen activator (t-PA) as biomarkers of coagulation in response to air pollution, but does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen itself. |
| popPK | Xanthopoulou_2017 | irrelevant | 0 | 0 | The study measures platelet aggregation and biomarkers (including PAI-1) in response to wine, but does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen. |
| popPK | Xue_2001 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of protein-protein binding interactions (Lp(a) and fibrinogen) and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper is a review of PBPK/QSP modeling tools and virtual populations for various drugs (e.g., midazolam, morphine) and does not report pharmacokinetic parameters for plasminogen. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is an in silico study on MMP-13 inhibitors and does not report pharmacokinetic parameters for plasminogen, which is only mentioned as a protein interaction partner. |
| popPK | Zhao_1999 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of quercetin's effect on t-PA release, not a pharmacokinetic study of plasminogen. |
| popPK | de_2021 | irrelevant | 0 | 0 | The paper is a clinical biomarker study for COVID-19 prognosis and does not report pharmacokinetic parameters (CL, V, etc.) for plasminogen. |
| popPK | Łach_2026 | irrelevant | 0 | 0 | The paper investigates the neuroprotective mechanisms of PaPE-1 in an in vitro model and does not report pharmacokinetic parameters for plasminogen. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bplasminogen%5D&amp;body=Drug%3A%20plasminogen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_plasminogen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-14 09:12 UTC</sub>
