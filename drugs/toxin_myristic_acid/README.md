<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Myristic acid&quot;}]"></div>

# Myristic acid

- **generic name:** Myristic acid
- **T3DB:** [T3D4599](http://www.t3db.ca/toxins/T3D4599) · **PubChem:** [CID 11005](https://pubchem.ncbi.nlm.nih.gov/compound/11005)
- **groups:** investigational

## About

Myristic acid is a saturated 14-carbon fatty acid occurring in most animal and vegetable fats, particularly butterfat and coconut, palm, and nutmeg oils. It is used to synthesize flavor and as an ingredient in soaps and cosmetics. (From Dorland, 28th ed). Myristic acid is also commonly added to a penultimate nitrogen terminus glycine in receptor-associated kinases to confer the membrane localisation of the enzyme. this is achieved by the myristic acid having a high enough hydrophobicity to become incorporated into the fatty acyl core of the phospholipid bilayer of the plasma membrane of the eukaryotic cell.(wikipedia).

- **Category:** Household Toxin, Plant Toxin, Animal Toxin, Food Toxin, Natural Toxin
- **Sources and uses:** This is an endogenously produced metabolite found in the human body. It is used in metabolic reactions, catabolic reactions or waste generation.
- **Detected in:** blood, cerebrospinal fluid, feces, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4599">T3DB T3D4599</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 544-63-8 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:28875">ChEBI 28875</a></small></p>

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
| 2026-12-08 01:50 | 35:46 | 0/0/0 | 0/0/0 | 0/0/0 | 524,311/19,953 | einfracz / qwen3.8-27b | 34 | 4/30 | 34/0 | 0 |

## Coverage

- **PubMed hits:** 250 matched, 148 returned
- **screened:** 7  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bent_1995.pdf` | Bent ED et al., Quantification of the interactions amon…, Biochimica et biophysica ac… (1995) | popPK | 8 | [10.1016/0005-2760(94)00201-9](https://doi.org/10.1016/0005-2760(94)00201-9) | [7857976](https://pubmed.ncbi.nlm.nih.gov/7857976) | Reports the bilayer/water partition coefficient for myristic acid as a key parameter for understanding PLA2 activity, but specific numeric values are not explicitly listed in the provided abstract text. |
| `Tang_2026.pdf` | Tang F et al., A study on the association between earl…, Environmental pollution (Ba… (2026) | pd | 5 | [10.1016/j.envpol.2026.127765](https://doi.org/10.1016/j.envpol.2026.127765) | [41651396](https://www.ncbi.nlm.nih.gov/pubmed/41651396) | metadata signals extractable PD data (exposure-response) |
| `Nakano_2009.pdf` | Nakano M et al., Expression and characterization of CYP4…, Drug metabolism and disposi… (2009) | pgx | 5 | [10.1124/dmd.109.028530](https://doi.org/10.1124/dmd.109.028530) | [19661213](https://www.ncbi.nlm.nih.gov/pubmed/19661213) | metadata signals extractable PGX data (CYP4V2) |

<sub>queue written 2026-12-08 01:50 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aleksankin_2026 | irrelevant | 0 | 0 | The paper studies NETosis in systemic lupus erythematosus and does not report any toxicokinetic parameters for myristic acid. |
| popPK | Antonini_2000 | irrelevant | 0 | 0 | The study focuses on the effect of silica inhalation on pulmonary clearance of Listeria monocytogenes in rats and contains no kinetic parameters for myristic acid. |
| popPK | Appelberg_1990 | irrelevant | 0 | 0 | The paper studies Mycobacterium avium infection and macrophage function in mice, containing no toxicokinetic data for myristic acid. |
| PGx | Armah_1999 | not_relevant | 0 | 0 | The paper discusses protein modification by myristic acid in Trypanosoma brucei, not human pharmacogenomics or PK/PD effects of myristic acid as a drug. |
| popPK | Armstrong_2018 | irrelevant | 0 | 0 | The paper studies the immune response of neutrophils to periodontal bacteria and does not report toxicokinetic parameters for myristic acid. |
| popPK | Arroyo_2002 | irrelevant | 0 | 0 | The paper studies apoptosis and phagocytosis mechanisms using phorbol myristate acetate as an activator, and does not report any toxicokinetic parameters for myristic acid. |
| popPK | Bautista_1992 | irrelevant | 0 | 0 | The paper studies the effect of latex particles on superoxide production in rats; myristic acid appears only as part of the name of phorbol myristate acetate (PMA), a stimulant, not as the subject of toxicokinetic analysis. |
| popPK | Bent_1995 | relevant | 8 | 4 | Reports the bilayer/water partition coefficient for myristic acid as a key parameter for understanding PLA2 activity, but specific numeric values are not explicitly listed in the provided abstract text. |
| popPK | Bhattacharya_2000 | irrelevant | 0 | 0 | The subject substance is ketotifen fumarate, and myristic acid is isopropyl ester is a permeation enhancer, not the subject. |
| popPK | Bijelic_2020 | irrelevant | 0 | 0 | The paper studies the binding of a fatty acid-functionalized polyoxometalate to Human Serum Albumin, and myristic acid (myristate) is used only as a crystallization co-ligand for HSA, not as the subject substance for toxicokinetic parameter extraction. |
| popPK | Bukong_2018 | irrelevant | 0 | 0 | The paper investigates the immunological effects of alcohol on neutrophils and sepsis in humans and mice, with no data on the toxicokinetics of myristic acid. |
| popPK | Cai_2020 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of antisense oligonucleotides (ASOs) modified with myristic acid, treating the fatty acid as a structural linker/modifier rather than the subject substance for which kinetic parameters are being extracted. |
| popPK | Cai_2026 | irrelevant | 0 | 0 | Myristic acid is used as a chemical modification to the antisense oligonucleotide (ASO) rather than being the subject substance itself, and the reported pharmacokinetics pertain to the ASO conjugate. |
| popPK | Carlsen_2015 | irrelevant | 0 | 0 | The paper studies Leishmania parasites and neutrophils in mice, containing no data regarding the toxicokinetics of myristic acid. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper is a crystallographic study of the binding sites of cisplatin in human serum albumin in the presence of myristate, focusing on structural interactions rather than the toxicokinetic disposition or quantitative kinetic parameters of myristic acid itself. |
| popPK | Chicca_2018 | irrelevant | 0 | 0 | The paper reports on a high-content screening method for NET production using a compound library and does not contain any toxicokinetic parameters for myristic acid. |
| popPK | Deng_2012 | irrelevant | 0 | 0 | The paper focuses on syndecan-1 and VLDL clearance, using phorbol myristate acetate (PMA) as a stimulus, which is distinct from myristic acid, and provides no kinetic parameters for myristic acid. |
| popPK | Dharmaraj_2024 | irrelevant | 0 | 0 | The paper reports in-silico docking and in-vitro cytotoxicity (IC50) for a drug conjugate, containing no quantitative toxicokinetic parameters (half-life, clearance, etc.) for myristic acid. |
| popPK | Domhan_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ranalexin and its lipopeptide derivatives (where myristic acid is a structural component), not the kinetic parameters of myristic acid itself. |
| popPK | Dos_2020 | irrelevant | 0 | 0 | The paper reports on the acaricidal efficacy and clinical safety (absence of adverse effects) of fatty acids, providing no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for myristic acid. |
| PGx | Elfering_2002 | not_relevant | 0 | 0 | The paper discusses myristic acid as a post-translational modification of an enzyme, not as a drug subject to pharmacogenomic analysis. |
| popPK | Elshafeey_2009 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of tolterodine tartrate, using myristic acid derivatives only as components of the drug delivery vehicle. |
| popPK | Elyan_1996 | irrelevant | 0 | 0 | Myristic acid acts solely as a penetration enhancer for metaproterenol sulfate, and no kinetic parameters for myristic acid itself are reported. |
| popPK | Fadeel_1998 | irrelevant | 0 | 0 | The paper focuses on neutrophil apoptosis and caspase activity; myristic acid is not the subject, and PMA (phorbol myristate) is mentioned only as a cellular activator, not as a toxicokinetic subject. |
| popPK | Frings_2002 | irrelevant | 0 | 0 | The paper investigates the immunological function of CD163 on T-lymphocytes and contains no kinetic parameters for myristic acid. |
| popPK | Fujita_2008 | irrelevant | 0 | 0 | The paper investigates the molecular mechanisms of miR-21 gene expression in cell lines and does not contain any toxicokinetic parameters for myristic acid. |
| popPK | Garcia_1995 | irrelevant | 0 | 0 | The paper focuses on endothelial cell barrier dysfunction mechanisms (myosin light chain phosphorylation) and does not report any toxicokinetic parameters for myristic acid. |
| popPK | Ghosh_2023 | irrelevant | 0 | 0 | The paper investigates immunomodulatory functions of MIF in infectious keratitis and does not report any toxicokinetic parameters for myristic acid. |
| popPK | Gibbs_1990 | irrelevant | 0 | 0 | The paper investigates the effect of TNF on endothelial permeability using PMA (phorbol 12-myristate 13-acetate) as an activator, not myristic acid as a subject of toxicokinetic study. |
| popPK | Gorgojo_2017 | irrelevant | 0 | 0 | The paper focuses on the immune response of human neutrophils to Bordetella parapertussis and does not contain any toxicokinetic parameters for myristic acid. |
| popPK | Gür_2026 | irrelevant | 0 | 0 | The paper investigates immune responses in cystic fibrosis and contains no kinetic parameters for myristic acid. |
| popPK | Hajri_1998 | irrelevant | 0 | 0 | The paper studies lipoprotein kinetics in gerbils, not the toxicokinetics of myristic acid itself. |
| popPK | Hallstrand_2004 | irrelevant | 0 | 0 | The paper describes the treatment of a human patient with inhaled interferon-gamma for mycobacterial disease and contains no kinetic parameters or data for myristic acid. |
| popPK | Han_2007 | irrelevant | 0 | 0 | Myristic acid is mentioned only as a formulation component (isopropyl myristate) in a study on the pharmacokinetics of ginsenoside Rb1, not as the subject substance. |
| popPK | Havill_1984 | irrelevant | 0 | 0 | The paper investigates lung lymphatic clearance of fluid and Evans blue dye, using phorbol myristate acetate (PMA) as an injury agent, and contains no kinetic data for myristic acid. |
| popPK | Healy_2017 | irrelevant | 0 | 0 | The paper investigates the mechanism of activated protein C inhibiting neutrophil extracellular trap formation and contains no kinetic parameters for myristic acid. |
| popPK | Heo_2023 | irrelevant | 0 | 0 | The paper investigates the anti-inflammatory mechanism of ginsenoside Rg5 in NCI-H292 cells and does not contain any toxicokinetic parameters for myristic acid (which is likely only present as a trivial mention or not at all in the context of the provided evidence, though PMA is mentioned, myristic acid itself is not the subject of kinetic analysis). |
| popPK | Hirsh_2008 | irrelevant | 0 | 0 | The paper focuses on the immunological effects of hypertonic saline on T cells and neutrophils, with no data or mention regarding the toxicokinetics of myristic acid. |
| popPK | Ho_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the entecavir prodrug (EV-P) in dogs; myristic acid is mentioned only as a comparison for prodrug solubility and is not the subject of kinetic analysis. |
| popPK | Holland_1994 | irrelevant | 0 | 0 | The paper reports on the treatment of mycobacterial infections with interferon gamma and does not contain any toxicokinetic parameters for myristic acid. |
| popPK | Hong_2015 | irrelevant | 0 | 0 | The paper focuses on the regulation of OATP1B1 transporters using estrone-3-sulfate and phorbol 12-myristate 13-acetate (PMA), not the toxicokinetics of myristic acid. |
| popPK | Hu_1995 | irrelevant | 0 | 0 | The paper investigates angiogenesis using PMA (phorbol myristate 13-acetate) and does not report toxicokinetic parameters for myristic acid, which is a distinct fatty acid. |
| popPK | Hu_2011 | irrelevant | 0 | 0 | Myristic_acid (as isopropyl myristate) is used as a penetration co-enhancer for the subject substance alpha-asarone, so no kinetic parameters are reported for myristic acid. |
| popPK | Hvam_2017 | irrelevant | 0 | 0 | Myristic acid is used as a chemical modification (fatty acid tail) on antisense oligonucleotides, not as the subject substance whose toxicokinetics are being measured; the kinetic parameters (half-lives) refer to the oligonucleotide constructs. |
| popPK | Jamieson_2016 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the MEK inhibitor WX-554, not myristic acid. |
| popPK | Jareo_1996 | irrelevant | 0 | 0 | The paper studies the effect of ethanol on neutrophil function in rats and does not contain any toxicokinetic parameters for myristic acid. |
| popPK | Jiao_2015 | irrelevant | 0 | 0 | The paper investigates the effect of angiotensin II on natriuretic peptide clearance receptor mRNA expression and does not report toxicokinetic parameters for myristic acid. |
| popPK | Johansson_2004 | irrelevant | 0 | 0 | The paper focuses on eosinophil adhesion and podosome formation, containing no toxicokinetic parameters for myristic acid. |
| PGx | Johnson_1994 | not_relevant | 0 | 0 | The paper studies myristoylation pathways in yeast (Saccharomyces cerevisiae) and does not report pharmacogenomic effects on the PK or PD of myristic acid as a drug. |
| popPK | Jung_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of fluoxetine, with myristic acid derivatives (isopropyl myristate) used only as permeation enhancers/vehicles, not as the subject substance. |
| popPK | Kamo_2017 | irrelevant | 0 | 0 | The paper studies drug interactions with the prostaglandin transporter OATP2A1 and does not report toxicokinetic parameters for myristic acid. |
| popPK | Kataura_2021 | irrelevant | 0 | 0 | The paper investigates the mechanism of autophagy induction by small molecules (e.g., SMK-17) in cell lines, with no mention or quantitative kinetic data for myristic acid. |
| popPK | Kato_2022 | irrelevant | 0 | 0 | The paper describes a liver microphysiological system and evaluates it using various drugs, but does not report specific quantitative toxicokinetic parameters for myristic acid. |
| popPK | Khuroo_2022 | irrelevant | 0 | 0 | The paper focuses on the formulation and in-vitro release of dolutegravir prodrugs (DTG-Myristate), where myristic acid is a structural component of the prodrug rather than the subject substance for toxicokinetic analysis, and no kinetic parameters for myristic acid itself are reported. |
| popPK | Khusro_2020 | irrelevant | 0 | 0 | The paper is an in silico study on drug docking for horses; myristic acid (tetradecanoic acid) is a candidate drug, not the subject of toxicokinetic parameter measurement. |
| popPK | Kohler_2016 | irrelevant | 0 | 0 | The paper investigates the signaling mechanisms of phagocytosis of Streptococcus pneumoniae in THP-1 cells and does not report toxicokinetic parameters for myristic acid. |
| popPK | Kropp_1999 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the radiotracer BMIPP (15-(p-iodophenyl)-3-methylpentadecanoic acid), not myristic acid. |
| popPK | Lamb_2016 | irrelevant | 0 | 0 | The paper reviews oxycodone pharmacokinetics, and myristic acid is only present as the salt form (myristate), not the subject of kinetic study. |
| popPK | Li_2013 | irrelevant | 0 | 0 | The paper investigates phagocytosis by meningothelial cells and contains no kinetic data for myristic acid. |
| popPK | Liu_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Cyclosporin A (CysA) in rats, using isopropyl myristate merely as a solvent component of the microemulsion vehicle, not as the subject substance. |
| popPK | Lu_2023 | irrelevant | 0 | 0 | The paper investigates sperm-induced macrophage extracellular traps and does not contain toxicokinetic parameters for myristic acid. |
| popPK | Lu_2026 | irrelevant | 0 | 0 | The paper focuses on sepsis immunology and NET-mediated T cell apoptosis, with no kinetic parameters for myristic acid (which is only mentioned via the acronym PMA). |
| PGx | Maes_2011 | not_relevant | 0 | 0 | The paper reviews oxidative stress in depression and mentions myristic acid only as a target of immune response, without discussing pharmacogenomics or PK/PD parameters of myristic acid. |
| popPK | Martin_2014 | irrelevant | 0 | 0 | The paper describes the post-translational myristoylation of the huntingtin protein as a modification event, not the toxicokinetic parameters (absorption, distribution, metabolism, excretion) of myristic acid itself. |
| PGx | Matsuhashi_2011 | not_relevant | 0 | 0 | The study examines the effect of genetic variants on the natural fatty acid composition of beef cattle carcass muscle, not the pharmacokinetics or pharmacodynamics of myristic acid as an administered drug. |
| popPK | Mayoral-Andrade_2026 | irrelevant | 0 | 0 | The paper investigates the immunomodulatory effects of human seminal plasma on neutrophil function and does not report any toxicokinetic parameters for myristic acid. |
| popPK | Md_2022 | irrelevant | 0 | 0 | Myristic acid (as isopropyl myristate) is used only as a solvent/co-solvent in the formulation, not as the subject substance for which kinetic parameters are reported. |
| popPK | Meshram_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cilnidipine, a drug candidate, using isopropyl myristate only as an excipient in a nanostructured lipid carrier; no kinetic parameters are reported for myristic acid itself. |
| popPK | Mills_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ketoprofen, while myristic acid (isopropyl myristate) appears only as a vehicle/excipient in the transdermal formulation. |
| popPK | Miyazaki_1992 | irrelevant | 1 | 2 | The paper measures interfacial partition coefficients of myristic acid in liposomes, which is a physicochemical property of membrane localization rather than a toxicokinetic parameter (e.g., half-life, clearance, Vd) of disposition in a biological organism. |
| PGx | Morris_2007 | not_relevant | 0 | 0 | The paper investigates a genetic QTL for natural fatty acid composition (myristic acid) in cattle, not the pharmacokinetics or pharmacodynamics of myristic acid as a drug. |
| popPK | Mortensen_2017_2 | irrelevant | 0 | 0 | The paper investigates the regulation of the norepinephrine transporter (NET) in PC12 cells and does not contain any toxicokinetic data for myristic acid. |
| popPK | Muraca_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of benznidazole, and myristic acid is not mentioned or analyzed as the subject substance. |
| popPK | Murphy_1999 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of phorbol esters (like PMA and dPT) in rat synaptosomes, not myristic acid. |
| popPK | Murthy_2000 | irrelevant | 0 | 0 | The paper investigates PKC-mediated phosphorylation of G-proteins in smooth muscle cells and contains no toxicokinetic data for myristic acid. |
| popPK | Mwimbi_2000 | irrelevant | 0 | 0 | The paper is a study on nasal ciliary beat frequency and does not contain kinetic parameters for myristic acid. |
| popPK | Nagpala_1996 | irrelevant | 0 | 0 | The paper studies the mechanism of endothelial permeability change induced by phorbol esters, and myristic acid is not the subject substance or a kinetic parameter is not reported for it. |
| popPK | Nakamoto_2001 | irrelevant | 0 | 0 | The paper investigates immune cell apoptosis in chronic hepatitis C and does not report any toxicokinetic parameters for myristic acid. |
| popPK | Nakanaga_2007 | irrelevant | 0 | 0 | The paper focuses on signaling pathways in airway epithelial cells and does not report any toxicokinetic parameters for myristic acid. |
| PGx | Nakano_2009 | not_relevant | 0 | 0 | The paper characterizes CYP4V2 activity on fatty acids generally but does not report a pharmacogenomic effect on PK/PD parameters specific to myristic acid. |
| popPK | Naranjo-Pinto_2026 | irrelevant | 0 | 0 | The paper studies immune function in obesity and does not report toxicokinetic parameters for myristic acid. |
| popPK | Nasrabadi_2025 | irrelevant | 0 | 0 | The study reports ED50 and ED90 values for mosquito attraction (behavioral response) to myristic acid, not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Nguyen_2022 | irrelevant | 0 | 0 | The paper investigates the properties of red blood cell-derived extracellular vesicles and their uptake by macrophages, with no mention of myristic acid or any toxicokinetic parameters for it. |
| popPK | Nguyen_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of a quetiapine-myristic acid conjugate nanosuspension, not free myristic acid as the subject substance. |
| popPK | Nishi_2022 | irrelevant | 0 | 0 | The study focuses on the binding kinetics of nateglinide to human serum albumin, with myristic acid (myristate) appearing only as a co-exposure or competitive inhibitor, not as the subject substance for toxicokinetic parameter extraction. |
| popPK | ONeill_2020 | irrelevant | 0 | 0 | The paper studies NOX4 in endothelial cells and mouse hindlimb ischemia; myristic acid is not the subject substance (only PMA, which contains myristic acid, is mentioned as a reagent), and no kinetic parameters for myristic acid are reported. |
| popPK | Ogawara_2003 | irrelevant | 0 | 0 | The paper discusses Phorbol 12-myristate 13-acetate (PMA) used as an immunological reagent, not the fatty acid myristic acid, and contains no toxicokinetic parameters. |
| popPK | Ohno_1997 | irrelevant | 0 | 0 | The paper studies neutrophil inhibitory factor and endothelial injury; myristic acid is not the subject and no kinetic parameters are reported. |
| popPK | Oliver_2019 | irrelevant | 0 | 0 | The paper focuses on immunological responses to pneumococcal antigens and contains no data or parameters for myristic acid. |
| popPK | Palmer_2009 | irrelevant | 0 | 0 | The paper investigates macrophage apoptosis and ROS generation in Crohn's disease patients, with myristic acid appearing only as part of the PMA stimulus structure and not as the subject of toxicokinetic analysis. |
| popPK | Patel_2015 | irrelevant | 0 | 0 | The paper focuses on the transdermal delivery kinetics of ondansetron, using isopropyl-myristate as a penetration enhancer rather than myristic acid as the subject substance. |
| popPK | Qiu_1995 | irrelevant | 0 | 0 | The paper investigates macrophage receptor binding to erythroblast nuclei in mice and does not report any toxicokinetic parameters for myristic acid (phorbol myristate acetate is a different compound). |
| popPK | Roccatello_1991 | irrelevant | 0 | 0 | The paper concerns immune function in cryoglobulinemia and does not report any toxicokinetic parameters for myristic acid. |
| popPK | Ruan_2023 | irrelevant | 0 | 0 | The paper investigates isopropyl myristate (not myristic acid) as a permeation enhancer in an in vitro drug release system, containing no toxicokinetic parameters for myristic acid. |
| popPK | Sanmun_2009 | irrelevant | 0 | 0 | The paper investigates the role of NADPH oxidase in neutrophil clearance in chronic granulomatous disease and does not report any toxicokinetic parameters for myristic acid. |
| PGx | Sekiguchi_2016 | not_relevant | 0 | 0 | The paper investigates non-genetic factors (fatty acids, albumin) affecting CYP2C9 metabolism of S-777469, not pharmacogenomic effects on myristic acid. |
| popPK | Sewell_2002 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the antisense oligonucleotide ISIS 104838, not for myristic acid. |
| popPK | Shao_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of adapalene, with myristic acid (isopropyl myristate) serving only as an excipient in the formulation. |
| popPK | Siflinger-Birnboim_1993 | irrelevant | 0 | 0 | The paper studies endothelial permeability and PMN activation; myristic acid is not the subject substance (PMA is used as an activator, but no myristic acid kinetic parameters are reported). |
| popPK | Singh_2016 | irrelevant | 0 | 0 | Myristic acid is used solely as a chemical reagent to synthesize a prodrug (myristoylated abacavir), and the reported pharmacokinetic parameters pertain to the drug/prodrug, not to free myristic acid. |
| popPK | Singh_2025 | irrelevant | 0 | 0 | The paper is an in-silico study focusing on molecular docking and ADMET predictions for SARS-CoV-2 targets, reporting no experimental toxicokinetic parameters (half-life, clearance, etc.) for myristic acid. |
| popPK | Stoffel_1993 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of clenbuterol, and myristic acid is only mentioned as a fatty acid whose relative amount in milk lipids changed, with no kinetic parameters provided for it. |
| popPK | Strumberg_2005 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of BAY 43-9006, and myristic acid is not reported as a subject substance with kinetic parameters. |
| popPK | Tamura_2022 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics and effects of doxorubicin and paclitaxel, not myristic acid, which is not mentioned in the text. |
| popPK | Tang_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting associations and mediation effects, with no quantitative toxicokinetic parameters (e.g., half-life, clearance) for myristic acid. |
| PGx | Tanjung_2022 | not_relevant | 3 | 1 | The study investigates the association between myristic acid levels and Atopic Dermatitis, modulated by a FADS3 genotype, but does not report a change in the pharmacokinetic (PK) or pharmacodynamic (PD) parameters of myristic acid itself; rather, it treats myristic acid as an exposure variable associated with disease. |
| popPK | Thathiah_2003 | irrelevant | 0 | 0 | The paper investigates MUC1 shedding and protease activity; myristic acid is not the subject substance (only mentioned as part of the compound name 'phorbol 12-myristate 13-acetate' or absent), and no kinetic parameters for myristic acid are reported. |
| popPK | Uddin_2021 | irrelevant | 0 | 0 | The paper focuses on the transdermal delivery of the peptide leuprolide acetate, and myristic acid is not reported as the subject substance for kinetic parameter extraction. |
| popPK | Uhl_1993 | irrelevant | 0 | 0 | The study focuses on phorbol myristate acetate (PMA), not myristic acid, and reports hemodynamic effects (cerebral blood flow) rather than toxicokinetic parameters for myristic acid. |
| popPK | Varga_2014 | irrelevant | 0 | 0 | The paper investigates the regulation of Ca2+ clearance by the PMCA4b pump in MCF-7 cells and does not report any toxicokinetic parameters for myristic acid. |
| popPK | Vassão_1993 | irrelevant | 0 | 0 | The paper investigates mouse hepatitis virus resistance and H2O2 release in mice, mentioning phorbol myristate acetate only as a stimulation agent, with no data on myristic acid. |
| popPK | Vollrath_2021 | irrelevant | 0 | 0 | The paper investigates phagocytic activity in pigs after trauma and does not report any toxicokinetic parameters for myristic acid. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The paper focuses on neutrophil extracellular trap formation in mice using PMA (phorbol myristate acetate) and Streptococcus suis, containing no toxicokinetic data for myristic acid. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper investigates the synthesis and antioxidant activity of acylated anthocyanins, using myristic acid only as a reagent for acylation, and does not report toxicokinetic parameters for myristic acid. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper investigates efferocytosis and the effects of resveratrol/piceid, and myristic acid (PMA) appears only as a cell differentiation agent, not as a subject of toxicokinetic study. |
| PGx | Wang_2025 | not_relevant | 0 | 0 | The paper reports on the engineering of a biocatalyst enzyme for decarboxylating myristic acid in biofuel production, not on pharmacogenomic effects on human pharmacokinetics or pharmacodynamics. |
| popPK | Ward_1995 | irrelevant | 0 | 0 | The paper studies polymorphonuclear leukocyte function in chronic renal insufficiency and does not report any toxicokinetic parameters for myristic acid. |
| popPK | Wesseling_2016 | irrelevant | 0 | 0 | The paper investigates phosphatidylserine exposure in red blood cells using phorbol-12 myristate-13 acetate (PMA) as a stimulus, not myristic acid as the subject substance for toxicokinetic analysis. |
| popPK | Wiezer_2000 | irrelevant | 0 | 0 | The paper studies the effects of rBPI21 on leukocyte function and endotoxin levels in patients after liver resection, and contains no data on the toxicokinetics of myristic acid. |
| popPK | Witting_2008 | irrelevant | 0 | 0 | The paper studies phagocytic function in mice and mentions PMA (a myristate) only as a stress agent, reporting no toxicokinetic parameters for myristic acid. |
| popPK | Wu_2015 | irrelevant | 0 | 0 | The paper focuses on the preparation of nanoparticles for anti-H. pylori therapy, and myristic acid is used solely as a chemical modifier for the template molecule, with no toxicokinetic parameters reported for it. |
| popPK | Xie_2011 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of the drug enrofloxacin encapsulated in nanoparticles, where myristic acid (tetradecanoic acid) serves only as a lipid matrix ingredient rather than the subject of kinetic analysis. |
| popPK | Xie_2024 | irrelevant | 0 | 0 | The paper investigates the kinetics of platelet clearance (a cell product) in mice, not the toxicokinetics of the chemical substance myristic acid. |
| PGx | Yan_2017 | not_relevant | 0 | 0 | The paper reports on CYP4Z1 substrate screening and inhibitor testing in a recombinant yeast system; it does not report on the pharmacokinetics or pharmacodynamics of myristic acid in humans or the effect of genetic variants on drug metabolism. |
| popPK | You_2010 | irrelevant | 0 | 0 | The study subject is patchoulic alcohol, and myristic acid is only mentioned as a component (isopropyl myristate) in the drug delivery system formulation, not as the substance for which kinetic parameters are reported. |
| PGx | Yu_2017 | not_relevant | 0 | 0 | The paper discusses natural lipid metabolism and fatty acid composition in cattle, not the pharmacokinetics or pharmacodynamics of myristic acid as a drug. |
| popPK | Zambell_2004 | irrelevant | 0 | 0 | The paper studies alcohol's effect on hemorrhagic shock in rats; myristic acid is not the subject substance. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper uses myristic acid solely as a formulation excipient (solid lipid nanoparticle component) to study the pharmacokinetics of rifaximin, not myristic acid itself. |
| popPK | Zhao_2011 | irrelevant | 0 | 0 | The paper reports kinetic parameters for tetramethylpyrazine (TMP), and myristic acid is not the subject (isopropyl myristate is used as a co-formulant/vehicle component). |
| popPK | Zheng_2026 | irrelevant | 0 | 0 | The paper reports fatty acid composition in sheep muscle tissue as a meat quality trait, not toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for myristic acid. |
| PGx | Zhi_2025 | not_relevant | 0 | 0 | The paper investigates the physiological role of TEX44 and CPT1B in sperm mitochondrial function and fatty acid oxidation, not the pharmacokinetics or pharmacodynamics of myristic acid as a drug. |
| popPK | Zhou_2018 | irrelevant | 0 | 0 | The paper studies phagocytosis by macrophages using LPS and IgY, and does not contain any toxicokinetic parameters for myristic acid. |
| popPK | Zhu_2015 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of capsaicin, and myristic acid (or isopropyl myristate) is only a component of the liposomal formulation, not the subject of kinetic analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmyristic_acid%5D&amp;body=Drug%3A%20myristic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_myristic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
