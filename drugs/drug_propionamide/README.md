<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Propionamide&quot;}]"></div>

# Propionamide

- **generic name:** Propionamide
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04161](https://go.drugbank.com/drugs/DB04161) · **PubChem:** [CID 6578](https://pubchem.ncbi.nlm.nih.gov/compound/6578)
- **molar mass:** 73.0938 g/mol (C3H7NO) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Propanamide">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Assmus_2022_reference](drugs/drug_propionamide/Propionamide_Assmus2022_reference.md) | — | 1-compartment (no model) | 0 | Assmus F et al., Need for a Standardized Translational D…, Microorganisms (2022) | [10.3390/microorganisms10081639](https://doi.org/10.3390/microorganisms10081639) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 14:22 | 27:10 | 0/1/0 | 0/0/0 | 0/0/0 | 1,033,928/28,165 | einfracz / qwen3.8-27b | 23 | 15/8 | 23/0 | 0 |

## Coverage

- **PubMed hits:** 172 matched, 129 returned
- **screened:** 23  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Haj-Dahmane_1994.pdf` | Haj-Dahmane S et al., Interactions of lesopitron (E-4424) wit…, European journal of pharmac… (1994) | pd | 4 | [10.1016/0014-2999(94)90097-3](https://doi.org/10.1016/0014-2999(94)90097-3) | [8026543](https://www.ncbi.nlm.nih.gov/pubmed/8026543) | metadata signals extractable PD data (IC50) |
| `He_2013.pdf` | He LS et al., [Allelopathic effect of Nelumbo nucifer…, Huan jing ke xue= Huanjing… (2013) | pd | 4 |  | [24027993](https://www.ncbi.nlm.nih.gov/pubmed/24027993) | metadata signals extractable PD data (EC50) |
| `Kobe_2026.pdf` | Kobe N et al., In silico characterisation of a novel S…, Bioorganic chemistry (2026) | pd | 4 | [10.1016/j.bioorg.2026.109949](https://doi.org/10.1016/j.bioorg.2026.109949) | [42119203](https://www.ncbi.nlm.nih.gov/pubmed/42119203) | metadata signals extractable PD data (EC50) |
| `Moody_2003.pdf` | Moody TW et al., Nonpeptide gastrin releasing peptide re…, European journal of pharmac… (2003) | pd | 4 | [10.1016/s0014-2999(03)01996-4](https://doi.org/10.1016/s0014-2999(03)01996-4) | [12909192](https://www.ncbi.nlm.nih.gov/pubmed/12909192) | metadata signals extractable PD data (IC50) |
| `Strolin_1994.pdf` | Strolin Benedetti MS et al., The anticonvulsant FCE 26743 is a selec…, The Journal of pharmacy and… (1994) | pd | 4 | [10.1111/j.2042-7158.1994.tb03736.x](https://doi.org/10.1111/j.2042-7158.1994.tb03736.x) | [7699569](https://www.ncbi.nlm.nih.gov/pubmed/7699569) | metadata signals extractable PD data (IC50) |
| `Ogilvie_2015.pdf` | Ogilvie BW et al., Clinical assessment of drug-drug intera…, Journal of clinical pharmac… (2015) | pgx | 7 | [10.1002/jcph.507](https://doi.org/10.1002/jcph.507) | [25851638](https://www.ncbi.nlm.nih.gov/pubmed/25851638) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-15 14:21 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbasi_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro enzyme inhibition of novel biheterocyclic propanamides, not the pharmacokinetics of the drug propionamide. |
| popPK | Argentieri_1994 | irrelevant | 0 | 0 | The paper studies the pharmacology of tepoxalin, not the pharmacokinetics of propionamide. |
| popPK | Arslan_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro biological evaluation of pyruvate dehydrogenase kinase inhibitors, not the pharmacokinetics of propionamide. |
| popPK | Assmus_2022 | irrelevant | 0 | 0 | The paper focuses on SARS-CoV-2 drug repurposing and does not mention propionamide or report its pharmacokinetic parameters. |
| popPK | Baamonde_2020 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics and receptor binding of a fentanyl derivative (NFEPP) in mice, not the pharmacokinetics of propionamide. |
| popPK | Bardakkaya_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro biological activity of 2-aminothiazole derivatives (including propanamide analogs) for Alzheimer's disease, not the pharmacokinetics of the drug propionamide. |
| popPK | Barrientos_2020 | irrelevant | 0 | 0 | The paper describes the synthesis and immunological testing of a fentanyl vaccine, where propionamide is merely a structural component of the hapten, not a subject of pharmacokinetic study. |
| popPK | Beckmann_2017 | irrelevant | 0 | 0 | The paper describes the pharmacological activity of TRPC5 channel activators (methylprednisolone and a benzothiadiazine derivative) in cell lines, with no mention of propionamide or its pharmacokinetics. |
| popPK | Bertram_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of PSN-GK1, a glucokinase activator, not propionamide. |
| popPK | Binjubair_2020 | irrelevant | 0 | 0 | The paper describes the synthesis and antifungal activity of azole derivatives, not the pharmacokinetics of propionamide. |
| popPK | Bock_2019 | irrelevant | 0 | 0 | The paper describes the structure-activity relationship of sulfide analogues of flupirtine and retigabine, not the pharmacokinetics of propionamide. |
| popPK | Botlagunta_2016 | irrelevant | 0 | 0 | The paper investigates the molecular docking and inhibitory effects of doxorubicin on the DDX3 protein, and does not contain any pharmacokinetic data for propionamide. |
| popPK | Camargo-Ayala_2025 | irrelevant | 0 | 0 | The paper studies acetamide-based compounds (6a-6f, 7a-7d) as ion channel inhibitors for atrial fibrillation, not the drug propionamide, and contains no pharmacokinetic parameters for propionamide. |
| popPK | Chalasani_2007 | irrelevant | 0 | 0 | The study focuses on the oral delivery of insulin using vitamin B12-coated nanoparticles, and propionamide is only mentioned as a chemical site for conjugation, not as the subject drug for pharmacokinetic analysis. |
| popPK | Chang_2016 | irrelevant | 0 | 0 | The paper studies radioiodinated phenylacetamide and propanamide tracers for melanoma, not the drug propionamide. |
| popPK | Chansriniyom_2009 | irrelevant | 0 | 0 | The paper reports the isolation and antiviral activity of plant alkaloids and propanamides, not the pharmacokinetics of the drug propionamide. |
| PGx | Chen_2010 | not_relevant | 0 | 0 | The paper discusses CYP3A4 inhibition by a drug series but does not report any pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Dahleh_2025 | irrelevant | 0 | 0 | The paper is a computational study on Selective Androgen Receptor Modulators (SARMs) and does not involve propionamide or report any pharmacokinetic parameters. |
| popPK | Deekonda_2015 | irrelevant | 0 | 0 | The paper describes the synthesis and receptor binding of opioid ligands containing a propionamide moiety, not the pharmacokinetics of the drug propionamide. |
| popPK | Deekonda_2016 | irrelevant | 0 | 0 | The paper studies opioid receptor ligands containing a propionamide structural motif, not the drug propionamide, and reports no pharmacokinetic parameters. |
| popPK | El_2024 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis and in-vitro cytotoxicity of quinoline derivatives, not a pharmacokinetic study of the drug propionamide. |
| popPK | Fariello_2007 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and pharmacodynamics of safinamide, not propionamide. |
| PGx | Fong_2007 | not_relevant | 0 | 0 | The paper reports pharmacological efficacy and PK/PD relationships for MK-0364, not propionamide, and does not investigate gene variants affecting propionamide parameters. |
| popPK | Fyfe_2007 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of a glucokinase activator (PSN-GK1) and reports its plasma concentrations, but does not report pharmacokinetic parameters (CL, V, etc.) for propionamide. |
| popPK | Gao_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a specific androgen receptor modulator (S4), not the drug propionamide. |
| PGx | Gao_2006 | not_relevant | 0 | 0 | The paper reports interspecies differences in metabolism (rat vs dog vs human) rather than a pharmacogenomic effect (genotype/phenotype variation within a species) on a PK/PD parameter. |
| popPK | Gao_2023 | irrelevant | 0 | 0 | The paper focuses on novel opioid/TRPV1 ligands for pain management, not the pharmacokinetics of the drug propionamide. |
| popPK | Garcia_2009 | irrelevant | 0 | 0 | The paper describes the synthesis and characterization of a gallium(III) chelator containing a propionamide moiety, not the pharmacokinetics of the drug propionamide. |
| popPK | Gentili_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a specific thiophene derivative (MR 889), not the drug propionamide itself. |
| PGx | Goda_2006 | not_relevant | 0 | 0 | The paper studies the metabolism of flutamide, not propionamide, and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Goldstein_2007 | irrelevant | 0 | 0 | The study focuses on gamma-secretase inhibitors (BMS-299897, BMS-433796) in mice and does not report pharmacokinetic parameters for propionamide. |
| popPK | Gouveia-Figueira_2015 | irrelevant | 0 | 0 | The paper investigates the pharmacological properties of a novel FAAH/COX inhibitor (Flu-AM1) in vitro, not the pharmacokinetics of propionamide. |
| popPK | Güneş_2025 | irrelevant | 0 | 0 | The study focuses on carbonic anhydrase inhibitors (sulfonamides) and does not report pharmacokinetic parameters for propionamide. |
| popPK | Haj-Dahmane_1994 | irrelevant | 0 | 0 | The paper studies the pharmacology of lesopitron, not the pharmacokinetics of propionamide. |
| popPK | Hansen_2012 | irrelevant | 0 | 0 | The paper describes the anticancer activity of synthetic beta-amino acid derivatives and does not report pharmacokinetic parameters for propionamide. |
| popPK | Hawash_2024 | irrelevant | 0 | 0 | The paper studies benzodioxole derivatives for Parkinson's disease and does not involve propionamide pharmacokinetics. |
| popPK | Haylett_2002 | irrelevant | 0 | 0 | The study investigates the lipoprotein binding and cellular uptake of a photosensitizer (PP-N-3) in vitro, not the pharmacokinetics of the drug propionamide. |
| popPK | Haynes_2010 | irrelevant | 0 | 0 | The paper studies a specific glucokinase activator (RO0281675) which contains a propionamide moiety, but it is not a study of the drug propionamide itself. |
| popPK | He_2013 | irrelevant | 0 | 0 | The paper is an ecological study on allelopathic effects of plant extracts on algae, and propionamide is only identified as a chemical component via GC-MS, with no pharmacokinetic data. |
| popPK | Iuga_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and biochemical evaluation of SARS-CoV-2 PLpro inhibitors and does not contain any pharmacokinetic data for propionamide. |
| PGx | Jung_2024 | not_relevant | 0 | 0 | The paper describes the metabolism of a novel drug (ETN101) and does not report pharmacogenomic effects on propionamide. |
| PGx | Kamiński_2015 | not_relevant | 0 | 0 | The paper reports the synthesis and preclinical pharmacological evaluation of new hybrid anticonvulsants, not the pharmacogenomics of propionamide. |
| PGx | Kamiński_2020 | not_relevant | 0 | 0 | The paper reports preclinical pharmacological and ADME-Tox studies of a novel compound (AS-1) but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Karanam_2010 | irrelevant | 0 | 0 | The paper studies a gamma-secretase inhibitor (a propionamide derivative) in the context of papillomavirus infection, not the pharmacokinetics of the drug propionamide. |
| popPK | Kearbey_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of S-4 (a selective androgen receptor modulator), not the drug propionamide. |
| popPK | Kilic_2018 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro cholinesterase inhibition of new carboxamide derivatives, not the pharmacokinetics of the drug propionamide. |
| popPK | Kim_2014 | irrelevant | 0 | 0 | The study investigates halogen-substituted SARMs (selective androgen receptor modulators), not the drug propionamide. |
| popPK | Knecht_1998 | irrelevant | 0 | 0 | The paper is an in-vitro enzymology study on dihydroorotate dehydrogenase inhibition by leflunomide and other compounds, not a pharmacokinetic study of propionamide. |
| popPK | Kobe_2026 | irrelevant | 0 | 0 | The paper studies a novel SARS-CoV-2 envelope protein inhibitor, not the pharmacokinetics of propionamide. |
| popPK | Kolarič_2025 | irrelevant | 0 | 0 | The paper describes the design of furin protease inhibitors for SARS-CoV-2 and does not report pharmacokinetic parameters for propionamide. |
| popPK | Laurenza_1992 | irrelevant | 0 | 0 | The paper studies the binding of forskolin derivatives to adenylyl cyclase and does not report pharmacokinetic parameters for propionamide. |
| popPK | Lee_2008 | irrelevant | 0 | 0 | The paper describes the pharmacology of opioid and melanocortin receptor ligands, not the pharmacokinetics of propionamide. |
| popPK | Lee_2011 | irrelevant | 0 | 0 | The paper describes a novel integrin-linked kinase inhibitor for cancer therapy and does not involve the drug propionamide or its pharmacokinetics. |
| popPK | Leuratti_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of safinamide, not propionamide. |
| popPK | Li_2005 | irrelevant | 0 | 0 | The study focuses on radioiodinated nitroimidazole analogues as tumor hypoxia markers, not the pharmacokinetics of propionamide. |
| popPK | Li_2010 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for taranabant, not propionamide. |
| popPK | Li_2016 | irrelevant | 0 | 0 | The paper describes a cKIT kinase inhibitor (CHMFL-KIT-8140) that contains a propionamide moiety in its chemical structure, but it is not a pharmacokinetic study of the drug propionamide itself. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper describes the optimization of covalent BMX kinase inhibitors and reports in vitro enzymatic and structural data, containing no pharmacokinetic parameters for propionamide. |
| popPK | Liu_2018 | irrelevant | 0 | 0 | The paper is a natural product isolation and characterization study of fungal metabolites (brevianamides and diorcinols) and does not involve the drug propionamide or any pharmacokinetic analysis. |
| popPK | Liu_2018_2 | irrelevant | 0 | 0 | The paper describes a novel ABL kinase inhibitor (CHMFL-ABL-121) for chronic myeloid leukemia and does not study the pharmacokinetics of propionamide. |
| popPK | LoPachin_2004 | irrelevant | 0 | 0 | The study focuses on the neurotoxicity of acrylamide, and propionamide is used only as a non-toxic structural analog/comparator in in vitro experiments, with no pharmacokinetic parameters reported. |
| popPK | Maeda_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of KW-7158, not propionamide. |
| popPK | Mamidala_2021 | irrelevant | 0 | 0 | The paper describes in vitro urease inhibition by novel dihydropyrimidine hybrids and does not involve propionamide or any pharmacokinetic parameters. |
| popPK | Meng_2019 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial activity of mercapto propionamide derivatives as NDM-1 inhibitors, not the pharmacokinetics of the drug propionamide. |
| popPK | Meuldermans_1988 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and metabolism of alfentanil, not propionamide. |
| PGx | Meuldermans_1988 | not_relevant | 0 | 0 | The paper studies alfentanil, not propionamide, and reports no pharmacogenomic effect on PK parameters. |
| PGx | Meyer_2012 | not_relevant | 0 | 0 | The paper studies the metabolism of fentanyl derivatives, not propionamide, and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Mohsen_2016 | irrelevant | 0 | 0 | The paper is a pharmacological study of strychnine analogues at glycine receptors and does not report pharmacokinetic parameters for propionamide. |
| popPK | Moody_2003 | irrelevant | 0 | 0 | The paper investigates the pharmacological activity of nonpeptide antagonists (PD176252 and PD168368) on lung cancer cells, not the pharmacokinetics of propionamide. |
| PGx | Morisseau_2008 | not_relevant | 0 | 0 | The paper reports the development of chemical inhibitors for an enzyme, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of propionamide. |
| popPK | Morris_1991 | irrelevant | 0 | 0 | The paper describes the synthesis and use of propionamide-containing photolabels for adenylyl cyclase and glucose transporters, not the pharmacokinetics of propionamide as a drug. |
| popPK | Nam_2026 | irrelevant | 0 | 0 | The paper focuses on HDAC6 inhibitors and neurodegenerative disease models, not the pharmacokinetics of propionamide. |
| popPK | Nguyen_2025 | irrelevant | 0 | 0 | The paper is an in silico study on aaptamines for neurodegenerative diseases and does not involve propionamide or report its pharmacokinetic parameters. |
| popPK | Ni_2017 | irrelevant | 0 | 0 | The paper is a phytochemical study isolating phenylpropionamide derivatives from a plant and testing their antiviral activity, containing no pharmacokinetic data for the drug propionamide. |
| popPK | Niu_2021 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of a Nav1.7 inhibitor (QLS-81) and does not report pharmacokinetic parameters for propionamide. |
| popPK | Ogilvie_2015 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of tasimelteon, not propionamide. |
| PGx | Ogilvie_2015 | not_relevant | 0 | 0 | The paper focuses on drug-drug interactions of tasimelteon, not pharmacogenomics of propionamide. |
| popPK | Oluwafemi_2024 | irrelevant | 0 | 0 | The paper is a computational study on the antibacterial effects of 1,2-dibenzoylhydrazine on Staphylococcus aureus and does not involve propionamide or pharmacokinetics. |
| popPK | Park_2007 | irrelevant | 0 | 0 | The paper focuses on adenosine kinase inhibitors, and propionamide is only mentioned as part of the chemical name of one of the test compounds, not as the subject of a pharmacokinetic study. |
| popPK | Perera_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of compound S-4, a novel nonsteroidal androgen, not the drug propionamide. |
| popPK | Petersen_2016 | irrelevant | 0 | 0 | The paper describes a small-molecule inhibitor of PCSK9 (R-IMPP) and its mechanism of action on ribosomes, with no mention of propionamide or its pharmacokinetics. |
| popPK | Pevarello_2005 | irrelevant | 0 | 0 | The paper describes the optimization of a CDK2 inhibitor (PHA-533533) and does not report pharmacokinetic parameters for propionamide. |
| popPK | Pidugu_2017 | irrelevant | 0 | 0 | The paper describes an in vitro study of a novel HDAC8 inhibitor (1,3,4-oxadiazole-alanine hybrid) in breast cancer cells and does not involve propionamide or pharmacokinetic parameters. |
| popPK | Post-Munson_2017 | irrelevant | 0 | 0 | The paper describes the pharmacological mechanism of B-973, a nicotinic acetylcholine receptor modulator, and does not contain pharmacokinetic data for propionamide. |
| popPK | Pressmar_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a different drug (BM 12.1179, an organic nitrate), not propionamide. |
| popPK | Pressmar_1992_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of organic nitrates (BM 12.1200 and BM 12.1173), not the drug propionamide. |
| PGx | Reddy_2010 | not_relevant | 0 | 0 | The paper studies the metabolism of taranabant, not propionamide, and does not report pharmacogenomic effects. |
| popPK | Salvati_1999 | irrelevant | 0 | 0 | The paper studies the mechanism of action of PNU-151774E, not the pharmacokinetics of propionamide. |
| popPK | Scheer_1999 | irrelevant | 0 | 0 | The paper describes a plant receptor for systemin in tomato cells and does not involve the drug propionamide or its pharmacokinetics. |
| popPK | Schepetkin_2011 | irrelevant | 0 | 0 | The paper studies formyl-peptide receptor agonists and does not involve propionamide or its pharmacokinetics. |
| popPK | Shigenaga_1994 | irrelevant | 0 | 0 | The provided evidence contains only software metadata and no scientific content regarding propionamide pharmacokinetics. |
| popPK | Strolin_1994 | irrelevant | 0 | 0 | no_text gate: only 184 chars of text extracted (&lt; 400) |
| popPK | Sun_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and herbicidal activity of propionamide-containing compounds, not the pharmacokinetics of the drug propionamide. |
| popPK | Suryakoppa_2022 | irrelevant | 0 | 0 | The paper focuses on the chiral separation of indole-3-propanamide derivatives, not the pharmacokinetics of propionamide. |
| popPK | Sutera_2016 | irrelevant | 0 | 0 | The study focuses on the behavioral effects of DA-Phen (a dopamine conjugate) on alcohol intake in rats and does not report pharmacokinetic parameters for propionamide. |
| popPK | Sutera_2017 | irrelevant | 0 | 0 | The study focuses on a different drug (DA-Phen) and does not report pharmacokinetic parameters for propionamide. |
| popPK | Tavares_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and antiplasmodial activity of HDAC inhibitors, not the pharmacokinetics of propionamide. |
| popPK | Thompson_1994 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro kinase inhibitory activity of tyrosine kinase inhibitors, not the pharmacokinetics of propionamide. |
| popPK | Toscan_2014 | irrelevant | 0 | 0 | The paper focuses on high-throughput screening for dexamethasone sensitizers in leukemia xenografts and does not report pharmacokinetic parameters for propionamide. |
| popPK | Trapani_1997 | irrelevant | 0 | 0 | The paper describes the synthesis and receptor binding affinity of benzodiazepine ligands, not the pharmacokinetics of the drug propionamide. |
| popPK | Tse_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of DMPP (a silicon-containing amide), not propionamide. |
| popPK | Tse_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of DMPP (a silicon-containing amide), not propionamide. |
| popPK | Tutuş_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro enzyme inhibition (AChE/BACE-1) of benzothiazole derivatives, not the pharmacokinetics of propionamide. |
| popPK | Wagh_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of spectinamide 1810, not propionamide. |
| popPK | Wang_2011 | irrelevant | 0 | 0 | The paper describes an immunoassay for melamine detection in milk and does not involve propionamide or pharmacokinetic parameters. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The study focuses on the in vitro metabolism of oprozomib, and propionamide is only mentioned as part of the name of a selective inhibitor (2-nonylsulfanyl-propionamide), not as the subject drug. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper studies novel opioid receptor agonists (4-propionamide piperidine derivatives) for pain relief, not the pharmacokinetics of the drug propionamide. |
| popPK | Weldon_1985 | irrelevant | 0 | 0 | The paper focuses on the detection of sufentanil and its metabolites, not propionamide. |
| popPK | Wu_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a selective androgen receptor modulator (S-1), not the drug propionamide. |
| popPK | Yang_2010 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug S-26 (an androgen receptor modulator), not propionamide. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The paper focuses on the synthesis and anticancer activity of 7-propanamide benzoxaboroles, not the pharmacokinetics of the drug propionamide. |
| popPK | Zuideveld_2004 | irrelevant | 0 | 0 | The study focuses on 5-HT1A receptor agonists in rats and does not involve propionamide. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpropionamide%5D&amp;body=Drug%3A%20propionamide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_propionamide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 14:12 UTC</sub>
