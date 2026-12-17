<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N-acetylsulfanilyl chloride&quot;}]"></div>

# N-acetylsulfanilyl chloride

- **generic name:** N-acetylsulfanilyl chloride
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12337](https://go.drugbank.com/drugs/DB12337) · **PubChem:** [CID 8481](https://pubchem.ncbi.nlm.nih.gov/compound/8481)
- **molar mass:** 233.67 g/mol (C8H8ClNO3S) — DrugBank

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
| 2026-12-17 06:03 | 37:20 | 0/0/0 | 0/0/0 | 0/0/0 | 1,696,249/47,027 | einfracz / qwen4.0-35b | 52 | 23/29 | 52/0 | 0 |

## Coverage

- **PubMed hits:** 397 matched, 279 returned
- **screened:** 52  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `White_1989.pdf` | White JR et al., Differentiation of second messenger sys…, Agents and actions (1989) | pd | 5 | [10.1007/BF01972837](https://doi.org/10.1007/BF01972837) | [2477999](https://www.ncbi.nlm.nih.gov/pubmed/2477999) | metadata signals extractable PD data (IC50) |
| `Hao_2024.pdf` | Hao L et al., Identification of Hyperuricemia Allevia…, Journal of agricultural and… (2024) | pd | 4 | [10.1021/acs.jafc.3c09901](https://doi.org/10.1021/acs.jafc.3c09901) | [38757561](https://www.ncbi.nlm.nih.gov/pubmed/38757561) | metadata signals extractable PD data (IC50) |
| `Young_1991.pdf` | Young JD et al., Cation and harmaline interactions with…, Biochimica et biophysica ac… (1991) | pd | 4 | [10.1016/0005-2736(91)90152-x](https://doi.org/10.1016/0005-2736(91)90152-x) | [1751517](https://www.ncbi.nlm.nih.gov/pubmed/1751517) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-17 06:02 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aachoui_2013 | irrelevant | 0 | 0 | This paper is about caspase-11 and innate immunity to cytosolic bacteria; it has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| PGx | Ahmad_2020 | not_relevant | 0 | 0 | Paper studies arsenic toxicity mitigation by sodium nitroprusside in Vicia faba (a plant); no mention of n_acetylsulfanilyl_chloride, no gene variant/genotype data, and no pharmacogenomic effect on any PK or PD parameter. |
| PGx | Ai_2023 | not_relevant | 0 | 0 | The paper studies palmatine's hypouricemic effects in a mouse model and does not mention n_acetylsulfanilyl_chloride or any pharmacogenomic (gene variant/genotype) effect on its PK or PD parameters. |
| popPK | Alabdurubalnabi_2026 | irrelevant | 0 | 0 | This is a dental/CBCT study on implant planning and abutment types; it has nothing to do with pharmacokinetics or n_acetylsulfanilyl_chloride. |
| popPK | Ambite_2023 | irrelevant | 0 | 0 | The paper is about IL-1RA immunotherapy for bacterial infections in mice; n_acetylsulfanilyl_chloride is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Anderson_2022 | irrelevant | 0 | 0 | This paper is about avian schistosome cercariae penetration of human skin (swimmer's itch) and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| PGx | Ansari_2022 | not_relevant | 0 | 0 | This paper studies drought tolerance in clusterbean plants and has no connection to n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter. |
| popPK | Artlett_2012 | irrelevant | 0 | 0 | This paper is about the NLRP3 inflammasome in fibrosis and has no connection to n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Avivar-Valderas_2019 | irrelevant | 0 | 0 | This paper is about allogeneic mesenchymal stem cell therapy in Crohn's disease and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Bae_2020 | irrelevant | 0 | 0 | This is a review about ascorbate and iron metabolism in cancer; n_acetylsulfanilyl_chloride is not mentioned at all. |
| PGx | Baena_2026 | not_relevant | 0 | 0 | Paper is about cervical intraepithelial neoplasia screening using p16/Ki-67 dual stain in HPV-positive women; it has no connection to n_acetylsulfanilyl_chloride or any pharmacogenomic effect on PK/PD parameters. |
| popPK | Beane_2016 | irrelevant | 0 | 0 | This paper studies methotrexate's effects on stem cells vs non-stem cells in vitro; n_acetylsulfanilyl_chloride is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Bewley_2014 | irrelevant | 0 | 0 | This paper is about pneumolysin and macrophage apoptosis, completely unrelated to n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| PGx | Biju_2021 | not_relevant | 0 | 0 | Paper is about silicon's effect on drought stress tolerance in lentil plants; it has no connection to n_acetylsulfanilyl_chloride or any pharmacogenomic/PK/PD parameter. |
| popPK | Bolívar_2019 | irrelevant | 0 | 0 | This paper is about inflammatory caspases and pyroptosis, completely unrelated to n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Breukels_1999 | irrelevant | 0 | 0 | This paper is about immunology (regulatory T cells and antibody responses to Haemophilus influenzae type b polysaccharide) and has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Brodsky_2010 | irrelevant | 0 | 0 | This paper is about Yersinia bacterial virulence and inflammasome activation, completely unrelated to n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Cangalaya_2026 | irrelevant | 0 | 0 | This paper is about Alzheimer's disease and amyloid plaque deposition in 5xFAD mice; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Capponi_2021 | irrelevant | 0 | 0 | This paper is about L-ascorbic acid (vitamin C) for non-melanoma skin cancer, not n-acetylsulfanilyl chloride; no PK parameters for the target drug are present. |
| PGx | Carpenter_2018 | not_relevant | 0 | 0 | Paper is about genomic selection for ascochyta blight resistance in pea breeding; no connection to n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter. |
| popPK | Carpentier_2019 | irrelevant | 0 | 0 | This paper is about BCAP signaling and inflammasome activation in macrophages; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Casson_2013 | irrelevant | 0 | 0 | This paper is about caspase-11 inflammasome activation and innate immunity, with no pharmacokinetic study or mention of n_acetylsulfanilyl_chloride. |
| popPK | Cervelli_2012 | irrelevant | 0 | 0 | This paper is about platelet-rich plasma and insulin effects on adipose-derived stem cells; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Chalret_2013 | irrelevant | 0 | 0 | The paper is about abexinostat (a histone deacetylase inhibitor), not n_acetylsulfanilyl_chloride; no PK parameters for the target drug are present. |
| popPK | Chang_2023 | irrelevant | 0 | 0 | This is a review on inflammasome complexes in teleost fish with no pharmacokinetic data or mention of n_acetylsulfanilyl_chloride. |
| PGx | Chapa_2025 | not_relevant | 0 | 0 | Paper studies xanthine oxidoreductase and uric acid in breast cancer; no mention of n_acetylsulfanilyl_chloride or any pharmacogenomic effect on its PK/PD parameters. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | This paper is about Tβ4-exosome-releasing artificial stem cells for myocardial infarction therapy and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study of it. |
| popPK | Cheng_2023 | irrelevant | 0 | 0 | This paper studies hemin's protective effects on LPS-induced acute lung injury in mice via HO-1/NLRP3 pathways; it has no pharmacokinetic parameters and does not involve n_acetylsulfanilyl_chloride. |
| popPK | Choi_2025 | irrelevant | 0 | 0 | The paper is a population PK study of efpeglenatide (a GLP-1 receptor agonist), not n_acetylsulfanilyl_chloride; the target drug is not mentioned anywhere. |
| PGx | Chung_2019 | not_relevant | 0 | 0 | The paper studies paclitaxel resistance via AR/AhR-ABCG2 axis in ovarian cancer and does not mention n_acetylsulfanilyl_chloride (sulfanilamide-related compound) or any pharmacogenomic effect on its PK/PD parameters. |
| popPK | Confortini_2010 | irrelevant | 0 | 0 | This paper is about human papillomavirus (HPV) infection epidemiology and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Consoli_2021 | irrelevant | 0 | 0 | This paper studies dopamine and ascorbate in mouse models of Alzheimer's disease; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| PGx | Consoli_2021 | not_relevant | 0 | 0 | The paper studies ascorbate deficiency and APP/PSEN1 genotype effects on dopamine release in mice; n_acetylsulfanilyl_chloride (sulfanilyl chloride) is not mentioned or studied in any context. |
| popPK | Dai_2026 | irrelevant | 0 | 0 | This is a neuroscience fMRI study of brain network dynamics across conscious states (LSD, psilocybin, ketamine, propofol, sleep); n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Delinois_2024 | irrelevant | 0 | 0 | This paper is about PARP-1, NLRP3 inflammasome, and NET formation; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| PGx | Demarco_2020 | not_relevant | 0 | 0 | Paper is about HPV genotypes and cervical cancer screening; it has no connection to n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter. |
| popPK | Deme_2025 | irrelevant | 0 | 0 | This is an in vitro study on ascorbic acid cytotoxicity in prostate cancer cell lines; n_acetylsulfanilyl_chloride is not studied and no pharmacokinetic parameters are reported. |
| PGx | Deng_2025 | not_relevant | 0 | 0 | Paper studies a plant-derived pectin for hyperuricemia via NLRP3 inflammasome and urate transporters; no mention of n_acetylsulfanilyl_chloride, no gene variant/genotype, and no pharmacogenomic effect on any PK/PD parameter. |
| popPK | Denninghoff_2022 | irrelevant | 0 | 0 | This paper is about cervical cancer screening via HPV co-testing and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Dessinioti_2014 | irrelevant | 0 | 0 | This paper is about asymptomatic scalp carriage of tinea capitis (dermatophyte infections) and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Drew_2001 | irrelevant | 0 | 0 | This paper studies ascorbate dynamics in hibernating Arctic ground squirrels and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Dubbelboer_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetics of amoxicillin in cats, not n-acetylsulfanilyl chloride; the target drug is not studied here. |
| popPK | Dufies_2021 | irrelevant | 0 | 0 | This paper is about E. coli CNF1 toxin and NLRP3 inflammasome activation in mice; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Dwenger_1994 | irrelevant | 0 | 0 | This paper studies ascorbic acid and endotoxin-induced lung injury in sheep; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Ellis_2021 | irrelevant | 0 | 0 | This paper is about adipose stem cell secretome for cardiac preservation and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| PGx | Fan_2026 | not_relevant | 0 | 0 | Paper is about cervical cancer screening (HPV genotyping and PAX1 methylation triage) and has no connection to n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter. |
| popPK | Franchi_2007 | irrelevant | 0 | 0 | This paper is about Pseudomonas aeruginosa-induced caspase-1 activation and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Friker_2020 | irrelevant | 0 | 0 | This paper is about Alzheimer's disease, β-amyloid, and microglia; n_acetylsulfanilyl_chloride is not mentioned at all. |
| popPK | González-Rodríguez_2026 | irrelevant | 0 | 0 | This paper studies MSC secretome for nerve regeneration; n_acetylsulfanilyl_chloride is not mentioned or studied in any context. |
| popPK | Grassmé_2014 | irrelevant | 0 | 0 | This paper is about inflammasome regulation by ceramide in cystic fibrosis lungs; n_acetylsulfanilyl_chloride is not mentioned and no pharmacokinetic data are present. |
| popPK | Grumann_2020 | irrelevant | 0 | 0 | This paper studies 1P-LSD and LSD pharmacokinetics; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Guan_2021 | irrelevant | 0 | 0 | This paper is about SIRT3-mediated deacetylation of NLRC4 inflammasome activation in macrophages; it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Guan_2025 | irrelevant | 0 | 0 | This paper studies a traditional Chinese medicine compound (NBTL) for rheumatoid arthritis via gut microbiota modulation; n_acetylsulfanilyl_chloride is not mentioned or studied, and no pharmacokinetic parameters are reported. |
| popPK | Guo_2026 | irrelevant | 0 | 0 | This paper is about oncolytic vaccinia virus immunotherapy for pancreatic cancer and has nothing to do with n-acetylsulfanilyl chloride or any pharmacokinetic parameters. |
| popPK | Han_2014 | irrelevant | 0 | 0 | This paper is about soluble HLA-G levels in chronic hepatitis B virus infection and has no connection to n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Hasegawa_2012 | irrelevant | 0 | 0 | This paper is about Clostridium difficile infection and immune mechanisms in mice; n_acetylsulfanilyl_chloride is not mentioned and no pharmacokinetic data are present. |
| PGx | Hassan_2024 | not_relevant | 0 | 0 | Paper is about wheat heat stress and bacterial inoculation; it has no connection to n_acetylsulfanilyl_chloride or any pharmacogenomic effect on PK/PD parameters. |
| popPK | Hatano_2025 | irrelevant | 0 | 0 | This paper is about intra-articular adipose-derived stem cell treatment for hip osteoarthritis; it has no pharmacokinetic content and does not involve n_acetylsulfanilyl_chloride. |
| popPK | He_2013 | irrelevant | 0 | 0 | This paper is about a PET imaging tracer (5-(3-[18F]fluoropropyloxy)-L-tryptophan) and has nothing to do with n_acetylsulfanilyl_chloride or its pharmacokinetics. |
| popPK | Heisig_2026 | irrelevant | 0 | 0 | This paper studies influenza vaccine immune responses in cirrhotic patients and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Helboe_2003 | irrelevant | 0 | 0 | This paper is about the distribution and pharmacology of the alanine-serine-cysteine transporter 1 (ASC-1) in rodent brain; it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study of that drug. |
| popPK | Holmes_2000 | irrelevant | 0 | 0 | This paper studies ascorbate transport in pig coronary artery smooth muscle cells and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| PGx | Hsieh_2013 | not_relevant | 0 | 0 | The paper studies androgen receptor effects on doxorubicin, cisplatin, and mitomycin C in urothelial carcinoma cells; n_acetylsulfanilyl_chloride (sulfanilyl chloride) is not mentioned or studied at all. |
| PGx | Hu_2014 | not_relevant | 0 | 0 | The paper studies HLA-DPB1 rs9277534 and HBV disease progression/clearance, with no mention of n_acetylsulfanilyl_chloride or any PK/PD parameter related to it. |
| PGx | Hu_2015 | not_relevant | 0 | 0 | Paper is about nitric oxide signaling and copper tolerance in barley; it has no connection to n_acetylsulfanilyl_chloride or any pharmacogenomic effect on PK/PD parameters. |
| popPK | Huang_2015 | irrelevant | 0 | 0 | This paper is about a PET tracer (S-(11)C-methyl-D-cysteine) for cancer imaging and has nothing to do with n_acetylsulfanilyl_chloride or its pharmacokinetics. |
| popPK | Huang_2023 | irrelevant | 0 | 0 | This is a review on NLRP3 inflammasome in CKD with no pharmacokinetic data for n_acetylsulfanilyl_chloride. |
| popPK | Iannone_2025 | irrelevant | 0 | 0 | This study evaluates atogepant (a CGRP gepant) for migraine and sleep quality; n_acetylsulfanilyl_chloride is not mentioned or studied, and no pharmacokinetic parameters are reported. |
| popPK | Jackson_2004 | irrelevant | 0 | 0 | This paper is about octanoic acid breath/saliva tests for gastric emptying and has nothing to do with n_acetylsulfanilyl_chloride or its pharmacokinetics. |
| PGx | Jersin_2022 | not_relevant | 0 | 0 | Paper is about SLC7A10 in adipose tissue metabolism/obesity and has no connection to n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter of that drug. |
| popPK | Jin_2019 | irrelevant | 0 | 0 | This paper is about antioxidant peptides from sea cucumber collagen hydrolysis; it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Kasai_2011 | irrelevant | 0 | 0 | This paper studies D-serine transport at brain barriers and has nothing to do with n_acetylsulfanilyl_chloride; no PK parameters for the target drug are present. |
| popPK | Kerr-Gaffney_2026 | irrelevant | 0 | 0 | This paper studies psilocybin's psychological effects on personality and values; n_acetylsulfanilyl_chloride is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Kim_1999 | irrelevant | 0 | 0 | This paper is about hepatitis B virus core promoter mutations and has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| PGx | Kim_2013 | not_relevant | 0 | 0 | Paper studies H. pylori immune signaling in dendritic cells and has no connection to n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter. |
| PGx | Kim_2024 | not_relevant | 0 | 0 | The paper studies FoxO6/TXNIP/NLRP3 inflammasome signaling in hepatic steatosis and has no connection to n_acetylsulfanilyl_chloride or any pharmacogenomic effect on PK/PD parameters. |
| popPK | Kornicka_2019 | irrelevant | 0 | 0 | This paper is about 5-azacytidine and resveratrol effects on equine adipose stem cells; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Kuang_2014 | irrelevant | 0 | 0 | This paper studies L-[methyl-(3)H]-methionine uptake in hepatocellular carcinoma cells; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Kuijk_2022 | irrelevant | 0 | 0 | This paper studies mutational signatures in stem cells from colorectal cancer patients treated with chemotherapy (Oxaliplatin/5-FU); it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Kuypers_2026 | irrelevant | 0 | 0 | This is a perspective/review on psychedelic-assisted therapy mechanisms; n_acetylsulfanilyl_chloride is not mentioned or studied anywhere in the paper. |
| popPK | La_2022 | irrelevant | 0 | 0 | This paper studies stavudine (D4T) in Alzheimer's disease PBMCs and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| PGx | La_2025 | not_relevant | 0 | 0 | The paper studies glibenclamide-loaded nanovectors and NLRP3/ApoE polymorphisms in Alzheimer's neuroinflammation; n_acetylsulfanilyl_chloride (sulfanilamide-related compound) is not mentioned or studied anywhere in the text. |
| popPK | Lee_2022 | irrelevant | 0 | 0 | This paper studies a traditional herbal medicine (Sinkihwan-gamibang) in a puromycin aminonucleoside-induced nephrotic syndrome rat model; n_acetylsulfanilyl_chloride is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Leesang_2025 | irrelevant | 0 | 0 | This paper studies retinoic acid and ascorbate synergism in myeloid leukemia via TET2 activation; n_acetylsulfanilyl_chloride is not mentioned or studied anywhere in the evidence. |
| PGx | Li_2011 | not_relevant | 0 | 0 | Paper studies NCOA6 alternative splicing isoforms and their subcellular localization/transcriptional coactivation; no mention of n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter. |
| popPK | Li_2019 | irrelevant | 0 | 0 | This paper studies evodiamine's effects on NLRP3 inflammasome activation and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| PGx | Li_2023 | not_relevant | 0 | 0 | Paper studies galectin-3/TLR4/NLRP3 inflammasome in NASH; no mention of n_acetylsulfanilyl_chloride or any pharmacogenomic effect on its PK/PD parameters. |
| popPK | Li_2025 | irrelevant | 0 | 0 | This paper is about electroacupuncture and depression via NLRP3/PINK1/Parkin pathways; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Lin_2015 | irrelevant | 0 | 0 | This paper is about a bacterial ADP-ribosyltransferase toxin (SpyA) and macrophage immune responses; it has nothing to do with n-acetylsulfanilyl chloride pharmacokinetics. |
| popPK | Lin_2021 | irrelevant | 0 | 0 | This is a surgical study on spinal decompression for ossification of the ligamentum flavum; it has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Liu_2000 | irrelevant | 0 | 0 | This paper is about ascorbic acid derivatives and anti-metastatic effects, not about n_acetylsulfanilyl_chloride pharmacokinetics. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | This paper is about Porphyromonas gingivalis and immune evasion mechanisms; n_acetylsulfanilyl_chloride is not mentioned at all. |
| PGx | Lu_2024 | not_relevant | 0 | 0 | The paper studies a traditional Chinese herbal formula (Fuling-Zexie) for hyperuricemia-induced nephropathy and has no mention of n_acetylsulfanilyl_chloride, gene variants, genotypes, or pharmacogenomic effects on PK/PD parameters. |
| popPK | Luengen_2022 | irrelevant | 0 | 0 | This paper is about tissue-engineered tracheal mucosa models using mesenchymal stromal cells and has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Lv_2025 | irrelevant | 0 | 0 | The paper studies ASC10/ASC10-A (NHC), a completely different antiviral drug; n_acetylsulfanilyl_chloride is not mentioned or studied anywhere in this work. |
| popPK | López-Hernández_2025 | irrelevant | 0 | 0 | This is a review on inflammasomes and Nrf2 in Alzheimer's disease with no pharmacokinetic data or mention of n_acetylsulfanilyl_chloride. |
| popPK | M_2025 | irrelevant | 0 | 0 | This paper is about caspase-8 in SARS-CoV-2 infection pathology and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Ma_2022 | irrelevant | 0 | 0 | This paper is about FLT4/VEGFR3 signaling in macrophages during bacterial infection and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| PGx | Mai_2022 | not_relevant | 0 | 0 | The paper concerns ceritinib in ALK-rearranged lung cancer and does not mention n_acetylsulfanilyl_chloride (sulfanilyl chloride/sulfachlorpyridazine) or any pharmacogenomic effect on its PK/PD parameters. |
| PGx | Malhotra_2024 | not_relevant | 0 | 0 | Paper is about polymeric nanoparticle design and NLRP3 inflammasome activation; no mention of n_acetylsulfanilyl_chloride, no gene variant/genotype, and no pharmacogenomic effect on any PK or PD parameter. |
| popPK | Man_2014 | irrelevant | 0 | 0 | This paper is about innate immune mechanisms (actin polymerization, inflammasomes) controlling Salmonella infection and has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Mansky_2013 | irrelevant | 0 | 0 | This paper studies mistletoe extract and gemcitabine in cancer patients; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Martin_1983 | irrelevant | 0 | 0 | This paper studies renal excretion of ascorbic acid in rats, not n-acetylsulfanilyl chloride; no PK parameters for the target drug are reported. |
| popPK | Maucler_2013 | irrelevant | 0 | 0 | This paper studies D-serine dynamics via microelectrode biosensors in rat brain; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | McAuley_2013 | irrelevant | 0 | 0 | This paper is about influenza A virus PB1-F2 protein and NLRP3 inflammasome activation; it has no connection to n_acetylsulfanilyl_chloride and contains no pharmacokinetic data. |
| popPK | McBride_2026 | irrelevant | 0 | 0 | This is an observational study on end-tidal control technology and anesthetic gas consumption; it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | McGovern_2026 | irrelevant | 0 | 0 | This paper studies cytokine/inflammasome responses in preterm and term neonates; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | McManus_2025 | irrelevant | 0 | 0 | This paper is about NLRP3 inflammasome and glutaminolysis in Alzheimer's disease; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| PGx | Mehmood_2020 | not_relevant | 0 | 0 | The paper studies grapefruit juice as a urate-lowering agent in hyperuricemic mice; it does not involve n_acetylsulfanilyl_chloride or any pharmacogenomic effect on its PK/PD parameters. |
| popPK | Miao_2009 | irrelevant | 0 | 0 | This is a review on NALP3 inflammasome polymorphisms and gout susceptibility with no pharmacokinetic data for n_acetylsulfanilyl_chloride. |
| PGx | Miao_2009 | not_relevant | 0 | 0 | This paper discusses NALP3 inflammasome polymorphisms and gout susceptibility; it does not mention n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter related to that drug. |
| popPK | Miao_2014 | irrelevant | 0 | 0 | This paper is about virus-specific antibody-secreting cell dynamics in influenza infection, with no relation to n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Mihailovic_2026 | irrelevant | 0 | 0 | This paper is about ribosome-associated quality control and UFMylation pathways at the ER, completely unrelated to n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Miller_2007 | irrelevant | 0 | 0 | This paper is about inflammasome-mediated IL-1beta production in S. aureus infection and has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Mitchell_2012 | irrelevant | 0 | 0 | This paper is about Streptococcus pneumoniae meningitis pathogenesis and IFN-γ signaling in mice; it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Moore_2024 | irrelevant | 0 | 0 | The study concerns salicylic acid and nicotine topical bioavailability via reverse iontophoresis; n_acetylsulfanilyl_chloride is not mentioned or studied anywhere in the paper. |
| popPK | Muroi_2015 | irrelevant | 0 | 0 | This paper studies ziram-induced degradation of pro-caspase-1 and NLRP3 in mouse macrophages; n_acetylsulfanilyl_chloride is not mentioned or studied, and no pharmacokinetic parameters are reported. |
| popPK | Müller_2021 | irrelevant | 0 | 0 | This paper is about Anaplasma phagocytophilum immune signaling in murine neutrophils and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Nakada_2026 | irrelevant | 0 | 0 | This paper concerns B cell depletion models for inebilizumab and rituximab in systemic sclerosis; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Nakamura_2020 | irrelevant | 0 | 0 | This paper is about tracheal tissue engineering using adipose stem cells and has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Nakayama_1995 | irrelevant | 0 | 0 | This paper is about hepatitis B virus genome changes and HBeAg clearance, completely unrelated to n_acetylsulfanilyl_chloride pharmacokinetics. |
| PGx | Nakayama_1995 | not_relevant | 0 | 0 | Paper studies hepatitis B virus genome variants and HBeAg clearance, with no mention of n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter related to it. |
| PGx | Namdjoyan_2017 | not_relevant | 0 | 0 | Paper is about plant biology (safflower zinc toxicity) and does not involve n_acetylsulfanilyl_chloride, pharmacogenomics, or any PK/PD parameter. |
| popPK | Nan_2025 | irrelevant | 0 | 0 | This paper is about NLRP3 inflammasome inhibitors (3-pyridazinesulfonyl derivatives) and has nothing to do with n_acetylsulfanilyl_chloride pharmacokinetics. |
| PGx | Nan_2025 | not_relevant | 0 | 0 | No pharmacogenomic data; the paper is a drug discovery/SAR study of NLRP3 inhibitors with no gene variant–PK/PD relationship for n-acetylsulfanilyl chloride. |
| popPK | Nelson_2020 | irrelevant | 0 | 0 | This paper is about measles virus immunology in rhesus macaques and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Ngo_2007 | irrelevant | 0 | 0 | This paper studies ADMA levels in aortic stenosis patients and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Ngo_2009 | irrelevant | 0 | 0 | This paper is about aortic sclerosis and endothelial dysfunction markers; it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| popPK | Nolan_1990 | irrelevant | 0 | 0 | This paper studies amiodarone and phenytoin interaction; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| PGx | Numminen_2027 | not_relevant | 0 | 0 | Paper is about HPV genotypes and cervical cancer screening; it has no connection to n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter of that drug. |
| popPK | Okada_2025 | irrelevant | 0 | 0 | This paper is about rocatinlimab (an anti-OX40 monoclonal antibody) for atopic dermatitis, not n_acetylsulfanilyl_chloride; the drug studied is entirely different. |
| popPK | Paesmans_2024 | irrelevant | 0 | 0 | This paper studies NLRP3 inflammasome and pyroptosis in tau pathology using mouse models; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Pan_1995 | irrelevant | 0 | 0 | This paper studies alanine transport in Caco-2 intestinal cells and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Pega_2013 | irrelevant | 0 | 0 | This paper is about foot-and-mouth disease virus immunology in cattle and has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Peluso_2026 | irrelevant | 0 | 0 | This paper is about combination immunotherapy for HIV (bNAbs, vaccines, latency reversal) and has nothing to do with n_acetylsulfanilyl_chloride or its pharmacokinetics. |
| popPK | Phan_2026 | irrelevant | 0 | 0 | This paper is about CMTM6-targeting small molecules (GIC-001/GIC-005) for cancer immunotherapy and has nothing to do with n-acetylsulfanilyl chloride or its pharmacokinetics. |
| PGx | Pinto_2026 | not_relevant | 0 | 0 | Paper studies HPV vaccination efficacy after LLETZ for CIN2 recurrence; no mention of n_acetylsulfanilyl_chloride or any pharmacogenomic effect on PK/PD parameters. |
| popPK | Qu_2022 | irrelevant | 0 | 0 | This paper is about photodynamic therapy for cervical HSIL using 5-aminolevulinic acid; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Quagliariello_2026 | irrelevant | 0 | 0 | This paper studies immune checkpoint inhibitor cardiotoxicity in a coculture model; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| PGx | Quan_2026 | not_relevant | 0 | 0 | Paper studies natural history of HPV infections and cervical cancer screening; no mention of n_acetylsulfanilyl_chloride or any pharmacogenomic effect on PK/PD parameters. |
| popPK | Rajanbabu_2015 | irrelevant | 0 | 0 | This paper is about genipin and NLRP3 inflammasome activation in macrophages; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Rajaram_2014 | irrelevant | 0 | 0 | The study concerns rifampicin/isoniazid/ascorbic acid pharmacokinetics in rabbits; n_acetylsulfanilyl_chloride is not studied at all. |
| popPK | Rajasinghe_2020 | irrelevant | 0 | 0 | This paper is about DHA and silica-induced macrophage cell death/efferocytosis in lupus; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Ranasinghe_2025 | irrelevant | 0 | 0 | This is a systematic review/meta-analysis on diabetic cardiomyopathy biomarkers in rodent models; it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| PGx | Rao_2025 | not_relevant | 0 | 0 | Paper is about HPV genotyping for cervical cancer risk triage and has no connection to n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter. |
| popPK | Regazzi_2023 | irrelevant | 0 | 0 | This is a review on antibiotic PK/PD in neonates covering gentamicin, vancomycin, etc.; n_acetylsulfanilyl_chloride is not mentioned or studied anywhere in the paper. |
| popPK | Rella_2026 | irrelevant | 0 | 0 | This is a phytochemistry/pharmacology review of Senna alexandrina with no pharmacokinetic data and no mention of n_acetylsulfanilyl_chloride. |
| popPK | Reynolds_2015 | irrelevant | 0 | 0 | This paper is about natural IgM production by plasma cells in bone marrow and has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Rjoob_2026 | irrelevant | 0 | 0 | This paper is about a multimodal knowledge graph for cardiovascular disease and drug repurposing; it contains no pharmacokinetic data or any mention of n_acetylsulfanilyl_chloride. |
| popPK | Robinson_2018 | irrelevant | 0 | 0 | This paper is about influenza/Staphylococcus aureus superinfection and inflammasome biology in mice; it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Rogers_2018 | irrelevant | 0 | 0 | This paper is about sacrocolpopexy for pelvic organ prolapse and has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Rogers_2020 | irrelevant | 0 | 0 | This paper is about adipose-derived mesenchymal stem cells for treating severe respiratory disease and has nothing to do with n-acetylsulfanilyl chloride pharmacokinetics. |
| PGx | Salazar-León_2019 | not_relevant | 0 | 0 | Paper studies Nlrp1b alleles in obesity-induced inflammation and glucose metabolism; no mention of n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter related to that drug. |
| popPK | Scaramuzza_2001 | irrelevant | 0 | 0 | This is an ophthalmology study comparing intraocular lenses for posterior capsule opacification; it has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Schiffman_2015 | irrelevant | 0 | 0 | This paper is about HPV typing for cervical cytology management and has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Schiffman_2016 | irrelevant | 0 | 0 | This paper is about cervical cancer screening using HPV typing and cytology; it has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Schmidt-Lauber_2015 | irrelevant | 0 | 0 | This paper studies gadolinium-based contrast agents and NLRP3 inflammasome activation; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Segovia_2012 | irrelevant | 0 | 0 | This paper is about RSV infection and inflammasome activation, with no pharmacokinetic study or mention of n_acetylsulfanilyl_chloride. |
| PGx | Sessler_2024 | not_relevant | 0 | 0 | Paper studies ITIH5 gene deletion and adipose tissue development in mice; no mention of n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter related to it. |
| popPK | Shil_2018 | irrelevant | 0 | 0 | This paper is about human parainfluenza virus type 3 and inflammasome activation, with no relation to n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Shinozuka_2023 | irrelevant | 0 | 0 | This paper is a meta-analysis of psychedelics (DMT, LSD, psilocybin) covering phenomenology, neuroimaging, and receptor pharmacology; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| PGx | Silva_2022 | not_relevant | 0 | 0 | Paper studies genetic polymorphisms in folate metabolism and cervical cytological abnormalities, with no mention of n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter of that drug. |
| popPK | Slamon_2000 | irrelevant | 0 | 0 | This paper is about antioxidant protection against antidepressant toxicity in cell cultures; n_acetylsulfanilyl_chloride is not mentioned at all. |
| popPK | Smidt_2026 | irrelevant | 0 | 0 | This paper studies VENT-02, an NLRP3 inflammasome inhibitor, which is a completely different drug from n-acetylsulfanilyl chloride; no PK data for the target compound are present. |
| popPK | Soh_2014 | irrelevant | 0 | 0 | The paper studies ASC-J9, an androgen receptor degradation enhancer, which is a completely different drug from n_acetylsulfanilyl_chloride. |
| PGx | Spassieva_2002 | not_relevant | 0 | 0 | Paper studies plant sphingolipid metabolism and AAL-toxin-induced cell death in tomato; it has no connection to n-acetylsulfanilyl chloride or any pharmacokinetic/pharmacodynamic parameter in a pharmacogenomic context. |
| popPK | Sposito_2023 | irrelevant | 0 | 0 | This paper studies hypertonic saline-induced inflammation in macrophages via the NLRP1 inflammasome; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Stevenson_2026 | irrelevant | 0 | 0 | This paper is about bitopic ABL1/EGFR kinase inhibitors (PonatiLink-2, OsimertiLink-2) for leukemia; n_acetylsulfanilyl_chloride is not mentioned and no pharmacokinetic parameters are reported. |
| PGx | Studerus_2021 | not_relevant | 0 | 0 | The paper studies MDMA (3,4-methylenedioxymethamphetamine), not n_acetylsulfanilyl_chloride (sulfanilamide-related compound); no pharmacogenomic effect on a PK/PD parameter of the target drug is reported. |
| PGx | Su_2014 | not_relevant | 0 | 0 | This paper studies HLA-DP/DQ polymorphisms associated with chronic hepatitis B virus infection outcomes, with no mention of n_acetylsulfanilyl_chloride or any drug PK/PD parameter. |
| popPK | Su_2024 | irrelevant | 0 | 0 | This paper studies paeoniflorin's antidepressant mechanism via NLRP3 inflammasome and autophagy; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Subbarao_2020 | irrelevant | 0 | 0 | This paper studies inflammasome activation in Mycobacterium tuberculosis infection of macrophages; n_acetylsulfanilyl_chloride is not mentioned and no pharmacokinetic parameters are reported. |
| PGx | Sun_2026 | not_relevant | 0 | 0 | The paper studies cinnamaldehyde for hyperuricemia-associated renal injury and does not mention n_acetylsulfanilyl_chloride or any pharmacogenomic (gene variant/genotype) effect on its PK or PD parameters. |
| PGx | Sun_2026_2 | not_relevant | 0 | 0 | The paper studies Vitexin in PCOS mice via NR4A1/NLRP3 signaling; n_acetylsulfanilyl_chloride (sulfanilamide-related compound) is not mentioned or studied, and no pharmacogenomic effect on PK/PD parameters of that drug is reported. |
| PGx | Surapureddi_2008 | not_relevant | 0 | 0 | This paper studies transcriptional regulation of CYP2C9 by nuclear receptors (CAR, HNF4alpha, NCOA6) and does not mention n_acetylsulfanilyl_chloride or any pharmacogenomic effect on a PK/PD parameter for that drug. |
| popPK | Sutherland_2026 | irrelevant | 0 | 0 | This paper studies EEG effects of psilocybin and midazolam co-administration; n_acetylsulfanilyl_chloride is not mentioned or studied anywhere in the paper. |
| popPK | Symonides_1999 | irrelevant | 0 | 0 | The paper is about renal artery stenosis correction and its effects on blood pressure, renal function, and left ventricular morphology; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Sánchez-Hernández_2020 | irrelevant | 0 | 0 | The study is about adalimumab pharmacokinetics in IBD patients; n_acetylsulfanilyl_chloride is not studied at all. |
| popPK | Tachikawa_2011 | irrelevant | 0 | 0 | This paper studies serine transport at the blood-retinal barrier and has nothing to do with n_acetylsulfanilyl_chloride. |
| popPK | Tancreda_2025 | irrelevant | 0 | 0 | This is a review of W. somnifera and Cordyceps species in Alzheimer's disease models; n_acetylsulfanilyl_chloride is not mentioned or studied anywhere in the paper. |
| popPK | Tang_2026 | irrelevant | 0 | 0 | This paper reports population PK of vixarelimab (KPL-716), a monoclonal antibody targeting OSMRβ; n_acetylsulfanilyl_chloride is not studied or mentioned anywhere in the paper. |
| PGx | Tikhonova_2013 | not_relevant | 0 | 0 | The paper studies hereditary catalepsy, brain morphology, and serotonin/stress responses in mouse strains; it does not mention n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter of that drug. |
| PGx | Tohno_2016 | not_relevant | 0 | 0 | Paper studies porcine NLRP3 polymorphism and IL-1β release; no mention of n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter related to it. |
| PGx | Tripathi_2012 | not_relevant | 0 | 0 | Paper studies arsenic tolerance in rice genotypes; no mention of n_acetylsulfanilyl_chloride or any pharmacogenomic effect on PK/PD parameters. |
| popPK | Tschen_2002 | irrelevant | 0 | 0 | This paper is about viral encephalomyelitis and antibody-secreting cells in mice; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Tschen_2006 | irrelevant | 0 | 0 | This paper is about CNS viral infection and antibody-secreting cells; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Tupik_2020 | irrelevant | 0 | 0 | This paper is about Brucella abortus immunology and inflammasome activation; n_acetylsulfanilyl_chloride is not mentioned or studied in any pharmacokinetic context. |
| popPK | Tyrkalska_2016 | irrelevant | 0 | 0 | This paper is about zebrafish neutrophils, inflammasomes, and Salmonella clearance; it has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| PGx | Töpf_2021 | not_relevant | 0 | 0 | Paper is about TRIP4 gene variants causing cerebellar hypoplasia and spinal muscular atrophy; no mention of n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter. |
| popPK | Ugolkov_2026 | irrelevant | 0 | 0 | This paper is a quantitative systems pharmacology model of B cell immune response in mice; it has no relation to n_acetylsulfanilyl_chloride whatsoever. |
| popPK | Wang_2009 | irrelevant | 0 | 0 | The paper studies pharmacokinetics of phenylpropanolamine, pseudoephedrine, and fenfluramine in rats; n_acetylsulfanilyl_chloride is not the subject drug and no PK parameters for it are reported. |
| PGx | Wang_2016 | not_relevant | 0 | 0 | Paper studies Siwu decoction for hyperuricemia; no mention of n_acetylsulfanilyl_chloride, no gene variant/genotype, and no pharmacogenomic effect on any PK/PD parameter. |
| PGx | Wang_2019 | not_relevant | 0 | 0 | Paper studies HPV genotype prevalence in cervical abnormalities; no mention of n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter related to it. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | This paper is about TREM2/β-catenin and NLRP3 inflammasome-mediated macrophage pyroptosis in bacterial infection; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Wang_2024_3 | irrelevant | 0 | 0 | This paper studies BRD4/NLRP3 inflammasome in Mtb-infected macrophages and has no pharmacokinetic parameters for n_acetylsulfanilyl_chloride. |
| popPK | Warren_2008 | irrelevant | 0 | 0 | This paper is about Listeria monocytogenes infection and Nod-like receptors/caspase 1 activation; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | Wei_2026 | irrelevant | 0 | 0 | This paper studies FFAR4 in colorectal cancer and has nothing to do with n-acetylsulfanilyl chloride or any pharmacokinetic parameters. |
| popPK | Wu_2018 | irrelevant | 0 | 0 | This paper is about a PET imaging tracer ([18F]FDGly-NH-Phe) and has nothing to do with n_acetylsulfanilyl_chloride; no pharmacokinetic parameters for the target drug are reported. |
| popPK | Xia_2019 | irrelevant | 0 | 0 | This paper is about macrophage autophagy and inflammasome activation, with no mention of n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Xiao_2015 | irrelevant | 0 | 0 | This paper is about HPV infection prevalence in gynecologic patients and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic study. |
| PGx | Xiao_2015 | not_relevant | 0 | 0 | Paper studies HPV infection prevalence and cervical lesions; no mention of n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter related to it. |
| popPK | Xu_2019 | irrelevant | 0 | 0 | This paper is about ventilator-induced lung injury and the Keap1/Nrf2/ARE signaling pathway; it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Yang_2017 | irrelevant | 0 | 0 | This paper studies DNA double-strand breaks in gingival fibroblasts exposed to dental resin metabolites; it has nothing to do with n_acetylsulfanilyl_chloride pharmacokinetics. |
| popPK | Yoo_2013 | irrelevant | 0 | 0 | This is a review on viral lung infection and immune responses; it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Zangiabadi_2022 | irrelevant | 0 | 0 | The paper concerns ASC (apoptosis-associated speck-like protein) oligomerization detection by Western blotting, not the drug n-acetylsulfanilyl chloride; "ASC" here refers to a protein, not the chemical compound. |
| PGx | Zekri_2011 | not_relevant | 0 | 0 | Paper is about serum biomarkers for HCV genotype 4-associated hepatocellular carcinoma diagnosis and has no connection to n_acetylsulfanilyl_chloride or any pharmacogenomic effect on PK/PD parameters. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | This paper reports population PK for brazikumab (an anti-IL-23 monoclonal antibody) in Crohn's disease; n_acetylsulfanilyl_chloride is not studied or mentioned anywhere in the paper. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | This paper studies NLRP3 inflammasome biomarkers in sepsis-associated acute kidney injury and has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Zhang_2026_2 | irrelevant | 0 | 0 | This paper is a meta-analysis of mouse-kidney metabolomics in AKI-to-CKD transition; it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Zhao_2021 | irrelevant | 0 | 0 | This paper studies Nr-CWS for cervical HSIL treatment; n_acetylsulfanilyl_chloride is not mentioned and no pharmacokinetic data are present. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | This paper is about Toxoplasma gondii and AIM2 inflammasome activation in mice; it has nothing to do with n_acetylsulfanilyl_chloride or pharmacokinetics. |
| popPK | Zhong_2020 | irrelevant | 0 | 0 | This paper is about NLRP3 inflammasome in bacterial infection/sepsis in mice; n_acetylsulfanilyl_chloride is not studied at all. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | This paper studies pseudorabies virus infection and inflammatory responses in mice; it has nothing to do with n_acetylsulfanilyl_chloride or any pharmacokinetic parameters. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | This is a narrative review of NLRP3 inflammasomes in neurodegenerative diseases with no pharmacokinetic data and no mention of n_acetylsulfanilyl_chloride. |
| PGx | de_2023 | not_relevant | 0 | 0 | This review discusses genetic/epigenetic regulation of innate immune response in gout and does not mention n_acetylsulfanilyl_chloride or any pharmacokinetic/pharmacodynamic parameter related to it. |
| popPK | van_2019 | irrelevant | 0 | 0 | This paper is about adipose-derived mesenchymal stromal cells and osteoarthritis; n_acetylsulfanilyl_chloride is not mentioned or studied at all. |
| popPK | von_1985 | irrelevant | 0 | 0 | The study concerns antipyrine and aminopyrine, not n_acetylsulfanilyl_chloride; no PK parameters for the target drug are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bn_acetylsulfanilyl_chloride%5D&amp;body=Drug%3A%20n_acetylsulfanilyl_chloride%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_n_acetylsulfanilyl_chloride%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
