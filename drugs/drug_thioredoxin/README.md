<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Thioredoxin&quot;}]"></div>

# Thioredoxin

- **generic name:** Thioredoxin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11298](https://go.drugbank.com/drugs/DB11298) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Thioredoxin">Wikipedia</a></small></p>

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
| 2026-12-15 05:50 | 55:04 | 0/0/0 | 0/0/0 | 0/0/0 | 1,941,512/48,165 | einfracz / qwen3.8-27b | 51 | 32/19 | 51/0 | 0 |

## Coverage

- **PubMed hits:** 635 matched, 287 returned
- **screened:** 50  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_14 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bayatzadeh_2021.pdf` | Bayatzadeh MA et al., Expression and purification of recombin…, Molecular biology reports (2021) | pd | 4 | [10.1007/s11033-021-06624-2](https://doi.org/10.1007/s11033-021-06624-2) | [34379289](https://www.ncbi.nlm.nih.gov/pubmed/34379289) | metadata signals extractable PD data (EC50) |
| `Björnstedt_1996.pdf` | Björnstedt M et al., Selenite incubated with NADPH and mamma…, Biochemistry (1996) | pd | 4 | [10.1021/bi9528762](https://doi.org/10.1021/bi9528762) | [8679612](https://www.ncbi.nlm.nih.gov/pubmed/8679612) | metadata signals extractable PD data (IC50) |
| `Cheng_2016.pdf` | Cheng Z et al., Versiquinazolines A-K, Fumiquinazoline-…, Journal of natural products (2016) | pd | 4 | [10.1021/acs.jnatprod.6b00801](https://doi.org/10.1021/acs.jnatprod.6b00801) | [27933898](https://www.ncbi.nlm.nih.gov/pubmed/27933898) | metadata signals extractable PD data (IC50) |
| `Lenartowicz_1995.pdf` | Lenartowicz E et al., Enzymatic reduction of 5,5'-dithiobis-(…, The international journal o… (1995) | pd | 4 | [10.1016/1357-2725(95)00046-r](https://doi.org/10.1016/1357-2725(95)00046-r) | [7584618](https://www.ncbi.nlm.nih.gov/pubmed/7584618) | metadata signals extractable PD data (IC50) |
| `Pauwels_2003.pdf` | Pauwels F et al., Purification and characterization of a…, The Journal of biological c… (2003) | pd | 4 | [10.1074/jbc.M300157200](https://doi.org/10.1074/jbc.M300157200) | [12606554](https://www.ncbi.nlm.nih.gov/pubmed/12606554) | metadata signals extractable PD data (sigmoid) |
| `Powis_1994.pdf` | Powis G et al., The thioredoxin/thioredoxin reductase r…, Oncology research (1994) | pd | 4 |  | [7620223](https://www.ncbi.nlm.nih.gov/pubmed/7620223) | metadata signals extractable PD data (EC50) |
| `Rguez_2026.pdf` | Rguez S et al., Postharvest Control of Alternaria alter…, Chemistry & biodiversity (2026) | pd | 4 | [10.1002/cbdv.202503424](https://doi.org/10.1002/cbdv.202503424) | [42570279](https://www.ncbi.nlm.nih.gov/pubmed/42570279) | metadata signals extractable PD data (IC50) |
| `Robbins_2011.pdf` | Robbins MG et al., Heat treatment of Brussels sprouts reta…, Journal of food science (2011) | pd | 4 | [10.1111/j.1750-3841.2011.02105.x](https://doi.org/10.1111/j.1750-3841.2011.02105.x) | [21535814](https://www.ncbi.nlm.nih.gov/pubmed/21535814) | metadata signals extractable PD data (EC50) |
| `Robinson_2004.pdf` | Robinson A et al., Modelling and bioinformatics studies of…, The Biochemical journal (2004) | pd | 4 | [10.1042/BJ20031656](https://doi.org/10.1042/BJ20031656) | [14709161](https://www.ncbi.nlm.nih.gov/pubmed/14709161) | metadata signals extractable PD data (sigmoid) |
| `Temel_2019.pdf` | Temel Y et al., The Effect of Mercury Chloride and Bori…, Biological trace element re… (2019) | pd | 4 | [10.1007/s12011-018-1601-x](https://doi.org/10.1007/s12011-018-1601-x) | [30523573](https://www.ncbi.nlm.nih.gov/pubmed/30523573) | metadata signals extractable PD data (IC50) |
| `Vu_2016.pdf` | Vu TT et al., Soluble Prokaryotic Expression and Puri…, Journal of molecular microb… (2016) | pd | 4 | [10.1159/000446962](https://doi.org/10.1159/000446962) | [27463335](https://www.ncbi.nlm.nih.gov/pubmed/27463335) | metadata signals extractable PD data (EC50) |
| `Zhang_2024.pdf` | Zhang MJ et al., Curcuminoid PBPD induces cuproptosis an…, Molecular carcinogenesis (2024) | pd | 4 | [10.1002/mc.23735](https://doi.org/10.1002/mc.23735) | [38801356](https://www.ncbi.nlm.nih.gov/pubmed/38801356) | metadata signals extractable PD data (IC50) |
| `Zhu_2023.pdf` | Zhu T et al., microRNA-301b-3p from mesenchymal stem…, Cell biology and toxicology (2023) | pd | 4 | [10.1007/s10565-021-09675-0](https://doi.org/10.1007/s10565-021-09675-0) | [35246762](https://www.ncbi.nlm.nih.gov/pubmed/35246762) | metadata signals extractable PD data (IC50) |
| `Robbins_2010.pdf` | Robbins MG et al., Induction of detoxification enzymes by…, Journal of food science (2010) | pgx | 7 | [10.1111/j.1750-3841.2010.01713.x](https://doi.org/10.1111/j.1750-3841.2010.01713.x) | [20722931](https://www.ncbi.nlm.nih.gov/pubmed/20722931) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |

<sub>queue written 2026-12-15 05:46 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aboud_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of valsartan, not thioredoxin, which is only mentioned as a pathway component (Trx1). |
| PGx | Addinsall_2018 | not_relevant | 0 | 0 | The paper investigates the physiological role of Selenoprotein S on muscle contractile function and does not report pharmacokinetic or pharmacodynamic parameters of thioredoxin as a drug. |
| popPK | Adimora_2010 | irrelevant | 0 | 0 | The paper describes a mechanistic model of redox kinetics and cellular hydrogen peroxide clearance, not the pharmacokinetic disposition (clearance, volume, half-life) of thioredoxin as a drug. |
| popPK | Akhlaq_2023 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of drug synergy in cancer cells, not a pharmacokinetic study of thioredoxin. |
| popPK | Al-Bassam_2025 | irrelevant | 0 | 0 | The study investigates the antioxidant activity of selenium nanoparticles in vitro and mentions thioredoxin reductase only as an enzymatic assay endpoint, not as a subject drug for pharmacokinetic analysis. |
| PGx | Ancín_2019 | not_relevant | 0 | 0 | The paper investigates plant physiology and starch metabolism in tobacco, not human pharmacogenomics or drug pharmacokinetics. |
| PGx | Arraiano_1988 | not_relevant | 0 | 0 | The paper studies mRNA degradation in E. coli mutants, not the pharmacokinetics or pharmacodynamics of thioredoxin as a drug in humans. |
| PGx | Ayuso_2021 | not_relevant | 0 | 0 | The paper is a review on drug hypersensitivity reactions and redox genes, not a study on the pharmacokinetics or pharmacodynamics of thioredoxin as a drug. |
| popPK | Baker_2000 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on redox control of caspase-3 activity, not a pharmacokinetic study. |
| popPK | Baker_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PX-12, a thioredoxin-1 inhibitor, not thioredoxin itself, which is the target protein. |
| PGx | Balsera_2019 | not_relevant | 0 | 0 | The paper is a review of the evolution and structure of the thioredoxin system and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Bayatzadeh_2021 | irrelevant | 0 | 0 | The paper describes the expression and purification of a scorpion toxin using a thioredoxin tag, not the pharmacokinetics of thioredoxin as a drug. |
| popPK | Behsaz_2026 | irrelevant | 0 | 0 | The paper describes a computational platform for discovering nonribosomal peptides (specifically edaphochelin A) and contains no pharmacokinetic data for thioredoxin. |
| popPK | Beyrath_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug KH176, not thioredoxin, which is only mentioned as a biological target/system. |
| PGx | Björkhem-Bergman_2002 | not_relevant | 0 | 0 | The paper studies the effect of selenium on thioredoxin reductase activity in cancer cells, not the pharmacokinetics or pharmacodynamics of thioredoxin as a drug. |
| popPK | Branco_2022 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on mercury toxicity in microglia cells, focusing on redox systems and signaling pathways, and does not report pharmacokinetic parameters for thioredoxin. |
| popPK | Braun_1996 | irrelevant | 0 | 0 | The paper studies the enzymatic kinetics of NADP-malate dehydrogenase activation by thioredoxin in plants, not the pharmacokinetic disposition of thioredoxin as a drug. |
| PGx | Brown-Borg_2018 | not_relevant | 0 | 0 | The paper studies metabolic adaptation to methionine restriction in transgenic mice and does not report pharmacokinetic or pharmacodynamic parameters of thioredoxin as a drug. |
| popPK | Buhl_2026 | irrelevant | 0 | 0 | The paper focuses on CAR T cell therapy for malignant rhabdoid tumors and does not contain any pharmacokinetic data for thioredoxin. |
| popPK | Burgoyne_2012 | irrelevant | 0 | 0 | The paper is a mechanistic study on protein kinase G activation and mentions thioredoxin only as a protein expressed in tissue, not as a drug subject to pharmacokinetic analysis. |
| PGx | Cardoso_2010 | not_relevant | 0 | 0 | The paper is a transcriptomic analysis of snake venom gland gene expression and does not report pharmacogenomic effects on the PK or PD of thioredoxin as a drug. |
| popPK | Chang_2008 | irrelevant | 0 | 0 | The study investigates the effects of HCV core protein on mitochondrial stress and apoptosis in mice, mentioning thioredoxin-2 only as a marker of oxidative stress, not as a subject drug for pharmacokinetic analysis. |
| popPK | Chen_2006 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on mitochondrial thioredoxin's role in apoptosis, containing no pharmacokinetic parameters. |
| popPK | Chen_2008 | irrelevant | 0 | 0 | The paper is a mechanistic study on peroxiredoxin 3 overexpression in mice and does not report pharmacokinetic parameters for thioredoxin. |
| PGx | Chen_2015 | not_relevant | 0 | 0 | The paper studies the toxicological effects of fluoxetine on Asian clams, not the pharmacogenomics of thioredoxin. |
| popPK | Choi_2011 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of vascular reactivity and oxidative stress in mouse aorta, not a pharmacokinetic study of thioredoxin. |
| popPK | Choi_2011_2 | irrelevant | 0 | 0 | The study investigates the mechanistic role of thioredoxin reductase in vascular relaxation in mice and does not report any pharmacokinetic parameters for thioredoxin. |
| popPK | Chutkow_2008 | irrelevant | 0 | 0 | The paper investigates the metabolic role of the protein Txnip in mice and does not report pharmacokinetic parameters for thioredoxin as a drug. |
| popPK | Cutler_2015 | irrelevant | 0 | 0 | The study investigates the metabolism of dimesna (a drug) and its interaction with the thioredoxin system in vitro, rather than the pharmacokinetics of thioredoxin itself. |
| popPK | Dai_2024 | irrelevant | 0 | 0 | The paper is a single-cell RNA-seq study on liver pathology in diabetic mice and does not report pharmacokinetic parameters for thioredoxin. |
| popPK | Delgado_2024 | irrelevant | 0 | 0 | Thioredoxin is used as a molecular display scaffold for vaccine antigens, not as the subject drug for pharmacokinetic analysis. |
| PGx | DiBello_2010 | not_relevant | 0 | 0 | The paper studies the effect of hyperhomocysteinemia (genetic/dietary) on protein expression, not the pharmacokinetics or pharmacodynamics of thioredoxin as a drug. |
| popPK | Dığış_2026 | irrelevant | 0 | 0 | The paper is an in silico network toxicology study of environmental chemicals and vitiligo, containing no pharmacokinetic data for thioredoxin. |
| PGx | Efferth_2005 | not_relevant | 0 | 0 | The paper discusses thioredoxin as a gene conferring resistance to artemisinins (1,2,4-trioxanes), not as the drug itself, and does not report pharmacogenomic effects on the PK/PD of thioredoxin. |
| PGx | Efferth_2007 | not_relevant | 0 | 0 | The paper discusses thioredoxin as a gene conferring resistance to artesunate (a derivative of artemisinin), not as the drug itself, and does not report pharmacokinetic or pharmacodynamic parameters for thioredoxin. |
| PGx | El-Sayed_2006 | not_relevant | 0 | 0 | The paper investigates the effect of selenazolidines on gene expression, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of thioredoxin. |
| PGx | Engström_2010 | not_relevant | 0 | 0 | The paper studies the effect of genetic variants on oxidative DNA damage markers (8-oxodG) in the context of arsenic exposure, not the pharmacokinetics or pharmacodynamics of thioredoxin as a drug. |
| popPK | Escobar_2018 | irrelevant | 0 | 0 | The paper is a transcriptomic study of fungal gene expression and host cell response, not a pharmacokinetic study of thioredoxin. |
| popPK | Escrig_2020 | irrelevant | 0 | 0 | The study is an in-vitro investigation of auranofin's activity against Naegleria fowleri, where thioredoxin reductase is only mentioned as a mechanism of action, not as the subject of pharmacokinetic analysis. |
| PGx | Ferguson_2012 | not_relevant | 0 | 0 | The paper discusses selenium and selenoproteins (including thioredoxin reductase) in the context of genomic stability and nutrition, not the pharmacokinetics or pharmacodynamics of thioredoxin as a drug. |
| popPK | Fleckenstein_2026 | irrelevant | 0 | 0 | The paper describes biosensors for antibiotics (trimethoprim and tetracycline) and does not involve thioredoxin or its pharmacokinetics. |
| popPK | Fueller_2012 | irrelevant | 0 | 0 | The paper is a mechanistic study on the inhibition of tryparedoxin and thioredoxin by antiparasitic compounds, not a pharmacokinetic study of thioredoxin as a drug. |
| popPK | Gao_2020 | irrelevant | 0 | 0 | The paper investigates the mechanistic role of the thioredoxin-interacting protein (TXNIP) in myocardial injury, not the pharmacokinetics of the drug thioredoxin. |
| PGx | Gao_2025 | not_relevant | 0 | 0 | The paper investigates the pharmacological effects of a gold complex on cancer cells and does not report any pharmacogenomic effects (gene variants) on the PK or PD of thioredoxin. |
| popPK | Geertsema_2026 | irrelevant | 0 | 0 | The study measures thioredoxin-1 as a redox biomarker in IBD patients, not as a pharmacokinetic subject drug, and reports no PK parameters. |
| PGx | Ghosh_2020 | not_relevant | 0 | 0 | The paper reports a genetic association with a developmental disorder (microlissencephaly) and does not investigate the pharmacokinetics or pharmacodynamics of thioredoxin as a drug. |
| popPK | Giacani_2013 | irrelevant | 0 | 0 | The paper is a microbiology study on the *Treponema pallidum* regulon and mentions thioredoxin only as a bacterial gene product involved in ROS detoxification, not as a drug subject to pharmacokinetic analysis. |
| popPK | Giorgini_2025 | irrelevant | 0 | 0 | The paper is a review of auranofin clinical trials where thioredoxin reductase is mentioned only as a mechanism of action, not as the subject drug for PK parameter extraction. |
| popPK | Glassman_2017 | irrelevant | 0 | 0 | The paper models the pharmacokinetics of monoclonal antibodies (e.g., TRX1, rituximab) targeting lymphocyte antigens, not the drug thioredoxin itself. |
| popPK | Goswami_1987 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of thioredoxin's role in thyroid hormone deiodination, not a pharmacokinetic study of thioredoxin disposition. |
| popPK | Griffiths_2014 | irrelevant | 0 | 0 | The paper is a review on redox regulation of protein damage in plasma and does not report pharmacokinetic parameters for thioredoxin. |
| popPK | Gulawani_2025 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic evaluation of synthetic compounds where thioredoxin is a target protein, not a drug subject to pharmacokinetic analysis. |
| popPK | Gupta_2020 | irrelevant | 0 | 0 | The paper is a review on the pathobiology of diet-induced liver disease and does not contain pharmacokinetic data for thioredoxin. |
| popPK | Han_2014 | irrelevant | 0 | 0 | The study investigates the mechanism of RNA interference on thioredoxin glutathione reductase in *Schistosoma japonicum* in vitro, not the pharmacokinetics of thioredoxin as a drug. |
| PGx | Hanlon_2007 | not_relevant | 0 | 0 | The paper reports the induction of detoxification enzymes by a plant extract in a cell line, not a pharmacogenomic effect on the PK/PD of thioredoxin. |
| popPK | Hariton_2018 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on sulforaphane and fibroblast senescence, with no pharmacokinetic data for thioredoxin. |
| popPK | Hassan_2025 | irrelevant | 0 | 0 | The study focuses on flavonoids (alsospinones A and B) as modulators of thioredoxin reductase (TrxR) via in-vitro and molecular modeling, not on the pharmacokinetics of thioredoxin itself. |
| popPK | Hawkins_1991 | irrelevant | 0 | 0 | The paper studies the redox properties of protein disulphide-isomerase (PDI) and mentions thioredoxin only as a comparative reference for redox potential, providing no pharmacokinetic data. |
| PGx | He_2022 | not_relevant | 0 | 0 | The paper investigates the prognostic value of the TXNRD3 gene expression in cancer, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Hernandez_2020 | not_relevant | 0 | 0 | The paper discusses the molecular mechanism of a bacteriophage DNA polymerase variant and its interaction with thioredoxin, not the pharmacokinetics or pharmacodynamics of thioredoxin as a drug in humans. |
| popPK | Hou_2009 | irrelevant | 0 | 0 | The paper is a review of vitagenes in aging and Alzheimer's disease, discussing thioredoxin as a biological system rather than providing pharmacokinetic parameters for it as a drug. |
| popPK | Hou_2026 | irrelevant | 0 | 0 | The paper focuses on selenium-modified peptides and glutathione peroxidase 3 in Parkinson's disease, with no pharmacokinetic data for thioredoxin. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of compound A36 (a calpain-2 stabilizer), not thioredoxin. |
| popPK | Huang_2014 | irrelevant | 0 | 0 | The paper investigates the role of Thioredoxin-interacting protein (TXNIP) in autophagy and is not a pharmacokinetic study of the drug thioredoxin. |
| popPK | Huang_2016 | irrelevant | 0 | 0 | The paper investigates the mechanistic role of TXNIP in diabetic nephropathy and does not report pharmacokinetic parameters for thioredoxin. |
| popPK | Huang_2023 | irrelevant | 0 | 0 | The paper is a review of NLRP3 inflammasome in chronic kidney disease and does not contain pharmacokinetic data for thioredoxin. |
| popPK | Häberlein_1995 | irrelevant | 0 | 0 | The paper describes in-vitro enzymatic kinetics of thioredoxin interacting with fructose 1,6-bisphosphatase, not pharmacokinetic disposition parameters. |
| PGx | Ishida_2002 | not_relevant | 0 | 0 | The paper studies CYP1A1/1A2 induction and mentions thioredoxin reductase gene expression, but does not report pharmacogenomic effects on the PK/PD of thioredoxin itself. |
| popPK | Jaafaru_2024 | irrelevant | 0 | 0 | The study focuses on computational drug design for Schistosoma mansoni Thioredoxin Glutathione Reductase (SmTGR) inhibitors, not the pharmacokinetics of the drug thioredoxin itself. |
| PGx | Jakubikova_2006 | not_relevant | 0 | 0 | The paper investigates the cellular effects of the compound iberin on Caco-2 cells, not the pharmacokinetics or pharmacodynamics of the drug thioredoxin, nor does it involve genetic variants. |
| popPK | Javed_2024 | irrelevant | 0 | 0 | The paper is a computational evolutionary study of the CALHM6 protein domain and does not contain any pharmacokinetic data for thioredoxin. |
| popPK | Jiabin_2026 | irrelevant | 0 | 0 | The study investigates the toxicological effects of CCl4 and the protective efficacy of silymarin nanocomposites in chickens, containing no pharmacokinetic data for thioredoxin. |
| popPK | Jiang_2025 | irrelevant | 0 | 0 | The paper is an immunology study on syphilis vaccines where thioredoxin is used as a fusion partner/adjuvant, not as the subject drug for pharmacokinetic analysis. |
| popPK | Joshi_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of baicalein, not thioredoxin, which is only mentioned as a target (TrxR) in a mechanistic context. |
| PGx | Kalita_2018 | not_relevant | 0 | 0 | The paper investigates the biochemical properties of a parasite enzyme (thioredoxin glutathione reductase) and its variants, not the pharmacokinetics or pharmacodynamics of a drug in humans based on genetic variation. |
| PGx | Karunasinghe_2012 | not_relevant | 0 | 0 | The paper investigates the relationship between selenium, selenoprotein SNPs, and oxidative stress markers (including thioredoxin reductase activity), but does not report pharmacokinetic or pharmacodynamic parameters of thioredoxin as a drug. |
| popPK | Ke_2026 | irrelevant | 0 | 0 | The paper investigates the role of thioredoxin-related transmembrane protein 1 (TMX1) in cancer resistance mechanisms, not the pharmacokinetics of the drug thioredoxin. |
| popPK | Keller_2024 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics and pharmacodynamics of BI 836880 (a VEGF/Ang-2 inhibitor), not thioredoxin. |
| popPK | Kembro_2013 | irrelevant | 0 | 0 | The paper presents a computational model of mitochondrial energetics and redox dynamics where thioredoxin is a component of the redox system, not a drug subject to pharmacokinetic analysis. |
| popPK | Kembro_2014 | irrelevant | 0 | 0 | The paper is a computational modeling study of mitochondrial redox dynamics where thioredoxin is a component of the antioxidant system, not a drug subject to pharmacokinetic analysis. |
| popPK | Khouqeer_2025 | irrelevant | 0 | 0 | The paper investigates IFNγ-driven resistance to FLT3 inhibitors in AML cell lines and does not report pharmacokinetic parameters for thioredoxin. |
| PGx | Kiermayer_2015 | not_relevant | 0 | 0 | The paper investigates the physiological role of the Txnrd2 gene in heart function, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Kiermayer_2026 | irrelevant | 0 | 0 | The paper investigates the physiological effects of thioredoxin reductase 2 (TXNRD2) knockout in mice, not the pharmacokinetics of the drug thioredoxin. |
| popPK | Kim_2019 | irrelevant | 0 | 0 | The study focuses on insulin clearance and curcumin's effects in mice, with thioredoxin interacting protein (TXNIP) mentioned only as a mechanistic marker, not as the subject drug for PK analysis. |
| popPK | Kim_2020 | irrelevant | 0 | 0 | The paper investigates the immunological role of TXNIP in NK cells and does not report any pharmacokinetic parameters for thioredoxin. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper is a structural biology study of NMDA receptors and does not involve the drug thioredoxin or any pharmacokinetic parameters. |
| popPK | Kippner_2011 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of redox enzyme network remodeling using RNAi, not a pharmacokinetic study of thioredoxin as a drug. |
| popPK | Kodama_2013 | irrelevant | 0 | 0 | The study is a pharmacodynamic/toxicology investigation in rats and in vitro, reporting efficacy markers (creatinine, histology) rather than quantitative pharmacokinetic parameters (CL, V, ka) for thioredoxin. |
| popPK | Kodama_2014 | irrelevant | 2 | 0 | The study focuses on the therapeutic efficacy of an HSA-Trx fusion protein in a mouse model and lacks quantitative pharmacokinetic parameters (CL, V, ka) for thioredoxin. |
| PGx | Koning_2026 | not_relevant | 0 | 0 | The paper investigates bacterial virulence factors (LacR and TrxB) in pneumococcal meningitis, not the pharmacogenomics of thioredoxin as a drug target or its PK/PD parameters. |
| popPK | Kroon_2010 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of resveratrol, and thioredoxin is only mentioned as part of a molecular mechanism (redox state) rather than being the subject drug for PK analysis. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The paper is a proteomics study of tau protein in neurodegenerative diseases and does not report pharmacokinetic parameters for thioredoxin. |
| PGx | Kuraś_2018 | not_relevant | 0 | 0 | The paper is a review of mercury and selenium interactions and does not report pharmacogenomic effects on the PK or PD of thioredoxin as a drug. |
| popPK | Kwon_2010 | irrelevant | 0 | 0 | The study investigates the role of VDUP1 in thioacetamide-induced hepatotoxicity in mice, using thioredoxin only as a mechanistic target/inhibitor context, and does not report pharmacokinetic parameters for thioredoxin. |
| PGx | Kwon_2012 | not_relevant | 0 | 0 | The paper reports an association between TXNRD1 variants and the risk of developing drug-induced liver injury (DILI), which is a safety outcome, not a change in the pharmacokinetic or pharmacodynamic parameters of thioredoxin itself. |
| PGx | Köhrle_2023 | not_relevant | 0 | 0 | The paper discusses trace elements and thyroid hormone synthesis, not the pharmacokinetics or pharmacodynamics of thioredoxin or any drug. |
| popPK | König_2011 | irrelevant | 0 | 0 | The paper investigates the mechanism of action of the drug PMX464 on trypanothione and thioredoxin systems in Trypanosoma brucei, not the pharmacokinetics of thioredoxin itself. |
| popPK | Křelinová_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro biological activity of gold/ferrocene complexes, with thioredoxin reductase acting as a target enzyme rather than thioredoxin being the subject drug for pharmacokinetic analysis. |
| popPK | Lagache_2026 | irrelevant | 0 | 0 | The paper is a spatial proteomics and tumoroid study on breast cancer and does not report pharmacokinetic parameters for thioredoxin. |
| popPK | Lai_2025 | irrelevant | 0 | 0 | The paper is an epigenome-wide association study (EWAS) of DNA methylation in Type 2 Diabetes, not a pharmacokinetic study of the drug thioredoxin. |
| PGx | Landini_2017 | not_relevant | 0 | 0 | The paper studies auranofin resistance in cancer cells, not the pharmacokinetics or pharmacodynamics of thioredoxin as a drug. |
| popPK | Lani_2026 | irrelevant | 0 | 0 | The paper is a review of the nutritional and phytochemical properties of date palm (Phoenix dactylifera) and does not contain any pharmacokinetic data for thioredoxin. |
| popPK | Lian_2012 | irrelevant | 0 | 0 | The paper describes the structural biology and enzymatic mechanism of yeast peroxiredoxin Ahp1 and its interaction with thioredoxin, not the pharmacokinetics of thioredoxin as a drug. |
| popPK | Liew_2005 | irrelevant | 0 | 0 | The paper describes the recombinant expression and purification of a thioredoxin fusion protein for protein production, not the pharmacokinetics of thioredoxin as a drug. |
| popPK | Liu_2011 | irrelevant | 0 | 0 | The paper investigates gold complexes as antitumor agents and mentions thioredoxin reductase inhibition as a mechanism of action, but does not report pharmacokinetic parameters for thioredoxin itself. |
| PGx | Liu_2012_2 | not_relevant | 0 | 0 | The paper characterizes the TXNIP gene and its association with porcine carcass traits, not the pharmacokinetics or pharmacodynamics of the drug thioredoxin. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper describes a nanoparticle formulation containing a thioredoxin reductase inhibitor, not the pharmacokinetics of the drug thioredoxin itself. |
| popPK | Loberg_2019 | irrelevant | 0 | 0 | The paper investigates the structural biology and enzymatic function of the peroxiredoxin Tsa1 in yeast, where thioredoxin is only mentioned as an interacting protein, not as a drug subject to pharmacokinetic analysis. |
| PGx | Loberg_2019 | not_relevant | 0 | 0 | The paper studies the structural biology and enzymatic function of the peroxiredoxin Tsa1, not the pharmacokinetics or pharmacodynamics of thioredoxin as a drug. |
| popPK | Lopes_2015 | irrelevant | 0 | 0 | The paper is a mechanistic study on Nrf2 signaling in hypertension where thioredoxin is only mentioned as an antioxidant enzyme whose expression/activity is measured, not as a drug subject to pharmacokinetic analysis. |
| PGx | Lozinsky_2012 | not_relevant | 0 | 0 | The paper studies the toxicity of sodium nitroprusside in Drosophila and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of thioredoxin. |
| PGx | Lozinsky_2013 | not_relevant | 0 | 0 | The paper studies the effect of a chemical uncoupler (DNP) on oxidative stress markers in Drosophila, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of thioredoxin. |
| PGx | Lutz_2002 | not_relevant | 0 | 0 | The paper studies the metabolic effects of dexamethasone on thymoma cells and mentions thioredoxin overexpression as a variant, but it does not report a pharmacogenomic effect on the PK or PD of thioredoxin itself. |
| popPK | Ma_2012 | irrelevant | 0 | 0 | The paper describes the cloning and in-vitro enzymatic activity of thioredoxin peroxidase, not the pharmacokinetics of the drug thioredoxin. |
| popPK | Madkour_2022 | irrelevant | 0 | 0 | The study investigates the renoprotective effects of Lactoferrin in rats, and thioredoxin is only mentioned as a protein (TXNIP) in the context of redox signaling, not as a drug subject to pharmacokinetic analysis. |
| popPK | Malinouski_2011 | irrelevant | 0 | 0 | The paper is a mechanistic study on hydrogen peroxide biosensors (HyPer) in mammalian cells and does not report pharmacokinetic parameters for thioredoxin. |
| popPK | Marzoog_2026 | irrelevant | 0 | 0 | The paper is a review of statins and Nrf2 signaling, mentioning thioredoxin reductase only as a gene target, with no pharmacokinetic data for thioredoxin. |
| popPK | Matsuzaki_2021 | irrelevant | 0 | 0 | The study focuses on the mechanistic role of thioredoxin 1 in antioxidant signaling and ROS scavenging in cardiomyocytes, not on its pharmacokinetic disposition parameters. |
| PGx | Mohammad-Sadeghipour_2024 | not_relevant | 0 | 0 | The paper investigates the GPER/IRE1α/TXNIP pathway in breast cancer cells and does not report pharmacogenomic effects on the PK or PD of thioredoxin. |
| PGx | Mohammad-Sadeghipour_2025 | not_relevant | 0 | 0 | The paper investigates the GPER/IRE1α/miR-17-5p/TXNIP pathway in breast cancer cells and does not report pharmacogenomic effects on the PK or PD of thioredoxin. |
| popPK | Mota_2018 | irrelevant | 0 | 0 | The study investigates the antitumor activity of a plant extract and mentions thioredoxin reductase activity as a mechanistic marker, but does not report pharmacokinetic parameters for thioredoxin. |
| PGx | Mukai_2021 | not_relevant | 0 | 0 | The paper studies a genetic mutation in Txnip and its effect on cardiomyocyte function, not the pharmacokinetics or pharmacodynamics of thioredoxin as a drug. |
| popPK | Mukhopadhyay_2000 | irrelevant | 0 | 0 | The paper is a mechanistic enzymology study on arsenate reductase in yeast and bacteria, where thioredoxin is only mentioned as a negative control for reducing equivalents, not as a subject drug for PK analysis. |
| popPK | Muma_2026 | irrelevant | 0 | 0 | The study measures urinary thioredoxin-1 (TRX-1) as a kidney injury biomarker in a cross-sectional association study, not as a pharmacokinetic parameter for the drug thioredoxin. |
| popPK | Myers_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of BMX-001 (a manganese porphyrin), not thioredoxin, and contains no data for thioredoxin. |
| popPK | Nersisyan_2022 | irrelevant | 0 | 0 | The paper is an immunology study on HLA peptide presentation for SARS-CoV-2, where thioredoxin is used only as a fusion tag for experimental validation, not as a subject drug for pharmacokinetic analysis. |
| popPK | Ng_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of TRX1 (an anti-CD4 monoclonal antibody), not the drug thioredoxin. |
| popPK | Nicolay_2008 | irrelevant | 0 | 0 | The study investigates the mechanism of nitric oxide in eryptosis and mentions thioredoxin activity only as a mechanistic marker, not as a subject drug for pharmacokinetic analysis. |
| PGx | Noguchi_2006 | not_relevant | 0 | 0 | The paper is a review of predictive factors for docetaxel response and does not report a pharmacogenomic effect on the PK or PD of thioredoxin. |
| popPK | Okada_2012 | irrelevant | 0 | 0 | The paper describes a Drosophila protein (DmCaBP1) with a thioredoxin-like domain involved in apoptosis, not the pharmacokinetics of the drug thioredoxin. |
| PGx | Opdam_2026 | not_relevant | 0 | 0 | The paper investigates thioredoxin as a protein biomarker for chemotherapy response, not as a drug subject to pharmacogenomic effects on PK/PD. |
| popPK | Paclíková_2025 | irrelevant | 0 | 0 | The paper is an ex-vivo study on platelet aggregation in diabetic patients and does not report pharmacokinetic parameters for thioredoxin. |
| popPK | Panel_2026 | irrelevant | 0 | 0 | The paper describes the discovery of small-molecule agonists for neurotensin receptors (NTSRs) and reports pharmacokinetic parameters for compound 28a, not for the drug thioredoxin. |
| popPK | Paul-Chima_2026 | irrelevant | 0 | 0 | The paper is a systematic review of nanotechnology-based ROS modulation in cancer and inflammation, containing no pharmacokinetic data for thioredoxin. |
| popPK | Pauwels_2003 | irrelevant | 0 | 0 | The paper describes the purification and in vitro enzymatic characterization of a chimeric peroxiredoxin/glutaredoxin enzyme, not the pharmacokinetics of thioredoxin. |
| popPK | Pawar_2026 | irrelevant | 0 | 0 | The paper is a review of redox signaling and drug repurposing strategies targeting thioredoxin reductase (TrxR) in cancer, not a pharmacokinetic study of thioredoxin itself. |
| popPK | Pennone_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics/toxicology of antimicrobial peptides FK-16 and GF-17, not thioredoxin. |
| popPK | Pessetto_2017 | irrelevant | 0 | 0 | The study focuses on auranofin (a thioredoxin reductase inhibitor) and ganetespib for Ewing sarcoma, not the pharmacokinetics of the drug thioredoxin itself. |
| popPK | Phelps_2020 | irrelevant | 0 | 0 | The paper describes a generic method for analyzing plasma concentrations of substances filtered by glomeruli and does not report pharmacokinetic parameters for thioredoxin. |
| popPK | Powis_1994 | irrelevant | 0 | 0 | The paper describes the biological function and redox properties of thioredoxin, not its pharmacokinetic disposition parameters. |
| popPK | Price_2019 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of ciliary motility where thioredoxin is used as a therapeutic agent to reverse dysfunction, not as the subject of pharmacokinetic analysis. |
| popPK | Price_2019_2 | irrelevant | 0 | 0 | The paper is a review of redox regulation in cilia and does not report pharmacokinetic parameters for thioredoxin as a drug. |
| popPK | Prince_2014 | irrelevant | 0 | 0 | The paper is an immunology study on vaccine efficacy using thioredoxin as an antigen, not a pharmacokinetic study. |
| PGx | Rasheed_2020 | not_relevant | 0 | 0 | The paper investigates the effect of resveratrol on thioredoxin expression in a pesticide-induced Parkinsonism model, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of thioredoxin as a drug. |
| popPK | Raturi_2016 | irrelevant | 0 | 0 | The paper investigates the mechanistic role of the TMX1 protein in cancer cell metabolism and calcium flux, not the pharmacokinetics of the drug thioredoxin. |
| popPK | Rguez_2026 | irrelevant | 0 | 0 | The paper studies the antifungal activity of essential oil nanoemulsions on grapes, and thioredoxin is only mentioned as a molecular docking target, not as a drug subject to pharmacokinetic analysis. |
| PGx | Robbins_2010 | not_relevant | 0 | 0 | The paper studies the effect of dietary Brussels sprouts on detoxification enzymes and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of thioredoxin. |
| popPK | Robbins_2011 | irrelevant | 0 | 0 | no_text gate: only 120 chars of text extracted (&lt; 400) |
| PGx | Robbins_2011 | not_relevant | 0 | 0 | The paper discusses the effect of heat treatment on Brussels sprouts and their ability to induce detoxification enzymes, not the pharmacogenomics of thioredoxin. |
| popPK | Robinson_2004 | irrelevant | 0 | 0 | The paper is a structural and biochemical study of glutathione transferase (GST) enzymes, where "thioredoxin" is only mentioned as a structural fold similarity, not as a drug subject for pharmacokinetic analysis. |
| popPK | Rodriguez_2021 | irrelevant | 0 | 0 | The paper studies the mechanism of action of the drug KU-596 in diabetic neuropathy, where thioredoxin-interacting protein (Txnip) is a biological target, not a pharmacokinetic study of thioredoxin as a drug. |
| popPK | Roman_2020 | irrelevant | 0 | 0 | The paper is a review of survival and aging studies in transgenic mice, focusing on lifespan and pathology rather than pharmacokinetic parameters like clearance or volume of distribution. |
| PGx | Rosenbaum_2012 | not_relevant | 0 | 0 | The paper studies Nrf2 pathway activation in sows and mentions thioredoxin reductase (TXNRD1) as a target gene, but does not report pharmacogenomic effects on the PK or PD of thioredoxin as a drug. |
| popPK | Rubbiani_2014 | irrelevant | 0 | 0 | The study investigates gold(III) complexes as inhibitors of thioredoxin reductase, not the pharmacokinetics of thioredoxin itself. |
| popPK | Saffi_2021 | irrelevant | 0 | 0 | The paper is a mechanistic cell biology study on lysosome dynamics and reactive oxygen species, where thioredoxin is used as a reagent/inhibitor, not as a subject drug for pharmacokinetic analysis. |
| PGx | Saghaug_2019 | not_relevant | 0 | 0 | The paper investigates genetic variation in Giardia lamblia (the pathogen) regarding metronidazole resistance, not human pharmacogenomics affecting the PK/PD of thioredoxin or any other drug. |
| popPK | Samra_2016 | irrelevant | 0 | 0 | The study investigates the effects of cepharanthine and piperine on diabetic nephropathy in rats, with thioredoxin-interacting protein (TXNIP) serving as a molecular marker rather than thioredoxin being the subject of pharmacokinetic analysis. |
| popPK | Sayler_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 6-mercaptopurine (6-MP) and azathioprine, not thioredoxin. |
| popPK | Schnitzer_2022 | irrelevant | 0 | 0 | The paper investigates the biophysical characteristics of protein aggregates in yeast and mentions thioredoxin peroxidase Tsa1 only as a cellular factor, not as a drug subject to pharmacokinetic analysis. |
| PGx | Schott_2017 | not_relevant | 0 | 0 | The paper investigates the effect of seleno-L-methionine on oxidative metabolism and does not report pharmacokinetic or pharmacodynamic parameters of thioredoxin. |
| PGx | Schott_2018 | not_relevant | 0 | 0 | The paper investigates the effect of Brazil nut extract on oxidative stress markers in fibroblasts, not the pharmacokinetics or pharmacodynamics of thioredoxin as a drug. |
| popPK | Schulz_2026 | irrelevant | 0 | 0 | The paper describes the design and structural characterization of tyrosine kinase inhibitors for GIST, not the pharmacokinetics of thioredoxin. |
| popPK | Sen_2007 | irrelevant | 0 | 0 | The paper discusses thioredoxin as a biomarker/mechanistic factor in cardiac remodeling, not as a drug subject to pharmacokinetic analysis, and contains no PK parameters. |
| popPK | Sheridan_2007 | irrelevant | 0 | 0 | The paper studies selenoprotein expression and immune response in mice, mentioning thioredoxin reductase only as a selenoprotein, not as a drug subject to pharmacokinetic analysis. |
| popPK | Sileikaite-Morvaközi_2023 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on chlorinated nucleosides and beta-cell viability, where thioredoxin-interacting protein (TXNIP) is a marker, not a drug subject to pharmacokinetic analysis. |
| PGx | Skerra_2007 | not_relevant | 0 | 0 | The paper reviews protein scaffolds for molecular recognition and does not report pharmacogenomic effects on the PK or PD of thioredoxin. |
| popPK | Souter_2020 | irrelevant | 0 | 0 | The paper investigates silver ion elution and its effects on mesenchymal stem cells, mentioning thioredoxin only as a protein upregulated in a stress response pathway, not as a drug subject to pharmacokinetic analysis. |
| popPK | Stamatelos_2011 | irrelevant | 0 | 0 | The study models arsenic toxicokinetics in hepatocytes, where thioredoxin reductase is only a component of the antioxidant response mechanism, not the subject drug. |
| popPK | Stegmann_2018 | irrelevant | 0 | 0 | The paper describes a proteomics method for studying disulfide bond reduction in immune cells and does not report pharmacokinetic parameters for thioredoxin. |
| popPK | Stevenson_2026 | irrelevant | 0 | 0 | The paper describes the design and pharmacological activity of bitopic kinase inhibitors (PonatiLink-2) for ABL1 and EGFR, and does not contain any pharmacokinetic data for thioredoxin. |
| popPK | Su_2017 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on TXNIP and autophagy in Parkinson's disease, not a pharmacokinetic study of thioredoxin. |
| popPK | Summan_2006 | irrelevant | 0 | 0 | The paper is a mechanistic study on muscle regeneration in mice where thioredoxin is mentioned only as a gene whose expression was measured, not as a drug subject to pharmacokinetic analysis. |
| popPK | Sun_2007 | irrelevant | 0 | 0 | The paper describes the expression and purification of urodilatin using thioredoxin as a fusion partner, not the pharmacokinetics of thioredoxin. |
| popPK | Söderberg_1997 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cell proliferation and does not report any pharmacokinetic parameters for thioredoxin. |
| popPK | Talbi_2026 | irrelevant | 0 | 0 | The paper investigates the metabolic role of Kiss1 neurons in mice and does not involve the drug thioredoxin or any pharmacokinetic parameters. |
| popPK | Tewari_2017 | irrelevant | 0 | 0 | The paper is a systems biology study on chloroquine's mechanism in Plasmodium falciparum, not a pharmacokinetic study of thioredoxin. |
| popPK | Thomas_2026 | irrelevant | 0 | 0 | The paper describes a PROTAC-induced protein degradation study in cell lines, not a pharmacokinetic study of thioredoxin as a drug. |
| popPK | Tian_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the metabolite of BS1801 (an ebselen analog), not the drug thioredoxin itself. |
| popPK | Tomasek_2026 | irrelevant | 0 | 0 | The paper investigates the mechanism of action of OM-89 (Uro-Vaxom) on bacterial clearance in bladder organoids and does not report pharmacokinetic parameters for thioredoxin. |
| PGx | Tome_2005 | not_relevant | 0 | 0 | The paper discusses metabolic changes in cell lines due to overexpression of antioxidant enzymes, not the pharmacokinetics or pharmacodynamics of thioredoxin as a drug. |
| popPK | Troost-Kind_2021 | irrelevant | 0 | 0 | The paper is an in-vitro virology study on tomatidine's antiviral mechanism against Chikungunya virus, and thioredoxin-related transmembrane protein 2 (TMX2) is only mentioned as a host protein with altered expression, not as a drug subject to pharmacokinetic analysis. |
| popPK | Tu_2014 | irrelevant | 0 | 0 | The paper describes an immunogenicity study of a Chlamydia vaccine in mice, where thioredoxin (Trx) is only a fusion tag for protein expression, not the subject of pharmacokinetic analysis. |
| popPK | Tyagi_2005 | irrelevant | 0 | 0 | The paper is a review discussing the role of thioredoxin in diabetic cardiomyopathy and oxidative stress, but it does not report any pharmacokinetic parameters (CL, V, t1/2, etc.) for thioredoxin. |
| popPK | Verheye_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sirolimus, rivaroxaban, and argatroban, not thioredoxin. |
| PGx | Villanueva_2016 | not_relevant | 0 | 0 | The paper discusses bacterial genetics and stress response mechanisms in Staphylococcus aureus, not human pharmacogenomics or the PK/PD of a drug. |
| popPK | Vrba_2026 | irrelevant | 0 | 0 | The paper studies the pharmacology and metabolism of flavonoids (e.g., quercetin, fisetin), not thioredoxin. |
| popPK | Vu_2016 | irrelevant | 0 | 0 | The paper describes the expression and purification of interferon alpha-2b using thioredoxin as a fusion tag, not the pharmacokinetics of thioredoxin as a drug. |
| popPK | Wang_2007 | irrelevant | 0 | 0 | The paper describes the cloning and characterization of a C-type lectin from a scallop, where thioredoxin is only mentioned as a fusion partner for recombinant protein expression, not as a subject drug for pharmacokinetic analysis. |
| PGx | Wang_2016 | not_relevant | 0 | 0 | The paper investigates the pharmacological effects of astilbin on hyperuricemia and kidney injury, mentioning thioredoxin-interacting protein (TXNIP) as a mechanism, but does not report any pharmacogenomic effects (gene variants) on the PK or PD of thioredoxin. |
| popPK | Wang_2020_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of PEGylated Growth Hormone Receptor Antagonists (B20), using thioredoxin only as a fusion partner for protein expression, not as the subject drug. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper is an immunology study on PRRSV vaccines in piglets where thioredoxin is only mentioned as a fusion tag for protein expression, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is a transcriptomic and proteomic study of perinatal brain development in Bama miniature pigs and does not contain any pharmacokinetic data for thioredoxin. |
| popPK | Wen_2026 | irrelevant | 0 | 0 | The paper focuses on PBPK modeling of liver distribution for drugs like diclofenac and tolbutamide, and does not study thioredoxin. |
| popPK | Wesołowski_2026 | irrelevant | 0 | 0 | The paper is a review of oxidative stress mechanisms in Acanthamoeba keratitis and does not report pharmacokinetic parameters for thioredoxin as a drug. |
| PGx | Wu_2013 | not_relevant | 0 | 0 | The paper is a review on oxidative stress in schizophrenia and does not report pharmacogenomic effects on the PK/PD of thioredoxin. |
| popPK | Wu_2025 | relevant | 9 | 2 | The paper reports in vivo PK parameters (half-life, Tmax, bioavailability) for a thioredoxin derivative (ORP100S) in rodents and primates, but specific numeric values for clearance or volume are largely in supplementary material or figures not fully detailed in the text. |
| PGx | Wu_2025 | not_relevant | 0 | 0 | The paper reports pharmacokinetic and pharmacodynamic properties of a protein therapeutic (ORP100S) in animal models but does not investigate the impact of human gene variants or genotypes on these parameters. |
| PGx | Xie_2019 | not_relevant | 0 | 0 | The paper studies chlorophyll metabolism in plants and mentions thioredoxin as a plant protein, not as a drug subject to pharmacogenomic analysis. |
| popPK | Xiong_2012 | irrelevant | 0 | 0 | The paper is an immunology study on Coxiella burnetii infection where thioredoxin (TrxA) is used only as a negative control antigen for dendritic cell pulsing, not as a drug for pharmacokinetic analysis. |
| PGx | Xu_1994 | not_relevant | 0 | 0 | The paper studies sulfite resistance in yeast and mentions a thioredoxin null mutant only as a control for metabolic sensitivity, not as a pharmacogenomic study of thioredoxin as a drug. |
| PGx | Xue_2021 | not_relevant | 0 | 0 | The paper reports a gene therapy strategy (AAV-Txnip) for retinitis pigmentosa, not a pharmacogenomic effect on the PK/PD of thioredoxin as a drug. |
| popPK | Yan_2010 | irrelevant | 0 | 0 | The paper is a theoretical/methodological study on model selection (M-M vs TMDD) using an anti-CD4 antibody (TRX1) and other drugs as examples, not a pharmacokinetic study of the drug thioredoxin. |
| popPK | Yan_2019 | irrelevant | 0 | 0 | The paper is a mechanistic study on KLF9 and oxidative stress in cardiomyocytes, not a pharmacokinetic study of thioredoxin. |
| popPK | Ye_2017 | irrelevant | 0 | 0 | The study models the pharmacodynamics of ethaselen and its effect on thioredoxin reductase (TrxR) activity, not the pharmacokinetics of thioredoxin itself. |
| popPK | Ying_2025 | irrelevant | 0 | 0 | The study investigates thrombopoietin mimetic peptide fusion proteins, not thioredoxin. |
| popPK | Yoon_2019 | irrelevant | 0 | 0 | The paper investigates the role of Thioredoxin-Interacting Protein (TXNIP) in macrophage phagosome acidification and bacterial clearance, not the pharmacokinetics of the drug thioredoxin. |
| popPK | Zahid_2026 | irrelevant | 0 | 0 | The paper studies anthelmintic resistance in sheep gastrointestinal nematodes and does not involve the drug thioredoxin or any pharmacokinetic analysis. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper investigates EGFR-TKI resistance mechanisms in NSCLC cell lines and does not report pharmacokinetic parameters for thioredoxin. |
| popPK | Zheng_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of an anti-CD4 monoclonal antibody (MTRX1011A), not the drug thioredoxin. |
| PGx | Zhou_2025 | not_relevant | 0 | 0 | The paper describes a plant genetic mutation affecting chloroplast development and photosynthesis, not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Zhu_2006 | not_relevant | 0 | 0 | The study investigates acetaminophen toxicity and mentions thioredoxin reductase activity as a baseline enzyme level, but does not report a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of thioredoxin itself. |
| popPK | Zhu_2018 | irrelevant | 0 | 0 | The paper is a genetic and transcriptomic study of malaria parasites and does not report pharmacokinetic parameters for the drug thioredoxin. |
| PGx | Zhu_2019 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of a novel compound (OLO-2) on thioredoxin reductase and cisplatin resistance, but does not report any pharmacogenomic effects (gene variants) on the PK or PD of thioredoxin. |
| PGx | Zhu_2025 | not_relevant | 0 | 0 | The paper investigates the role of TXNIP in uric acid transport and does not report pharmacogenomic effects on the PK/PD of thioredoxin. |
| popPK | Zucker_2014 | irrelevant | 0 | 0 | The paper investigates the molecular mechanism of Nrf2 and Klf9 in oxidative stress, mentioning thioredoxin reductase 2 only as a gene target, and contains no pharmacokinetic data for thioredoxin. |
| popPK | van_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for hydromethylthionine (HMT), not thioredoxin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bthioredoxin%5D&amp;body=Drug%3A%20thioredoxin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_thioredoxin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
