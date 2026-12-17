<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Lactic acid&quot;}]"></div>

# D-Lactic acid

- **generic name:** D-Lactic acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03066](https://go.drugbank.com/drugs/DB03066) · **PubChem:** [CID 61503](https://pubchem.ncbi.nlm.nih.gov/compound/61503)
- **molar mass:** 90.0779 g/mol (C3H6O3) — DrugBank

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Liu_2013_P](drugs/drug_d_lactic_acid/pd_Liu_2013_P.md) | survival rate (P) of V. parahaemolyticus ← lactic acid · categorical (graded) response model | — | Liu Y et al., [Inactivation kinetics of Vibrio paraha…, Wei sheng wu xue bao = Acta… (2013) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 11:10 | 27:50 | 0/0/0 | 1/0/0 | 0/0/0 | 1,092,392/42,792 | einfracz / qwen3.8-27b | 32 | 27/5 | 32/0 | 0 |

## Coverage

- **PubMed hits:** 742 matched, 261 returned
- **screened:** 32  ·  **relevant:** 4
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_30 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Druml_1991.pdf` | Druml W et al., Lactic acid kinetics in respiratory alk…, Critical care medicine (1991) | popPK | 9 | [10.1097/00003246-199109000-00005](https://doi.org/10.1097/00003246-199109000-00005) | [1884611](https://pubmed.ncbi.nlm.nih.gov/1884611) | The study reports quantitative PK parameters (clearance, half-life) for lactic acid in humans, though it specifically uses L-lactic acid rather than the requested D-lactic acid. |
| `Hamada_1997.pdf` | Hamada T et al., [The pharmacokinetics of D-lactate, L-l…, Masui. The Japanese journal… (1997) | popPK | 9 |  | [9071107](https://pubmed.ncbi.nlm.nih.gov/9071107) | The study reports the pharmacokinetic parameters (Vd and t1/2) for D-lactate in humans, but the specific numeric values are not present in the provided evidence text. |
| `Prior_1983.pdf` | Prior RL, Plasma clearance of L- and D-lactate in…, Journal of animal science (1983) | popPK | 9 | [10.2527/jas1983.5741029x](https://doi.org/10.2527/jas1983.5741029x) | [6643296](https://pubmed.ncbi.nlm.nih.gov/6643296) | The study reports quantitative plasma clearance and half-life parameters for D-lactate in steers. |
| `Roberts_1989.pdf` | Roberts JP et al., Metabolism of D lactate in patients rec…, Surgery, gynecology & obste… (1989) | popPK | 9 |  | [2711297](https://pubmed.ncbi.nlm.nih.gov/2711297) | The abstract explicitly reports quantitative pharmacokinetic parameters (half-life, volume of distribution) for D-lactic acid in human patients. |
| `Connor_1983.pdf` | Connor H et al., Comparison of the kinetics and utilisat…, Annals of nutrition & metab… (1983) | popPK | 8 | [10.1159/000176723](https://doi.org/10.1159/000176723) | [6651225](https://pubmed.ncbi.nlm.nih.gov/6651225) | The study reports quantitative PK parameters (clearance ratios, renal excretion) for D-lactic acid in humans, but specific numeric values for clearance or volume are not explicitly listed in the provided text. |
| `Lorenz_2005.pdf` | Lorenz I et al., Investigations of D-lactate metabolism…, The Veterinary record (2005) | popPK | 8 | [10.1136/vr.156.13.412](https://doi.org/10.1136/vr.156.13.412) | [15816195](https://pubmed.ncbi.nlm.nih.gov/15816195) | The study describes a PK analysis (one/two-compartment, renal clearance) of D-lactate in calves, but no specific numeric parameter values are provided in the evidence. |
| `Rubin_1982.pdf` | Rubin J et al., Stereospecific lactate absorption durin…, Nephron (1982) | popPK | 8 | [10.1159/000182651](https://doi.org/10.1159/000182651) | [7121668](https://pubmed.ncbi.nlm.nih.gov/7121668) | The study reports quantitative clearance rates for D-lactate from the peritoneal cavity in humans, which is a key pharmacokinetic disposition parameter. |
| `Smith_1986.pdf` | Smith SM et al., Use of D-lactic acid measurements in th…, The Journal of infectious d… (1986) | popPK | 8 | [10.1093/infdis/154.4.658](https://doi.org/10.1093/infdis/154.4.658) | [3528318](https://pubmed.ncbi.nlm.nih.gov/3528318) | The study describes the pharmacokinetics of D-lactic acid in rats and humans, noting distribution to total body water and similar elimination, but specific quantitative parameters (CL, V, t1/2) are not explicitly listed in the provided text. |
| `Hong_2008.pdf` | Hong Y et al., Population exposure-response modeling o…, Journal of clinical pharmac… (2008) | pd | 5 | [10.1177/0091270008316884](https://doi.org/10.1177/0091270008316884) | [18372428](https://www.ncbi.nlm.nih.gov/pubmed/18372428) | metadata signals extractable PD data (exposure-response) |
| `Mumper_1991.pdf` | Mumper RJ et al., Neutron-activated holmium-166-poly (L-l…, Journal of nuclear medicine… (1991) | pd | 5 |  | [1941151](https://www.ncbi.nlm.nih.gov/pubmed/1941151) | metadata signals extractable PD data (Emax) |
| `Mumper_1992.pdf` | Mumper RJ et al., Poly(L-lactic acid) microspheres contai…, Pharmaceutical research (1992) | pd | 5 | [10.1023/a:1018908600711](https://doi.org/10.1023/a:1018908600711) | [1589401](https://www.ncbi.nlm.nih.gov/pubmed/1589401) | metadata signals extractable PD data (Emax) |
| `Cooper_1993.pdf` | Cooper DJ et al., Bicarbonate does not increase left vent…, The American review of resp… (1993) | pd | 4 | [10.1164/ajrccm/148.2.317](https://doi.org/10.1164/ajrccm/148.2.317) | [8342893](https://www.ncbi.nlm.nih.gov/pubmed/8342893) | metadata signals extractable PD data (Emax) |
| `Cui_2022.pdf` | Cui L et al., Antioxidant peptides derived from hydro…, Food research international… (2022) | pd | 4 | [10.1016/j.foodres.2022.111339](https://doi.org/10.1016/j.foodres.2022.111339) | [35651087](https://www.ncbi.nlm.nih.gov/pubmed/35651087) | metadata signals extractable PD data (IC50) |
| `Han_2003.pdf` | Han SJ, [The effects of a pulmonary rehabilitat…, Taehan Kanho Hakhoe chi (2003) | pd | 4 | [10.4040/jkan.2003.33.7.1008](https://doi.org/10.4040/jkan.2003.33.7.1008) | [15314379](https://www.ncbi.nlm.nih.gov/pubmed/15314379) | metadata signals extractable PD data (Emax) |
| `Izu_2017.pdf` | Izu H et al., Direct activation of GABAA receptors by…, Food chemistry (2017) | pd | 4 | [10.1016/j.foodchem.2016.07.048](https://doi.org/10.1016/j.foodchem.2016.07.048) | [27507485](https://www.ncbi.nlm.nih.gov/pubmed/27507485) | metadata signals extractable PD data (EC50) |
| `Liu_2013.pdf` | Liu Y et al., [Inactivation kinetics of Vibrio paraha…, Wei sheng wu xue bao = Acta… (2013) | pd | 4 |  | [23614238](https://www.ncbi.nlm.nih.gov/pubmed/23614238) | metadata signals extractable PD data (EC50) |
| `Loong_2018.pdf` | Loong C et al., Common food antimicrobials: effects on…, Asia Pacific journal of cli… (2018) | pd | 4 | [10.6133/apjcn.032017.24](https://doi.org/10.6133/apjcn.032017.24) | [29222888](https://www.ncbi.nlm.nih.gov/pubmed/29222888) | metadata signals extractable PD data (EC50) |
| `Mishra_2013.pdf` | Mishra GP et al., Inhibitory effect of paclitaxel and rap…, Molecular pharmaceutics (2013) | pd | 4 | [10.1021/mp400122m](https://doi.org/10.1021/mp400122m) | [23590802](https://www.ncbi.nlm.nih.gov/pubmed/23590802) | metadata signals extractable PD data (IC50) |
| `Mishra_2014.pdf` | Mishra GP et al., Antiangiogenic effect of docetaxel and…, Pharmaceutical research (2014) | pd | 4 | [10.1007/s11095-013-1188-z](https://doi.org/10.1007/s11095-013-1188-z) | [24065590](https://www.ncbi.nlm.nih.gov/pubmed/24065590) | metadata signals extractable PD data (IC50) |
| `Murthy_2014.pdf` | Murthy PS et al., Fermentative recovery of lipids and pro…, Journal of food science and… (2014) | pd | 4 | [10.1007/s13197-012-0730-z](https://doi.org/10.1007/s13197-012-0730-z) | [25190843](https://www.ncbi.nlm.nih.gov/pubmed/25190843) | metadata signals extractable PD data (EC50) |
| `Naghdi_2026.pdf` | Naghdi N et al., Probiotic potential and partial charact…, Microbial pathogenesis (2026) | pd | 4 | [10.1016/j.micpath.2025.108168](https://doi.org/10.1016/j.micpath.2025.108168) | [41224157](https://www.ncbi.nlm.nih.gov/pubmed/41224157) | metadata signals extractable PD data (EC50) |
| `Nancolas_2016.pdf` | Nancolas B et al., The anti-tumour agent lonidamine is a p…, The Biochemical journal (2016) | pd | 4 | [10.1042/BJ20151120](https://doi.org/10.1042/BJ20151120) | [26831515](https://www.ncbi.nlm.nih.gov/pubmed/26831515) | metadata signals extractable PD data (IC50) |
| `Nijsen_1999.pdf` | Nijsen JF et al., Holmium-166 poly lactic acid microspher…, European journal of nuclear… (1999) | pd | 4 | [10.1007/s002590050440](https://doi.org/10.1007/s002590050440) | [10398817](https://www.ncbi.nlm.nih.gov/pubmed/10398817) | metadata signals extractable PD data (Emax) |
| `Rinder_1996.pdf` | Rinder J et al., Capsaicin-, resiniferatoxin-, and lacti…, Pharmacology & toxicology (1996) | pd | 4 | [10.1111/j.1600-0773.1996.tb01384.x](https://doi.org/10.1111/j.1600-0773.1996.tb01384.x) | [8737969](https://www.ncbi.nlm.nih.gov/pubmed/8737969) | metadata signals extractable PD data (IC50) |
| `Shim_2007.pdf` | Shim CK et al., Inhibition effect of flavonoids on mono…, The Journal of pharmacy and… (2007) | pd | 4 | [10.1211/jpp.59.11.0008](https://doi.org/10.1211/jpp.59.11.0008) | [17976262](https://www.ncbi.nlm.nih.gov/pubmed/17976262) | metadata signals extractable PD data (IC50) |
| `Siltari_2012.pdf` | Siltari A et al., Effects of milk casein derived tripepti…, Arzneimittel-Forschung (2012) | pd | 4 | [10.1055/s-0032-1321846](https://doi.org/10.1055/s-0032-1321846) | [22918858](https://www.ncbi.nlm.nih.gov/pubmed/22918858) | metadata signals extractable PD data (IC50) |
| `Suzuki_2013.pdf` | Suzuki Y et al., Identification of antioxidants produced…, Bioscience, biotechnology,… (2013) | pd | 4 | [10.1271/bbb.121006](https://doi.org/10.1271/bbb.121006) | [23748762](https://www.ncbi.nlm.nih.gov/pubmed/23748762) | metadata signals extractable PD data (EC50) |
| `Wang_2017.pdf` | Wang X et al., Optimization, partial characterization…, International journal of bi… (2017) | pd | 4 | [10.1016/j.ijbiomac.2017.05.118](https://doi.org/10.1016/j.ijbiomac.2017.05.118) | [28551435](https://www.ncbi.nlm.nih.gov/pubmed/28551435) | metadata signals extractable PD data (EC50) |
| `Zhi_2025.pdf` | Zhi Q et al., Comparative and Correlation Analysis of…, Journal of food science (2025) | pd | 4 | [10.1111/1750-3841.70748](https://doi.org/10.1111/1750-3841.70748) | [41355595](https://www.ncbi.nlm.nih.gov/pubmed/41355595) | metadata signals extractable PD data (EC50) |
| `de_2019.pdf` | de la Mata A et al., Poly-l/dl-lactic acid films functionali…, Colloids and surfaces. B, B… (2019) | pgx | 5 | [10.1016/j.colsurfb.2019.01.054](https://doi.org/10.1016/j.colsurfb.2019.01.054) | [30716697](https://www.ncbi.nlm.nih.gov/pubmed/30716697) | metadata signals extractable PGX data (ABCG2) |

<sub>queue written 2026-12-15 11:08 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdelsattar_2026 | irrelevant | 0 | 0 | The study is a metabolomic biomarker analysis for liver disease, not a pharmacokinetic study of d-lactic acid. |
| popPK | Ait_2026 | irrelevant | 0 | 0 | The paper is a food science study on cheese quality and does not involve the pharmacokinetics of d-lactic acid. |
| PGx | Akasaka_2016 | not_relevant | 0 | 0 | The paper investigates the association between CYP2C19 variants and microvascular angina/EET levels, not the pharmacokinetics or pharmacodynamics of d_lactic_acid. |
| PGx | Akasaka_2016_2 | not_relevant | 0 | 0 | The paper investigates CYP2C19 polymorphisms in relation to coronary microvascular disorder and inflammation, not the pharmacokinetics or pharmacodynamics of d_lactic_acid. |
| PGx | Akasaka_2017 | not_relevant | 0 | 0 | The paper investigates the effect of CYP2C19 variants on EET/DHET levels and inflammation in microvascular angina, not the pharmacokinetics or pharmacodynamics of d_lactic_acid. |
| popPK | Aminzare_2022 | irrelevant | 0 | 0 | The paper investigates the antimicrobial and antioxidant properties of Ziziphora tenuior essential oil in beef sausage, not the pharmacokinetics of d-lactic acid. |
| PGx | Anhê_2008 | not_relevant | 0 | 0 | The paper describes cytochemical characterization of insect salivary glands and does not involve pharmacogenomics or the pharmacokinetics of d-lactic acid. |
| popPK | Annas_2020 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro screening of LDH inhibitors, not the pharmacokinetics of d-lactic acid. |
| popPK | Argenziano_2022 | irrelevant | 0 | 0 | The paper is a materials science study on lignin extraction from nut shells using lactic acid as a solvent component, not a pharmacokinetic study of D-lactic acid. |
| popPK | Atey_2026 | irrelevant | 0 | 0 | The paper is an in vitro study on the corrosion of orthodontic wires, not a pharmacokinetic study of d-lactic acid. |
| popPK | Ayuste_2006 | irrelevant | 0 | 0 | The study investigates the effects of d-lactic acid on apoptosis and cytokines in swine, not its pharmacokinetic parameters (CL, V, etc.). |
| PGx | Babich_1998 | not_relevant | 0 | 0 | The paper studies the in vitro toxicity of sodium nitroprusside on endothelial cells and does not involve d_lactic_acid or any pharmacogenomic analysis. |
| PGx | Bachmann_2012 | not_relevant | 0 | 0 | The paper discusses microbial evolution of Lactococcus lactis, not the pharmacogenomics of the drug d-lactic acid. |
| popPK | Bao_2014 | irrelevant | 0 | 0 | The study measures serum D-lactate levels as a biomarker of intestinal barrier damage, not as a pharmacokinetic parameter (CL, V, etc.) for the drug d_lactic_acid. |
| popPK | Bardin_2023 | irrelevant | 0 | 0 | The study investigates the genetic cause of gout and reports d-lactate concentrations as a diagnostic biomarker, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for d-lactic acid. |
| popPK | Barnard_1995 | irrelevant | 0 | 0 | The paper evaluates the antiviral activity of anthraquinones and mentions lactic acid dehydrogenase only as a cytotoxicity assay, not as a pharmacokinetic subject. |
| popPK | Barnes_2020 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of lactic acid's role in cancer cell resistance to Akt inhibition, not a pharmacokinetic study of d-lactic acid disposition. |
| popPK | Batsios_2026 | irrelevant | 0 | 0 | The paper focuses on the metabolic role of lactate in glioma cells and deuterium metabolic imaging, not on the pharmacokinetic disposition parameters (CL, V, etc.) of d-lactic acid as a drug. |
| popPK | Bazan_2026 | irrelevant | 0 | 0 | The paper is a study on 3D printing metrology and has no relation to the pharmacokinetics of d_lactic_acid. |
| popPK | Bertuoli_2019 | irrelevant | 0 | 0 | The paper describes the synthesis and characterization of electrospun polymer fibers for tissue engineering, not the pharmacokinetics of d-lactic acid. |
| PGx | Bloor_1985 | not_relevant | 0 | 0 | The paper compares the hemodynamic effects of sodium nitroprusside and ATP in dogs and does not report any pharmacogenomic effects on the PK or PD of d_lactic_acid. |
| PGx | Bokulich_2012 | not_relevant | 0 | 0 | The paper describes a microbiological identification method for lactic acid bacteria in fermentation, not a pharmacogenomic study of d-lactic acid pharmacokinetics or pharmacodynamics. |
| popPK | Braun_2026 | irrelevant | 0 | 0 | The paper describes a materials science application of lactate for hydrogel formation in cell models, not a pharmacokinetic study of d-lactic acid. |
| PGx | Buron-Moles_2019 | not_relevant | 0 | 0 | The paper studies carbohydrate metabolism in lactic acid bacteria, not the pharmacokinetics or pharmacodynamics of d-lactic acid in humans. |
| popPK | Cao_2015 | irrelevant | 0 | 0 | The paper studies the neurotoxicity of hoiamide A in neurons and mentions lactic acid dehydrogenase (LDH) as a marker of cell death, but does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Chen_2021 | irrelevant | 0 | 0 | The paper is a systematic review on taurine supplementation and exercise performance, not a pharmacokinetic study of d-lactic acid. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The study focuses on curcumin nanoformulations for hearing loss and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Chourasia_2025 | irrelevant | 0 | 0 | The paper focuses on the bioactivity of peptides in fermented cheese and does not contain any pharmacokinetic data for d-lactic acid. |
| popPK | Chu_1998 | irrelevant | 0 | 0 | The study focuses on the antiviral agent L-FMAU, and lactic acid is only mentioned as a byproduct in in-vitro toxicity assays, not as the subject of pharmacokinetic analysis. |
| popPK | Chu_2020 | irrelevant | 0 | 0 | no_text gate: only 302 chars of text extracted (&lt; 400) |
| popPK | Chuah_2019 | irrelevant | 0 | 0 | The study investigates the cytotoxic effects of Lactobacillus plantarum metabolites on cancer cells and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Connor_1983 | relevant | 8 | 2 | The study reports quantitative PK parameters (clearance ratios, renal excretion) for D-lactic acid in humans, but specific numeric values for clearance or volume are not explicitly listed in the provided text. |
| popPK | Cooper_1993 | irrelevant | 0 | 0 | The study investigates the hemodynamic effects of L-lactic acid infusion on left ventricular contractility in pigs, not the pharmacokinetic disposition parameters (CL, V, etc.) of D-lactic acid. |
| popPK | Costa_2012 | irrelevant | 0 | 0 | The paper is an in vitro study on antileishmanial nanoparticles and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Cruz_2026 | irrelevant | 0 | 0 | The paper is a meta-analysis on silage storage and fermentation, not a pharmacokinetic study of d-lactic acid. |
| popPK | Cui_2009 | irrelevant | 0 | 0 | The study focuses on the transport kinetics of gamma-hydroxybutyrate (GHB) in cell lines, using d-lactic acid only as a substrate/inhibitor for the transporter, not as the subject of a pharmacokinetic study. |
| popPK | Cui_2022 | irrelevant | 0 | 0 | The paper investigates antioxidant peptides from milk proteins and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Deja_2009 | irrelevant | 0 | 0 | The study focuses on diazoxide cardioprotection and measures lactic acid extraction ratios as a metabolic marker, not the pharmacokinetic parameters (CL, V, etc.) of d-lactic acid. |
| popPK | Derbali_2019 | irrelevant | 0 | 0 | The paper focuses on the formulation and in vitro/in silico characterization of levofloxacin nanocarriers for pulmonary delivery, with no pharmacokinetic data for d-lactic acid. |
| PGx | Desguin_2018 | not_relevant | 0 | 0 | The paper describes the biosynthesis of a bacterial enzyme cofactor and is unrelated to human pharmacogenomics or the pharmacokinetics of d-lactic acid. |
| popPK | Deshmukh_2027 | irrelevant | 0 | 0 | The paper is a review of electrospun nanofibers for biomedical applications and does not contain pharmacokinetic data for d_lactic_acid. |
| PGx | Fan_2025 | not_relevant | 0 | 0 | The paper reports clinical outcomes and metabolic biomarkers (lactic acid levels) in patients with methylmalonic acidemia, not the pharmacokinetics or pharmacodynamics of d-lactic acid as a drug. |
| PGx | Fang_2022 | not_relevant | 0 | 0 | The paper studies lactic acid resistance in E. coli bacteria, not the pharmacokinetics or pharmacodynamics of lactic acid in humans. |
| popPK | Fischer_1975 | irrelevant | 0 | 0 | The study investigates the effects of gentamicin on cell physiology and lactic acid production in tissue culture, not the pharmacokinetics of d-lactic acid. |
| popPK | Forsberg_2004 | irrelevant | 0 | 0 | The study investigates ultrasound contrast agents (microbubbles) and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Gibbs_2013 | irrelevant | 0 | 0 | The paper describes an in vitro assay for contact sensitizers and does not report pharmacokinetic parameters for d_lactic_acid. |
| popPK | Gill_1986 | irrelevant | 2 | 1 | The study reports rumen fermentation fluxes and compartmental models for lactic acid metabolism in sheep, not systemic pharmacokinetic parameters (CL, V, ka) for d_lactic_acid as a drug. |
| popPK | González-Quijano_2014 | irrelevant | 0 | 0 | The paper studies the growth kinetics of lactic acid bacteria in food fermentation, not the pharmacokinetics of the drug d-lactic acid. |
| popPK | Gowans_2026 | irrelevant | 0 | 0 | The paper is a review on organ-on-chip technologies for long-acting therapeutics and does not report any pharmacokinetic parameters for d_lactic_acid. |
| popPK | Grindy_2023 | irrelevant | 0 | 0 | The study focuses on the delivery of bupivacaine and ketorolac, not d_lactic_acid, and does not report PK parameters for the target drug. |
| popPK | Gu_2023 | irrelevant | 0 | 0 | The paper investigates the antibacterial activity of canagliflozin against MRSA and mentions lactic acid only as a bacterial metabolic marker, not as a subject drug for pharmacokinetic analysis. |
| popPK | Guo_1994 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of lactate's effect on sodium channels in guinea pig myocytes, not a pharmacokinetic study of d-lactic acid disposition. |
| PGx | Guo_2025 | not_relevant | 0 | 0 | The paper investigates the mechanism of gemcitabine resistance in ovarian cancer via GDF15 and cholesterol metabolism, and does not report pharmacogenomic effects on the PK or PD of d_lactic_acid. |
| PGx | Gupta_2017 | not_relevant | 0 | 0 | The paper discusses metabolic engineering of CHO cells for antibody production, not the pharmacogenomics of d-lactic acid as a drug. |
| popPK | Gustafsson_1994 | irrelevant | 0 | 0 | The study investigates the effect of carrots and lactic acid on glycaemic response and satiety, not the pharmacokinetics of d-lactic acid. |
| popPK | Hamada_1997 | relevant | 9 | 0 | The study reports the pharmacokinetic parameters (Vd and t1/2) for D-lactate in humans, but the specific numeric values are not present in the provided evidence text. |
| popPK | Han_2003 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| popPK | Han_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Icariin (ICA) in a polymeric micelle formulation, not d_lactic_acid. |
| popPK | Han_2023 | irrelevant | 0 | 0 | The study focuses on the immunomodulatory effects of d-lactate in a tumor microenvironment and does not report pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | He_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dexmedetomidine, and d-lactic acid is only measured as a biomarker of inflammation, not as the subject of a PK model. |
| PGx | He_2023 | not_relevant | 0 | 0 | The paper investigates the mechanism of gemcitabine resistance in cholangiocarcinoma and does not report pharmacogenomic effects on the PK/PD of d-lactic acid. |
| PGx | Higashimura_2016 | not_relevant | 0 | 0 | The paper investigates the effect of agaro-oligosaccharides on gut microbiota and colon tumorigenesis in mice, with no mention of pharmacogenomics or d-lactic acid as a drug. |
| popPK | Hong_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of metformin, and lactic acid is only measured as a biomarker of tolerability, not as the subject drug for PK parameter estimation. |
| popPK | Hosford_2018 | irrelevant | 0 | 0 | The paper focuses on GPR4 receptor biology and the antagonist NE 52-QQ57, using l-lactic acid only as a modulator in in-vitro assays, with no PK parameters for d-lactic acid. |
| popPK | Hu_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and biodistribution of a drug delivery vehicle (PLA-PEO-RGD micelles) loaded with paclitaxel, not the pharmacokinetics of d-lactic acid itself. |
| PGx | Huang_2016 | not_relevant | 0 | 0 | The paper discusses genomic selection for wheat agronomic traits, not pharmacogenomics or drug pharmacokinetics. |
| PGx | Hussain_2024 | not_relevant | 0 | 0 | The paper investigates the effect of a probiotic on uric acid levels and does not report any pharmacogenomic effects on the PK or PD of d-lactic acid. |
| popPK | Hwang_2026 | irrelevant | 0 | 0 | The paper is a review of intravaginal formulations for vaginal disorders and does not report pharmacokinetic parameters for d-lactic acid. |
| PGx | Israels_1976 | not_relevant | 0 | 0 | The paper discusses the clinical causes of lactic acidosis in children and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of d-lactic acid. |
| popPK | Izu_2017 | irrelevant | 0 | 0 | no_text gate: only 96 chars of text extracted (&lt; 400) |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a narrative review on probiotics and plant bioactives and does not report pharmacokinetic parameters for d_lactic_acid. |
| popPK | Jagannathan_2026 | irrelevant | 0 | 0 | The paper focuses on metabolic modeling of T cells in bioreactors and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Jain_2025 | irrelevant | 0 | 0 | The study uses D-lactate as a biomarker for bacterial translocation in biliary atresia, not as a subject drug for pharmacokinetic parameter estimation. |
| PGx | Janssens_2012 | not_relevant | 0 | 0 | The paper discusses food microbiology and sausage fermentation, not pharmacogenomics or the pharmacokinetics of d-lactic acid. |
| popPK | Jia_2025 | irrelevant | 0 | 0 | The paper focuses on the formulation and stability of an enrofloxacin-colistin combination, not the pharmacokinetics of d_lactic_acid. |
| popPK | Jiang_2020 | irrelevant | 0 | 0 | The study measures D-lactic acid as a biomarker for intestinal permeability in a rat model, not as a subject drug for pharmacokinetic analysis. |
| popPK | Jons_2025 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of broadly neutralizing antibodies (bnAbs) in hydrogel formulations, not d-lactic acid. |
| popPK | Junne_2011 | irrelevant | 0 | 0 | The paper describes a bioreactor system for bacterial cultivation and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Kanapka_1983 | irrelevant | 0 | 0 | The paper studies bacterial catabolism of arginine and lactic acid production in salivary sediment, not the pharmacokinetics of d-lactic acid as a drug. |
| popPK | Kapetanakou_2014 | irrelevant | 0 | 0 | The study focuses on food preservation and microbial analysis of pork meat, not the pharmacokinetics of d-lactic acid. |
| popPK | Karabagias_2024 | irrelevant | 0 | 0 | The paper describes the development of food packaging films using poly-L-lactic acid (PLA) and carvacrol, focusing on material properties and antimicrobial activity, not the pharmacokinetics of d-lactic acid. |
| popPK | Kempaiah_2019 | irrelevant | 0 | 0 | The paper is an in-vitro biochemical study of an enzyme (phosphoglycolate phosphatase) in Plasmodium, not a pharmacokinetic study of d-lactic acid. |
| PGx | Kojima_2006 | not_relevant | 0 | 0 | The paper focuses on tissue engineering and cell attachment to polymers, not pharmacogenomics or the pharmacokinetics of d-lactic acid. |
| popPK | Komez_2020 | irrelevant | 0 | 0 | The paper describes a 3D bone tumor model and the efficacy of Doxorubicin, with no pharmacokinetic data for d-lactic acid. |
| popPK | LaManna_1993 | irrelevant | 2 | 2 | The study measures blood-brain barrier transport kinetics (influx/diffusion coefficients) rather than systemic pharmacokinetic parameters (CL, V, ka) for D-lactic acid. |
| popPK | Lacorte_2026 | irrelevant | 0 | 0 | The paper studies microbial counts in cheese starter culture and contains no pharmacokinetic data for d-lactic acid. |
| popPK | Lanier_2022 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of platelet aggregation in equine blood, not a pharmacokinetic study of d-lactic acid. |
| PGx | Laroute_2017 | not_relevant | 0 | 0 | The paper discusses the biodiversity and metabolic phenotypes of the bacterium Lactococcus lactis, not the pharmacogenomics of the drug d-lactic acid. |
| popPK | Lawson_2020 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of platelet aggregation in canine blood, not a pharmacokinetic study of d-lactic acid. |
| popPK | Le_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for meropenem, not d_lactic_acid. |
| PGx | Lee_2023 | not_relevant | 0 | 0 | The paper investigates host genetic effects on gut microbiota composition in horses, not the pharmacokinetics or pharmacodynamics of d-lactic acid as a drug. |
| popPK | Lee_2025 | irrelevant | 0 | 0 | The study analyzes jugular bulb lactate levels as a diagnostic marker for cerebral perfusion in minipigs, not the pharmacokinetic disposition parameters (CL, V, etc.) of d-lactic acid. |
| popPK | Li_2015 | irrelevant | 0 | 0 | The paper studies the antioxidant and anti-hypoxic properties of a mushroom extract, and lactic acid is only measured as a biomarker of hypoxia, not as a subject drug for pharmacokinetic analysis. |
| PGx | Li_2018 | not_relevant | 0 | 0 | The paper evaluates the safety of a probiotic strain and notes it does not produce D-lactic acid, but it does not report pharmacogenomic effects on the PK/PD of D-lactic acid as a drug. |
| PGx | Li_2020 | not_relevant | 0 | 0 | The study investigates the genetic heritability of plasma metabolites in beef cattle, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Li_2022 | not_relevant | 0 | 0 | The paper investigates the probiotic effects of lactic acid bacteria on hyperuricemia in rats and does not report any pharmacogenomic effects on the PK or PD of d-lactic acid. |
| PGx | Li_2024 | not_relevant | 0 | 0 | The paper investigates lactic acid metabolism genes in hepatocellular carcinoma prognosis, not the pharmacokinetics or pharmacodynamics of d-lactic acid as a drug. |
| PGx | Li_2024_2 | not_relevant | 0 | 0 | The paper describes a bacterial metabolic pathway for phloroglucinol degradation and does not involve human pharmacogenomics or the drug d-lactic acid. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a review on natural polysaccharide hydrogels for colorectal cancer and does not contain pharmacokinetic data for d-lactic acid. |
| PGx | Li_2026_2 | not_relevant | 0 | 0 | The paper studies the effect of a probiotic on hyperuricemia and does not report any pharmacogenomic effects on the PK/PD of d-lactic acid. |
| PGx | Li_2026_3 | not_relevant | 0 | 0 | The paper investigates the effect of alginate on hyperuricemia via gut microbiota modulation and does not report any pharmacogenomic effects on the PK or PD of d_lactic_acid. |
| popPK | Liggins_2001 | irrelevant | 0 | 0 | The study focuses on the in vitro release of paclitaxel from poly(L-lactic acid) microspheres, not the pharmacokinetics of d-lactic acid. |
| PGx | Lim_2021 | not_relevant | 0 | 0 | The paper describes a drug delivery system for siRNA and photodynamic therapy in cancer cells, with no mention of d-lactic acid pharmacokinetics or pharmacogenomics. |
| popPK | Liu_2013 | irrelevant | 0 | 0 | The study investigates the antimicrobial inactivation kinetics of bacteria by lactic acid, not the pharmacokinetics of d-lactic acid in a biological system. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper is a microbiology study on anaerobic bioreactor communities and chain elongation, not a pharmacokinetic study of d-lactic acid. |
| PGx | Liu_2026 | not_relevant | 0 | 0 | The paper investigates the role of gut microbiota and tryptophan metabolites in renal fibrosis, not the pharmacogenomics of d-lactic acid. |
| popPK | Loong_2018 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| popPK | Lorenz_2005 | relevant | 8 | 0 | The study describes a PK analysis (one/two-compartment, renal clearance) of D-lactate in calves, but no specific numeric parameter values are provided in the evidence. |
| popPK | Lupo_1990 | irrelevant | 2 | 2 | The study measures hepatic transport kinetics and extraction ratios for D-lactate in rats, but does not report systemic population pharmacokinetic parameters (CL, V, ka) for D-lactate as a drug. |
| popPK | Lv_2014 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro evaluation of curcumin-loaded micelles, not the pharmacokinetics of d-lactic acid. |
| PGx | Ma_2012 | not_relevant | 0 | 0 | The paper studies the cytotoxicity of anticancer drugs (temozolomide, ifosfamide) using a tissue model, not the pharmacokinetics or pharmacodynamics of d_lactic_acid. |
| popPK | Mahmoud_2019 | irrelevant | 0 | 0 | The paper describes the development of polymeric fibers for delivering a peptide (BAR) to inhibit bacterial biofilms and does not contain any pharmacokinetic data for d-lactic acid. |
| popPK | Makino_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of polymeric micelles (Lactosomes) composed of poly(lactic acid) blocks, not the pharmacokinetics of the drug d-lactic acid itself. |
| popPK | Malinovsky_1995 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of bupivacaine in rabbits, using poly-d,l-lactic acid only as a polymer carrier, not as the subject drug for PK analysis. |
| popPK | Mallard_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a fluorescent probe (FAM) released from poly(DL-lactic acid) microparticles, not the pharmacokinetics of d-lactic acid itself. |
| popPK | March_1994 | irrelevant | 0 | 0 | The study focuses on the local delivery of a colchicine analogue using lactic acid/glycolic acid microspheres in an in vitro cell culture model, not the pharmacokinetics of d-lactic acid. |
| popPK | Mastropietro_2015 | irrelevant | 0 | 0 | The paper describes the generation of reporter cell lines for NF-κB activation and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Mays_2020 | irrelevant | 0 | 0 | The paper describes an in vitro assay for mucus adhesion of probiotics and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | McCarthy_2026 | irrelevant | 0 | 0 | The study is a metabolomic analysis of exercise-induced changes in plasma metabolites (including lactic acid) in humans, not a pharmacokinetic study reporting disposition parameters (CL, V, ka) for d-lactic acid. |
| popPK | McDonald_2020 | irrelevant | 0 | 0 | The paper is an immunology study investigating the role of D-lactate in pathogen clearance by Kupffer cells, not a pharmacokinetic study of D-lactic acid disposition. |
| PGx | Mera_2007 | not_relevant | 0 | 0 | The paper studies the enzyme PduO in Lactobacillus reuteri and its role in cobalamin metabolism, not the pharmacokinetics or pharmacodynamics of d-lactic acid in humans. |
| PGx | Miao_2024 | not_relevant | 0 | 0 | The paper investigates the role of gut microbiota and metabolites in membranous nephropathy, not the pharmacogenomics of d-lactic acid. |
| popPK | Miao_2026 | irrelevant | 0 | 0 | The study focuses on endothelial injury biomarkers in pediatric sepsis and mentions lactic acid only as a clinical laboratory parameter, not as a subject of pharmacokinetic analysis. |
| PGx | Min_2014 | not_relevant | 0 | 0 | The paper studies the metabolic effect of the PNPLA3 gene on lactic acid production in hepatoma cells, not the pharmacokinetics or pharmacodynamics of d-lactic acid as a drug. |
| popPK | Min_2025 | irrelevant | 0 | 0 | The paper is a review of GLP-1 receptor agonists (exenatide, liraglutide, etc.) and does not contain any data or parameters for d_lactic_acid. |
| popPK | Mishra_2013 | irrelevant | 0 | 0 | The study focuses on the in vitro anti-angiogenic effects of paclitaxel and rapamycin micelles, not the pharmacokinetics of d-lactic acid. |
| popPK | Mishra_2014 | irrelevant | 0 | 0 | The study focuses on the antiangiogenic effects of docetaxel and everolimus in nanocarriers, not the pharmacokinetics of d-lactic acid. |
| PGx | Morgan_1980 | not_relevant | 0 | 0 | The paper describes a metabolic variant in cell lines regarding glycolysis and lactic acid production, not a pharmacogenomic effect on the PK/PD of the drug d_lactic_acid. |
| popPK | Mozdzen_2017 | irrelevant | 0 | 0 | The paper is a biomaterials study on poly-lactic acid (PLA) fibers for tendon repair and contains no pharmacokinetic data for d-lactic acid. |
| popPK | Mumper_1991 | irrelevant | 0 | 0 | The paper describes a radiation therapy agent using Poly(L-lactic acid) microspheres, not the pharmacokinetics of d-lactic acid as a drug. |
| popPK | Mumper_1992 | irrelevant | 0 | 0 | The paper describes the physical characteristics of poly(L-lactic acid) microspheres for radiation therapy, not the pharmacokinetics of d-lactic acid. |
| popPK | Murthy_2014 | irrelevant | 0 | 0 | The paper is a food science study on fermentation of fish waste and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Mwesige_2026 | irrelevant | 0 | 0 | The paper is a scoping review on the cervicovaginal microbiome and HPV clearance, mentioning D-lactic acid only as a proposed mechanism for pH regulation, not as a subject of pharmacokinetic analysis. |
| popPK | Naghdi_2026 | irrelevant | 0 | 0 | The paper focuses on the characterization of exopolysaccharides from lactic acid bacteria, not the pharmacokinetics of d-lactic acid. |
| popPK | Nakamura_2016 | irrelevant | 0 | 0 | The paper focuses on the isolation and pharmacological activity (vasorelaxation) of lactoylcholine, not the pharmacokinetics of d-lactic acid. |
| popPK | Nancolas_2016 | irrelevant | 0 | 0 | no_text gate: only 141 chars of text extracted (&lt; 400) |
| popPK | Nath_2016 | irrelevant | 0 | 0 | The paper describes the mechanism of action of lonidamine on l-lactic acid transporters and is not a pharmacokinetic study of d-lactic acid. |
| popPK | Nawaz_2018 | irrelevant | 0 | 0 | The paper is a materials science study on sodium niobate nanocubes where lactic acid is used only as a sacrificial agent for photocatalysis, not as a subject for pharmacokinetic analysis. |
| popPK | Nielsen_1991 | irrelevant | 0 | 0 | The paper describes a microbial fermentation model for lactic acid production by bacteria, not the pharmacokinetics of d-lactic acid in a host organism. |
| popPK | Nijsen_1999 | irrelevant | 0 | 0 | The paper describes the production and stability of Holmium-166 poly lactic acid microspheres for radionuclide therapy, not the pharmacokinetics of d-lactic acid. |
| popPK | Nikolajsen_1991 | irrelevant | 0 | 0 | The paper describes microbial growth kinetics of Streptococcus cremoris, not the pharmacokinetics of d-lactic acid in a host organism. |
| popPK | Nilsson_1975 | irrelevant | 0 | 0 | The study measures lactic acid production as a metabolic byproduct of glycolysis in rat ovaries, not the pharmacokinetic disposition of d-lactic acid as a drug. |
| PGx | Novik_2006 | not_relevant | 0 | 0 | The paper discusses probiotic bacteria and protein metabolism in animals, not the pharmacogenomics of d-lactic acid. |
| popPK | Nunn_2021 | irrelevant | 0 | 0 | The study measures D-lactic acid concentrations in vaginal fluid as a biomarker of microbiome changes, not as a pharmacokinetic parameter (clearance, volume, etc.) for the drug d_lactic_acid. |
| popPK | Olli_2015 | irrelevant | 0 | 0 | The study measures postprandial plasma lactic acid concentrations as a metabolic biomarker in response to dietary fiber, but does not report pharmacokinetic parameters (CL, V, ka) for d-lactic acid as a drug. |
| popPK | Olson_2026 | irrelevant | 0 | 0 | The paper studies bacterial populations in poultry litter and does not involve the pharmacokinetics of d-lactic acid. |
| popPK | Otto_2016 | irrelevant | 0 | 0 | The study investigates the anticancer mechanisms of fermented wheat germ extract in vitro and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Overgaard_2010 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of muscle contraction dynamics using lactic acid as an acidifying agent, not a pharmacokinetic study of d-lactic acid disposition. |
| PGx | Pentiuk_2004 | not_relevant | 0 | 0 | The paper is a review of CYP2E1 and does not report pharmacogenomic effects on the PK/PD of d_lactic_acid. |
| popPK | Persson_2001 | irrelevant | 0 | 0 | The paper describes an industrial chemical process for converting sodium lactate to lactic acid using electrodialysis, not a pharmacokinetic study. |
| popPK | Poeze_2003 | irrelevant | 0 | 0 | The study is an observational clinical investigation correlating D-lactate levels with gastric tonometry in septic shock, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for D-lactic acid. |
| PGx | Porfireva_1980 | not_relevant | 0 | 0 | The paper studies bacterial enzyme activity and lactic acid accumulation in Serratia marcescens, not human pharmacogenomics or the pharmacokinetics of d-lactic acid. |
| popPK | Qi_2026 | irrelevant | 0 | 0 | The paper studies the pharmacology of triciribine in ALL, not the pharmacokinetics of d_lactic_acid. |
| popPK | Qin_2026 | irrelevant | 0 | 0 | The paper focuses on an AI framework for drug delivery design and does not report specific pharmacokinetic parameters for d-lactic acid. |
| popPK | Quintana_2020 | irrelevant | 0 | 0 | The paper studies lactic acid bacteria (microorganisms) in dairy sheep milk, not the pharmacokinetics of the chemical compound d-lactic acid. |
| popPK | Raley-Susman_1992 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of excitotoxin effects on hippocampal cell metabolism, not a pharmacokinetic study of d-lactic acid. |
| popPK | Ranjan_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of curcumin nanoparticles, not d_lactic_acid. |
| popPK | Reilly_1991 | irrelevant | 0 | 0 | The study investigates the vascular pharmacodynamics of the mouse spleen using lactic acid as a vasoactive agent, not the pharmacokinetics of d-lactic acid. |
| popPK | Rinder_1996 | irrelevant | 0 | 0 | The study investigates the vascular and receptor-mediated effects of lactic acid in pig nasal mucosa, not its pharmacokinetic disposition parameters. |
| popPK | Rodrigues_2021 | irrelevant | 0 | 0 | The paper is a study on chitin extraction and phytotoxicity using lactic acid as a solvent component, not a pharmacokinetic study of d-lactic acid. |
| popPK | Roesch_2025 | irrelevant | 0 | 0 | The paper focuses on the pharmacodynamics and resistance mechanisms of antimalarial drugs (mefloquine and piperaquine) in Plasmodium falciparum, not the pharmacokinetics of d-lactic acid. |
| popPK | Rogalska_2024 | irrelevant | 0 | 0 | The paper is a food science study on yogurt enriched with cocoa phenolics and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Sahin_2025 | irrelevant | 0 | 0 | The study focuses on MRI image reconstruction and rate constant mapping for pyruvate-to-lactate conversion, not the pharmacokinetic disposition parameters (CL, V, etc.) of d-lactic acid as a drug. |
| popPK | Sahu_2026 | irrelevant | 0 | 0 | The paper is a review of Candida albicans pathogenesis and antifungal therapies, containing no pharmacokinetic data for d_lactic_acid. |
| PGx | Salas_2017 | not_relevant | 0 | 0 | The paper discusses genetic factors affecting pork quality and lactic acid metabolism in pigs, not the pharmacokinetics or pharmacodynamics of d-lactic acid as a drug in humans. |
| popPK | Sanches_2026 | irrelevant | 0 | 0 | The paper focuses on biomarkers for papillary thyroid cancer using machine learning and omics data, with no mention of d-lactic acid pharmacokinetics. |
| PGx | Sandes_2014 | not_relevant | 0 | 0 | The paper describes bacterial species identification methods and does not involve human pharmacogenomics or the pharmacokinetics of d-lactic acid. |
| PGx | Sandrine_2025 | not_relevant | 0 | 0 | The paper studies the pharmacological effects of a plant extract on vaginal dysbiosis and cardiovascular risk factors, not the pharmacogenomics of d-lactic acid. |
| popPK | Schäpertöns_2026 | irrelevant | 0 | 0 | The paper focuses on bioprocess engineering and antibody glycosylation in CHO cells, not the pharmacokinetics of d-lactic acid. |
| popPK | Shangraw_1994 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dichloroacetate (DCA), not for d-lactic acid, which is only measured as a clinical biomarker for acidosis. |
| popPK | Shen_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of metformin, not d-lactic acid; lactic acid is only mentioned as a biomarker for adverse effects. |
| popPK | Shim_2007 | irrelevant | 0 | 0 | The study focuses on flavonoid inhibition of MCT1 in Caco-2 cells using benzoic acid as a probe, not on the pharmacokinetic parameters of d-lactic acid. |
| popPK | Shu_2024 | irrelevant | 0 | 0 | The study focuses on the development of LDHA inhibitors and in vitro enzyme activity assays, not the pharmacokinetics of d-lactic acid. |
| popPK | Shu_2026 | irrelevant | 0 | 0 | The paper focuses on microbial fermentation of traditional Chinese medicine and flavonoid transformation, containing no pharmacokinetic data for d-lactic acid. |
| popPK | Siltari_2012 | irrelevant | 0 | 0 | The study investigates the in vitro effects of milk tripeptides on endothelial enzymes and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Singh_2016 | irrelevant | 0 | 0 | The study focuses on docetaxel delivery using poly-lactic acid micelles, not the pharmacokinetics of d-lactic acid as a drug. |
| popPK | Smith_1986 | relevant | 8 | 2 | The study describes the pharmacokinetics of D-lactic acid in rats and humans, noting distribution to total body water and similar elimination, but specific quantitative parameters (CL, V, t1/2) are not explicitly listed in the provided text. |
| PGx | Solieri_2010 | not_relevant | 0 | 0 | The paper characterizes lactic acid bacteria strains for wine fermentation and does not involve human pharmacogenomics or the drug d-lactic acid. |
| popPK | Spires_1983 | irrelevant | 0 | 0 | The study is an in vitro rumen fermentation experiment measuring the effect of ionophores on lactic acid production, not a pharmacokinetic study of d-lactic acid disposition. |
| popPK | Stasiłowicz-Krzemień_2024 | irrelevant | 0 | 0 | The paper is a study on the extraction of curcuminoids from turmeric using supercritical CO2 and natural deep eutectic solvents, and does not contain any pharmacokinetic data for d-lactic acid. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics and mechanism of action of α-asaronol in zebrafish and mice, not the pharmacokinetics of d-lactic acid. |
| popPK | Suzuki_2013 | irrelevant | 0 | 0 | The paper identifies antioxidant compounds (HPLA and ILA) produced by bacteria and reports in-vitro EC50 values, containing no pharmacokinetic parameters for d-lactic acid. |
| PGx | Szutowska_2021 | not_relevant | 0 | 0 | The paper studies food fermentation of kale juice by bacteria, not human pharmacogenomics or the pharmacokinetics of d-lactic acid. |
| popPK | Tabet_2016 | irrelevant | 0 | 0 | The paper describes a 3D printed in vitro model for drug release studies in mucopolysaccharidosis type I and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Tan_2015 | irrelevant | 0 | 0 | The study measures serum D-lactate levels as a biomarker of intestinal barrier damage in rats, not the pharmacokinetic disposition parameters (CL, V, etc.) of D-lactic acid as a drug. |
| PGx | Tang_2016 | not_relevant | 0 | 0 | The paper studies the mechanism of a herbal capsule in mice and does not report any pharmacogenomic effects on the PK or PD of d-lactic acid. |
| popPK | Teng_2025 | irrelevant | 0 | 0 | The paper focuses on nanomedicine delivery of a PAR2 antagonist (AZ3451) for analgesia and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Teplinsky_1990 | irrelevant | 0 | 0 | The study investigates the hemodynamic effects of lactic acidosis on cardiac function in dogs, not the pharmacokinetic disposition parameters (CL, V, etc.) of d-lactic acid. |
| popPK | Tian_2026 | irrelevant | 0 | 0 | The paper is a review on piezocatalytic therapy for periodontitis and does not contain any pharmacokinetic data for d-lactic acid. |
| popPK | Tkaczenko_2026 | irrelevant | 0 | 0 | The paper is a narrative review on beetroot phytochemistry and nitrate metabolism, containing no pharmacokinetic data for d-lactic acid. |
| popPK | Tobin_2025 | irrelevant | 0 | 0 | The study focuses on vaginal microbial communities and hormone concentrations, not the pharmacokinetics of d-lactic acid. |
| popPK | Todorov_2008 | irrelevant | 0 | 0 | The paper studies probiotic lactic acid bacteria strains, not the pharmacokinetics of the chemical compound d-lactic acid. |
| popPK | Tsai_2015 | irrelevant | 0 | 0 | The paper studies antimicrobial peptides from Lactobacillus casei in cancer cells and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Ulmer_2023 | irrelevant | 0 | 0 | The paper describes a bioreactor system for microbial co-cultures and reports amino acid metabolic fluxes, not pharmacokinetic parameters for d-lactic acid. |
| PGx | Ursulino_2026 | not_relevant | 0 | 0 | The paper investigates biomarkers and genetic associations in COVID-19 patients, not the pharmacokinetics or pharmacodynamics of d_lactic_acid as a drug. |
| popPK | Veciana-Galindo_2026 | irrelevant | 0 | 0 | The study investigates the effects of a probiotic on gut microbiota and metabolic parameters in mice and in vitro, containing no pharmacokinetic data for d-lactic acid. |
| popPK | Veninga_1981 | irrelevant | 0 | 0 | The study investigates the effects of ozone exposure on enzyme systems in mice and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Vázquez_2011 | irrelevant | 0 | 0 | The study focuses on the toxicodynamic effects of lactic acid on bacterial growth, not the pharmacokinetics of d_lactic_acid in a host organism. |
| popPK | Wali_2026 | irrelevant | 0 | 0 | The paper is a review of the gut microbiome in breast cancer and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Wang_2006 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic characterization of transporter kinetics (Km, Vmax) in cell lines, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for the drug. |
| popPK | Wang_2014 | irrelevant | 0 | 0 | The study investigates the metabolic effects of glycyrrhizic acid in diabetic mice, and d-lactic acid is only mentioned as a metabolite product, not as the subject of a pharmacokinetic analysis. |
| PGx | Wang_2016 | not_relevant | 0 | 0 | The paper focuses on the maturation of iPSC-derived hepatocytes in 3D scaffolds and does not report pharmacogenomic effects on the PK/PD of d-lactic acid. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | no_text gate: only 122 chars of text extracted (&lt; 400) |
| PGx | Wang_2021 | not_relevant | 0 | 0 | The paper describes a nanomedicine strategy for cancer therapy involving lactate catabolism, not a pharmacogenomic study of d-lactic acid. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper is a review of population pharmacokinetics for metformin, not d_lactic_acid. |
| PGx | Wang_2025 | not_relevant | 0 | 0 | The paper studies the effect of a probiotic on depression and does not report pharmacogenomic effects on the PK/PD of d-lactic acid. |
| popPK | Weemaes_2020 | irrelevant | 2 | 3 | This is a clinical case report discussing the diagnosis of D-lactic acidosis, not a pharmacokinetic study; it cites half-life values from a different study (De Vrese et al.) rather than reporting original PK parameters. |
| popPK | Wei_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of recombinant human growth hormone (rhGH) in rats, not d-lactic acid. |
| popPK | Wezena_2016 | irrelevant | 0 | 0 | The study focuses on the antimalarial and hemolytic effects of glyoxalase inhibitors on erythrocytes, not on the pharmacokinetic parameters of d-lactic acid. |
| PGx | Witters_2016 | not_relevant | 0 | 0 | The paper discusses the association between propionic acidemia and autism, not the pharmacogenomics of d_lactic_acid. |
| PGx | Wu_2006 | not_relevant | 0 | 0 | The paper studies the clinical efficacy of induced hypotension and does not report any pharmacogenomic effects on the PK or PD of d-lactic acid. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The paper investigates the photoaging and cytotoxicity of microplastics from PLA/PBAT films, not the pharmacokinetics of d-lactic acid. |
| popPK | Xie_2005 | irrelevant | 0 | 0 | The study focuses on the formulation and in vitro cytotoxicity of paclitaxel-loaded nanoparticles, not the pharmacokinetics of d-lactic acid. |
| popPK | Xin_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug FuBIG, not d_lactic_acid, which is only mentioned as a metabolic product affected by the drug. |
| PGx | Xu_2016 | not_relevant | 0 | 0 | The paper studies AMPK and energy metabolism in fish exposed to nitrite, not the pharmacogenomics of d-lactic acid. |
| popPK | Yan_2022 | irrelevant | 0 | 0 | The study focuses on the immunological mechanisms of d-lactate in inflammation (macrophage polarization) and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Yeleswaram_1992 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of labetalol, not d-lactic acid, which is only mentioned as a metabolite accumulating due to labetalol's metabolic effects. |
| popPK | Yeleswaram_1993 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of labetalol, not d-lactic acid, which is only mentioned as a metabolite/product of lactic acidosis. |
| PGx | Zeng_2021 | not_relevant | 0 | 0 | The paper describes bacterial metabolic changes in Streptococcus sanguinis, not the pharmacokinetics or pharmacodynamics of a drug in humans. |
| PGx | Zhang_2019 | not_relevant | 0 | 0 | The paper discusses coffee processing and microbial dynamics, not pharmacogenomics or the pharmacokinetics of d-lactic acid. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper focuses on purine metabolism and uric acid in AKI/CKD models, with no mention of d-lactic acid pharmacokinetics. |
| popPK | Zhao_2016 | irrelevant | 0 | 0 | The paper studies antioxidant peptides from fish swim bladders and mentions lactic acid only as a biomarker of fatigue, not as a subject of pharmacokinetic analysis. |
| PGx | Zhao_2025 | not_relevant | 0 | 0 | The paper studies the probiotic effects of L. plantarum on hyperuricemia and does not report pharmacogenomic effects on the PK/PD of d-lactic acid. |
| popPK | Zheng_2026 | irrelevant | 0 | 0 | The paper is a clinical study comparing aesthetic fillers (PLLA and HA) for upper-eyelid hollowing and does not report pharmacokinetic parameters for d-lactic acid. |
| popPK | Zhi_2025 | irrelevant | 0 | 0 | The study focuses on the anti-fatigue effects of sea buckthorn extracts in mice and reports lactic acid as a biomarker of fatigue, not as a pharmacokinetic parameter for the drug d_lactic_acid. |
| popPK | Zhou_2016 | irrelevant | 0 | 0 | The study measures serum D-lactate levels as a biomarker of intestinal barrier damage in rats, not the pharmacokinetic disposition parameters (CL, V, etc.) of D-lactic acid. |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | The study measures D-lactate as a marker of intestinal permeability in a rat model, not as a pharmacokinetic subject drug. |
| PGx | Zhou_2026 | not_relevant | 0 | 0 | The paper describes a nanomedicine strategy for tumor therapy and does not report pharmacogenomic effects on the PK or PD of d-lactic acid. |
| popPK | Zotta_2018 | irrelevant | 0 | 0 | The paper is a microbiology study on the growth of lactic acid bacteria, not a pharmacokinetic study of D-lactic acid as a drug. |
| popPK | Zou_2020 | irrelevant | 0 | 0 | The paper studies the botanical origin and biological properties of bee pollen, not the pharmacokinetics of d-lactic acid. |
| popPK | Zuo_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for apatinib, not d_lactic_acid. |
| PGx | de_2019 | not_relevant | 0 | 0 | The paper describes the use of poly-l/dl-lactic acid as a biomaterial scaffold for cell culture, not as a drug subject to pharmacogenomic analysis. |
| popPK | de_2025 | irrelevant | 0 | 0 | The paper describes the extraction of beetroot leaves and the creation of polymer films, containing no pharmacokinetic data for d-lactic acid. |
| popPK | de_2026 | irrelevant | 0 | 0 | The paper is an in-vitro microbiology study on lactic acid bacteria inhibiting E. coli in dogs, containing no pharmacokinetic data for d-lactic acid. |
| popPK | van_2007 | irrelevant | 0 | 0 | The paper is a review of gastrointestinal perfusion techniques in septic shock where D-lactate is used as a diagnostic marker, not a pharmacokinetic study of D-lactic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_lactic_acid%5D&amp;body=Drug%3A%20d_lactic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_lactic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
