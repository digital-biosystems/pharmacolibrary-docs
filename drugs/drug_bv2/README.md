<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;BV2&quot;}]"></div>

# BV2

- **generic name:** BV2
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02574](https://go.drugbank.com/drugs/DB02574) · **PubChem:** [CID 131704208](https://pubchem.ncbi.nlm.nih.gov/compound/131704208)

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
| 2026-12-14 22:47 | 21:22 | 0/0/0 | 0/0/0 | 0/0/0 | 807,108/27,885 | einfracz / qwen3.8-27b | 13 | 1/12 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 948 matched, 195 returned
- **screened:** 12  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lee_2017.pdf` | Lee SR et al., Constituents from Scutellaria barbata I…, Chemistry & biodiversity (2017) | pd | 4 | [10.1002/cbdv.201700231](https://doi.org/10.1002/cbdv.201700231) | [28805952](https://www.ncbi.nlm.nih.gov/pubmed/28805952) | metadata signals extractable PD data (IC50) |
| `Liao_2019.pdf` | Liao HB et al., Sesquiterpenoid Compounds from Curcuma…, Chemistry & biodiversity (2019) | pd | 4 | [10.1002/cbdv.201900123](https://doi.org/10.1002/cbdv.201900123) | [30933425](https://www.ncbi.nlm.nih.gov/pubmed/30933425) | metadata signals extractable PD data (IC50) |
| `Messeha_2017.pdf` | Messeha SS et al., The attenuating effects of plumbagin on…, Journal of neuroimmunology (2017) | pd | 4 | [10.1016/j.jneuroim.2017.09.007](https://doi.org/10.1016/j.jneuroim.2017.09.007) | [28950995](https://www.ncbi.nlm.nih.gov/pubmed/28950995) | metadata signals extractable PD data (IC50) |
| `Tian_2018.pdf` | Tian SH et al., Sesquiterpenoids from Artemisia vestita, Phytochemistry (2018) | pd | 4 | [10.1016/j.phytochem.2018.01.004](https://doi.org/10.1016/j.phytochem.2018.01.004) | [29353156](https://www.ncbi.nlm.nih.gov/pubmed/29353156) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 22:45 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Amaradhi_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of TG8-260, not bv2 (which is a microglial cell line used here for in vitro assays). |
| popPK | An_2017 | irrelevant | 0 | 0 | The study investigates the effect of orexin on amyloid-beta clearance in BV2 microglial cells, which is a mechanistic in-vitro study unrelated to the pharmacokinetics of the drug bv2. |
| popPK | Anamea_2026 | irrelevant | 0 | 0 | The study focuses on Piezo1 activators (Jedi1/Jedi2) and their brain-targeted conjugates, not the drug bv2 (which is likely a typo for a specific drug or refers to the BV2 cell line, but no PK parameters for a drug named 'bv2' are reported). |
| popPK | Aripaka_2020 | irrelevant | 0 | 0 | The paper studies BV2 microglial cells (a cell line) for anti-inflammatory effects, not the pharmacokinetics of a drug named bv2. |
| popPK | Bae_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for MIT-001, not bv2. |
| popPK | Bahrami_2026 | irrelevant | 0 | 0 | The paper is a molecular dynamics simulation study of the LAT1 transporter and does not report pharmacokinetic parameters for the drug bv2. |
| popPK | Bellizzi_2016 | irrelevant | 0 | 0 | The paper is a neuroimmunology study on experimental autoimmune encephalomyelitis in mice and does not report pharmacokinetic parameters for the drug bv2. |
| popPK | Bernardo_2021 | irrelevant | 0 | 0 | The paper is an in-vitro study on plant extracts and BV-2 microglia cells, not a pharmacokinetic study of the drug bv2. |
| popPK | Bian_2024 | irrelevant | 0 | 0 | The paper focuses on the synthesis and in vitro biological evaluation of novel Alzheimer's disease compounds, not the pharmacokinetics of the drug bv2. |
| popPK | Bisht_2022 | irrelevant | 0 | 0 | The paper is a review of the medicinal plant liquorice (Glycyrrhiza glabra) and its pharmacological effects, containing no pharmacokinetic data for the drug bv2. |
| popPK | Cai_2021 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of propofol's effect on microglial phagocytosis in BV2 cells, not a pharmacokinetic study of the drug bv2. |
| popPK | Cao_2023 | irrelevant | 0 | 0 | The paper describes a fluorescent imaging probe for glioma surgery in animal models and does not report pharmacokinetic parameters for the drug bv2. |
| popPK | Chang_2022 | irrelevant | 0 | 0 | The paper describes the isolation of fungal compounds and their antiviral/anti-inflammatory activity in BV-2 cells, which is a cell line, not a pharmacokinetic study of a drug named bv2. |
| popPK | Chen_2019 | irrelevant | 0 | 0 | The paper studies the BV2 microglia cell line in the context of Alzheimer's disease and Aβ clearance, not the pharmacokinetics of a drug named bv2. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on Sirt2 and ApoE secretion in BV2 cells, not a pharmacokinetic study of a drug named bv2. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper is a natural product isolation and structural elucidation study that uses BV-2 cells (a microglial cell line) as a biological assay system, but does not report pharmacokinetic parameters for a drug named bv2. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on Parkinson's disease using BV2 microglial cells (a cell line, not the drug bv2) and mouse models, with no pharmacokinetic data for a drug named bv2. |
| popPK | Cheng_2015 | irrelevant | 0 | 0 | The paper studies the effect of sodium chloride on Aβ clearance in BV2 cells (a microglial cell line), not the pharmacokinetics of a drug named bv2. |
| popPK | Cho_2020 | irrelevant | 0 | 0 | The paper studies BV2 microglial cells (a cell line) in the context of Alzheimer's disease and amyloid-beta clearance, not the pharmacokinetics of a drug named bv2. |
| popPK | Choi_2021 | irrelevant | 0 | 0 | The paper describes the pharmacological mechanism of an Nrf2 activator in BV-2 cells (a cell line, not the drug bv2) and does not report pharmacokinetic parameters for a drug named bv2. |
| popPK | Choi_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study on Alzheimer's disease pathology in mice and BV2 cells, not a pharmacokinetic study of the drug bv2. |
| popPK | De_2018 | irrelevant | 0 | 0 | The paper describes a cell-based assay for tau clearance using the BV-2 microglial cell line, which is a cell line name, not the drug "bv2", and contains no pharmacokinetic parameters. |
| popPK | Ding_2026 | irrelevant | 0 | 0 | The paper is a phytochemical study on terpenoids from Aglaia odorata, and "BV2" refers to a microglial cell line used for in vitro activity assays, not the drug bv2. |
| popPK | Du_2021 | irrelevant | 0 | 0 | The paper studies the neuroprotective effects of Liquiritigenin in Alzheimer's disease models and does not report pharmacokinetic parameters for bv2. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a risk assessment of polybrominated diphenyl ethers (PBDEs) in food, not a pharmacokinetic study of the drug bv2. |
| popPK | El-Saadony_2026 | irrelevant | 0 | 0 | The paper is a comprehensive review of flavonoids and does not contain pharmacokinetic data for the drug bv2. |
| popPK | Espinosa_2023 | irrelevant | 0 | 0 | The paper studies the effect of olive oil on BV-2 cells (a microglial cell line), not the pharmacokinetics of a drug named bv2. |
| popPK | Fan_2019 | irrelevant | 0 | 0 | The study focuses on the neuroprotective mechanisms of nitazoxanide in Alzheimer's disease models and does not report pharmacokinetic parameters for bv2. |
| popPK | Fan_2025 | irrelevant | 0 | 0 | The paper is a review of flavonoids in neurological diseases and does not report pharmacokinetic parameters for the drug bv2. |
| popPK | Felice_2024 | irrelevant | 0 | 0 | The paper studies the BV2 microglial cell line (a cell type, not the drug bv2) and reports no pharmacokinetic parameters. |
| popPK | Feng_2017 | irrelevant | 0 | 0 | The paper studies the BV2 microglial cell line in the context of Alzheimer's disease mechanisms, not the pharmacokinetics of a drug named bv2. |
| popPK | Feng_2019 | irrelevant | 0 | 0 | The paper studies the Dendrobium polysaccharide (DOP) in BV2 microglial cells and mice, not the pharmacokinetics of a drug named bv2. |
| popPK | Fernández-Serra_2024 | irrelevant | 0 | 0 | The paper focuses on the release kinetics of various drugs (BDNF, VEGF, ISQ201) from silk fibroin hydrogels in vitro and does not report pharmacokinetic parameters for the drug bv2. |
| popPK | Francke_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tacrolimus, not bv2. |
| popPK | Franklin_2003 | irrelevant | 0 | 0 | The paper studies the effect of a cannabinoid agonist on BV-2 microglial cell migration, not the pharmacokinetics of a drug named bv2. |
| popPK | Fuller_2008 | irrelevant | 0 | 0 | The paper studies the BV-2 microglial cell line (a cell line, not the drug bv2) and reports on phagocytosis mechanisms, not pharmacokinetic parameters. |
| popPK | Funk_2015 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on Tau antibodies and microglial cells, not a pharmacokinetic study of the drug bv2. |
| popPK | Gang_2018 | irrelevant | 0 | 0 | The paper describes the synthesis and bioactivity of l-pyroglutamic acid analogues, not the pharmacokinetics of the drug bv2. |
| popPK | Gang_2020 | irrelevant | 0 | 0 | The paper describes the isolation and biological activity of compounds from a plant, and BV-2 is mentioned only as a cell line used for in vitro assays, not as a drug subject to pharmacokinetic analysis. |
| popPK | Gilch_2007 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on prion protein clearance in BV-2 microglial cells, not a pharmacokinetic study of a drug named bv2. |
| popPK | Greco_2024 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of AKU-005 on pain and inflammation in rats, not the pharmacokinetics of bv2. |
| popPK | Gómez-Cañas_2016 | irrelevant | 0 | 0 | The paper studies the neuroprotective properties of PM226, not the pharmacokinetics of bv2. |
| popPK | He_2011 | irrelevant | 0 | 0 | The paper studies the drug tetrandrine in BV2 microglial cells (a cell line, not the drug bv2) and reports no pharmacokinetic parameters. |
| popPK | He_2020 | irrelevant | 0 | 0 | The paper is a mechanistic study on Alzheimer's disease in mice and BV2 cells, not a pharmacokinetic study of the drug bv2. |
| popPK | Hmaimou_2026 | irrelevant | 0 | 0 | The paper reports in vitro cytotoxicity (EC50) of chemical derivatives against BV-2 cells, not the pharmacokinetics of a drug named bv2. |
| popPK | Hong_2022 | irrelevant | 0 | 0 | The paper studies Alzheimer's disease in mice and cell lines, and "BV2" refers to a microglial cell line, not the drug bv2. |
| PGx | Hu_2022 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of tetrahydropalmatine in neuropathic pain models and does not report any pharmacogenomic effects on the PK or PD of bv2. |
| popPK | Hu_2022_2 | irrelevant | 0 | 0 | The study focuses on the neuroprotective mechanism of omaveloxolone in BV2 cells (a cell line, not the drug bv2) and mice, with no pharmacokinetic parameters reported. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The paper investigates the mechanism of a herbal formula in Alzheimer's disease models and does not report pharmacokinetic parameters for the drug bv2. |
| PGx | Huang_2005 | not_relevant | 0 | 0 | The paper investigates the protective effect of a compound (KMV) on BV-2 cells under stress, not the pharmacogenomic effect of a gene variant on the PK/PD of a drug. |
| popPK | Huang_2020 | irrelevant | 0 | 0 | The paper studies the BV2 microglial cell line in the context of Zika virus infection and autophagy, not the pharmacokinetics of a drug named bv2. |
| popPK | Huang_2025 | irrelevant | 0 | 0 | The paper studies the neuroprotective effects of apigenin on alpha-synuclein pathology in Parkinson's disease models and does not report pharmacokinetic parameters for the drug bv2. |
| popPK | Jesudason_2023 | irrelevant | 0 | 0 | The paper describes a SHIP1 inhibitor for Alzheimer's disease, not the drug bv2, and contains no PK parameters for bv2. |
| popPK | Jesudason_2026 | irrelevant | 0 | 0 | The paper describes a SHIP1 ligand (compound 32) for Alzheimer's disease, not the drug bv2, and contains no pharmacokinetic parameters for bv2. |
| popPK | Jo_2022 | irrelevant | 0 | 0 | The paper studies the neuroprotective effects of gossypetin in Alzheimer's models and uses BV2 cells as a microglial cell line for mechanistic phagocytosis assays, not as a subject drug for pharmacokinetic analysis. |
| popPK | Kaiser_2020 | irrelevant | 0 | 0 | The paper studies the BV-2 microglial cell line (a cell line, not the drug bv2) in the context of carbon monoxide and hemorrhagic stroke, containing no pharmacokinetic data. |
| popPK | Kim_2023 | irrelevant | 0 | 0 | The paper focuses on the synthesis and biological activity (Nrf2 activation, antioxidant effects) of pyridinyl vinyl sulfones in BV-2 cells, not the pharmacokinetics of a drug named bv2. |
| popPK | Kim_2024 | irrelevant | 0 | 0 | The paper studies vinyl sulfoximine compounds (e.g., 10v) as Nrf2 activators, and "BV-2" refers to a microglial cell line, not the drug bv2. |
| popPK | Kinoshita_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on SUMOylation in intracerebral hemorrhage using BV-2 cells (a microglial cell line) as a model, not a pharmacokinetic study of a drug named bv2. |
| popPK | Kitazawa_2016 | irrelevant | 0 | 0 | The paper investigates the effect of copper on amyloid-beta clearance in BV2 cells (a cell line, not the drug bv2) and mice, containing no pharmacokinetic parameters for a drug named bv2. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | The paper is a review of plant-derived natural products for dementia and does not report pharmacokinetic parameters for the drug bv2. |
| popPK | Lai_2018 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study on microglia (BV2 cells) regarding prion disease and autophagy, not a pharmacokinetic study of a drug named bv2. |
| popPK | Lee_2018 | irrelevant | 0 | 0 | The paper studies ginsenosides in mice and BV2 microglial cells (a cell line, not the drug bv2) and contains no pharmacokinetic data. |
| popPK | Lefterov_2015 | irrelevant | 0 | 0 | The study is a mechanistic transcriptomic analysis of bexarotene in mice and BV2 cells, reporting no pharmacokinetic parameters for bv2. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper studies V-ATPase B2 in BV-2 cells (a cell line, not the drug bv2) and contains no pharmacokinetic data. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper studies the drug Dehydroervatamine (DHE) in BV2 cells (a cell line, not the drug bv2) and zebrafish, with no pharmacokinetic parameters reported. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper studies the neurotoxicity of aspartame in BV2 microglial cells, not the pharmacokinetics of a drug named bv2. |
| popPK | Liang_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study on Nrf2 and microglial phagocytosis in intracerebral hemorrhage, not a pharmacokinetic study of the drug bv2. |
| popPK | Lim_2018 | irrelevant | 0 | 0 | The paper is a mechanistic study on Alzheimer's disease using BV2 microglial cells (a cell line, not the drug bv2) and mice, with no pharmacokinetic data. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper describes the isolation of sesquiterpenoids and their anti-inflammatory activity in BV-2 microglial cells, which is a cell line name, not the drug "bv2". |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper is a study on microglial efferocytosis in retinal injury using BV2 cells (a cell line) and mice, not a pharmacokinetic study of a drug named bv2. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper studies the pharmacological mechanism of a herbal decoction on BV-2 microglial cells, not the pharmacokinetics of a drug named bv2. |
| popPK | Loiola_2019 | irrelevant | 0 | 0 | The paper studies the BV2 microglial cell line (a cell model) regarding estrogen signaling, not the pharmacokinetics of a drug named bv2. |
| popPK | Long_2019 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on BV-2 microglial cells regarding neuroinflammation, not a pharmacokinetic study of a drug named bv2. |
| PGx | Love_2017 | not_relevant | 0 | 0 | The paper investigates the mechanism of APOE4 toxicity in Alzheimer's disease using BV2 cells, not the pharmacokinetics or pharmacodynamics of a drug named bv2. |
| popPK | Luo_2023 | irrelevant | 0 | 0 | The paper describes in vitro synthesis and anti-neuroinflammatory activity of trienomycin A analogs in BV-2 cells, not the pharmacokinetics of a drug named bv2. |
| popPK | Lutz_2014 | irrelevant | 0 | 0 | The paper studies the pharmacological effects of rhamnetin on BV2 microglial cells (a cell line), not the pharmacokinetics of a drug named bv2. |
| popPK | Ma_2013 | irrelevant | 0 | 0 | The paper is a mechanistic study on microglial phagocytosis in BV2 cells (a cell line, not a drug) and contains no pharmacokinetic data. |
| popPK | Ma_2024 | irrelevant | 0 | 0 | The paper is a study on antifungal agents and mentions BV2 cells only as a safety/cytotoxicity model, not as the subject drug for pharmacokinetic analysis. |
| popPK | Ma_2024_2 | irrelevant | 0 | 0 | The paper studies the pharmacological effects of 5α-EAL on BV-2 cells (a cell line) and mice, not the pharmacokinetics of a drug named bv2. |
| popPK | Machhi_2022 | irrelevant | 0 | 0 | The paper studies the effect of nanoparticles on BV2 microglial cells (a cell line) regarding amyloid beta clearance, not the pharmacokinetics of a drug named bv2. |
| popPK | Mai_2024 | irrelevant | 0 | 0 | The paper is a neuropharmacology study on methamphetamine abstinence in mice where BV2 is used as an in-vitro microglia cell line, not as the subject drug for PK analysis. |
| PGx | McCarthy_2022 | not_relevant | 0 | 0 | The paper investigates the toxicity of an apolipoprotein E4 fragment in zebrafish and does not report pharmacokinetic or pharmacodynamic parameters for the drug bv2. |
| popPK | McKenzie_2018 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on microglial cells (BV-2) and does not report pharmacokinetic parameters for the drug bv2. |
| popPK | Mukashyaka_2021 | irrelevant | 0 | 0 | The study investigates a PPMO in mdx mice, not the drug bv2. |
| popPK | Ou_2024 | irrelevant | 0 | 0 | The paper is a mechanistic study on microglial lipid metabolism in spinal cord injury, not a pharmacokinetic study of the drug bv2. |
| popPK | Peng_2023 | irrelevant | 0 | 0 | The paper reports on the isolation of plant diterpenoids and their neuroprotective effects in BV-2 cells (a cell line), not the pharmacokinetics of a drug named bv2. |
| popPK | Peruzzotti-Jametti_2024 | irrelevant | 0 | 0 | The paper is a mechanistic study on mitochondrial complex I in microglia and does not report pharmacokinetic parameters for bv2. |
| PGx | Pimenova_2021 | not_relevant | 0 | 0 | The paper investigates the role of PU.1 expression in microglial inflammatory responses and phagocytosis in BV2 cells, but does not report pharmacokinetic or pharmacodynamic parameters for a specific drug. |
| popPK | Plastira_2016 | irrelevant | 0 | 0 | The paper studies BV-2 microglial cell lines (a cell line, not the drug bv2) and reports immunological phenotypes, not pharmacokinetic parameters. |
| PGx | Pollock_2020 | not_relevant | 0 | 0 | The paper studies the transcriptomic response of BV2 cells to APOE fragments, not the pharmacokinetics or pharmacodynamics of a drug named bv2. |
| popPK | Pourbadie_2018 | irrelevant | 0 | 0 | The paper is a mechanistic study on microglial TLR activation and Alzheimer's disease in rats, not a pharmacokinetic study of the drug bv2. |
| popPK | Preeti_2023 | irrelevant | 0 | 0 | The paper studies the neuroprotective effects of Necrostatin-1S in mice and BV2 cells (a microglial cell line, not the drug bv2), and does not report pharmacokinetic parameters for a drug named bv2. |
| PGx | Qu_2026 | not_relevant | 0 | 0 | The paper investigates the mechanism of arsenic-induced neurotoxicity and the effect of an AhR inhibitor on BV2 cells, but it does not report a pharmacogenomic effect (gene variant) on the PK or PD of a specific drug. |
| popPK | Rebe_2005 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on antibody glycosylation and microglial activation using BV-2 cells, not a pharmacokinetic study of a drug named bv2. |
| popPK | Revankar_2023 | irrelevant | 0 | 0 | The study focuses on Urolithin A's anti-inflammatory activity and molecular docking, not the pharmacokinetics of bv2. |
| popPK | Ries_2016 | irrelevant | 0 | 0 | The study investigates the mechanism of amyloid-β clearance in BV2 microglial cells (a cell line, not the drug bv2) and does not report pharmacokinetic parameters for a drug named bv2. |
| PGx | Rohn_2021 | not_relevant | 0 | 0 | The paper investigates the effect of an APOE4 fragment on gene expression in BV2 cells, not the pharmacokinetics or pharmacodynamics of a specific drug. |
| PGx | Roy_2022 | not_relevant | 0 | 0 | The paper studies the metabolism of cannabigerol (CBG) and its effects on BV2 cells, but does not report pharmacogenomic effects on the PK/PD of a drug named bv2. |
| popPK | Sagbo_2025 | irrelevant | 0 | 0 | The paper is an in-vitro study on plant extracts (Wyethia) using BV2 microglial cells as a model system, not a pharmacokinetic study of a drug named bv2. |
| popPK | Scheiblich_2015 | irrelevant | 0 | 0 | The paper studies BV-2 microglial cell lines (a cell line, not the drug bv2) and reports no pharmacokinetic parameters. |
| popPK | Sha_2025 | irrelevant | 0 | 0 | The paper describes a nanomedicine delivery system for Alzheimer's disease and does not report pharmacokinetic parameters for the drug bv2. |
| popPK | Shang_2022 | irrelevant | 0 | 0 | The paper studies the neurotoxicity of silver nanoparticles in BV2 cells (a microglial cell line), not the pharmacokinetics of a drug named bv2. |
| popPK | Shi_2026 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on Nrf2 activators (RBG derivatives) and does not report pharmacokinetic parameters for bv2 (which appears to be a cell line, BV2, in this context, or is unrelated to the drug subject). |
| popPK | Shin_2024 | irrelevant | 0 | 0 | The paper studies Alzheimer's disease mechanisms in mice and BV2 cell lines, not the pharmacokinetics of a drug named bv2. |
| popPK | Shoup_2021 | irrelevant | 0 | 0 | The paper studies fluorinated cromolyn derivatives for Alzheimer's disease using BV2 microglial cells as a cell line, not the drug bv2. |
| popPK | Smith_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of valproic acid's effect on microglial phagocytosis, not a pharmacokinetic study of bv2. |
| popPK | Stephens_2025 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on BV2 microglia cell lines regarding lipid droplets and Alzheimer's disease, not a pharmacokinetic study of a drug named bv2. |
| PGx | Stephens_2025 | not_relevant | 0 | 0 | The paper investigates the role of the Plin2 gene in BV2 microglia cell biology and metabolism, not the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Su_2024 | irrelevant | 0 | 0 | The paper reports the isolation and biological activity of compounds from Piper puberulum, with no pharmacokinetic data for the drug bv2. |
| popPK | Su_2025 | irrelevant | 0 | 0 | The paper investigates the neuroprotective mechanisms of Rhapontigenin in a Parkinson's disease model and does not report pharmacokinetic parameters for bv2. |
| popPK | Suenaga_2015 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on protease activity in BV-2 cells, not a pharmacokinetic study of a drug named bv2. |
| popPK | Tahara_2006 | irrelevant | 0 | 0 | The paper investigates amyloid-beta clearance in Alzheimer's mouse models and BV-2 cells (a microglial cell line), not the pharmacokinetics of the drug bv2. |
| PGx | Tahara_2006 | not_relevant | 0 | 0 | The paper investigates the role of TLR4 in amyloid-beta clearance in Alzheimer's disease models and does not report pharmacokinetic or pharmacodynamic parameters for the drug bv2. |
| popPK | Teng_2019 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on microglial cells (BV2) and amyloid-beta, not a pharmacokinetic study of a drug named bv2. |
| popPK | Tian_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on retinal neurovascular dysfunction where BV2 is used as a cell line (in vitro), not as a drug subject for pharmacokinetic analysis. |
| popPK | Tovchiga_2025 | irrelevant | 0 | 0 | The paper is a review of uric acid's effects on Alzheimer's disease and does not report pharmacokinetic parameters for bv2. |
| popPK | Udeochu_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study on Alzheimer's disease pathology in mice and does not report pharmacokinetic parameters for bv2. |
| popPK | Wang_2013 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of microglial activation and amyloid clearance, not a pharmacokinetic study of the drug bv2. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper reports the isolation of sesquiterpenoids and their in-vitro neuroinflammatory activity in BV-2 cells, not the pharmacokinetics of a drug named bv2. |
| popPK | Wang_2025_2 | irrelevant | 0 | 0 | The paper describes the pharmacological activity of a novel compound (penichrysosterol) in BV2 cells (a cell line, not the drug bv2) and contains no pharmacokinetic data. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The paper is a mechanistic study on sepsis-associated encephalopathy using BV2 cells (a cell line, not the drug bv2) and mice, with no pharmacokinetic data for a drug named bv2. |
| popPK | Wang_2026_3 | irrelevant | 0 | 0 | The paper is a mechanistic study on neurodegeneration in mice using the BV2 microglial cell line, not a pharmacokinetic study of a drug named bv2. |
| popPK | Wang_2026_4 | irrelevant | 0 | 0 | The paper focuses on the neuroprotective mechanism of 3-n-butylphthalide (NBP) in stroke models and does not report pharmacokinetic parameters for the drug bv2. |
| popPK | Wen_2025 | irrelevant | 0 | 0 | The paper investigates the mechanism of a traditional Chinese medicine decoction in Alzheimer's disease using BV2 cells (a microglial cell line) and mice, not the pharmacokinetics of a drug named bv2. |
| popPK | Wu_2017 | irrelevant | 0 | 0 | The paper studies the role of Nramp1 in degrading alpha-synuclein in BV-2 cells (a microglial cell line), not the pharmacokinetics of a drug named bv2. |
| popPK | Wu_2019 | irrelevant | 0 | 0 | The paper is a study on Candida cerebritis in mice and does not report pharmacokinetic parameters for the drug bv2. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The study focuses on the neuroprotective mechanisms of metformin in spinal cord injury and BV2 cells, not the pharmacokinetics of the drug bv2. |
| popPK | Wu_2024 | irrelevant | 0 | 0 | The paper is a mechanistic study on TBC1D15 and autophagy in Alzheimer's disease using BV2 cells (a microglial cell line), not a pharmacokinetic study of a drug named bv2. |
| popPK | Xia_2024 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of gypenosides on BV2 cells (a microglial cell line) and mice, not the pharmacokinetics of a drug named bv2. |
| popPK | Xin_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of FuBIG, not bv2 (which is a cell line used as a model in this study). |
| popPK | Xu_2000 | irrelevant | 0 | 0 | The paper studies BV2 murine microglial cells (a cell line) and their secretion of lipoproteins, not the pharmacokinetics of a drug named bv2. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper describes a nanomedicine delivery system for neuroinflammation in mice and does not report pharmacokinetic parameters for the drug bv2. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The paper describes the isolation and biological activity of plant-derived compounds, and "BV-2" refers to a microglial cell line, not the drug bv2. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | The study focuses on the neuroinflammatory mechanisms of Berberine in Alzheimer's disease models and does not report pharmacokinetic parameters for bv2. |
| popPK | Yang_2024_2 | irrelevant | 0 | 0 | The paper investigates the neurotoxic effects of branched-chain amino acids on Alzheimer's disease pathology in mice and BV2 cells, not the pharmacokinetics of a drug named bv2. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper is an in-vitro toxicology study using BV2 cells as a microglial model, not a pharmacokinetic study of a drug named bv2. |
| popPK | Yang_2025_2 | irrelevant | 0 | 0 | The paper is a natural product isolation and pharmacological study of eremophilane sesquiterpenoids using BV2 microglial cells as a model system, not a pharmacokinetic study of a drug named bv2. |
| popPK | Yao_2024 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on microglial phagocytosis of alpha-synuclein using BV2 cells, not a pharmacokinetic study of a drug named bv2. |
| popPK | Yeh_2021 | irrelevant | 0 | 0 | The study investigates the PET tracer [18F]FBAT in mice and BV2 cells, not the pharmacokinetics of the drug bv2. |
| popPK | Yoo_2024 | irrelevant | 0 | 0 | The paper investigates the mechanism of tau fibril clearance by microglia (BV2 cells) and does not report pharmacokinetic parameters for a drug named bv2. |
| popPK | Yoshizaki_2023 | irrelevant | 0 | 0 | The paper studies extracellular vesicles and uses BV-2 cells (a microglial cell line) as a biological assay system, not the drug bv2. |
| popPK | Yuan_2025 | irrelevant | 0 | 0 | The paper investigates the neuroprotective mechanisms of CHIT1 in Alzheimer's disease using BV-2 microglial cell lines, not the pharmacokinetics of a drug named bv2. |
| popPK | Zang_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on neuroinflammation and efferocytosis in BV2 cells (a microglial cell line), not a pharmacokinetic study of a drug named bv2. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper investigates the role of the Pon1 gene in neuroinflammation and microglial phagocytosis, not the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study on NLRP3 degradation in Alzheimer's disease using BV2 cells (a microglial cell line) and mice, not a pharmacokinetic study of a drug named bv2. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The paper describes the isolation of amides from a plant and their anti-inflammatory activity in BV-2 cells (a microglial cell line), not the pharmacokinetics of a drug named bv2. |
| PGx | Zhang_2026 | not_relevant | 0 | 0 | The paper investigates the toxicological effects of Bisphenol S and the therapeutic potential of Hydroxytyrosol on microglia, not the pharmacokinetics or pharmacodynamics of the drug bv2. |
| popPK | Zhang_2026_2 | irrelevant | 0 | 0 | The paper is a mechanistic study on Alzheimer's disease using BV2 cells (a microglial cell line) as a model, not a pharmacokinetic study of a drug named bv2. |
| popPK | Zhao_2021 | irrelevant | 0 | 0 | The paper describes the isolation and biological activity of plant compounds in BV-2 microglial cells, not the pharmacokinetics of a drug named bv2. |
| popPK | Zhao_2023 | irrelevant | 0 | 0 | The paper describes the isolation and biological activity of sesquineolignans in BV-2 microglial cells, not the pharmacokinetics of a drug named bv2. |
| popPK | Zhou_2022 | irrelevant | 0 | 0 | The paper is a mechanistic study on neuroinflammation using BV2 cells (a cell line) and mice, not a pharmacokinetic study of a drug named bv2. |
| popPK | Zhou_2024 | irrelevant | 0 | 0 | The paper studies a novel xanthone derivative P24, not the drug bv2, and focuses on in vitro/in vivo mechanisms rather than bv2 pharmacokinetics. |
| popPK | Zhuang_2021 | irrelevant | 0 | 0 | The paper studies the neuroprotective mechanism of wogonin in a mouse model of intracerebral hemorrhage and does not report pharmacokinetic parameters for bv2. |
| popPK | unknown_2017 | irrelevant | 0 | 0 | no_text gate: only 20 chars of text extracted (&lt; 400) |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbv2%5D&amp;body=Drug%3A%20bv2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bv2%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
