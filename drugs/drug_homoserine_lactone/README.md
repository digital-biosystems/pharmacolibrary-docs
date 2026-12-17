<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Homoserine Lactone&quot;}]"></div>

# Homoserine Lactone

- **generic name:** Homoserine Lactone
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02624](https://go.drugbank.com/drugs/DB02624) · **PubChem:** [CID 7057884](https://pubchem.ncbi.nlm.nih.gov/compound/7057884)
- **molar mass:** 101.1039 g/mol (C4H7NO2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/N-Acyl_homoserine_lactone">Wikipedia</a></small></p>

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
| 2026-12-15 17:44 | 16:02 | 0/0/0 | 0/0/0 | 0/0/0 | 570,794/13,012 | einfracz / qwen3.8-27b | 14 | 9/5 | 14/0 | 0 |

## Coverage

- **PubMed hits:** 66 matched, 78 returned
- **screened:** 14  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `De_2024.pdf` | De Padua JC et al., Novel compound, pleuropyronine, and oth…, Bioscience, biotechnology,… (2024) | pd | 4 | [10.1093/bbb/zbae148](https://doi.org/10.1093/bbb/zbae148) | [39424595](https://www.ncbi.nlm.nih.gov/pubmed/39424595) | metadata signals extractable PD data (IC50) |
| `Dobretsov_2010.pdf` | Dobretsov S et al., Malyngolide from the cyanobacterium Lyn…, Environmental microbiology… (2010) | pd | 4 | [10.1111/j.1758-2229.2010.00169.x](https://doi.org/10.1111/j.1758-2229.2010.00169.x) | [23766278](https://www.ncbi.nlm.nih.gov/pubmed/23766278) | metadata signals extractable PD data (EC50) |
| `Guo_2016.pdf` | Guo X et al., The algicidal activity of Aeromonas sp.…, Environmental microbiology (2016) | pd | 4 | [10.1111/1462-2920.13346](https://doi.org/10.1111/1462-2920.13346) | [27105123](https://www.ncbi.nlm.nih.gov/pubmed/27105123) | metadata signals extractable PD data (EC50) |
| `Xu_2025.pdf` | Xu C et al., Indole competitively inhibits quorum se…, Journal of hazardous materi… (2025) | pd | 4 | [10.1016/j.jhazmat.2025.138784](https://doi.org/10.1016/j.jhazmat.2025.138784) | [40466279](https://www.ncbi.nlm.nih.gov/pubmed/40466279) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 17:43 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahumedo_2014 | irrelevant | 0 | 0 | The paper describes molecular docking and in-vitro interactions of acyl homoserine lactone analogs with a bacterial receptor, not the pharmacokinetics of homoserine lactone as a drug. |
| popPK | Anyanwu_2019 | irrelevant | 0 | 0 | The paper studies the antidiabetic effects of a plant extract in rats and does not report pharmacokinetic parameters for homoserine lactone. |
| popPK | Aridgides_2026 | irrelevant | 0 | 0 | The paper is an immunology study on Pseudomonas aeruginosa and cystic fibrosis macrophages, where homoserine lactone is used as a signaling molecule, not as a drug subject to pharmacokinetic analysis. |
| popPK | Bainton_1992 | irrelevant | 0 | 0 | The paper describes the role of N-(3-oxohexanoyl)-L-homoserine lactone as a bacterial quorum-sensing molecule regulating antibiotic production in *Erwinia carotovora*, not its pharmacokinetics in a host organism. |
| popPK | Bhardwaj_2025 | irrelevant | 0 | 0 | The paper is a computational study on thiazole derivatives as LasR inhibitors in P. aeruginosa and does not report pharmacokinetic parameters for homoserine lactone. |
| popPK | Brackman_2013 | irrelevant | 0 | 0 | The paper focuses on the synthesis and evaluation of quorum sensing inhibitors in bacteria, not the pharmacokinetics of homoserine lactone. |
| popPK | Brennan_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of irinotecan and gefitinib, not homoserine lactone. |
| popPK | Bulitta_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of ceftazidime against Pseudomonas aeruginosa and does not involve homoserine_lactone. |
| popPK | Calumby_2025 | irrelevant | 0 | 0 | The paper describes the antimicrobial and cytotoxic properties of fungal metabolites from Trichoderma afroharzianum and does not involve the drug homoserine_lactone or any pharmacokinetic modeling. |
| popPK | Chbib_2020 | irrelevant | 0 | 0 | The paper is a review of quorum sensing inhibitors in bacteria and does not contain pharmacokinetic data for homoserine lactone. |
| popPK | Chen_2010 | irrelevant | 0 | 0 | The paper describes an immunoassay for detecting bacterial quorum sensing molecules (homoserine lactones) in *Burkholderia cepacia* culture supernatants, not the pharmacokinetics of the drug homoserine lactone. |
| popPK | Chen_2010_2 | irrelevant | 0 | 0 | The paper describes the development of immunoassays for detecting homoserine lactones in bacteria, not a pharmacokinetic study of homoserine lactone as a drug. |
| popPK | Chhabra_2003 | irrelevant | 0 | 0 | The paper describes in vitro immune modulatory activity and structure-activity relationships of homoserine lactone analogues, not pharmacokinetic parameters. |
| popPK | Chun_2004 | irrelevant | 0 | 0 | The paper describes the inactivation of a bacterial quorum-sensing molecule (3OC12-HSL) by human airway epithelia, which is a mechanistic/microbiological study, not a pharmacokinetic study of homoserine lactone as a drug. |
| popPK | Conway_2004 | irrelevant | 0 | 0 | The paper studies bacterial clearance in mice and mentions homoserine lactone only as a bacterial signaling molecule, not as a pharmacokinetic subject. |
| popPK | Crabbé_2008 | irrelevant | 0 | 0 | The paper studies Pseudomonas aeruginosa biofilms and quorum sensing, not the pharmacokinetics of homoserine lactone as a drug. |
| popPK | De_2024 | irrelevant | 0 | 0 | no_text gate: only 144 chars of text extracted (&lt; 400) |
| PGx | Deryabin_2019 | not_relevant | 0 | 0 | The paper reviews plant-derived inhibitors of bacterial quorum sensing and does not discuss human pharmacogenomics or PK/PD parameters of homoserine lactone. |
| popPK | Devarajan_2013 | irrelevant | 0 | 0 | The paper investigates the immunological role of PON2 in hydrolyzing a bacterial quorum-sensing molecule (homoserine lactone) in an infection model, not the pharmacokinetics of homoserine lactone as a drug. |
| popPK | Dobretsov_2010 | irrelevant | 0 | 0 | The paper studies the quorum sensing inhibition by malyngolide and mentions N-acyl homoserine lactone (AHL) as a signaling molecule, but does not report pharmacokinetic parameters for homoserine lactone. |
| popPK | Dolnick_2005 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on cancer cells using an acyl-homoserine lactone analog as a signaling mimic, not a pharmacokinetic study of homoserine lactone. |
| popPK | Felmlee_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of gamma-hydroxybutyric acid (GHB), not homoserine lactone. |
| popPK | Frie_2020 | irrelevant | 0 | 0 | The paper studies nicotine and cotinine pharmacokinetics in rats, not homoserine_lactone. |
| PGx | Furlong_2016 | not_relevant | 0 | 0 | The paper discusses the function of Paraoxonases in hydrolyzing homoserine lactone (a bacterial signaling molecule) and their roles in disease, but does not report pharmacogenomic effects on the PK/PD of homoserine lactone as a drug. |
| popPK | Graham_1994 | irrelevant | 0 | 0 | The paper describes in vitro enzyme inhibition and cell culture activity of pseudopeptide inhibitors, with no pharmacokinetic parameters (CL, V, etc.) reported for homoserine lactone. |
| popPK | Guo_2016 | irrelevant | 0 | 0 | The paper studies the role of N-acyl homoserine lactone as a quorum sensing signal in bacteria, not the pharmacokinetics of homoserine lactone as a drug. |
| popPK | Haouam_2023 | irrelevant | 0 | 0 | The paper is a phytochemical and biological activity study of Sanguisorba minor extracts, with no pharmacokinetic data for homoserine lactone. |
| popPK | Holasová_2022 | irrelevant | 0 | 0 | The paper studies the effect of silymarin flavonolignans on Staphylococcus aureus resistance and virulence, and does not report pharmacokinetic parameters for homoserine lactone. |
| popPK | Holden_1999 | irrelevant | 0 | 0 | The paper describes the chemical characterization of bacterial quorum-sensing signals (DKPs) and their interaction with homoserine lactone biosensors, not the pharmacokinetics of homoserine lactone as a drug. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a review on probiotics and phytochemicals for antimicrobial resistance and does not contain pharmacokinetic data for homoserine lactone. |
| popPK | Jaiyesimi_2021 | irrelevant | 0 | 0 | The paper is a microbiological metabolomics study of Burkholderia cenocepacia, not a pharmacokinetic study of homoserine lactone as a drug. |
| PGx | Kamnev_2017 | not_relevant | 0 | 0 | The paper studies the coordination chemistry of cobalt complexes with homoserine lactone using Mössbauer spectroscopy and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Krasteva_2012 | irrelevant | 0 | 0 | The paper investigates the physiological respiratory response to a quorum sensing molecule (3-OxoC12-HSL) in mice, not the pharmacokinetic disposition of homoserine lactone. |
| PGx | Lalaouna_2012 | not_relevant | 0 | 0 | The paper discusses bacterial phenotypic switching and N-acyl-homoserine lactone signaling, not the pharmacokinetics or pharmacodynamics of the drug homoserine lactone in humans. |
| PGx | Lee_2009 | not_relevant | 0 | 0 | The paper studies bacterial quorum sensing and biofilm formation, not human pharmacogenomics or the pharmacokinetics/pharmacodynamics of homoserine lactone as a drug. |
| popPK | Lee_2012 | irrelevant | 0 | 0 | The paper studies the T2R38 taste receptor's response to acyl-homoserine lactone as a bacterial signaling molecule, not the pharmacokinetics of homoserine lactone as a drug. |
| PGx | Lee_2012 | not_relevant | 0 | 0 | The paper discusses T2R38 polymorphisms affecting host defense against bacterial infection, not the pharmacokinetics or pharmacodynamics of homoserine lactone as a drug. |
| popPK | Lee_2013 | irrelevant | 0 | 0 | The paper is a review of the bitter taste receptor T2R38 and its role in respiratory defense, mentioning acyl-homoserine lactone only as a bacterial signaling molecule, not as a drug subject to pharmacokinetic analysis. |
| PGx | Lee_2013 | not_relevant | 0 | 0 | The paper discusses the role of the T2R38 receptor in detecting bacterial acyl-homoserine lactone (AHL) for immune defense, not the pharmacokinetics or pharmacodynamics of homoserine lactone as a drug. |
| popPK | Lee_2014 | irrelevant | 0 | 0 | The paper studies the innate immune response to acyl homoserine lactone (a bacterial quorum-sensing molecule) in mouse nasal epithelium, not the pharmacokinetics of the drug homoserine lactone. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper describes the antimicrobial activity of a quorum sensing inhibitor (N-acyl homoserine lactone derivative) against bacteria, not the pharmacokinetics of homoserine lactone as a drug. |
| popPK | Manson_2020 | irrelevant | 0 | 0 | The paper focuses on the design and biochemical characterization of LasR antagonists for bacterial quorum sensing, not the pharmacokinetics of homoserine lactone. |
| popPK | Mariano_2026 | irrelevant | 0 | 0 | The study focuses on the removal of bacterial quorum-sensing molecules (specifically C6-homoserine lactone) via hemoadsorption, not the pharmacokinetics of the drug homoserine lactone. |
| popPK | Marsden_2010 | irrelevant | 0 | 0 | The paper describes the discovery of quorum sensing inhibitors and reports IC50 values for bacterial phenotypes, not pharmacokinetic parameters for homoserine lactone. |
| popPK | Müh_2006 | irrelevant | 0 | 0 | The paper describes quorum-sensing inhibitors in Pseudomonas aeruginosa and does not report pharmacokinetic parameters for homoserine lactone. |
| popPK | Okella_2022 | irrelevant | 0 | 0 | The paper studies antimicrobial peptides (ACAPs) from African catfish, not the drug homoserine_lactone. |
| popPK | P_2026 | irrelevant | 0 | 0 | The paper is a review on ESKAPE biofilms in implant infections and contains no pharmacokinetic data for homoserine_lactone. |
| popPK | Papaneophytou_2026 | irrelevant | 0 | 0 | The paper is a review on phytochemical quorum-sensing inhibitors in bacteria and does not report pharmacokinetic parameters for homoserine lactone as a drug. |
| PGx | Pope_2026 | not_relevant | 0 | 0 | The paper studies bacterial quorum sensing and gene expression, not human pharmacogenomics or the PK/PD of homoserine lactone as a drug. |
| popPK | Pu_2021 | irrelevant | 0 | 0 | The paper describes the role of a bitter receptor in bacterial infection and lipid droplet degradation, not the pharmacokinetics of homoserine lactone. |
| popPK | Qu_2024 | irrelevant | 0 | 0 | The paper is a microbiology study on bacterial quorum sensing using SERS spectroscopy, not a pharmacokinetic study of homoserine lactone. |
| popPK | Rekowski_2025 | irrelevant | 0 | 0 | The paper is a methodological guideline (CONSORT-DEFINE) for reporting clinical trials and does not contain pharmacokinetic data for homoserine_lactone. |
| popPK | Saddam_2026 | irrelevant | 0 | 0 | The paper is a review on herbal nanotechnology for urinary tract infections and does not report pharmacokinetic parameters for homoserine lactone. |
| popPK | Scoffone_2016 | irrelevant | 0 | 0 | The paper describes the discovery of inhibitors for the bacterial enzyme CepI (which synthesizes homoserine lactone) and does not report pharmacokinetic parameters for homoserine lactone itself. |
| popPK | Shaikh_2026 | irrelevant | 0 | 0 | The paper is a computational study on drug discovery targeting AHL synthase, not a pharmacokinetic study of homoserine lactone as a drug. |
| popPK | Song_2010 | irrelevant | 0 | 0 | The paper studies the effect of Panax ginseng on Pseudomonas aeruginosa quorum sensing and does not report pharmacokinetic parameters for homoserine lactone. |
| PGx | Song_2010 | not_relevant | 0 | 0 | The paper investigates the effect of Panax ginseng on bacterial quorum sensing and virulence factors, not the pharmacokinetics or pharmacodynamics of homoserine lactone in humans or animals, and contains no pharmacogenomic data. |
| popPK | Soulère_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro biological evaluation of homoserine lactone derivatives as quorum sensing inhibitors, not a pharmacokinetic study of homoserine lactone as a drug. |
| popPK | Stacy_2012 | irrelevant | 0 | 0 | The paper studies N-acyl homoserine lactones as quorum sensing modulators in bacteria, not the pharmacokinetics of the drug homoserine lactone. |
| popPK | Swem_2008 | irrelevant | 0 | 0 | The paper studies bacterial quorum sensing and receptor signaling in Vibrio harveyi, not the pharmacokinetics of homoserine lactone as a drug. |
| popPK | Tagen_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of irinotecan and SN-38 in mice, not homoserine_lactone. |
| PGx | Ulrich_2004 | not_relevant | 0 | 0 | The paper studies bacterial quorum sensing and homoserine lactone synthesis in Burkholderia, not human pharmacogenomics or drug PK/PD. |
| popPK | Valastyan_2025 | irrelevant | 0 | 0 | The paper is a microbiology study on Pseudomonas aeruginosa quorum sensing inhibitors and does not report pharmacokinetic parameters for homoserine lactone. |
| popPK | Valastyan_2025_2 | irrelevant | 0 | 0 | The paper studies Pseudomonas aeruginosa quorum sensing inhibitors and does not report pharmacokinetic parameters for homoserine lactone. |
| popPK | Vogel_2022 | irrelevant | 0 | 0 | The paper studies the enzymatic activity of PvdQ on bacterial quorum-sensing molecules (acyl homoserine lactones) and biofilm formation, not the pharmacokinetics of homoserine lactone as a drug. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper focuses on the production of acyl-homoserine lactone (AHL) as a quorum sensing signal for anammox bacteria, not on the pharmacokinetics of the drug homoserine lactone. |
| popPK | Wu_2004 | irrelevant | 0 | 0 | The paper studies furanones as anti-quorum sensing agents in mice, and homoserine lactone is only mentioned as a signaling molecule (N-acyl homoserine lactone) used in the experimental setup, not as the subject drug for PK analysis. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper studies the quorum sensing molecule N-carboxy-C10-homoserine lactone in cyanobacteria, not the pharmacokinetics of the drug homoserine lactone. |
| popPK | Yu_2019 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro antiproliferative activity of homoserine lactone analogs, not their pharmacokinetic disposition parameters. |
| popPK | Zakhari_2011 | irrelevant | 0 | 0 | The paper focuses on the synthesis and molecular modeling of quorum sensing molecules in Pseudomonas aeruginosa, not the pharmacokinetics of homoserine lactone. |
| popPK | Zhao_2013 | irrelevant | 0 | 0 | The paper describes the synthesis and quorum sensing inhibitory activity of homoserine lactone derivatives, not the pharmacokinetics of homoserine lactone. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper discusses quorum sensing in Pseudomonas aeruginosa and mentions N-acyl-homoserine lactone (AHL) as a bacterial signaling molecule, not the drug homoserine lactone, and contains no pharmacokinetic data. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhomoserine_lactone%5D&amp;body=Drug%3A%20homoserine_lactone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_homoserine_lactone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
