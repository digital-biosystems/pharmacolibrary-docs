<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Plasma protein fraction (human)&quot;}]"></div>

# Plasma protein fraction (human)

- **generic name:** Plasma protein fraction (human)
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13968](https://go.drugbank.com/drugs/DB13968) · **PubChem:** none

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
| 2026-12-15 12:13 | 34:53 | 0/0/0 | 0/0/0 | 0/0/0 | 1,270,247/32,680 | einfracz / qwen3.8-27b | 45 | 31/14 | 45/0 | 0 |

## Coverage

- **PubMed hits:** 199 matched, 204 returned
- **screened:** 41  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Thürmann_1995.pdf` | Thürmann PA et al., Pharmacokinetic characteristics and tol…, European journal of clinica… (1995) | popPK | 9 | [10.1007/BF00192385](https://doi.org/10.1007/BF00192385) | [8666001](https://pubmed.ncbi.nlm.nih.gov/8666001) | The study reports quantitative PK parameters (half-life, clearance, volume of distribution) for IVIG (human plasma proteins) in healthy volunteers. |
| `Liao_2020.pdf` | Liao M et al., Evaluation of in vitro absorption, dist…, Xenobiotica; the fate of fo… (2020) | pd | 4 | [10.1080/00498254.2020.1737759](https://doi.org/10.1080/00498254.2020.1737759) | [32129697](https://www.ncbi.nlm.nih.gov/pubmed/32129697) | metadata signals extractable PD data (IC50) |
| `Lo_1994.pdf` | Lo TW et al., The reaction of methylglyoxal with amin…, Biochemical pharmacology (1994) | pd | 4 | [10.1016/0006-2952(94)90584-3](https://doi.org/10.1016/0006-2952(94)90584-3) | [7986197](https://www.ncbi.nlm.nih.gov/pubmed/7986197) | metadata signals extractable PD data (IC50) |
| `Zhang_2001.pdf` | Zhang KE et al., Circulating metabolites of the human im…, Antimicrobial agents and ch… (2001) | pd | 4 | [10.1128/AAC.45.4.1086-1093.2001](https://doi.org/10.1128/AAC.45.4.1086-1093.2001) | [11257019](https://www.ncbi.nlm.nih.gov/pubmed/11257019) | metadata signals extractable PD data (EC50) |
| `Chen_2013.pdf` | Chen Y et al., Clinical pharmacology of axitinib, Clinical pharmacokinetics (2013) | pgx | 8 | [10.1007/s40262-013-0068-3](https://doi.org/10.1007/s40262-013-0068-3) | [23677771](https://www.ncbi.nlm.nih.gov/pubmed/23677771) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Jayaraman_2015.pdf` | Jayaraman R et al., Metabolism and Disposition of Pacritini…, Drug metabolism letters (2015) | pgx | 7 | [10.2174/1872312809666150119105250](https://doi.org/10.2174/1872312809666150119105250) | [25600203](https://www.ncbi.nlm.nih.gov/pubmed/25600203) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Karsauliya_2021.pdf` | Karsauliya K et al., Plasma protein binding, metabolism, rea…, Xenobiotica; the fate of fo… (2021) | pgx | 7 | [10.1080/00498254.2020.1796170](https://doi.org/10.1080/00498254.2020.1796170) | [32660295](https://www.ncbi.nlm.nih.gov/pubmed/32660295) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Nakajima_2002.pdf` | Nakajima H et al., Studies on the metabolic fate of M17055…, Xenobiotica; the fate of fo… (2002) | pgx | 7 | [10.1080/0049825021000035317](https://doi.org/10.1080/0049825021000035317) | [12593763](https://www.ncbi.nlm.nih.gov/pubmed/12593763) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Peng_2005.pdf` | Peng B et al., Clinical pharmacokinetics of imatinib, Clinical pharmacokinetics (2005) | pgx | 7 | [10.2165/00003088-200544090-00001](https://doi.org/10.2165/00003088-200544090-00001) | [16122278](https://www.ncbi.nlm.nih.gov/pubmed/16122278) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |

<sub>queue written 2026-12-15 12:11 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahlqvist_2025 | irrelevant | 0 | 0 | The paper is a metabolite identification study for 120 small-molecule research compounds, not a pharmacokinetic study of plasma_protein_fraction_human. |
| popPK | Ahmad_1980 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dapsone and pyrimethamine, not plasma_protein_fraction_human. |
| popPK | Al-Abdulraheem_2026 | irrelevant | 0 | 0 | The paper studies ouabain, helenalin, and other compounds for lung fibrosis, not plasma_protein_fraction_human. |
| popPK | Alatawi_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of DH20931, not plasma_protein_fraction_human. |
| popPK | Aljayyoussi_2020 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of chloroquine, not plasma_protein_fraction_human. |
| PGx | Andersen_2017 | not_relevant | 0 | 0 | The paper reviews the biology and structure of the haptoglobin protein and its genetic variants, but does not report pharmacokinetic or pharmacodynamic parameters for the drug plasma_protein_fraction_human. |
| popPK | Babiker_1986 | irrelevant | 0 | 0 | The study investigates the binding of a radiotracer ([51Cr]EDTA) to plasma proteins, not the pharmacokinetics of plasma protein fraction as a drug. |
| popPK | Bandak_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and binding of epirubicin, not plasma_protein_fraction_human. |
| popPK | Beumer_2009 | irrelevant | 0 | 0 | The study focuses on the plasma protein binding of trabectedin, not the pharmacokinetics of plasma_protein_fraction_human. |
| popPK | Borgna_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of radiolabeled PSMA inhibitors ([177Lu]Lu-SibuDAB and [177Lu]Lu-RibuDAB), not plasma protein fraction human. |
| PGx | Bymaster_2013 | not_relevant | 0 | 0 | The paper characterizes the biopharmaceutics and metabolism of amitifadine but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Chang_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pirmenol, not plasma_protein_fraction_human. |
| popPK | Chen_2007 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ginkgolide B (GB), not plasma protein fraction human. |
| popPK | Chen_2013 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of axitinib, not plasma_protein_fraction_human. |
| PGx | Chen_2013 | not_relevant | 0 | 0 | The paper explicitly states that no clinically relevant effects of UGT1A1 genotype or CYP2C19 phenotype on axitinib clearance were identified. |
| PGx | Chen_2024 | not_relevant | 0 | 0 | The paper describes the metabolism and excretion of mobocertinib in healthy subjects but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Chen_2025_2 | irrelevant | 0 | 0 | The paper describes mechanistic modeling of nanoprotein corona formation on gold and silver nanoparticles, not the pharmacokinetics of plasma protein fraction human. |
| popPK | Cheng_2018 | irrelevant | 0 | 0 | The study focuses on gold nanoparticles (AuNPs), not plasma_protein_fraction_human. |
| popPK | Choi_2017 | irrelevant | 0 | 0 | The paper investigates the toxicity and uptake of gold nanoparticles in hepatocytes, not the pharmacokinetics of plasma protein fraction. |
| PGx | Choi_2017 | not_relevant | 0 | 0 | The paper investigates the effect of protein coronas on gold nanoparticle uptake and toxicity, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of plasma protein fraction human. |
| popPK | Cianflone_1995 | irrelevant | 0 | 0 | The paper discusses the acylation stimulating protein-adipsin system and its role in obesity and triglyceride synthesis, not the pharmacokinetics of plasma protein fraction human. |
| popPK | Cockshott_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Casodex, not plasma_protein_fraction_human. |
| popPK | Conard_1984 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for flecainide, not plasma_protein_fraction_human. |
| popPK | Cong_2022 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of opicapone (OPC) and its metabolite BIA 9-1103, not plasma_protein_fraction_human. |
| popPK | Crass_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Polymyxin B, not plasma_protein_fraction_human. |
| popPK | Daley-Yates_1992 | irrelevant | 0 | 0 | The study investigates the plasma protein binding of APD (pamidronate), not plasma_protein_fraction_human, and does not report PK parameters for the target drug. |
| popPK | Daria_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of LD14b, not plasma_protein_fraction_human. |
| popPK | Das_2024 | irrelevant | 0 | 0 | The paper reports population PK parameters for aztreonam and avibactam, not for plasma_protein_fraction_human. |
| popPK | Davis_2009 | irrelevant | 0 | 0 | The paper studies 4-aminoquinoline anti-malarials (isoquine, DEI, NTBI), not plasma_protein_fraction_human. |
| popPK | Davison_1975 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Win 35,833, not plasma_protein_fraction_human. |
| popPK | Deberle_2020 | irrelevant | 0 | 0 | The study focuses on PSMA radioligands, not plasma_protein_fraction_human. |
| popPK | Del_2003 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of cabergoline, not plasma_protein_fraction_human. |
| popPK | Di_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of LNA-i-miR-221, not plasma_protein_fraction_human. |
| popPK | Doucette_2001 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of oseltamivir, not plasma_protein_fraction_human. |
| popPK | Dołowy_2026 | irrelevant | 0 | 0 | The paper is a review of analytical methods (chromatography/spectrometry) and does not report pharmacokinetic parameters for plasma_protein_fraction_human. |
| popPK | Edgar_1987 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for felodipine, not plasma_protein_fraction_human. |
| popPK | Ekins_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tilorone, not plasma_protein_fraction_human. |
| popPK | Fasco_2007 | irrelevant | 0 | 0 | The paper is a mechanistic toxicology study on cyanide adduct formation with plasma proteins, not a pharmacokinetic study of plasma_protein_fraction_human as a drug. |
| popPK | Findlay_1981 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bupropion, not plasma_protein_fraction_human. |
| popPK | Fortuna_2010 | irrelevant | 0 | 0 | The study investigates the plasma protein binding of licarbazepine (a metabolite of oxcarbazepine), not the pharmacokinetics of plasma_protein_fraction_human. |
| popPK | Frydman_1989 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for nicorandil, not plasma_protein_fraction_human. |
| popPK | García-Martínez_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for daptomycin, not plasma_protein_fraction_human. |
| popPK | Gaus_2019 | irrelevant | 0 | 0 | The study focuses on the binding interactions of antisense oligonucleotides (ASOs) with plasma proteins, not the pharmacokinetics of plasma protein fraction itself. |
| popPK | Geary_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ISIS 113715 and antidiabetic drugs, not plasma_protein_fraction_human. |
| popPK | Gilfillan_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the antibiotic L-656,575, not plasma_protein_fraction_human. |
| PGx | Gopinath_2014 | not_relevant | 0 | 0 | The paper reports standard in vitro ADME and antileishmanial activity for novel quinoline analogs, with no mention of genetic variants or pharmacogenomic effects on PK/PD parameters. |
| popPK | Grillo_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for danicamtiv, not plasma_protein_fraction_human. |
| popPK | Grillo_2026 | irrelevant | 0 | 0 | The study characterizes the pharmacokinetics of ulacamten, not plasma_protein_fraction_human. |
| popPK | Gupta_2021 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for brigatinib, not plasma_protein_fraction_human. |
| popPK | Hata_2014 | irrelevant | 0 | 0 | The paper studies the binding of silica nanoparticles to human blood proteins (albumin, etc.) and does not report pharmacokinetic parameters for plasma protein fraction human. |
| popPK | Hayball_1992 | irrelevant | 0 | 0 | The study focuses on the in vitro hydrolysis and protein binding of ketoprofen glucuronides, not the pharmacokinetics of plasma_protein_fraction_human. |
| popPK | Hilfenhaus_1991 | irrelevant | 0 | 0 | The paper discusses viral inactivation and clearance in manufacturing processes, not the pharmacokinetics of the drug plasma_protein_fraction_human. |
| popPK | Hobbs_1978 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of prazosin, not plasma_protein_fraction_human. |
| popPK | Hoch_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the drug asciminib, not plasma_protein_fraction_human. |
| PGx | Hoch_2024 | not_relevant | 0 | 0 | The paper reports the clinical pharmacology of asciminib, not the pharmacogenomics of plasma_protein_fraction_human. |
| popPK | Holazo_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ceftriaxone, not plasma_protein_fraction_human. |
| popPK | Hudkins_2011 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of irdabisant (CEP-26401), not plasma protein fraction human. |
| popPK | Ivashchenko_2014 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of AV0012 (an HCV inhibitor), not plasma_protein_fraction_human. |
| popPK | Jaeger_2024 | irrelevant | 0 | 0 | The paper investigates the immunological interaction between alpha-1-antitrypsin and Candida albicans, not the pharmacokinetics of plasma protein fraction. |
| popPK | Jaillon_1980 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for prazosin, not plasma_protein_fraction_human. |
| popPK | Jarrad_2016 | irrelevant | 0 | 0 | The paper reports in-vitro plasma protein binding percentages for novel nitroimidazole compounds, not population pharmacokinetic parameters (CL, V, etc.) for the drug plasma_protein_fraction_human. |
| PGx | Jayaraman_2015 | not_relevant | 0 | 0 | The paper describes the ADME of pacritinib in preclinical species and humans but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Ji_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug benapenem (and ertapenem), not for plasma_protein_fraction_human. |
| popPK | Ji_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cefoperazone and sulbactam, not for plasma_protein_fraction_human. |
| popPK | Jones_1979 | irrelevant | 0 | 0 | The paper describes a clinical trial of plasmapheresis for SLE where human plasma protein fractions are used as a replacement fluid, not as the subject drug for pharmacokinetic analysis. |
| popPK | Jostell_1978 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for clomethiazole, not plasma_protein_fraction_human. |
| PGx | Karsauliya_2021 | not_relevant | 0 | 0 | The study reports toxicokinetics in rats and in vitro binding/metabolism data, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Kawata_2019 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for gefitinib, not plasma_protein_fraction_human. |
| popPK | Kerep_2023 | irrelevant | 0 | 0 | The paper studies the binding of four specific drugs (clindamycin, diltiazem, lidocaine, warfarin) to alpha-1 acid glycoprotein, not the pharmacokinetics of plasma_protein_fraction_human. |
| popPK | Kondo_2002 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of tirofiban and abciximab, not plasma_protein_fraction_human. |
| popPK | Korashy_2014 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of dasatinib, not plasma_protein_fraction_human. |
| PGx | Korashy_2014 | not_relevant | 0 | 0 | The text describes general pharmacokinetic properties and analytical methods for dasatinib but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Korbelik_1991 | irrelevant | 0 | 0 | The study investigates the interaction of Photofrin II with human plasma proteins in vitro, not the pharmacokinetics of plasma protein fraction itself. |
| popPK | Korbelik_1993 | irrelevant | 0 | 0 | The study investigates the effect of plasma proteins on the cellular clearance of Photofrin (a photosensitizer), not the pharmacokinetics of plasma protein fraction itself. |
| PGx | Koszalka_2002 | not_relevant | 0 | 0 | The paper reports preclinical toxicology and pharmacokinetics of 1263W94 but does not investigate the effect of human gene variants on its PK or PD parameters. |
| popPK | Kreutz_2023 | irrelevant | 0 | 0 | The study evaluates PFAS compounds, not plasma_protein_fraction_human, and focuses on in vitro toxicokinetics of environmental chemicals. |
| popPK | Kwak_2014 | irrelevant | 0 | 0 | The study characterizes the pharmacokinetics of a novel DGAT-1 inhibitor (KR-69232), not plasma protein fraction human. |
| popPK | Larner_1987 | irrelevant | 0 | 0 | The paper investigates the binding of estradiol-17-fatty acid esters to plasma proteins, not the pharmacokinetics of the drug plasma_protein_fraction_human. |
| PGx | Le_2026 | not_relevant | 0 | 0 | The paper investigates the in vitro metabolism and binding of enniatin B (a mycotoxin) and does not report any pharmacogenomic effects on the PK/PD of plasma_protein_fraction_human. |
| popPK | Lee_2008 | irrelevant | 0 | 0 | The study is an in-vitro investigation of Tc-99m (V) DMSA binding to plasma proteins, not a pharmacokinetic study of plasma_protein_fraction_human as a drug. |
| popPK | Lescop_2024 | irrelevant | 0 | 0 | The paper describes the discovery of a novel LPA1 receptor antagonist (ACT-1016-0707) and does not report pharmacokinetic parameters for plasma_protein_fraction_human. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of naproxen, not plasma_protein_fraction_human. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper describes a computational platform for predicting PK of small molecules and does not report specific PK parameters for the drug plasma_protein_fraction_human. |
| PGx | Liao_2020 | not_relevant | 0 | 0 | The paper reports in vitro ADME and DDI data for rucaparib but does not investigate the impact of specific gene variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Lima_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of enoximone, not plasma_protein_fraction_human. |
| popPK | Lobell_2003 | irrelevant | 0 | 0 | The paper is an in silico study on predicting ADME properties for generic compounds, not a pharmacokinetic study of the specific drug plasma_protein_fraction_human. |
| PGx | Lobentanz_1997 | not_relevant | 0 | 0 | The paper describes the biogenesis of a natural plasma protein (Lp(a)) and its genetic polymorphism, not the pharmacokinetics or pharmacodynamics of an exogenous drug. |
| popPK | MILLER_1954 | irrelevant | 0 | 0 | The study investigates the synthesis of plasma proteins (gamma globulins) by non-hepatic tissues in rats, not the pharmacokinetics of a drug named plasma_protein_fraction_human. |
| popPK | Mehta_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ceritinib, not plasma_protein_fraction_human. |
| popPK | Mehvar_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propafenone, not plasma_protein_fraction_human. |
| popPK | Mejdrová_2023 | irrelevant | 0 | 0 | The paper describes the discovery of novel human constitutive androstane receptor (CAR) agonists and reports in vitro receptor activation data, not the pharmacokinetics of plasma protein fraction human. |
| popPK | Menczel_1984 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lindane (binding to skin and plasma), using human plasma protein fraction only as a binding medium/comparator, not as the subject drug. |
| PGx | Meng_2024 | not_relevant | 0 | 0 | The paper reports standard in vitro metabolism and in vivo PK profiles of the drug, but does not investigate the impact of specific gene variants or genotypes on these parameters. |
| popPK | Mete_2013 | irrelevant | 0 | 0 | The paper describes the development of muscarinic receptor antagonists (AZD8683) for COPD, not the pharmacokinetics of plasma_protein_fraction_human. |
| popPK | Minnich_2020 | irrelevant | 0 | 0 | The paper is a machine learning software benchmarking study that uses datasets of various compounds to predict PK parameters, but it does not report specific PK parameters for the drug plasma_protein_fraction_human. |
| popPK | Mitzner_2006 | irrelevant | 0 | 0 | The paper discusses albumin as a plasma protein and liver support techniques, but does not report pharmacokinetic parameters (CL, V, etc.) for a drug named "plasma_protein_fraction_human". |
| popPK | Muliaditan_2022 | irrelevant | 0 | 0 | The paper describes a general modeling framework for plasma protein turnover and applies it to targets C5 and PCSK9, but does not report pharmacokinetic parameters for the specific drug plasma_protein_fraction_human. |
| popPK | Musteata_2012 | irrelevant | 0 | 0 | The paper describes a theoretical method for calculating normalized drug concentrations based on protein binding and uses phenytoin as the example, not plasma_protein_fraction_human. |
| popPK | Müller_2017 | irrelevant | 0 | 0 | The study investigates synthetic plasma protein-binding ligands (PPBs) for radiopharmaceuticals, not the pharmacokinetics of the drug plasma_protein_fraction_human itself. |
| PGx | Nakajima_2002 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions and general PK properties of M17055, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Natrus_2021 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of plasma therapy for MBL deficiency and herpes infection, reporting no pharmacokinetic parameters (CL, V, etc.) for the plasma product. |
| popPK | Navaratnam_2000 | irrelevant | 0 | 0 | The paper is a review of artemisinin-type compounds, not a study of plasma_protein_fraction_human. |
| popPK | Nilar_2016 | irrelevant | 0 | 0 | The paper describes in-silico modeling of PK properties for lead molecules in infectious diseases and does not report quantitative PK parameters for plasma_protein_fraction_human. |
| popPK | Paolucci_2002 | irrelevant | 0 | 0 | The study investigates the in vitro protein binding of fondaparinux sodium, not the pharmacokinetics of plasma_protein_fraction_human. |
| PGx | Pearson_2017 | not_relevant | 0 | 0 | The paper explicitly states that the parallel elimination pathways result in a low risk of pharmacogenetic variability and does not report any specific gene variant effects on PK parameters. |
| popPK | Peng_2005 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of imatinib, not plasma_protein_fraction_human. |
| PGx | Peng_2005 | not_relevant | 0 | 0 | The paper describes general pharmacokinetics of imatinib and explicitly states that age, race, sex, and bodyweight do not impact PK, without reporting any specific gene variant or genotype effects. |
| popPK | Petersen_2006 | irrelevant | 0 | 0 | The study investigates recombinant human mannan-binding lectin (rhMBL), not plasma protein fraction human (PPF). |
| PGx | Petersen_2006 | not_relevant | 0 | 0 | The paper reports the pharmacokinetics of recombinant MBL in MBL-deficient subjects but does not report how a specific gene variant or genotype alters the PK/PD parameters of the drug. |
| popPK | Pimenova_2009 | irrelevant | 0 | 0 | The paper is an in-vitro mass spectrometry study characterizing protein structures, not a pharmacokinetic study reporting disposition parameters for plasma protein fraction. |
| popPK | Poirier_1998 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of itraconazole, not plasma_protein_fraction_human. |
| PGx | Poppe_1997 | not_relevant | 0 | 0 | The paper describes the antiviral activity and general pharmacokinetics of PNU-140690 but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Qiao_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of polymer-coated iron oxide nanoparticles (IONPs), not the drug plasma_protein_fraction_human. |
| popPK | Reid_2003 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug NLCQ-1, not for plasma_protein_fraction_human. |
| popPK | Roberts_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of synthetic lipopeptides (F365, F287) and polymyxins, not plasma_protein_fraction_human. |
| popPK | Ronco_2020 | irrelevant | 0 | 0 | The paper studies the antimicrobial properties of a novel compound JBC 1847, not the pharmacokinetics of plasma_protein_fraction_human. |
| popPK | Royer_2021 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for palbociclib, not plasma_protein_fraction_human. |
| popPK | Ruiz-Garcia_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for dacomitinib, not plasma_protein_fraction_human. |
| popPK | Sadeque_2016 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of lorcaserin and its metabolite, not plasma_protein_fraction_human. |
| popPK | Sadler_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amprenavir, not plasma_protein_fraction_human. |
| popPK | Sallustio_1991 | irrelevant | 0 | 0 | The study investigates the covalent binding of clofibric acid to plasma proteins, not the pharmacokinetics of plasma protein fraction as a drug. |
| popPK | Sallustio_1997 | irrelevant | 0 | 0 | The study focuses on the interaction of gemfibrozil's metabolite with human serum albumin, not the pharmacokinetics of plasma protein fraction human. |
| popPK | Schwartz_1976 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ornidazole and metronidazole, not plasma_protein_fraction_human. |
| popPK | Schöning_2022 | irrelevant | 0 | 0 | The study models the pharmacokinetics of molnupiravir (an antiviral drug), not plasma_protein_fraction_human. |
| popPK | Seal_2025 | irrelevant | 0 | 0 | The paper describes machine learning models for predicting PK parameters of small molecule drugs, not the pharmacokinetics of the specific drug plasma_protein_fraction_human. |
| popPK | Sips_2026 | irrelevant | 0 | 0 | The paper focuses on QT liability prediction for verapamil and dofetilide, not the pharmacokinetics of plasma_protein_fraction_human. |
| popPK | Skerlj_2011 | irrelevant | 0 | 0 | The paper focuses on the design and synthesis of CCR5 antagonists for HIV-1, not the pharmacokinetics of plasma_protein_fraction_human. |
| popPK | Song_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PDE-310, not plasma_protein_fraction_human. |
| popPK | Strolin_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cetirizine and its enantiomers, not plasma_protein_fraction_human. |
| popPK | Sun_2018 | irrelevant | 0 | 0 | The paper describes in silico QSAR models for predicting plasma protein binding of various compounds, not the pharmacokinetic parameters of the drug plasma_protein_fraction_human itself. |
| PGx | Sun_2024 | not_relevant | 0 | 0 | The paper reports population pharmacokinetics and clinical outcomes for maribavir but does not investigate or report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Szwed_2014 | irrelevant | 0 | 0 | The paper is an in-vitro genotoxicity study of doxorubicin-transferrin conjugates and does not report pharmacokinetic parameters for plasma protein fraction. |
| popPK | Tan_2017 | irrelevant | 0 | 0 | The paper studies novel antibiotic compounds (monosulfactams), not plasma_protein_fraction_human, and only mentions human plasma protein binding as a general property of the new drug candidate. |
| popPK | Umbricht_2018 | irrelevant | 0 | 0 | The study investigates PSMA-targeting radioligands (177Lu-PSMA-ALB-53/56) in mice, not the pharmacokinetics of plasma_protein_fraction_human. |
| popPK | Vigushin_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of C-reactive protein (CRP), not plasma protein fraction human. |
| popPK | Vollmer_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of gabapentin, not plasma_protein_fraction_human. |
| popPK | Wang_2011 | irrelevant | 0 | 0 | The study investigates honokiol, not plasma_protein_fraction_human, which is only used as a matrix for protein binding assays. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The paper investigates the protein corona of nanomaterials and is not a pharmacokinetic study of plasma protein fraction. |
| popPK | Wargin_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of TZP-101, not plasma_protein_fraction_human. |
| popPK | Weidekamm_1984 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Ro 17-2301 (AMA-1080), not plasma_protein_fraction_human. |
| popPK | Wernevik_2020 | irrelevant | 0 | 0 | The paper describes a general DMPK assay panel for drug discovery and does not report specific pharmacokinetic parameters for plasma_protein_fraction_human. |
| popPK | Witt_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PEG-conjugated DPDPE (a met-enkephalin analog), not plasma_protein_fraction_human. |
| popPK | Wybranowski_2018 | irrelevant | 0 | 0 | The study investigates the binding of other drugs (ochratoxin A, camptothecin) to plasma proteins, not the pharmacokinetics of plasma_protein_fraction_human itself. |
| popPK | Xie_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dihydroartemisinin (DHA) in rats, not plasma_protein_fraction_human. |
| popPK | Yu_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for eplontersen, not plasma_protein_fraction_human. |
| popPK | Zhang_2001 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and antiviral activity of nelfinavir, not plasma_protein_fraction_human. |
| popPK | Zhang_2015 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for dolutegravir, not plasma_protein_fraction_human. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for esketamine (ESK) and its metabolites in beagle dogs, not for plasma_protein_fraction_human. |
| popPK | van_2022 | irrelevant | 0 | 0 | The paper is a review of allometric scaling methods for pediatric drug clearance and does not report specific pharmacokinetic parameters for plasma_protein_fraction_human. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bplasma_protein_fraction_human%5D&amp;body=Drug%3A%20plasma_protein_fraction_human%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_plasma_protein_fraction_human%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
