<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Myelin basic protein&quot;}]"></div>

# Myelin basic protein

- **generic name:** Myelin basic protein
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16952](https://go.drugbank.com/drugs/DB16952) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Myelin_basic_protein">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| [11C]MeDAS | metabolite | 224.307 | C15H16N2 | PubChem | [50899470](https://pubchem.ncbi.nlm.nih.gov/compound/50899470) | van_2022 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q61 — no SI value to build from</sub> | [van_2022_none](drugs/drug_myelin_basic_protein/MyelinBasicProtein_van2022_none.md) | — | 1-compartment (no model) | 1 | van der Weijden CWJ et al., Quantitative assessment of myelin densi…, European journal of nuclear… (2022) | [10.1007/s00259-022-05770-4](https://doi.org/10.1007/s00259-022-05770-4) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q61 — no SI value to build from</sub> | [↳ v_b](drugs/drug_myelin_basic_protein/MyelinBasicProtein_van2022_v_b.md) | — | 1-compartment (no model) | 1 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ k_1_k_2](drugs/drug_myelin_basic_protein/MyelinBasicProtein_van2022_k_1_k_2.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ k_1_k_2_v_b](drugs/drug_myelin_basic_protein/MyelinBasicProtein_van2022_k_1_k_2_v_b.md) | — | 1-compartment (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Slungaard_1993_APC](drugs/drug_myelin_basic_protein/pd_Slungaard_1993_APC.md) | activated protein C ← MBP · direct Emax (saturable) effect | — | Slungaard A et al., Eosinophil cationic granule proteins im…, The Journal of clinical inv… (1993) | [10.1172/JCI116382](https://doi.org/10.1172/JCI116382) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 14:37 | 4:00 | 2/2/0 | 0/1/0 | 0/0/0 | 15,264/1,088 | einfracz / qwen3.8-27b | 73 | 54/19 | 73/0 | 0 |

## Coverage

- **PubMed hits:** 1152 matched, 317 returned
- **screened:** 70  ·  **relevant:** 0
- **records:** 4  ·  extracted 0  ·  needs review 2  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_17 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hanioka_2012.pdf` | Hanioka N et al., Hydrolysis of di-n-butyl phthalate, but…, Chemosphere (2012) | pd | 5 | [10.1016/j.chemosphere.2012.05.095](https://doi.org/10.1016/j.chemosphere.2012.05.095) | [22739543](https://www.ncbi.nlm.nih.gov/pubmed/22739543) | metadata signals extractable PD data (sigmoid) |
| `Bogoyevitch_1993.pdf` | Bogoyevitch MA et al., Endothelin-1, phorbol esters and phenyl…, FEBS letters (1993) | pd | 4 | [10.1016/0014-5793(93)81291-7](https://doi.org/10.1016/0014-5793(93)81291-7) | [8381095](https://www.ncbi.nlm.nih.gov/pubmed/8381095) | metadata signals extractable PD data (EC50) |
| `Ferry_2000.pdf` | Ferry S et al., Developmental and adult expression of r…, The European journal of neu… (2000) | pd | 4 | [10.1046/j.1460-9568.2000.00980.x](https://doi.org/10.1046/j.1460-9568.2000.00980.x) | [10762317](https://www.ncbi.nlm.nih.gov/pubmed/10762317) | metadata signals extractable PD data (EC50) |
| `Harder_1992.pdf` | Harder S et al., Concentration/effect relationship and e…, Journal of cardiovascular p… (1992) | pd | 4 |  | [1381762](https://www.ncbi.nlm.nih.gov/pubmed/1381762) | metadata signals extractable PD data (sigmoid) |
| `Holman_1994.pdf` | Holman TR et al., Identification of the DNA-binding site…, Biochemistry (1994) | pd | 4 | [10.1021/bi00181a024](https://doi.org/10.1021/bi00181a024) | [8161518](https://www.ncbi.nlm.nih.gov/pubmed/8161518) | metadata signals extractable PD data (EC50) |
| `Jang_2015.pdf` | Jang YE et al., A randomized controlled trial of the ef…, Journal of anesthesia (2015) | pd | 4 | [10.1007/s00540-014-1949-9](https://doi.org/10.1007/s00540-014-1949-9) | [25394762](https://www.ncbi.nlm.nih.gov/pubmed/25394762) | metadata signals extractable PD data (EC50) |
| `Kioussi_1991.pdf` | Kioussi C et al., Endopeptidase-24.11, a cell-surface pep…, Journal of neurochemistry (1991) | pd | 4 | [10.1111/j.1471-4159.1991.tb03770.x](https://doi.org/10.1111/j.1471-4159.1991.tb03770.x) | [2072094](https://www.ncbi.nlm.nih.gov/pubmed/2072094) | metadata signals extractable PD data (IC50) |
| `Larsson_2013.pdf` | Larsson EA et al., Fragment-based ligand design of novel p…, Journal of medicinal chemis… (2013) | pd | 4 | [10.1021/jm400211f](https://doi.org/10.1021/jm400211f) | [23672613](https://www.ncbi.nlm.nih.gov/pubmed/23672613) | metadata signals extractable PD data (IC50) |
| `Le_2014.pdf` | Le NC et al., Real-time, continuous detection of malt…, Biosensors & bioelectronics (2014) | pd | 4 | [10.1016/j.bios.2014.06.032](https://doi.org/10.1016/j.bios.2014.06.032) | [24999995](https://www.ncbi.nlm.nih.gov/pubmed/24999995) | metadata signals extractable PD data (EC50) |
| `MacGregor_2002.pdf` | MacGregor GG et al., Nucleotides and phospholipids compete f…, Proceedings of the National… (2002) | pd | 4 | [10.1073/pnas.042688899](https://doi.org/10.1073/pnas.042688899) | [11880626](https://www.ncbi.nlm.nih.gov/pubmed/11880626) | metadata signals extractable PD data (EC50) |
| `Morinelli_1994.pdf` | Morinelli TA et al., Thromboxane A2/prostaglandin H2-stimula…, The Journal of biological c… (1994) | pd | 4 |  | [8119906](https://www.ncbi.nlm.nih.gov/pubmed/8119906) | metadata signals extractable PD data (EC50) |
| `Song_2019.pdf` | Song Q et al., Physicochemical and functional properti…, International journal of bi… (2019) | pd | 4 | [10.1016/j.ijbiomac.2019.07.167](https://doi.org/10.1016/j.ijbiomac.2019.07.167) | [31356945](https://www.ncbi.nlm.nih.gov/pubmed/31356945) | metadata signals extractable PD data (EC50) |
| `Vu_2016.pdf` | Vu TT et al., Soluble Prokaryotic Expression and Puri…, Journal of molecular microb… (2016) | pd | 4 | [10.1159/000446962](https://doi.org/10.1159/000446962) | [27463335](https://www.ncbi.nlm.nih.gov/pubmed/27463335) | metadata signals extractable PD data (EC50) |
| `Vu_2024.pdf` | Vu TL et al., Enhanced prokaryotic expression, purifi…, Journal of biotechnology (2024) | pd | 4 | [10.1016/j.jbiotec.2024.03.010](https://doi.org/10.1016/j.jbiotec.2024.03.010) | [38552676](https://www.ncbi.nlm.nih.gov/pubmed/38552676) | metadata signals extractable PD data (EC50) |
| `Warrington_2010.pdf` | Warrington AE et al., Method of identifying natural antibodie…, Journal of clinical immunol… (2010) | pd | 4 | [10.1007/s10875-010-9406-5](https://doi.org/10.1007/s10875-010-9406-5) | [20387101](https://www.ncbi.nlm.nih.gov/pubmed/20387101) | metadata signals extractable PD data (EC50) |
| `Chen_2018.pdf` | Chen B et al., Effects of dibutyl phthalate and di(2-e…, Journal of pharmaceutical a… (2018) | pgx | 8 | [10.1016/j.jpba.2018.07.055](https://doi.org/10.1016/j.jpba.2018.07.055) | [30099291](https://www.ncbi.nlm.nih.gov/pubmed/30099291) | metadata signals extractable PGX data (CYP2C9*1, PK/PD-context) |
| `Naeem_2026.pdf` | Naeem U et al., CYP2C9-dependent variability in propofo…, Naunyn-Schmiedeberg's archi… (2026) | pgx | 8 | [10.1007/s00210-026-05883-9](https://doi.org/10.1007/s00210-026-05883-9) | [42704478](https://www.ncbi.nlm.nih.gov/pubmed/42704478) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |

<sub>queue written 2026-12-14 14:36 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aikio_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on TDP-43 proteinopathy and p38α signaling, not a pharmacokinetic study of myelin_basic_protein. |
| PGx | Al_2015 | not_relevant | 0 | 0 | The paper reports genomic alterations in lung cancer samples and does not discuss the pharmacokinetics or pharmacodynamics of myelin basic protein. |
| PGx | Almansour_2016 | not_relevant | 0 | 0 | The paper investigates ultrastructural liver damage caused by silver nanoparticles and does not involve myelin basic protein or pharmacogenomic effects on PK/PD parameters. |
| PGx | Altinoz_2016 | not_relevant | 1 | 2 | The paper investigates the role of hemoglobins and genetic linkage in multiple sclerosis pathogenesis, focusing on myelin damage, but does not report pharmacokinetic or pharmacodynamic effects of myelin_basic_protein (which is a structural protein, not a drug) in the context of a gene variant affecting drug metabolism or response. |
| popPK | An_2026 | irrelevant | 0 | 0 | The paper is a genomic and clinical study of hepatocellular carcinoma focusing on RB1 mutations and has no relation to the pharmacokinetics of myelin_basic_protein. |
| popPK | Andersen_2026 | irrelevant | 0 | 0 | The paper is a systematic review of biomarkers for myelin oligodendrocyte glycoprotein antibody-associated disease (MOGAD) and does not contain pharmacokinetic data for myelin basic protein. |
| popPK | Areán_2024 | irrelevant | 0 | 0 | The paper describes a psychotherapy trial for depression and contains no pharmacokinetic data for myelin_basic_protein. |
| popPK | Arina_2025 | irrelevant | 0 | 0 | The paper describes a CAR-T cell therapy platform for cancer immunotherapy and does not report pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Awan_1982 | irrelevant | 0 | 0 | The paper studies the hemodynamic effects of prenalterol in heart failure patients and does not involve myelin_basic_protein or its pharmacokinetics. |
| popPK | Azuma_2026 | irrelevant | 0 | 0 | The paper is about laser Doppler flowmetry monitoring of free tissue flaps and contains no pharmacokinetic data or parameters for myelin_basic_protein. |
| PGx | Barateiro_2016 | not_relevant | 0 | 0 | The paper studies a disease model (kernicterus) involving the Mbp gene and bilirubin toxicity, not the pharmacokinetics or pharmacodynamics of a specific drug where myelin basic protein is the analyte. |
| PGx | Barba_2014 | not_relevant | 0 | 0 | The paper discusses grapevine genetics and powdery mildew resistance, which is unrelated to the pharmacogenomics of myelin_basic_protein. |
| popPK | Baud_2004 | irrelevant | 0 | 0 | The paper describes in vitro cellular mechanisms of nitric oxide toxicity on oligodendrocytes and does not report pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Beeton_2003 | irrelevant | 0 | 0 | The paper investigates the pharmacology of a fluorescent Kv1.3 channel toxin (ShK-F6CA) for flow cytometry and does not report pharmacokinetic parameters for myelin basic protein. |
| popPK | Benitez_2018 | irrelevant | 0 | 0 | The study analyzes white matter tract integrity using Diffusional Kurtosis Imaging in humans and does not report pharmacokinetic parameters for myelin basic protein. |
| popPK | Berkowitz_2025 | irrelevant | 0 | 0 | The paper describes an ex vivo electrophysiology protocol for sciatic nerve recordings in mice and does not report pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Billiet_2018 | irrelevant | 0 | 0 | The paper investigates neuroimaging markers (DTI, myelin-water imaging) of brain white matter integrity and cognitive recovery, not the pharmacokinetics of the protein myelin_basic_protein. |
| popPK | Birk_2026 | irrelevant | 0 | 0 | The paper is a magnetic resonance imaging study characterizing brain tissue relaxometry in multiple sclerosis and does not report pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Bogoyevitch_1993 | irrelevant | 0 | 0 | The paper studies MAP kinase activity using myelin basic protein (MBP) as a substrate for in vitro kinase assays, not the pharmacokinetics of MBP as a drug. |
| popPK | Bratton_2004 | irrelevant | 0 | 0 | The paper investigates the binding interaction between the mineralocorticoid receptor and cardiac myosin binding protein, not the pharmacokinetics of myelin basic protein. |
| PGx | Broberg_2018 | not_relevant | 0 | 0 | The paper studies fungal genome-wide association with cold tolerance, not human pharmacogenomics or myelin basic protein PK/PD. |
| popPK | Börgel_2026 | irrelevant | 0 | 0 | The paper describes molecular interactions of circadian clock proteins (WDR5, PER1, PER2) and is unrelated to the pharmacokinetics of myelin_basic_protein. |
| popPK | Campagna_2025 | irrelevant | 0 | 0 | The paper describes a BACE1 inhibitor for Alzheimer's disease and does not involve myelin_basic_protein or its pharmacokinetics. |
| popPK | Cao_2024 | irrelevant | 0 | 0 | The study investigates the mechanism of Buyang Huanwu Decoction in rats and does not report pharmacokinetic parameters for myelin_basic_protein. |
| PGx | Cara_2002 | not_relevant | 0 | 0 | The paper discusses TPMT polymorphism affecting azathioprine metabolism in multiple sclerosis patients, but does not report pharmacokinetic or pharmacodynamic parameters for myelin basic protein. |
| popPK | Casella_2021 | irrelevant | 0 | 0 | The paper is an MRI study of myelin water fraction in Huntington's disease, not a pharmacokinetic study of myelin basic protein. |
| popPK | Cedervall_1995 | irrelevant | 0 | 0 | The paper describes methods for quantifying DNA double-strand breaks in Chinese hamster ovary cells and does not involve the pharmacokinetics of myelin_basic_protein. |
| popPK | Chan_2020 | irrelevant | 0 | 0 | This is a physics/MRI methods paper regarding myelin water imaging, not a pharmacokinetic study of myelin basic protein as a drug. |
| popPK | Chan_2023 | irrelevant | 0 | 0 | The study focuses on magnetic resonance imaging (MRI) relaxometry for myelin water fraction, not the pharmacokinetics of the myelin basic protein drug. |
| popPK | Chen_2006 | irrelevant | 0 | 0 | The paper studies bone marrow lipid-water ratios in females and is unrelated to the pharmacokinetics of myelin basic protein. |
| popPK | Chen_2013 | irrelevant | 0 | 0 | The study is an MRI imaging analysis of post-mortem brains in MS patients, focusing on magnetization transfer ratios and histology, and does not report any pharmacokinetic parameters for myelin basic protein. |
| PGx | Chen_2018 | not_relevant | 0 | 0 | The paper investigates CYP enzyme inhibition, not the pharmacokinetics or pharmacodynamics of myelin_basic_protein (which is a protein, not a drug). |
| popPK | Chen_2020 | irrelevant | 0 | 0 | The paper describes the development of NDM-1 inhibitors and reports IC50/Ki values, not pharmacokinetic parameters for myelin_basic_protein. |
| PGx | Chen_2020_2 | not_relevant | 0 | 0 | The paper studies genetic resistance to the insecticide indoxacarb in moths, not a pharmacogenomic effect on the PK/PD of the drug myelin_basic_protein. |
| PGx | Chen_2023 | not_relevant | 0 | 0 | The paper analyzes CYP1A2 expression in the context of diabetic neuropathy and myelin sheath degeneration, not a pharmacogenomic effect on the PK/PD of the drug myelin_basic_protein. |
| PGx | Chen_2026 | not_relevant | 0 | 0 | The paper describes the effect of APOE genotypes on Alzheimer's pathology and myelin abundance, not the PK or PD of the drug myelin_basic_protein. |
| popPK | Clarke_2021 | irrelevant | 0 | 0 | The paper is an MRI study on myelin pathology in multiple sclerosis, not a pharmacokinetic study of myelin basic protein as a drug. |
| popPK | Cogo_2012 | irrelevant | 0 | 0 | The paper reports in vitro trypanocidal activity of a guaianolide, not the pharmacokinetics of myelin_basic_protein. |
| popPK | Credille_2016 | irrelevant | 0 | 0 | The paper describes the development of influenza PA endonuclease inhibitors (small molecules) and does not involve the pharmacokinetics of myelin_basic_protein. |
| popPK | Cui_2021 | irrelevant | 0 | 0 | The paper describes a magnetic resonance imaging (MRI) technique for measuring myelin water content in brain tissue, not a pharmacokinetic study of the protein Myelin Basic Protein (MBP) as a drug candidate. |
| popPK | Dacres_2013 | irrelevant | 0 | 0 | The paper describes a biochemical biosensor for maltose binding protein (MBP), not a pharmacokinetic study of the drug myelin basic protein. |
| PGx | Darbelli_2017 | not_relevant | 0 | 0 | The paper discusses the QKI gene and its role in myelination and splicing of MBP in a genetic mouse model, but it does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Davalos_2022 | irrelevant | 0 | 0 | The study investigates associations between phthalate metabolites and oxidative stress biomarkers, and does not report pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Dawson_1993 | irrelevant | 0 | 0 | The paper describes the regulation of phospholipase D activity in cell lines and uses myelin basic protein only as a marker for oligodendroglial cell identity, not as a subject of pharmacokinetic analysis. |
| popPK | De_2025 | irrelevant | 0 | 0 | The paper is a clinical study on pediatric MOGAD brain volume trajectories and does not report pharmacokinetic parameters for myelin basic protein. |
| popPK | Dean_2015 | irrelevant | 0 | 0 | The paper describes MRI imaging of myelin water fraction in developing brains, not the pharmacokinetics of the drug myelin basic protein. |
| popPK | Dejen_2026 | irrelevant | 0 | 0 | The paper is a review of mRNA therapeutic platforms and does not report any pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Deng_2001 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of lead toxicity on oligodendrocyte differentiation and does not report pharmacokinetic parameters for myelin basic protein. |
| popPK | Deng_2025 | irrelevant | 0 | 0 | The paper is a computational chemistry study on drug discovery using LLMs (Assay2Mol) and does not report pharmacokinetic parameters for myelin basic protein. |
| PGx | Dermentzaki_2019 | not_relevant | 0 | 0 | The paper studies neurodegeneration (ALS) and necroptosis pathways, not the pharmacokinetics or pharmacodynamics of the protein myelin_basic_protein. |
| popPK | Devane_1994 | irrelevant | 0 | 0 | The paper studies the enzymatic synthesis of anandamide (a cannabinoid ligand) in bovine brain tissue and is unrelated to the pharmacokinetics of myelin basic protein. |
| popPK | Do_2017 | irrelevant | 0 | 0 | The paper describes the expression and purification of Tumor Necrosis Factor-Related Apoptosis-Inducing Ligand (TRAIL) and its effect on HeLa cells, containing no pharmacokinetic data or information regarding myelin_basic_protein. |
| popPK | Do_2017_2 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of granulocyte colony-stimulating factor (GCSF) and its derivatives, not myelin_basic_protein. |
| popPK | Dong_2002 | irrelevant | 0 | 0 | The paper describes in vitro binding assays of ATP to Kir1.1 channels and does not involve myelin basic protein or any pharmacokinetic parameters. |
| popPK | Dong_2021 | irrelevant | 0 | 0 | This paper describes a magnetic resonance imaging technique for visualizing myelin water fraction in brain tissue, not a pharmacokinetic study of the drug myelin basic protein. |
| popPK | Dortch_2013 | irrelevant | 0 | 0 | The study investigates water exchange kinetics in myelinated tissue using MRI spectroscopy, not the pharmacokinetics (disposition/elimination) of the drug myelin basic protein. |
| popPK | Drapé_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study of vascular malformations in mice and does not contain pharmacokinetic data for myelin_basic_protein. |
| popPK | El_2026 | irrelevant | 0 | 0 | The paper is a neuroimaging and pathophysiology study on intracranial hypertension, where myelin basic protein (MBP) is only mentioned as a histological marker for myelination, not as a subject drug for pharmacokinetic analysis. |
| popPK | Eleuteri_2017 | irrelevant | 0 | 0 | The paper is a screening study for remyelinating drugs (edaravone, lovastatin, etc.) and does not report pharmacokinetic parameters for myelin basic protein. |
| popPK | Erten-Lyons_2013 | irrelevant | 0 | 0 | The paper is a neuropathological study correlating white matter hyperintensity accumulation with vascular pathology and Alzheimer's disease markers, containing no pharmacokinetic data for myelin basic protein. |
| popPK | Etxeberria_2024 | irrelevant | 0 | 0 | The paper studies TREM2 agonist antibodies in mouse models of neurodegeneration and does not report pharmacokinetic parameters for myelin basic protein. |
| popPK | Euling_2013 | irrelevant | 0 | 0 | The paper focuses on toxicogenomic risk assessment for dibutyl phthalate, not the pharmacokinetics of myelin_basic_protein. |
| PGx | Euling_2013 | not_relevant | 0 | 0 | The paper discusses toxicogenomics of dibutyl phthalate, not the pharmacogenomics of myelin basic protein. |
| PGx | Evans_2014 | not_relevant | 0 | 0 | The paper focuses on genetic diversity in a grass species and contains no information on pharmacogenomics or pharmacokinetics. |
| PGx | Fairchild_1993 | not_relevant | 0 | 0 | The paper studies immunological epitope binding and MHC interactions, not the pharmacokinetics or pharmacodynamics of myelin basic protein as a drug. |
| popPK | Faria_2014 | irrelevant | 0 | 0 | The study investigates PET tracers ([11C]MeDAS, [11C]CIC, [11C]PIB) for imaging myelin content, not the pharmacokinetic disposition parameters of the drug myelin_basic_protein itself. |
| PGx | Felkel_2023 | not_relevant | 0 | 0 | The paper analyzes the genome of the plant genus Beta and does not involve the drug myelin_basic_protein or any human pharmacogenomic data. |
| popPK | Ferry_2000 | irrelevant | 0 | 0 | The paper investigates calcium-sensing receptor expression using myelin basic protein as a marker, rather than studying the pharmacokinetics of myelin basic protein. |
| popPK | Fong_2025 | irrelevant | 0 | 0 | The paper describes in silico docking and molecular dynamics simulations for montelukast binding to Cav3.1 channels, and does not contain any pharmacokinetic data for myelin_basic_protein. |
| PGx | Freedman_2016 | not_relevant | 0 | 0 | The paper discusses genetic selection in dogs involving the MBP gene but does not report any pharmacogenomic effects on the pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Gahlot_2020 | irrelevant | 0 | 0 | The paper studies copper binding peptides fused to Maltose Binding Protein (MBP) in E. coli, which is unrelated to the pharmacokinetics of the drug Myelin Basic Protein. |
| PGx | Galaviz-Hernández_2020 | not_relevant | 0 | 0 | The study investigates the association between CYP3A5 genotype and hypertension (blood pressure), not the pharmacokinetic or pharmacodynamic parameters of myelin_basic_protein. |
| popPK | Gao_2000 | irrelevant | 0 | 0 | Myelin basic protein is used as an in-vitro enzymatic substrate for protein kinase activity, not as a pharmacokinetic subject drug. |
| popPK | Gao_2026 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (sedation efficacy) of remimazolam and dexmedetomidine, not the pharmacokinetics of myelin_basic_protein. |
| PGx | Garred_1992 | not_relevant | 0 | 0 | The paper concerns Mannan-binding protein (MBP), not Myelin basic protein. |
| PGx | Garred_1993 | not_relevant | 0 | 0 | The paper studies Mannan-binding protein (MBP) in the context of otitis media, not the drug myelin basic protein. |
| PGx | Garred_1995 | not_relevant | 0 | 0 | The paper discusses mannan-binding protein (MBP) and immune function, which is unrelated to myelin basic protein or its pharmacokinetics/pharmacodynamics. |
| PGx | Gencic_1989 | not_relevant | 0 | 0 | The paper describes a genetic mutation in proteolipid protein associated with a neurologic disease, not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of myelin basic protein. |
| popPK | Gerstner_2009 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of 17beta-estradiol on white matter injury using myelin basic protein (MBP) as a histological marker of myelination, not as the subject drug for pharmacokinetic analysis. |
| popPK | Giannini_2021 | irrelevant | 0 | 0 | The paper is a neuropathological study of frontotemporal lobar degeneration in humans and does not report pharmacokinetic parameters for myelin basic protein. |
| popPK | Gierach_2012 | irrelevant | 0 | 0 | The paper describes a bacterial biosensor assay for thyroid receptor ligands and contains no data regarding myelin_basic_protein. |
| PGx | Gieselmann_2003 | not_relevant | 0 | 0 | The paper discusses genetic causes of a disease (metachromatic leukodystrophy) and the effects of a gene therapy on tissue levels, but does not report a pharmacogenomic effect on the PK/PD of a drug (Myelin Basic Protein is a protein, not the subject of a pharmacogenomic drug study here). |
| PGx | Giorgio_2019 | not_relevant | 0 | 0 | The paper discusses a therapeutic strategy (ASP-siRNA) for a genetic disorder (ADLD) involving LMNB1, not the pharmacokinetics or pharmacodynamics of the drug myelin_basic_protein. |
| popPK | Gong_2024 | irrelevant | 0 | 0 | The study analyzes MRI myelin water fraction as a biomarker for cognitive processing speed, not the pharmacokinetics of the protein myelin_basic_protein. |
| PGx | Gonzalez_2013 | not_relevant | 0 | 0 | The paper reports a genetic mutation (DDHD2) causing a disease (HSP), not a pharmacogenomic effect on the PK/PD of the drug myelin basic protein. |
| popPK | González-Rodríguez_2026 | irrelevant | 0 | 0 | The paper is a study on nerve regeneration using mesenchymal stromal cell secretome in rats and does not report pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Goodman_2020 | irrelevant | 0 | 0 | The paper is an MRI study of psychogenic nonepileptic seizures and traumatic brain injury, containing no pharmacokinetic data for myelin_basic_protein. |
| PGx | Guimaraes_2014 | not_relevant | 0 | 0 | The paper focuses on maize aluminum tolerance genetics and does not involve the pharmacokinetics or pharmacodynamics of myelin basic protein. |
| PGx | Gusso_2023 | not_relevant | 0 | 0 | The paper is a review of vitamins and autism spectrum disorder, not a pharmacogenomic study of myelin basic protein. |
| PGx | Gutierrez-Kuri_2026 | not_relevant | 0 | 0 | The study examines the biological effects of Plcg2 deficiency on brain myelin and immune tolerance; it does not involve myelin_basic_protein as a drug and does not report pharmacokinetic or pharmacodynamic parameters for it. |
| popPK | Hadi_2025 | irrelevant | 0 | 0 | The study investigates neuroprotection in Parkinson's disease using rosiglitazone and tramadol in rats, with no mention of myelin_basic_protein or its pharmacokinetics. |
| popPK | Hanioka_2012 | irrelevant | 0 | 0 | The paper discusses the in-vitro hydrolysis of phthalates (DBP, BBzP, DEHP), which are not myelin basic protein (MBP), and does not provide pharmacokinetic parameters for MBP. |
| popPK | Harder_1992 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of verapamil in hypertensive patients, not the pharmacokinetics of myelin basic protein. |
| PGx | Henriquez-Henriquez_2020 | not_relevant | 0 | 0 | The paper investigates genetic associations with ADHD risk and myelin gene expression, not the pharmacokinetics or pharmacodynamics of myelin basic protein (which is a protein, not a drug) or any other therapeutic agent. |
| popPK | Hirao-Suzuki_2021 | irrelevant | 0 | 0 | The study is a mechanistic in vitro investigation of an environmental chemical (MBP, a metabolite of Bisphenol A) on breast cancer cells, not a pharmacokinetic study of the drug Myelin Basic Protein. |
| popPK | Hirao-Suzuki_2023 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of an environmental chemical (bisphenol A metabolite) in cancer cells, not a pharmacokinetic study of the drug myelin basic protein. |
| PGx | Hitchcock-OHare_1976 | not_relevant | 0 | 0 | The paper concerns pulmonary surfactant and myelin structures in lung homogenates, not the pharmacokinetics or pharmacodynamics of the drug Myelin Basic Protein, and contains no pharmacogenomic data. |
| PGx | Hofmann_2023 | not_relevant | 0 | 0 | The paper investigates iron metabolism and haptoglobin genotypes in multiple sclerosis but does not report pharmacokinetic or pharmacodynamic parameters of myelin basic protein. |
| popPK | Holman_1994 | irrelevant | 0 | 0 | The paper describes in vitro molecular biology experiments on bacterial protein DNA binding, not the pharmacokinetics of myelin_basic_protein. |
| popPK | Honegger_1977 | irrelevant | 0 | 0 | The paper investigates the neurobiological effects of myelin basic protein on neuronal activity, not its pharmacokinetic disposition. |
| popPK | Howell_2004 | irrelevant | 0 | 0 | The paper investigates the in vitro enzymatic kinetics (ATP hydrolysis, $K_m$, $V_{max}$) of CFTR domains and mentions MBP only as a bacterial fusion protein tag, not as a subject for pharmacokinetic analysis. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics and effects of the compound A36 (a calpain-2 inhibitor), not the drug myelin_basic_protein. |
| popPK | Hua_2026 | irrelevant | 0 | 0 | The paper studies endocrine-disrupting chemicals (BPA, phthalates) in humans and does not involve the pharmacokinetics of myelin_basic_protein. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | The paper is an MRI imaging study of multiple sclerosis lesions and does not report pharmacokinetic parameters for myelin_basic_protein. |
| PGx | Huang_2026 | not_relevant | 0 | 0 | The paper reports genetic variants associated with hypospadias in humans and is unrelated to the pharmacokinetics or pharmacodynamics of myelin_basic_protein. |
| PGx | Huré_2024 | not_relevant | 0 | 0 | The paper focuses on the pharmacological effects of leucovorin and dyclonine on myelin repair and oligodendrocyte biology; it does not report how myelin basic protein (MBP) itself acts as a drug subject to pharmacogenomic modulation of PK/PD parameters. |
| popPK | Ibrahim_2026 | irrelevant | 0 | 0 | The paper is a spatial multi-omic study of melanoma focusing on immune evasion and NF1/EGFR mechanisms, containing no pharmacokinetic data or parameters for myelin_basic_protein. |
| PGx | Iijima_2012 | not_relevant | 0 | 0 | The paper discusses IVIg therapy for CIDP and mentions a genetic association with responsiveness, but it does not report pharmacogenomic effects on the PK/PD of myelin_basic_protein. |
| popPK | Inoue_1993 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on insulin signaling in adipocytes where myelin basic protein is only mentioned as a substrate for phosphorylation, not as a drug subject to pharmacokinetic analysis. |
| PGx | Jackson_2024 | not_relevant | 0 | 0 | The paper is a review of APOE's role in Alzheimer's disease pathophysiology, not a study on the pharmacokinetics or pharmacodynamics of myelin_basic_protein. |
| popPK | Jakimovski_2022 | irrelevant | 0 | 0 | The paper is a review of pediatric multiple sclerosis diagnosis and treatment, not a pharmacokinetic study of myelin basic protein. |
| popPK | Jalaleddini_2024 | irrelevant | 0 | 0 | The paper reports biomarker concentrations and disease progression correlations in multiple sclerosis, not pharmacokinetic disposition parameters for myelin basic protein. |
| PGx | Jang_2004 | not_relevant | 0 | 0 | The paper describes the differentiation of stem cells into neural lineages and mentions the expression of myelin basic protein as a marker, but it does not report pharmacokinetic or pharmacodynamic effects of myelin basic protein or any pharmacogenomic interactions. |
| popPK | Jang_2015 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (EC50) of propofol with dexmedetomidine, not the pharmacokinetics of myelin_basic_protein. |
| PGx | Jasińska_2006 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions (simvastatin and nifedipine) on hemodynamics in rabbits, not the pharmacogenomics of myelin_basic_protein. |
| popPK | Jaslove_1992 | irrelevant | 0 | 0 | The paper is a computational neuroscience study on dendritic spine integrative properties and has no pharmacokinetic data for myelin basic protein. |
| PGx | Jellinger_2010 | not_relevant | 0 | 0 | The paper discusses the pathogenesis of multiple system atrophy and the role of myelin basic protein in neurodegeneration, not the pharmacokinetics or pharmacodynamics of myelin basic protein as a therapeutic agent. |
| popPK | Jesudason_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for a SHIP1 inhibitor (compound 32), not for the drug myelin_basic_protein. |
| PGx | Ji_2013 | not_relevant | 0 | 0 | The paper describes a small molecule inhibitor for HLA-DR2b in MS and does not report pharmacogenomic effects on the PK or PD parameters of myelin_basic_protein. |
| PGx | Ji_2016 | not_relevant | 0 | 0 | The paper describes methods for studying SIRT2 in myelin but does not report pharmacokinetic or pharmacodynamic parameters or any pharmacogenomic effects for myelin_basic_protein. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The paper describes the structure and inhibition of fucosyltransferase 8 (FUT8), not the pharmacokinetics of myelin basic protein. |
| popPK | Jolesz_1994 | irrelevant | 0 | 0 | The paper discusses MRI physics and white matter edema compartments, not the pharmacokinetics of myelin_basic_protein. |
| popPK | Judge_1997 | irrelevant | 0 | 0 | The study investigates immunological effects of potassium channel blockers on T cells in an EAE model, not the pharmacokinetics of myelin basic protein. |
| PGx | Kaneko_2011 | not_relevant | 0 | 0 | The paper discusses genetic mutations associated with Osteogenesis Imperfecta and Hyperuricemia, and does not investigate pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of myelin_basic_protein. |
| PGx | Kaneko_2024 | not_relevant | 0 | 0 | The paper describes microbial endosymbiosis in termites and is unrelated to pharmacogenomics or myelin basic protein pharmacokinetics/pharmacodynamics. |
| popPK | Kanhai_2016 | irrelevant | 0 | 0 | The study models the pharmacokinetics/turnover of galactosylceramide (beta-GalC), a myelin component, rather than the drug myelin basic protein. |
| popPK | Kanhai_2022 | irrelevant | 1 | 1 | The study models the pharmacokinetics of myelin breakdown products (beta-GalC and NO-Sulf) rather than the drug myelin_basic_protein. |
| popPK | Karakuzu_2024 | irrelevant | 0 | 0 | The paper is a review on MRI reproducibility and contains no pharmacokinetic data for myelin_basic_protein. |
| PGx | Karsai_2019 | not_relevant | 0 | 0 | The paper describes a genetic variant in DEGS1 causing a sphingolipid metabolism disorder and neurological symptoms, not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of myelin basic protein as a drug. |
| popPK | Katayama_2020 | irrelevant | 0 | 0 | The paper reports pharmacodynamics (cell differentiation, disease severity) of spiroindoline compounds, not pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Katsarogiannis_2026 | irrelevant | 0 | 0 | The paper is an MRI imaging study monitoring myelin content in multiple sclerosis patients, not a pharmacokinetic study of the drug myelin basic protein. |
| PGx | Kemp_2026 | not_relevant | 0 | 0 | The paper is a review of the lipidomic pathophysiology of adrenoleukodystrophy and does not report pharmacogenomic effects on the PK/PD of myelin_basic_protein. |
| popPK | Kioussi_1991 | irrelevant | 0 | 0 | The paper investigates the expression of endopeptidase-24.11 in pig nerves and does not report any pharmacokinetic parameters for myelin basic protein. |
| popPK | Kolind_2022 | irrelevant | 0 | 0 | The paper reports myelin water fraction (MWF) MRI imaging data in multiple sclerosis patients, not pharmacokinetic parameters (clearance, volume, etc.) for the drug myelin_basic_protein. |
| popPK | Kramer_2020 | irrelevant | 0 | 0 | The paper describes an in vitro nerve-on-a-chip model for chemotherapy-induced neuropathy and does not report pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Kulikova_2016 | irrelevant | 0 | 0 | The paper is an MRI imaging study focused on myelin water fraction quantification, not a pharmacokinetic study of myelin_basic_protein. |
| PGx | Lane_2015 | not_relevant | 0 | 0 | The paper discusses cholinesterase inhibitors (donepezil and rivastigmine) and their pharmacodynamics regarding acetylcholine and amyloid-beta, but it does not mention myelin_basic_protein or provide pharmacokinetic data. |
| popPK | Lariosa-Willingham_2016 | irrelevant | 0 | 0 | The paper describes an in vitro assay for myelination using myelin basic protein (MBP) as a cell marker for oligodendrocytes, not as the subject drug for pharmacokinetic analysis. |
| popPK | Lariosa-Willingham_2016_2 | irrelevant | 0 | 0 | This is an in-vitro high-throughput screening study for oligodendrocyte differentiation, not a pharmacokinetic study of myelin basic protein. |
| popPK | Larsson_2013 | irrelevant | 0 | 0 | The paper describes the design of tankyrase inhibitors for cancer and myelin-degrading diseases, not the pharmacokinetics of myelin basic protein. |
| popPK | Le_2014 | irrelevant | 0 | 0 | The paper discusses a biosensor for maltose detection and does not involve myelin basic protein or pharmacokinetic modeling. |
| popPK | Le_2026 | irrelevant | 0 | 0 | The paper is a review of diffusion MRI in the brain and does not report any pharmacokinetic parameters for myelin basic protein. |
| PGx | Lee_2017 | not_relevant | 0 | 0 | The paper reports on a genetic therapy (siRNA) for a disease, not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of the drug myelin_basic_protein. |
| popPK | Lee_2021 | irrelevant | 0 | 0 | The paper describes the recombinant expression and purification of human stem-cell factor (hSCF) using a Myelin Basic Protein (MBP) tag, not the pharmacokinetics of myelin basic protein as a drug. |
| popPK | Lefeuvre_2020 | irrelevant | 0 | 0 | The paper is a histopathological and MRI study of multiple sclerosis lesions in marmosets and does not contain any pharmacokinetic data for myelin_basic_protein. |
| popPK | Leles_2026 | irrelevant | 0 | 0 | The study is a clinical trial assessing patient-reported outcomes in a neurological disease, containing no pharmacokinetic data for myelin basic protein. |
| popPK | Lemire_1992 | irrelevant | 0 | 0 | The study investigates the immunological effects of 1,25-dihydroxyvitamin D3 on T cells in a mouse model of EAE, where myelin basic protein is used as an immunogen, not as the subject drug for pharmacokinetic analysis. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper describes the design and biological evaluation of metallo-β-lactamase inhibitors, not the pharmacokinetics of myelin basic protein. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper is a neuroimaging study regarding socioeconomic status and white matter microstructure, not a pharmacokinetic study of myelin basic protein. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for intravenous/subcutaneous immunoglobulin (IVIG/fSCIG), not myelin basic protein. |
| popPK | Liao_2023 | irrelevant | 0 | 0 | This paper describes an MRI imaging technique for measuring myelin water fraction in brain tissue, which is unrelated to the pharmacokinetics of myelin basic protein as a drug. |
| popPK | Ling_2025 | irrelevant | 0 | 0 | The paper studies the immunotherapeutic agent CAN-3110 in glioblastoma and does not report pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics (EC50) of remifentanil, not the pharmacokinetics of myelin_basic_protein. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The paper studies piperine as a DHODH inhibitor in an EAE mouse model and does not report pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper is an immunology study on autoimmune alopecia in mice using MOG and pertussis toxin, containing no pharmacokinetic data for myelin basic protein. |
| popPK | Liu_2024_2 | irrelevant | 0 | 0 | The paper is a systematic review on endocrine disrupting chemicals and pregnancy outcomes, where "MBP" likely refers to a chemical compound (e.g., methylbenzophenone or similar) rather than the protein myelin basic protein, and no pharmacokinetic parameters are reported. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The study is an epidemiological investigation of maternal-fetal transfer of environmental xenobiotics where "MBP" refers to a specific pollutant (likely 3-tert-butyl-4-hydroxybenzoate or similar), not the drug myelin basic protein, and reports no pharmacokinetic parameters like clearance or volume. |
| popPK | Llufriu_2014 | irrelevant | 0 | 0 | This is a clinical biomarker study for multiple sclerosis disease progression, not a pharmacokinetic study of the drug myelin_basic_protein. |
| popPK | Ludwig_2026 | irrelevant | 0 | 0 | The paper is a neuroanatomical and transcriptomic study of the dorsal vagal complex regarding amylin analogues, not a pharmacokinetic study of myelin_basic_protein. |
| popPK | MacGregor_2002 | irrelevant | 0 | 0 | The paper discusses the binding kinetics of ATP and phospholipids to potassium channels (Kir6.x/Kir1.1) in an in vitro setting, which is a mechanistic study unrelated to the pharmacokinetics of myelin_basic_protein. |
| popPK | Mahajan_2025 | irrelevant | 0 | 0 | The paper is a pathological and MRI study of multiple sclerosis involving myelin content, not a pharmacokinetic study of the drug myelin basic protein. |
| PGx | Mahmood_2015 | not_relevant | 0 | 0 | The paper is a clinical case report of Metachromatic Leukodystrophy and does not report pharmacogenomic effects on the PK or PD of myelin_basic_protein. |
| popPK | Martínez-García_2018 | irrelevant | 0 | 0 | The paper investigates the mechanism of action of bacteriocin AS-48 against Trypanosoma brucei in vitro and does not report any pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Massimo_2021 | irrelevant | 0 | 0 | The paper investigates genetic risk factors and clinical progression in frontotemporal degeneration, not the pharmacokinetics of myelin basic protein. |
| PGx | Massonnet_2018 | not_relevant | 0 | 0 | The paper concerns the fungal pathogen *Phaeoacremonium minimum* and plant disease, containing no information regarding the drug myelin basic protein or human pharmacogenomics. |
| popPK | Matsugi_2025 | irrelevant | 0 | 0 | The study investigates the effects of galvanic vestibular stimulation on blood pressure and postural sway, containing no pharmacokinetic data for myelin_basic_protein. |
| PGx | McCallum_2019 | not_relevant | 0 | 0 | The paper concerns genetic regulation of Vitamin C content in kiwifruit, not pharmacogenomics of myelin_basic_protein. |
| popPK | McKenna_2026 | irrelevant | 0 | 0 | The study is an MRI imaging analysis of brain microstructure in cancer survivors and does not report any pharmacokinetic parameters for myelin basic protein. |
| popPK | Melbourne_2013 | irrelevant | 0 | 0 | The paper describes MRI imaging techniques for measuring myelin content in the brain, not pharmacokinetic parameters for the drug myelin_basic_protein. |
| popPK | Memon_2019 | irrelevant | 0 | 0 | The paper is a clinical electrophysiology study of CIDP neuropathy and does not report any pharmacokinetic parameters for myelin basic protein. |
| popPK | Moccia_2020 | irrelevant | 0 | 0 | The paper is an MRI-pathology correlation study on multiple sclerosis and does not report any pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Modrego-Alarcón_2021 | irrelevant | 0 | 0 | The paper studies mindfulness interventions for stress reduction in students and contains no pharmacokinetic data for myelin basic protein. |
| popPK | Mollink_2017 | irrelevant | 0 | 0 | This is a neuroscience imaging study comparing diffusion MRI and histology in post-mortem brains; it does not report pharmacokinetic parameters for myelin basic protein. |
| popPK | Mondal_2024 | irrelevant | 0 | 0 | The paper is a review on phthalate toxicity and antioxidants, containing no pharmacokinetic data for myelin_basic_protein. |
| popPK | Montero-Marin_2020 | irrelevant | 0 | 0 | The paper is a study on a mindfulness-based programme for stress reduction in workers and contains no pharmacokinetic data for myelin_basic_protein. |
| popPK | Morinelli_1994 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on signal transduction where myelin basic protein is used as a substrate for kinase assays, not as a drug with pharmacokinetic parameters. |
| PGx | Naeem_2026 | not_relevant | 0 | 0 | The paper examines propofol, not myelin_basic_protein. |
| popPK | Nakamura_1996 | irrelevant | 0 | 0 | Myelin basic protein is used as a substrate for kinase assays, not as the subject drug for pharmacokinetic analysis. |
| PGx | Nakamura_2018 | not_relevant | 0 | 0 | The paper investigates acquired resistance mechanisms (mutations like T790M/C797S) to the drug afatinib, not pharmacogenomic effects on parameters of the protein Myelin Basic Protein. |
| popPK | Nakaya_2026 | irrelevant | 0 | 0 | The paper focuses on MRI biomarkers (myelin volume fraction, MWF, ihMTR) for multiple sclerosis, not the pharmacokinetics of myelin basic protein. |
| popPK | Nam_2015 | irrelevant | 0 | 0 | The paper describes MRI signal modeling for myelin water fraction estimation, which is a diagnostic imaging technique, not the pharmacokinetics of myelin basic protein. |
| PGx | Navarro_2024 | not_relevant | 0 | 0 | The paper investigates the genetic influence on myelin phagocytosis in disease models, not the PK/PD of myelin_basic_protein as a therapeutic drug. |
| popPK | Nazarova_2024 | irrelevant | 0 | 0 | This is a neuroimaging study of intracortical myelin levels associated with depression risk, not a pharmacokinetic study of the drug myelin basic protein. |
| popPK | Nedjati-Gilani_2017 | irrelevant | 0 | 0 | The paper is an MRI microstructure imaging study regarding water residence time in brain white matter, not a pharmacokinetic study of the drug myelin_basic_protein. |
| popPK | Nguyen-Thanh_2026 | irrelevant | 0 | 0 | The paper is a molecular biology study on the periplasmic expression and characterization of a nanobody and alpha-synuclein in E. coli, containing no pharmacokinetic data for myelin basic protein. |
| popPK | Nguyen_2021 | irrelevant | 0 | 0 | The paper describes the expression and purification of human GM-CSF in E. coli and does not contain any pharmacokinetic data for myelin_basic_protein. |
| PGx | Nobuta_2019 | not_relevant | 0 | 0 | The paper discusses the pathophysiology and treatment of Pelizaeus-Merzbacher disease using an iron chelator, but it does not report the pharmacokinetic or pharmacodynamic parameters of the protein myelin_basic_protein. |
| PGx | Nouraei_2022 | not_relevant | 0 | 0 | The paper discusses drought tolerance genes in wheat and has no connection to pharmacogenomics or myelin basic protein. |
| PGx | Nugent_2020 | not_relevant | 0 | 0 | The paper focuses on the biological role of TREM2 in cholesterol metabolism and microglial function, and does not investigate the pharmacokinetics or pharmacodynamics of the myelin basic protein. |
| popPK | ODwyer_2011 | irrelevant | 0 | 0 | The paper investigates white matter degeneration in Alzheimer's disease using diffusion tensor imaging, not the pharmacokinetics of myelin_basic_protein. |
| PGx | Ogaki_2018 | not_relevant | 0 | 0 | The paper investigates genetic associations with Multiple System Atrophy (a disease) and alpha-synuclein uptake, not the pharmacokinetics or pharmacodynamics of the drug myelin_basic_protein. |
| PGx | Ogden_2004 | not_relevant | 0 | 0 | The paper discusses candidate genes for bipolar disorder and mentions myelin-related pathways in the context of pathophysiology, but it does not report pharmacogenomic effects on PK or PD parameters of myelin basic protein. |
| popPK | Oh_2025 | irrelevant | 0 | 0 | The paper reports pharmacodynamic modeling of blood pressure for remimazolam, not the pharmacokinetics of myelin_basic_protein. |
| PGx | Operto_2018 | not_relevant | 0 | 0 | The paper investigates the effect of APOE genotype on white matter microstructure (diffusion parameters), not on the pharmacokinetics or pharmacodynamics of the drug myelin_basic_protein. |
| popPK | Orgel_2019 | irrelevant | 0 | 0 | The paper is a biophysical study on mechanical loading of myelin structure using X-ray diffraction, not a pharmacokinetic study of myelin basic protein. |
| popPK | Pande_2023 | irrelevant | 0 | 0 | The paper is a review of buprenorphine pharmacokinetics and does not report any quantitative disposition parameters for myelin_basic_protein. |
| popPK | Pandya_2020 | irrelevant | 0 | 0 | The paper studies MRI myelin water fraction changes in multiple sclerosis lesions, not the pharmacokinetics of myelin basic protein. |
| popPK | Panghal_2024 | irrelevant | 0 | 0 | This is a review paper on nanotechnology for multiple sclerosis; Myelin Basic Protein (MBP) is mentioned only as a disease antigen/autoantigen, not as a drug subject to pharmacokinetic analysis, and no PK parameters are reported. |
| popPK | Park_2012 | irrelevant | 0 | 0 | The paper describes a microfluidic co-culture platform for studying myelinogenesis and axon-glia interactions, not the pharmacokinetics of myelin_basic_protein. |
| PGx | Pastor-Soler_1994 | not_relevant | 0 | 0 | The paper reports a genetic mutation associated with a disease (Metachromatic leukodystrophy) and its mechanism, but does not report a pharmacogenomic effect on the PK or PD of a specific drug. |
| popPK | Paz_2026 | irrelevant | 0 | 0 | The paper studies the neuroprotective effects of viridicatin, not the pharmacokinetics of myelin_basic_protein. |
| popPK | Phan_2026 | irrelevant | 0 | 0 | The paper studies the pharmacology of GIC-001 (a CMTM6 inhibitor) in cancer models and does not report pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Pooley_2022 | irrelevant | 0 | 0 | The paper describes an epidemiological model for COVID-19 transmission in humans, not the pharmacokinetics of myelin_basic_protein. |
| popPK | Preziosa_2019 | irrelevant | 0 | 0 | The paper is a post-mortem histopathology and MRI study on multiple sclerosis, not a pharmacokinetic study of myelin_basic_protein. |
| PGx | Probst_1980 | not_relevant | 0 | 0 | The paper describes the pathology of adrenomyeloneuropathy and does not investigate pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of myelin basic protein. |
| PGx | Pu_2020 | not_relevant | 0 | 0 | The paper studies the gene EXTL2 and its role in neuroinflammation and demyelination, not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of the protein myelin basic protein. |
| popPK | Raj_2014 | irrelevant | 0 | 0 | The paper is about MRI T2 relaxometry for myelin water fraction mapping and does not report pharmacokinetic parameters for myelin basic protein as a drug. |
| PGx | Rivera_2022 | not_relevant | 0 | 0 | The paper describes drug repurposing for myelin repair, not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of the protein myelin_basic_protein as a drug. |
| popPK | Russo_2024 | irrelevant | 0 | 0 | The paper investigates the structural stability of maltose-binding protein (MBP) conjugates, not the pharmacokinetics of myelin basic protein. |
| popPK | Sachs_1998 | irrelevant | 0 | 0 | The paper is a mathematical modeling study of DNA double-strand break clustering in radiation biology, not a pharmacokinetic study of myelin_basic_protein. |
| popPK | Safa_1983 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and ultrastructural analysis of doxorubicin on rat mammary tumor cells, not a pharmacokinetic study of myelin_basic_protein. |
| popPK | Schluesener_1997 | irrelevant | 0 | 0 | The paper describes an autoimmune disease model (EAE/GANS) using myelin basic protein as an antigen, not a pharmacokinetic study. |
| PGx | Schneider_2019 | not_relevant | 0 | 0 | The paper reports on evolutionary selection in salmonids and has nothing to do with pharmacogenomics or myelin basic protein pharmacokinetics/pharmacodynamics. |
| popPK | Scinicariello_2016 | irrelevant | 0 | 0 | The paper investigates the association between urinary phthalate metabolites and telomere length, not the pharmacokinetics of myelin_basic_protein. |
| popPK | Scott-Fordsmand_2000 | irrelevant | 0 | 0 | The paper is a review of biomarkers in earthworms and does not report pharmacokinetic parameters for myelin basic protein. |
| popPK | Serkland_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ocrelizumab, not myelin basic protein. |
| popPK | Serres_2009 | irrelevant | 0 | 0 | The paper is a mechanistic study on multiple sclerosis lesion reactivation in rats using MRI and immunohistochemistry, containing no pharmacokinetic data for myelin basic protein. |
| PGx | Shan_2023 | not_relevant | 0 | 0 | The paper reports bisphenol-induced neurotoxicity in zebrafish and mentions myelin basic protein (mbp) gene expression as a marker of neural function, but does not report pharmacogenomic effects on the PK or PD parameters of the protein myelin_basic_protein. |
| popPK | Shen_2009 | irrelevant | 0 | 0 | The paper investigates the in vitro endocrine activity of phthalates, not the pharmacokinetics of myelin_basic_protein. |
| popPK | Sitruk-Ware_2018 | irrelevant | 0 | 0 | The paper is a review of progesterone and its effects on myelin repair, not a pharmacokinetic study of myelin_basic_protein. |
| popPK | Slungaard_1993 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on the interaction between eosinophil major basic protein (MBP) and thrombomodulin, not a pharmacokinetic study of myelin basic protein. |
| PGx | Smirnova_2023 | not_relevant | 0 | 0 | The paper describes protein-protein interactions of myelin basic protein (MBP) and does not report pharmacogenomic effects on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Song_2019 | irrelevant | 0 | 0 | The paper describes a polysaccharide from mung bean (MBP-1), which is unrelated to the drug Myelin Basic Protein (MBP), and contains no pharmacokinetic data. |
| popPK | Souness_1995 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of a PDE IV inhibitor on eosinophils and mentions major basic protein release, but contains no pharmacokinetic parameters for myelin basic protein. |
| popPK | Srinivasan_1994 | irrelevant | 0 | 0 | Myelin basic protein is used only as a substrate for enzymatic assays (MAPK activity) in an in-vitro mechanism study, not as a drug with pharmacokinetic parameters. |
| popPK | Stellingwerff_2024 | irrelevant | 0 | 0 | The paper is a magnetic resonance imaging (MRI) study on brain white matter microstructure in leukodystrophy patients, containing no pharmacokinetic data for myelin_basic_protein. |
| popPK | Stellingwerff_2025 | irrelevant | 0 | 0 | The paper is a clinical MRI study on leukodystrophies (VWM and MLD) and does not contain any pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Stevens_2026 | irrelevant | 0 | 0 | The paper focuses on standardization of urinary phthalate biomarkers (specifically MBP, mono-n-butyl phthalate) in pregnancy and does not involve the pharmacokinetics of the drug myelin basic protein. |
| PGx | Stoffels_2013 | not_relevant | 0 | 0 | The paper focuses on fibronectin in tissue regeneration and does not report pharmacogenomic effects on the PK or PD of myelin basic protein. |
| popPK | Storelli_2026 | irrelevant | 0 | 0 | This is a neuroimaging study of multiple sclerosis patients analyzing MRI ratios, not a pharmacokinetic study of the drug myelin_basic_protein. |
| PGx | Szuchet_1984 | not_relevant | 0 | 0 | The paper describes the isolation and characterization of oligodendrocyte cell lines and mentions myelin basic protein presence, but it does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of myelin basic protein. |
| popPK | Takeuchi_1990 | irrelevant | 0 | 0 | The study is an in-vitro receptor binding assay measuring IC50 values for serotonin displacement, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Tandon_2025 | irrelevant | 0 | 0 | The paper is a clinical trial regarding a perinatal mental health intervention (Mothers and Babies) and contains no pharmacokinetic data for myelin basic protein. |
| popPK | Tao_2025 | irrelevant | 0 | 0 | The study investigates the association between environmental pollutant metabolites (PAHs/PAEs) and estradiol levels in pregnant women, and does not involve the drug myelin_basic_protein. |
| popPK | Tarnaud_2018 | irrelevant | 0 | 0 | The paper is a theoretical study on neuronal excitability and myelin impedance, not a pharmacokinetic study of myelin basic protein. |
| PGx | Tassone_2012 | not_relevant | 0 | 0 | The paper discusses FXTAS pathology and myelin basic protein sequestration in inclusions, not pharmacokinetics or pharmacodynamics of myelin basic protein as a drug. |
| PGx | Teh_2019 | not_relevant | 0 | 0 | The paper discusses stilbenoids in grapevine and myelin_basic_protein is not mentioned or studied. |
| popPK | Thapaliya_2018 | irrelevant | 0 | 0 | The paper is an MRI study of brain microstructure and myelin tissue properties, not a pharmacokinetic study of the drug myelin basic protein. |
| popPK | Thapaliya_2020 | irrelevant | 0 | 0 | The paper discusses MRI signal compartment modeling for myelin tissue properties, not the pharmacokinetics of myelin basic protein. |
| popPK | Thøgersen_2027 | irrelevant | 0 | 0 | The paper describes a diffusion MRI method for imaging axonal signal fraction and does not report any pharmacokinetic parameters for myelin_basic_protein. |
| popPK | Tian_2004 | irrelevant | 0 | 0 | The study investigates the hemodynamic effects of icariin on rat erectile function and does not involve myelin_basic_protein or its pharmacokinetics. |
| popPK | Tiger_2000 | irrelevant | 0 | 0 | The study investigates the enzymatic activity of fatty acid amide hydrolase (FAAH) in rat brain subcellular fractions, not the pharmacokinetics of myelin basic protein. |
| popPK | Tingting_2026 | irrelevant | 0 | 0 | The study measures myelin basic protein (MBP) as a biomarker for neuroinflammation/cognitive decline, not as a pharmacokinetic subject drug, and contains no PK parameters. |
| popPK | Tiss_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the PET tracer [18F]3F4AP in multiple sclerosis patients, not the pharmacokinetics of myelin basic protein (MBP), which is the target protein of the tracer, not the drug subject. |
| popPK | To_2023 | irrelevant | 0 | 0 | The study is a neuroimaging and histology investigation of myelin integrity in mice following concussion, not a pharmacokinetic study of the protein myelin_basic_protein. |
| popPK | Toubasi_2024 | irrelevant | 0 | 0 | The paper is a neuroimaging study on multiple sclerosis lesion localization and microstructure, not a pharmacokinetic study of myelin basic protein. |
| PGx | Trujillo-Montenegro_2021 | not_relevant | 0 | 0 | The paper reports a genome assembly of a sugarcane hybrid and is unrelated to pharmacogenomics or myelin basic protein. |
| popPK | Uhl_2025 | irrelevant | 0 | 0 | The paper describes an MRI imaging method (NEXI) for brain microstructure and does not contain pharmacokinetic parameters for the protein myelin_basic_protein. |
| PGx | Urbaneja_2020 | not_relevant | 0 | 0 | The paper analyzes risk factors for Multiple Sclerosis susceptibility and does not report pharmacokinetic or pharmacodynamic effects of myelin basic protein or any drug. |
| PGx | Usuku_1992 | not_relevant | 0 | 0 | The paper discusses T-cell receptor polymorphisms and their role in the immune response to myelin basic protein (an autoantigen), not the pharmacogenomic effects of gene variants on the PK/PD parameters of a drug. |
| popPK | Uzunköprü_2026 | irrelevant | 0 | 0 | The study is a clinical observation on pregnancy outcomes in NMOSD and MOGAD, containing no pharmacokinetic data for myelin_basic_protein. |
| popPK | Vennekamp_2004 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics and mechanism of a Kv1.3 blocker (Psora-4) and does not report pharmacokinetic parameters for myelin_basic_protein. |
| PGx | Verdura_2021 | not_relevant | 0 | 0 | The paper describes a genetic syndrome causing leukodystrophy, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Vu_2016 | irrelevant | 0 | 0 | The paper describes the expression and purification of interferon alpha-2b in E. coli and does not involve the drug myelin basic protein or any pharmacokinetic modeling. |
| popPK | Vu_2024 | irrelevant | 0 | 0 | The paper studies keratinocyte growth factor (KGF), not myelin_basic_protein, and contains no PK parameters. |
| popPK | Wan_2026 | irrelevant | 0 | 0 | The paper investigates magnetic susceptibility alterations (iron and myelin content) in stroke patients using MRI, not the pharmacokinetics of myelin basic protein. |
| popPK | Wang_2001 | irrelevant | 0 | 0 | The study focuses on morphine and naloxone pharmacodynamics in rats and vascular cells, not myelin_basic_protein pharmacokinetics. |
| popPK | Wang_2013 | irrelevant | 0 | 0 | The study is an MRI method validation in rats for traumatic brain injury and does not report pharmacokinetic parameters for myelin basic protein. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper describes an MRI imaging study of brain lesions and does not report any pharmacokinetic parameters for myelin_basic_protein. |
| PGx | Wang_2022 | not_relevant | 0 | 0 | The paper reports a genetic mutation causing a metabolic deficiency (ADSL) and neurological symptoms, but does not report pharmacokinetic or pharmacodynamic parameters for the drug myelin_basic_protein. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The study is an MRI imaging analysis of multiple sclerosis lesions and does not contain any pharmacokinetic data for myelin_basic_protein. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is a neurodevelopmental transcriptomic and proteomic atlas study in pigs, not a pharmacokinetic study, and does not report disposition parameters for myelin basic protein. |
| popPK | Warrington_2010 | irrelevant | 0 | 0 | The study focuses on the mechanism of action and efficacy of antibodies for remyelination, not the pharmacokinetic parameters (CL, V, etc.) of myelin_basic_protein itself. |
| PGx | Weisbrod_2024 | not_relevant | 0 | 0 | The paper describes an immunopeptidomics pipeline for T-cell epitope mapping and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of myelin basic protein. |
| popPK | Wenger_2026 | irrelevant | 0 | 0 | The study focuses on MRI-based myelin quantification in Multiple Sclerosis, not pharmacokinetic parameters of the drug myelin_basic_protein. |
| popPK | Wesołowski_2026 | irrelevant | 0 | 0 | The paper is a review of Acanthamoeba keratitis and does not report pharmacokinetic parameters for myelin_basic_protein. |
| PGx | Wesseling_2017 | not_relevant | 0 | 0 | The paper investigates the proteomic effects of rapamycin in Tsc1+/- mice, not the pharmacokinetics or pharmacodynamics of myelin basic protein. |
| popPK | Whitaker_2020 | irrelevant | 0 | 0 | The paper discusses MRI techniques for estimating myelin water fraction, not the pharmacokinetics of myelin basic protein. |
| popPK | Winston_2020 | irrelevant | 0 | 0 | The paper is an MRI neuroimaging study on temporal lobe epilepsy and contains no pharmacokinetic data for myelin_basic_protein. |
| popPK | Woo_2007 | irrelevant | 0 | 0 | The paper describes a mathematical model for the electrical simulation of myelinated axons (neurophysiology), not the pharmacokinetic disposition of the drug myelin_basic_protein. |
| PGx | Wraith_1992 | not_relevant | 0 | 0 | The paper focuses on the mechanism of T cell cross-reactivity and autoimmunity (EAE), not on the pharmacokinetics or pharmacodynamics of myelin_basic_protein as a drug. |
| popPK | Wu_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of captopril, not myelin_basic_protein. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper focuses on the identification and antitumor activity of an anti-Siglec-15 antibody, and myelin_basic_protein is not the subject of any pharmacokinetic analysis. |
| popPK | Wumener_2022 | irrelevant | 0 | 0 | The study focuses on FDG-PET imaging for lung cancer lymph node diagnosis and does not involve myelin_basic_protein pharmacokinetics. |
| PGx | Xi_2023 | not_relevant | 0 | 0 | The paper reports the engineering of a protein variant (heparan sulfate N-sulfotransferase) for industrial biomanufacturing, not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of myelin_basic_protein. |
| PGx | Xu_2014 | not_relevant | 0 | 0 | The paper analyzes the genome of a fish parasite (Spironucleus salmonicida) and contains no information regarding pharmacogenomics or the pharmacokinetics/pharmacodynamics of myelin_basic_protein. |
| popPK | Xu_2018 | irrelevant | 0 | 0 | The paper is a biophysical MRI modeling study focused on white matter susceptibility signals and geometry, not a pharmacokinetic study of myelin_basic_protein. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper investigates the mechanistic role of Tuina on myelin regeneration in rats, measuring Myelin Basic Protein (MBP) expression as a biological marker, not performing a pharmacokinetic study of MBP as a drug. |
| popPK | Yan_2023 | irrelevant | 0 | 0 | The paper discusses metallo-β-lactamase (MBL) inhibitors and uses "MBP" as an abbreviation for "metal binding pharmacophore," not the drug myelin basic protein. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the small molecule drug CN045 (a remyelination therapy), not the protein myelin_basic_protein. |
| popPK | Yao_2018 | irrelevant | 0 | 0 | The paper is an MRI imaging study of Multiple Sclerosis lesions (measuring susceptibility and myelin water fraction) and does not report pharmacokinetic parameters for the protein myelin_basic_protein. |
| popPK | Yoneyama_1992 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (vasodepressor mechanisms) of an adenosine receptor agonist in dogs, not the pharmacokinetics of myelin_basic_protein. |
| popPK | Yoshino_1984 | irrelevant | 0 | 0 | The paper describes the mitogenic activity of myelin fractions on cultured Schwann cells in vitro and contains no pharmacokinetic parameters. |
| popPK | Yska_2025 | irrelevant | 0 | 0 | The study investigates MRI imaging markers for myelin in adrenoleukodystrophy and does not report pharmacokinetic parameters for the drug myelin_basic_protein. |
| PGx | Yu_2026 | not_relevant | 0 | 0 | The paper studies lipid metabolism in microglia in a genetic knockout model and mentions myelin components (GalCer), but it does not report pharmacokinetic or pharmacodynamic effects of a drug (specifically myelin_basic_protein as a therapeutic agent) on a patient population based on genotype. |
| PGx | Zarzuelo-Romero_2021 | not_relevant | 0 | 0 | The paper discusses genetic variants affecting the clinical response to glatiramer acetate, not the pharmacokinetics or pharmacodynamics of myelin basic protein. |
| PGx | Zervou_2025 | not_relevant | 0 | 0 | The paper describes a disease mechanism (Hypophosphatasia) and general pain treatments (e.g., nortriptyline, gabapentin), but does not report pharmacokinetic or pharmacodynamic parameters for the specific drug myelin_basic_protein. |
| popPK | Zhang_2008 | irrelevant | 0 | 0 | The study focuses on the toxicological effects of phthalates on Sertoli cell tight junctions in an in vitro model and does not involve the drug myelin_basic_protein or any pharmacokinetic modeling. |
| popPK | Zhang_2013 | irrelevant | 0 | 0 | This is an MRI and histopathology study of multiple sclerosis brains, not a pharmacokinetic study of myelin basic protein. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is a neuroimaging and immunohistochemistry study on glioma patients, not a pharmacokinetic study, and myelin basic protein is mentioned only as a tissue marker for injury, not as a drug subject to PK analysis. |
| popPK | Zhang_2026_2 | irrelevant | 0 | 0 | The paper is a study on enzyme engineering and fermentation for biosynthesizing natural products (cichoriin/aesculin) in E. coli and does not involve myelin_basic_protein or pharmacokinetic parameters. |
| popPK | Zhao_2025 | irrelevant | 0 | 0 | The paper describes a phage display-based immunoassay for testosterone detection and does not contain any pharmacokinetic data for myelin_basic_protein. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | The paper is a neuroimaging study analyzing brain tissue water compartments (myelin water fraction, CSF fraction) using MRI, not a pharmacokinetic study of myelin basic protein. |
| popPK | Zhou_2024 | irrelevant | 0 | 0 | The paper describes a method for estimating aortic blood pressure waveforms and does not involve the drug myelin_basic_protein or its pharmacokinetics. |
| popPK | Zhu_2004 | irrelevant | 0 | 0 | The paper describes the expression and functional characterization of a fatty acid synthase gene in Cryptosporidium parvum and does not involve myelin_basic_protein or pharmacokinetic parameters. |
| popPK | Zhu_2020 | irrelevant | 0 | 0 | The paper is a simulation study on cellular response to proton irradiation and does not involve the drug myelin_basic_protein or any pharmacokinetic parameters. |
| PGx | deMello_1994 | not_relevant | 0 | 0 | The paper discusses a genetic cause of congenital alveolar proteinosis involving surfactant protein B, not the pharmacokinetics or pharmacodynamics of myelin basic protein. |
| popPK | de_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dexmedetomidine in dogs, not for myelin_basic_protein. |
| popPK | de_2024_2 | irrelevant | 0 | 0 | The paper studies the antiviral activity of aminoadamantane derivatives against SARS-CoV-2 and does not report pharmacokinetic parameters for myelin_basic_protein. |
| PGx | van_2000 | not_relevant | 0 | 0 | The paper studies genetic susceptibility to an autoimmune disease (Guillain-Barré syndrome), not the pharmacokinetic or pharmacodynamic effects of a drug. |
| popPK | van_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the PET tracer [11C]MeDAS for myelin imaging, not the disposition of the protein myelin_basic_protein as a drug. |
| popPK | Świerczek_2024 | irrelevant | 0 | 0 | The paper is a review of pharmacometrics in autoimmune diseases and does not report any pharmacokinetic parameters for the specific drug myelin_basic_protein. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmyelin_basic_protein%5D&amp;body=Drug%3A%20myelin_basic_protein%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_myelin_basic_protein%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 15:40 UTC</sub>
