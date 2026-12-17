<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N,N-dimethylformamide&quot;}]"></div>

# N,N-dimethylformamide

- **generic name:** N,N-dimethylformamide
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01844](https://go.drugbank.com/drugs/DB01844) · **PubChem:** [CID 6228](https://pubchem.ncbi.nlm.nih.gov/compound/6228)
- **molar mass:** 73.0938 g/mol (C3H7NO) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Dimethylformamide">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Nakamura_2017_anammox_activity](drugs/drug_nn_dimethylformamide/pd_Nakamura_2017_anammox_activity.md) | anammox activity ← N,N-dimethylformamide · inhibition effect | — | Nakamura T et al., Quantitative evaluation of inhibitory e…, Journal of bioscience and b… (2017) | [10.1016/j.jbiosc.2017.04.010](https://doi.org/10.1016/j.jbiosc.2017.04.010) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 13:50 | 34:14 | 0/0/0 | 1/0/0 | 0/0/0 | 1,487,509/27,662 | einfracz / qwen3.8-27b | 35 | 20/15 | 35/0 | 0 |

## Coverage

- **PubMed hits:** 470 matched, 140 returned
- **screened:** 35  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hundley_1993_2.pdf` | Hundley SG et al., Dimethylformamide pharmacokinetics foll…, Drug and chemical toxicology (1993) | popPK | 9 | [10.3109/01480549309038661](https://doi.org/10.3109/01480549309038661) | [8436077](https://pubmed.ncbi.nlm.nih.gov/8436077) | The study reports quantitative PK parameters (AUC, half-life) for dimethylformamide in monkeys, but specific clearance and volume values are not explicitly listed in the text. |
| `Wang_2020.pdf` | Wang B et al., Association of urinary dimethylformamid…, The Science of the total en… (2020) | pd | 5 | [10.1016/j.scitotenv.2020.138604](https://doi.org/10.1016/j.scitotenv.2020.138604) | [32305772](https://www.ncbi.nlm.nih.gov/pubmed/32305772) | metadata signals extractable PD data (exposure-response) |
| `Ali_2024.pdf` | Ali I et al., Chemically modified galactans of Gratel…, International journal of bi… (2024) | pd | 4 | [10.1016/j.ijbiomac.2023.128824](https://doi.org/10.1016/j.ijbiomac.2023.128824) | [38103665](https://www.ncbi.nlm.nih.gov/pubmed/38103665) | metadata signals extractable PD data (EC50) |
| `Nakamura_2017.pdf` | Nakamura T et al., Quantitative evaluation of inhibitory e…, Journal of bioscience and b… (2017) | pd | 4 | [10.1016/j.jbiosc.2017.04.010](https://doi.org/10.1016/j.jbiosc.2017.04.010) | [28526203](https://www.ncbi.nlm.nih.gov/pubmed/28526203) | metadata signals extractable PD data (IC50) |
| `Pham_2008.pdf` | Pham TP et al., Effect of imidazolium-based ionic liqui…, Environmental toxicology an… (2008) | pd | 4 | [10.1897/07-415](https://doi.org/10.1897/07-415) | [18269297](https://www.ncbi.nlm.nih.gov/pubmed/18269297) | metadata signals extractable PD data (EC50) |
| `Nomiyama_2001.pdf` | Nomiyama T et al., Does the polymorphism of cytochrome P-4…, Archives of toxicology (2001) | pgx | 8 | [10.1007/s002040000197](https://doi.org/10.1007/s002040000197) | [11305777](https://www.ncbi.nlm.nih.gov/pubmed/11305777) | metadata signals extractable PGX data (CYP2E1, PK/PD-context) |
| `Nedelcheva_1999.pdf` | Nedelcheva V et al., Metabolism of benzene in human liver mi…, Archives of toxicology (1999) | pgx | 5 | [10.1007/s002040050583](https://doi.org/10.1007/s002040050583) | [10207612](https://www.ncbi.nlm.nih.gov/pubmed/10207612) | metadata signals extractable PGX data (CYP2E1) |

<sub>queue written 2026-12-15 13:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbasi_2018 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on sulfonamides for Alzheimer's disease, and N,N-dimethylformamide is only mentioned as a reaction solvent, not as a subject drug for pharmacokinetic analysis. |
| popPK | Acharya_2019 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro antiproliferative activity of Ruthenium complexes, with no pharmacokinetic data for N,N-dimethylformamide. |
| popPK | Adeniyi_2026 | irrelevant | 0 | 0 | The study focuses on the synthesis and biodistribution of PCL nanoparticles, using dimethylformamide only as a solvent for dye preparation, not as the subject drug for PK analysis. |
| popPK | Aishah_2004 | irrelevant | 0 | 0 | The paper describes a chemical synthesis method using N,N-dimethylformamide (DMF) as a solvent, not a pharmacokinetic study of the drug. |
| popPK | Ali_2024 | irrelevant | 0 | 0 | The paper describes the in vitro antiviral activity of sulfated galactans, and N,N-dimethylformamide is only mentioned as a chemical reagent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Almatari_2024 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis and in vitro cytotoxicity of thiophene analogues, with no pharmacokinetic data for dimethylformamide (which is only mentioned as a solvent). |
| popPK | Bednarczyk-Cwynar_2026 | irrelevant | 0 | 0 | The paper studies oleanolic acid derivatives, not nn_dimethylformamide, and contains no PK parameters for the target drug. |
| popPK | Benedetto_2026 | irrelevant | 0 | 0 | The paper is a review of CDSCO-approved drugs in 2025 and does not mention or provide pharmacokinetic data for N,N-dimethylformamide. |
| popPK | Boncler_2014 | irrelevant | 0 | 0 | The paper is an in-vitro study comparing cell viability assays for plant extracts and does not involve the drug nn_dimethylformamide or any pharmacokinetic parameters. |
| popPK | Chang_2004 | irrelevant | 0 | 0 | The study is a cross-sectional occupational health study measuring sperm function and urinary metabolite levels, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for N,N-dimethylformamide. |
| popPK | Chen_1988 | irrelevant | 0 | 0 | The paper is an epidemiological mortality study and does not report any pharmacokinetic parameters for dimethylformamide. |
| popPK | Chen_1988_2 | irrelevant | 0 | 0 | The paper is an epidemiological study on cancer incidence in workers exposed to dimethylformamide and does not report any pharmacokinetic parameters. |
| PGx | Cheng_1999 | not_relevant | 0 | 0 | The study investigates genotoxicity (SCE frequency) and GST genotypes, not pharmacokinetic or pharmacodynamic parameters of dimethylformamide. |
| popPK | Chorążewska_2026 | irrelevant | 0 | 0 | The paper describes a protein-drug conjugate (TriF HS -MMAE) for pancreatic cancer and does not study the pharmacokinetics of N,N-dimethylformamide. |
| popPK | Chow_2017 | irrelevant | 0 | 0 | The paper describes a photosensitiser for photodynamic therapy and uses N,N-dimethylformamide only as a solvent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Chow_2018 | irrelevant | 0 | 0 | The paper studies phthalocyanine photosensitizers for photodynamic therapy, and N,N-dimethylformamide is only mentioned as a solvent, not as the subject drug for PK analysis. |
| popPK | Coller_1999 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of flunitrazepam metabolism where dimethylformamide is used only as a solvent, not as the subject drug. |
| PGx | Coller_1999 | not_relevant | 0 | 0 | The paper studies the metabolism of flunitrazepam, not dimethylformamide, and does not report pharmacogenomic effects on the PK/PD of dimethylformamide. |
| popPK | Cook_2010 | irrelevant | 0 | 0 | The paper is a cytotoxicity study on E. coli using N,N-dimethylformamide as a solvent, not a pharmacokinetic study of the drug. |
| popPK | Deshmukh_2027 | irrelevant | 0 | 0 | The paper is a review of electrospun nanofibers for biomedical applications and does not contain pharmacokinetic data for nn_dimethylformamide. |
| popPK | Fahim_2020 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis and in vitro antitumor activity of pyrimidiopyrazole derivatives, with no pharmacokinetic data for N,N-dimethylformamide. |
| popPK | Ferrins_2013 | irrelevant | 0 | 0 | The paper describes the structure-activity relationship of inhibitors for Trypanosoma brucei and does not report pharmacokinetic parameters for nn_dimethylformamide. |
| popPK | Fragogeorgi_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 99mTc-labeled liposomes, not the drug nn_dimethylformamide. |
| popPK | Frank_1987 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of oxantrazole, not nn_dimethylformamide (which is only mentioned as a solvent component). |
| popPK | Gao_1994 | irrelevant | 0 | 0 | The study investigates the immunological effects of DMF on the monocytophagocytic system, not its pharmacokinetic disposition parameters. |
| popPK | Gazitt_1981 | irrelevant | 0 | 0 | The paper is a mechanistic cell biology study on Friend erythroleukemia cells and does not report pharmacokinetic parameters for dimethylformamide. |
| popPK | Gentile_2026 | irrelevant | 0 | 0 | The paper describes the development of an siRNA drug candidate for prion disease and does not report pharmacokinetic parameters for N,N-dimethylformamide. |
| popPK | Gibadullin_2026 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics and structural biology of glucagon analogues, not the pharmacokinetics of nn_dimethylformamide. |
| popPK | Gibbs_2013 | irrelevant | 0 | 0 | The paper describes an in vitro assay for contact sensitizers and does not report pharmacokinetic parameters for nn_dimethylformamide. |
| popPK | Hara_2026 | irrelevant | 0 | 0 | The paper describes the discovery and efficacy of KDM5B inhibitors (JB-157, JB-161) and does not report pharmacokinetic parameters for nn_dimethylformamide. |
| popPK | Hasegawa_2004 | irrelevant | 0 | 0 | The paper is a review of risk assessment principles and toxicity data (NOAEL, TDI) for residual solvents, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| popPK | Hellwig_1991 | irrelevant | 0 | 0 | The paper reports prenatal toxicity and teratogenicity data, not pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Hilliker_1984 | irrelevant | 0 | 0 | The study investigates the pathophysiology of pulmonary hypertension in rats using dimethylformamide only as a vehicle, not as the subject drug for pharmacokinetic analysis. |
| popPK | Hodnik_2013 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro activity of sodium channel modulators, not the pharmacokinetics of nn_dimethylformamide. |
| popPK | Holý_1999 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on antiviral activity of nucleotide analogues and does not report pharmacokinetic parameters for nn_dimethylformamide. |
| popPK | Hoosein_1988 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cellular differentiation and growth inhibition, not a pharmacokinetic study. |
| popPK | Hoosein_1988_2 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of antiproliferative effects and does not report pharmacokinetic parameters. |
| popPK | Huang_2006 | irrelevant | 0 | 0 | The paper describes the chemical synthesis of a chitinase inhibitor and reports an in vitro IC50 value, containing no pharmacokinetic data for N,N-dimethylformamide. |
| popPK | Hundley_1993 | irrelevant | 2 | 0 | The study reports AUC and qualitative saturation data for DMF in rats and mice but does not provide specific quantitative compartmental PK parameters (CL, V, ka) or a population PK model. |
| popPK | Hussain_2010 | irrelevant | 0 | 0 | The paper studies lanthanide complexes and their photocytotoxicity, using N,N-dimethylformamide (DMF) only as a solvent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Iftikhar_2019 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on oxadiazole derivatives where N,N-dimethylformamide (DMF) is used only as a solvent, not as the subject of pharmacokinetic analysis. |
| popPK | Imani_2025 | irrelevant | 0 | 0 | The paper is a materials science study on wound dressings using Lawsonia inermis extracts and MOFs; dimethylformamide is used only as a solvent, and no pharmacokinetic parameters are reported. |
| PGx | Iwase_2006 | not_relevant | 0 | 0 | The paper evaluates the effect of N,N-dimethylformamide as a solvent on CYP3A activity in vitro, not the pharmacokinetics or pharmacodynamics of N,N-dimethylformamide itself, and does not involve genetic variants. |
| popPK | Jain_2015 | irrelevant | 0 | 0 | The paper reports urinary metabolite levels (exposure biomarkers) for N,N-dimethylformamide in children, not pharmacokinetic disposition parameters (CL, V, ka, etc.) for the drug itself. |
| popPK | Jana_2022 | irrelevant | 0 | 0 | The paper studies cobalt(III) complexes for photodynamic therapy and mentions dimethylformamide (DMF) only as a solvent for electrochemical measurements, not as the subject drug for pharmacokinetic analysis. |
| popPK | Jang_2026 | irrelevant | 0 | 0 | The paper describes the discovery of STK3 kinase inhibitors and does not contain any pharmacokinetic data for nn_dimethylformamide. |
| popPK | Jansen_2019 | irrelevant | 0 | 0 | The paper is a materials science study on kidney graft fabrication and does not report pharmacokinetic parameters for dimethylformamide. |
| popPK | Jesudason_2026 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of a SHIP1 inhibitor (compound 32), not nn_dimethylformamide. |
| popPK | Jin_2026 | irrelevant | 0 | 0 | The paper describes a chemical methodology for peptide bicyclization and phage display screening against PD-1, containing no pharmacokinetic data for nn_dimethylformamide. |
| popPK | Kadyrov_2025 | irrelevant | 0 | 0 | The paper is a toxicology study reporting clinical chemistry parameters (e.g., ALT, AST) and does not contain pharmacokinetic parameters (CL, V, ka) for dimethylformamide. |
| popPK | Ke_2014 | irrelevant | 0 | 0 | The paper studies zinc(II) phthalocyanines for photodynamic therapy and mentions N,N-dimethylformamide only as a solvent, not as the subject drug for pharmacokinetic analysis. |
| PGx | Khairy_2016 | not_relevant | 0 | 0 | The paper studies the effect of a nitric oxide donor on heavy metal toxicity in tobacco plants, which is unrelated to the pharmacogenomics of N,N-dimethylformamide. |
| popPK | Kikuchi_2016 | irrelevant | 0 | 0 | The study investigates the effect of DMF as a solvent vehicle on the toxicity of other chemicals to Daphnia magna, not the pharmacokinetics of DMF itself. |
| popPK | Kim_2014 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity assay (EC50) in HepG2 cells, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Kitade_1992 | irrelevant | 0 | 0 | The provided evidence contains only software metadata and no scientific content regarding the drug or pharmacokinetic parameters. |
| popPK | Knudsen_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 1-butyl-1-methylpyrrolidinium chloride (BmPy-Cl), not nn_dimethylformamide (which is only mentioned as a vehicle). |
| popPK | Králová_2026 | irrelevant | 0 | 0 | The paper studies creatine derivatives (COMP 1-4) and mentions N,N-dimethylformamide (DMF) only as a solvent in the synthesis section, not as the subject drug for pharmacokinetic analysis. |
| popPK | Kulikova_2021 | irrelevant | 0 | 0 | The paper describes an electrochemical sensor for doxorubicin detection and mentions dimethylformamide only as a reagent for sensor modification, not as a subject of pharmacokinetic study. |
| popPK | Kwon_1995 | irrelevant | 0 | 0 | The study focuses on the physical entrapment of adriamycin in micelles using dimethylformamide (DMF) as a solvent, not on the pharmacokinetics of N,N-dimethylformamide. |
| popPK | Larsen_1996 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological and mechanistic analysis of action potential block in frog nerves, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Laskowski_2025 | irrelevant | 0 | 0 | The paper describes the structural elucidation of trichomycin, not the pharmacokinetics of nn_dimethylformamide. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper investigates blood-brain barrier permeability in mice using Evans Blue dye and anesthetics, and does not study the pharmacokinetics of nn_dimethylformamide. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacodynamics of a nanocarrier targeting ENO1 in myocardial infarction and does not report pharmacokinetic parameters for nn_dimethylformamide. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro kinase inhibition of BMX inhibitors, not the pharmacokinetics of nn_dimethylformamide. |
| popPK | Liu_2018 | irrelevant | 0 | 0 | The paper studies boron dipyrromethene photosensitizers for photodynamic therapy, and N,N-dimethylformamide is only mentioned as a solvent, not as the subject drug for PK analysis. |
| popPK | Lowe_2026 | irrelevant | 0 | 0 | The paper investigates the loading of cell-penetrating peptides into extracellular vesicles and contains no pharmacokinetic data for nn_dimethylformamide. |
| popPK | Luo_2005 | irrelevant | 0 | 0 | The study is an epidemiological investigation of liver toxicity and genetic polymorphisms, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for dimethylformamide. |
| popPK | Ma_2007 | irrelevant | 0 | 0 | The study focuses on a fluorescent bombesin peptide conjugate, and dimethylformamide (DMF) is only mentioned as a solvent used in the chemical synthesis, not as the subject drug for pharmacokinetic analysis. |
| popPK | Malikov_2026 | irrelevant | 0 | 0 | The paper is a dataset of solubility values for organic compounds in solvent mixtures and does not report pharmacokinetic parameters for nn_dimethylformamide. |
| popPK | Malley_1994 | irrelevant | 0 | 0 | The paper is a chronic toxicity and oncogenicity study that reports clinical pathology and histopathology findings, but does not contain any pharmacokinetic parameters (CL, V, ka, etc.) for dimethylformamide. |
| popPK | Matharoo_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of adapalene, and dimethylformamide (DMF) is only mentioned as a solvent in the in vitro methods. |
| popPK | Mauro_2020 | irrelevant | 0 | 0 | The paper is about the synthesis of carbon nanodots using N,N-dimethylformamide as a solvent, not the pharmacokinetics of N,N-dimethylformamide itself. |
| popPK | Menke_2024 | irrelevant | 0 | 0 | The paper describes the proton affinity and conformational integrity of a triazine macrocycle, which is unrelated to the pharmacokinetics of nn_dimethylformamide. |
| popPK | Meza-Morales_2019 | irrelevant | 0 | 0 | The paper studies metal complexes of diacetylcurcumin, and N,N-dimethylformamide is only mentioned as a solvent for crystallization, not as the subject drug for pharmacokinetic analysis. |
| popPK | Mitra_2015 | irrelevant | 0 | 0 | The paper studies platinum(II) complexes and their cytotoxicity, with N,N-dimethylformamide mentioned only as a solvent for electrochemical measurements, not as a subject drug for PK analysis. |
| popPK | Nakamura_2017 | irrelevant | 0 | 0 | The paper investigates the inhibitory effects of N,N-dimethylformamide on anaerobic ammonia oxidation (anammox) activity in a microbial culture, which is a toxicological or environmental microbiology study, not a pharmacokinetic study of the drug's disposition. |
| popPK | Nasr_2026 | irrelevant | 0 | 0 | The paper describes in vitro anticancer activity and mechanistic profiling of thiazole derivatives, with no pharmacokinetic data for nn_dimethylformamide. |
| PGx | Nedelcheva_1999 | not_relevant | 0 | 0 | The paper studies benzene metabolism and mentions dimethylformamide only as a probe substrate for CYP2E1 activity, not as the drug of interest for pharmacogenomic analysis. |
| popPK | Neelamegam_2014 | irrelevant | 0 | 0 | The paper focuses on the radiolabeling and PET imaging of 5HT2C agonists, mentioning N,N-dimethylformamide (DMF) only as a solvent that breaks down into formaldehyde, not as the subject drug for PK analysis. |
| popPK | Nootem_2018 | irrelevant | 0 | 0 | The paper studies the electrospinning and release of astaxanthin from cellulose acetate nanofibers, using dimethylformamide (DMF) only as a solvent, and contains no pharmacokinetic data for N,N-dimethylformamide. |
| popPK | Norouzbahari_2020 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on fluoroquinolone analogues where dimethylformamide (DMF) is used only as a reaction solvent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Ohsedo_2023 | irrelevant | 0 | 0 | The paper is a materials science study on molecular gels using DMF as a solvent, not a pharmacokinetic study. |
| popPK | Padma_2025 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on tetrazole biphenyls as REV-ERBα modulators, where dimethylformamide (DMF) is used only as a solvent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Pham_2008 | irrelevant | 0 | 0 | The paper is an ecotoxicology study on ionic liquids and algae, where dimethylformamide is only mentioned as a comparator solvent, not as a subject of pharmacokinetic analysis. |
| popPK | Purkait_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on pesticide formulation solvents and fungal growth inhibition, not a pharmacokinetic study of N,N-dimethylformamide. |
| popPK | Raig_2025 | irrelevant | 0 | 0 | The paper describes the development of LRRK2 kinase inhibitors and reports in vitro IC50 values, but contains no pharmacokinetic data for nn_dimethylformamide. |
| popPK | Ramilo-Gomes_2021 | irrelevant | 0 | 0 | The paper studies zinc complexes and their antimicrobial/antitumor activity; dimethylformamide (DMF) is only mentioned as a solvent in the crystal structure description, not as a subject drug for PK analysis. |
| popPK | Ranjous_2019 | irrelevant | 0 | 0 | The study focuses on the production of titanate nanotube composites with atenolol and hydrochlorothiazide, using dimethylformamide (DMF) only as a solvent, and does not report pharmacokinetic parameters for DMF itself. |
| popPK | Ren_2015 | irrelevant | 0 | 0 | The study focuses on methotrexate (MTX) delivery, not nn_dimethylformamide. |
| popPK | Riihimäki_1982 | irrelevant | 0 | 0 | The paper focuses on xylene and ethanol interactions, mentioning dimethylformamide only as a background example without providing any quantitative pharmacokinetic parameters for it. |
| popPK | Rosowsky_1995 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on dihydrofolate reductase inhibitors and does not report pharmacokinetic parameters for nn_dimethylformamide. |
| popPK | S_2025 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis and antimicrobial activity of triazole derivatives, containing no pharmacokinetic data for nn_dimethylformamide. |
| popPK | Sabt_2026 | irrelevant | 0 | 0 | The paper reports in vitro antileishmanial activity (IC50) for novel pyridine derivatives, not pharmacokinetic parameters for nn_dimethylformamide. |
| popPK | Satoh_2025 | irrelevant | 0 | 0 | The paper studies the therapeutic effects of N-acetylglucosamine (GlcNAc) on muscle function in mdx mice, and N,N-dimethylformamide is only mentioned as a reagent for tissue homogenization, not as a subject drug for pharmacokinetic analysis. |
| popPK | Shawish_2022 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis and in-vitro biological activity of pyrazole-s-triazine derivatives, containing no pharmacokinetic data for N,N-dimethylformamide. |
| popPK | Shiokawa_2013 | irrelevant | 0 | 0 | The paper describes the synthesis and biological activity of IAP inhibitors, not the pharmacokinetics of nn_dimethylformamide. |
| popPK | Sipes_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 1-butyl-3-methylimidazolium chloride (Bmim-Cl), not nn_dimethylformamide, which is only mentioned as a vehicle. |
| popPK | Smoum_2022 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on fenchone derivatives as CB2 ligands, and dimethylformamide (DMF) is mentioned only as a solvent for a chemical reaction, not as the subject drug for pharmacokinetic analysis. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The paper describes vaccine and antibody efficacy against Neisseria gonorrhoeae in mice and does not contain pharmacokinetic data for N,N-dimethylformamide. |
| popPK | Starha_2010 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro antitumor activity of platinum(II) complexes, with N,N-dimethylformamide (DMF) mentioned only as a solvent in the crystal structure, not as a subject drug for pharmacokinetic study. |
| popPK | Stevanoska_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of hop phytoestrogens (isoxanthohumol and 8-prenylnaringenin), not nn_dimethylformamide, which is only mentioned as a reagent for MTT assay solubilization. |
| popPK | Suresh_2017 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on antibacterial compounds where N,N-dimethylformamide is used as a reagent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Thomas_2026 | irrelevant | 0 | 0 | The paper describes a gold-based PROTAC and its protein degradation targets in cell lines, containing no pharmacokinetic data for nn_dimethylformamide. |
| popPK | Tian_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and formulation of itraconazole, using N,N-dimethylformamide only as a solvent, with no PK parameters reported for N,N-dimethylformamide. |
| popPK | Toyohara_2006 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of 4'-[methyl-14C]thiothymidine, not N,N-dimethylformamide (which is only mentioned as a reaction solvent). |
| popPK | Tripathi_2026 | irrelevant | 0 | 0 | The paper is a study on the synthesis and herbicidal activity of pyrazole derivatives, where N,N-dimethylformamide dimethylacetal is used only as a chemical reagent, not as a subject drug for pharmacokinetic analysis. |
| popPK | Trávnícek_2007 | irrelevant | 0 | 0 | The paper is a study on the synthesis and cytotoxicity of palladium complexes, where N,N-dimethylformamide is only mentioned as a recrystallization solvent, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wang_2016 | irrelevant | 0 | 0 | The paper is a materials science study on biopolymer synthesis and drug release, not a pharmacokinetic study of N,N-dimethylformamide. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The paper studies a CDK9 inhibitor (JSH-150) and does not report pharmacokinetic parameters for nn_dimethylformamide. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The paper describes a pesticide carrier system and N,N-dimethylformamide is only mentioned as a solvent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Wang_2020_2 | irrelevant | 0 | 0 | The study is an epidemiological investigation of the association between a DMF metabolite biomarker and lung function, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Wapshott-Stehli_2021 | irrelevant | 0 | 0 | The paper studies the stability of fatty acid peroxygenase enzymes in solvents (including dimethylformamide) and does not report pharmacokinetic parameters for nn_dimethylformamide. |
| popPK | Weetman_1982 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of barbiturate sleeping time in mice, not a pharmacokinetic study reporting quantitative disposition parameters for dimethylformamide. |
| popPK | Williams_1994 | irrelevant | 0 | 0 | The paper describes a chemical derivatization method for glutamine analysis using N,N-dimethylformamide as a solvent, not a pharmacokinetic study of the drug. |
| popPK | Woo_2011 | irrelevant | 0 | 0 | The paper is a structure-activity relationship study of steroid sulfatase inhibitors (Irosustat) and mentions N,N-dimethylformamide (DMF) only as a solvent or reagent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Wu_2017 | irrelevant | 0 | 0 | The study is an epidemiological benchmark dose assessment of liver injury biomarkers, not a pharmacokinetic study reporting disposition parameters (CL, V, ka, etc.) for DMF. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper describes computational drug design (FEP-guided scaffold hopping) for PDE5 inhibitors and does not report pharmacokinetic parameters for nn_dimethylformamide. |
| popPK | Wöhrle_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of zinc naphthalocyanines (ZnNc) for photodynamic therapy, not N,N-dimethylformamide (which is only mentioned as a solvent for photochemical studies). |
| popPK | Yu_2013 | irrelevant | 0 | 0 | The study focuses on α-asarone as the model drug, and N,N-dimethylformamide is only mentioned as a penetration enhancer, not the subject of PK analysis. |
| popPK | Yuan_2014 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on bufalin derivatives and does not report pharmacokinetic parameters for dimethylformamide. |
| popPK | Zeng_2020 | irrelevant | 0 | 0 | The paper focuses on the design and synthesis of DHODH inhibitors for rheumatoid arthritis and does not study the pharmacokinetics of N,N-dimethylformamide. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper studies a diarylamide diuretic (1H), not nn_dimethylformamide. |
| popPK | Zou_2013 | irrelevant | 0 | 0 | The paper describes the discovery of BACE1 inhibitors and their enzymatic activity, containing no pharmacokinetic data for N,N-dimethylformamide. |
| popPK | Štarha_2016 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro characterization of gold(I) complexes, using DMF only as a solvent, and contains no pharmacokinetic data for N,N-dimethylformamide. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnn_dimethylformamide%5D&amp;body=Drug%3A%20nn_dimethylformamide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nn_dimethylformamide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
