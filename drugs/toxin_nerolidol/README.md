<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Nerolidol&quot;}]"></div>

# Nerolidol

- **generic name:** Nerolidol
- **T3DB:** [T3D4929](http://www.t3db.ca/toxins/T3D4929) · **PubChem:** [CID 5284507](https://pubchem.ncbi.nlm.nih.gov/compound/5284507)

## About

Nerolidol is found in bitter gourd. Nerolidol is a component of many essential oils. The (S)-enantiomer is the commoner and occurs mostly as the (S)-(E)-isomer. …

- **Category:** Household Toxin, Food Toxin, Natural Toxin, Plant Toxin

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4929">T3DB T3D4929</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 7212-44-4 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:7524">ChEBI 7524</a></small></p>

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
| 2026-12-05 21:36 | 19:58 | 0/0/0 | 0/0/0 | 0/0/0 | 738,849/24,916 | ollama / glm-5.3-flash | 30 | 3/27 | 30/0 | 0 |

## Coverage

- **PubMed hits:** 99 matched, 82 returned
- **screened:** 26  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Alonso_2019.pdf` | Alonso L et al., In vitro antileishmanial and cytotoxic…, Biochimica et biophysica ac… (2019) | popPK | 6 | [10.1016/j.bbamem.2019.03.006](https://doi.org/10.1016/j.bbamem.2019.03.006) | [30890467](https://pubmed.ncbi.nlm.nih.gov/30890467) | Quantitative membrane-water partition coefficient (K M/W ~2.6–3.0 M cm50, cw50 values) for nerolidol are reported in the text, but they are in-vitro parasite/cell assay parameters rather than whole-body toxicokinetic data. |
| `Rasoanaivo_2013.pdf` | Rasoanaivo P et al., Chemical composition and biological act…, Chemistry & biodiversity (2013) | pd | 4 | [10.1002/cbdv.201300147](https://doi.org/10.1002/cbdv.201300147) | [24130030](https://www.ncbi.nlm.nih.gov/pubmed/24130030) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-05 21:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdel-Rahman_2013 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Ali_2013 | irrelevant | 1 | 3 | Only an LD50 for larvicidal toxicity to mosquitoes is reported — a toxic dose, not a kinetic parameter; no half-life, rate constants, or disposition data. |
| popPK | Alonso-Hernández_2023 | irrelevant | 0 | 0 | Nerolidol appears only as a minor essential oil component (9.56%) in a mosquito larvicidal study; no toxicokinetic parameters for nerolidol were measured. |
| popPK | Alonso_2023 | irrelevant | 2 | 1 | In vitro fungal membrane study; KM/W partitioning is membrane-water interaction, not toxicokinetic parameters, and no numeric values are given in the evidence. |
| popPK | Alves_2018 | irrelevant | 0 | 0 | Nerolidol is only a major constituent of the test essential oil in a larvicidal exposure/bioactivity study, with no toxicokinetic parameters for nerolidol itself. |
| PGx | Ambrož_2017 | not_relevant | 0 | 0 | Study examines sesquiterpene–doxorubicin interactions and ABCB1 transporter activity in cell lines, without any gene variant/genotype/phenotype effect on nerolidol PK/PD parameters. |
| popPK | Anastasaki_2018 | irrelevant | 0 | 0 | Nerolidol appears only as an emitted plant volatile in an insect olfaction/oviposition study; no kinetic parameters of any kind. |
| popPK | Araújo_2012 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Bai_2013 | irrelevant | 0 | 0 | Nerolidol appears only as an essential-oil constituent tested for nematicidal activity; no toxicokinetic parameters. |
| popPK | Balakrishnan_2022 | irrelevant | 2 | 1 | In vitro cytotoxicity/docking study of nerolidol in Hep2 cells with IC50 values but no toxicokinetic parameters (no half-life, clearance, partitioning, or absorption constants). |
| popPK | Baleka_2019 | irrelevant | 0 | 0 | Nerolidol appears only as a component of the topical AV2 mixture in an HPV treatment efficacy trial; no kinetic parameters of any kind are reported. |
| PGx | Biazi_2017 | not_relevant | 2 | 3 | Study reports nerolidol-induced gene expression changes (CYP1A2/CYP2C19) in HepG2 cells, not a gene variant/genotype altering a PK/PD parameter of nerolidol. |
| popPK | Bihani_2021 | irrelevant | 0 | 0 | A phytochemical review of Plumeria rubra where nerolidol is at most a listed constituent; no toxicokinetic parameters for nerolidol are reported. |
| popPK | Borges_2026 | irrelevant | 0 | 0 | The paper reports only IC50 efficacy values and membrane biophysical effects for nerolidol, with no toxicokinetic parameters. |
| popPK | Camargos_2014 | irrelevant | 0 | 4 | In vitro Leishmania IC50 and membrane partitioning study; no toxicokinetic parameters (half-life, clearance, Vd, rates) for nerolidol; the partition coefficient and logP are literature values/biochemical assay fit parameters, not in vivo toxicokinetics. |
| popPK | Cavalcanti_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Chaaban_2018 | irrelevant | 0 | 0 | Nerolidol is only a minor constituent of an essential oil; toxicokinetic parameters (other than LC50) are absent and LC50 is not a kinetic parameter. |
| popPK | Chung_2011 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Cornwell_1994 | irrelevant | 2 | 4 | Nerolidol is a penetration enhancer; quantitative parameters (permeability coefficients, flux) belong to 5-FU, not nerolidol itself. |
| popPK | Feng_2022 | irrelevant | 2 | 3 | Only insecticidal LD50 values for nerolidol as a test compound against insects — no toxicokinetic parameters (half-life, clearance, partitioning, etc.) |
| popPK | Ferreira_2019 | irrelevant | 0 | 0 | Nerolidol appears only as a constituent of an essential oil being chemically characterized; no toxicokinetic parameters for nerolidol are reported. |
| popPK | Fonsêca_2016 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Fraser_2003 | irrelevant | 0 | 0 | Nerolidol appears only as a plant volatile stimulus in insect olfaction electrophysiology/behavior; no toxicokinetic parameter of any kind is reported. |
| popPK | Ghosh_2025 | irrelevant | 1 | 0 | An antiemetic efficacy study in chicks with only in silico drug-likeness/Lipinski predictions; no measured toxicokinetic parameters (half-life, clearance, rates, partitioning) for nerolidol. |
| popPK | Glumac_2023 | irrelevant | 1 | 1 | This is an in vitro cytotoxicity/mechanism study in human bladder cancer cell lines; the only quantitative values are IC50 (pharmacodynamic, residing in supplementary Table S1) with no toxicokinetic parameters for nerolidol. |
| popPK | Gonçalves_2026 | irrelevant | 0 | 0 | Review of botanical extracts mentions nerolidol only as a constituent; no toxicokinetic parameters reported. |
| popPK | Hammad_2023 | irrelevant | 1 | 0 | This is a rat efficacy study of nerolidol in renal ischemia-reperfusion injury; the only numeric clearances are creatinine clearance (renal function, not nerolidol disposition), with no toxicokinetic parameters for nerolidol itself. |
| popPK | Hussain_2019 | irrelevant | 1 | 2 | This is a pesticide toxicity/feeding/detoxification-gene screening study in red palm weevil larvae; nerolidol has only LD50 (not calculable), growth indices, and gene fold-changes, with no kinetic parameters (no half-life, rate constant, clearance, or disposition model), so no toxicokinetic values are present. |
| popPK | Kai_2021 | irrelevant | 2 | 5 | LC50 mortality values are toxicity endpoints, not toxicokinetic parameters; no half-life, rate constant, partition or clearance data for nerolidol. |
| popPK | Konarska_2023 | irrelevant | 0 | 0 | Phytochemistry paper on yarrow essential oil composition; nerolidol appears only as an EO constituent (% of oil), with no toxicokinetic parameters of any kind. |
| popPK | Lee_2018 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Liu_2023 | not_relevant | 0 | 0 | Bioinformatics/network modeling of nerolidol-target interactions; no gene variant effect on PK/PD parameters. |
| popPK | Maccioni_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Machado_2023 | irrelevant | 1 | 1 | Nerolidol appears only as an essential oil constituent; the only numeric values are LC50 ecotoxicity/in silico predictions, not toxicokinetic parameters. |
| popPK | Marques_2010 | irrelevant | 0 | 0 | Nerolidol appears only as a chemical constituent of an essential oil with GC percentages; no toxicokinetic parameters are reported. |
| popPK | Mendanha_2015 | irrelevant | 1 | 2 | Membrane biophysics study of terpenes including nerolidol; no toxicokinetic parameters (only a qualitative mention of nerolidol's high octanol-water partition coefficient, not a kinetic parameter). |
| popPK | Moemenbellah-Fard_2023 | irrelevant | 0 | 0 | Nerolidol appears only as a GC-MS component (2.96%) of cardamom essential oil in a mosquito larvicidal efficacy study; no toxicokinetic parameters for nerolidol are reported. |
| popPK | Morocho_2025 | irrelevant | 0 | 0 | Nerolidol appears only as an essential oil component (12.39% of leaf EO); no toxicokinetic parameters of any kind are reported. |
| popPK | Nadia_2022 | irrelevant | 2 | 1 | Nerolidol appears only as an essential-oil component and in silico VEGFR docking target, with no toxicokinetic parameters, and skin permeability values are not numerically provided. |
| popPK | Nandy_2020 | irrelevant | 0 | 0 | This is a review of the plant Hemidesmus indicus; nerolidol is at most a constituent mentioned and no quantitative toxicokinetic parameters are reported. |
| popPK | Nishikawa_2023 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Ogunwande_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Oladipupo_2020 | irrelevant | 1 | 3 | This is an insect toxicity (LD50) efficacy study in cockroaches, not toxicokinetics; nerolidol LD50 values exist but are exposure-toxicity data, not kinetic parameters. |
| popPK | Oliveira_2024 | irrelevant | 0 | 0 | Nerolidol appears only as a minor essential-oil constituent and docking subject; no toxicokinetic parameters for nerolidol are reported. |
| popPK | Park_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Parvez_2022 | irrelevant | 1 | 1 | No toxicokinetic parameters (half-life, clearance, rate constants, partition coefficients) for nerolidol are reported—only nanoparticle physicochemical characterization and in vitro cytotoxicity data. |
| popPK | Perumalsamy_2014 | irrelevant | 0 | 0 | Nerolidol appears only as a tested acaricide with LC50 toxicity values in mites, not a toxicokinetic parameter; no kinetic parameters for nerolidol are reported. |
| popPK | Pérez-Vásquez_2025 | irrelevant | 0 | 0 | This is a phytochemical/nutritional characterization of Sonora gum mentioning nerolidol derivatives only as minor gum constituents; no kinetic parameters for nerolidol are reported. |
| popPK | Rantso_2023 | irrelevant | 2 | 5 | Toxicity endpoint study (LC50/IC50) in mosquitoes, not toxicokinetic parameters; nerolidol only tested as an active agent without disposition/kinetic data. |
| popPK | Rantso_2023_2 | irrelevant | 1 | 1 | Nerolidol is only a test compound in larvicidal/AChE inhibition assays (IC50s are insecticidal potency, not toxicokinetic parameters), and no numeric kinetic values appear in the evidence. |
| popPK | Rasoanaivo_2013 | irrelevant | 0 | 0 | Nerolidol appears only as an essential oil constituent with no kinetic parameters of any kind. |
| popPK | Saleh-E-In_2018 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Satapathy_2024 | irrelevant | 1 | 2 | Nerolidol appears only as a docked phytoconstituent with in silico ADMET predictions (GI absorption, ESOL solubility), not measured toxicokinetic parameters; the ESOL numbers are given but are not kinetic parameters of disposition. |
| popPK | Satyal_2016 | irrelevant | 0 | 0 | This is an essential oil composition/bioactivity study; nerolidol appears only as a plant oil constituent (percent composition), with no toxicokinetic parameters of any kind. |
| popPK | Satyal_2019 | irrelevant | 0 | 0 | Nerolidol is only a minor component of a plant essential oil in a larvicidal/repellent assay; no toxicokinetic parameters of nerolidol are reported. |
| popPK | Schepetkin_2024 | irrelevant | 0 | 0 | Paper is a phytochemical composition and neutrophil pharmacology study of essential oil; nerolidol appears only as a component/comparator discussed from prior studies with no toxicokinetic parameters. |
| popPK | Serdeiro_2023 | irrelevant | 1 | 8 | This is a larvicidal efficacy/morphology study in mosquito larvae; the only numeric values for nerolidol are LC50 and development times, not toxicokinetic parameters (no half-life, rate constant, clearance, partition coefficient or disposition model). |
| popPK | Singh_2023 | irrelevant | 0 | 0 | Insecticidal efficacy/toxicity study in fruit fly larvae with no toxicokinetic parameters (no half-life, rate constants, partition coefficients, or disposition model) for nerolidol. |
| PGx | Steyer_2012 | not_relevant | 3 | 4 | Nerolidol here is a yeast-produced aroma metabolite, not a drug; genetic variants affect its fermentation production, not a PK/PD parameter of administered nerolidol. |
| popPK | Tabboon_2022 | irrelevant | 1 | 0 | Nerolidol is only a penetration enhancer/comparator for CBD permeation; no kinetic parameters for nerolidol itself are reported, and even CBD values are in a garbled table and figures/tables not fully provided. |
| popPK | Tao_2024 | irrelevant | 0 | 0 | A phytochemistry review of Peucedanum decursivum where nerolidol is not a subject; no kinetic parameters are reported and no species is defined for such data. |
| popPK | Tao_2024_2 | irrelevant | 0 | 0 | This is a review of Lindera aggregata phytochemistry and pharmacology; nerolidol appears only as a plant constituent, with no toxicokinetic parameters of its own reported. |
| popPK | Toumi_2024 | irrelevant | 1 | 0 | This is a therapeutic efficacy study of nerolidol in rats with no toxicokinetic parameters (no half-life, clearance of the compound, partition coefficients, or kinetic model); the only "clearance" values are renal creatinine clearance, an outcome measure. |
| popPK | Vinueza_2026 | irrelevant | 0 | 0 | This is an essential oil composition/bioactivity study; nerolidol appears only as an oil constituent with GC abundance percentages, with no toxicokinetic parameters of any kind. |
| popPK | Wang_2016 | irrelevant | 1 | 1 | This is a larvicidal toxicity (LC50) efficacy study of nerolidol as one tested constituent, not a toxicokinetic paper; no kinetic parameters for nerolidol are reported. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | This is a pharmacodynamic/efficacy study of trans-nerolidol in ISO-induced myocardial ischemia in rats; no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) are reported. |
| popPK | Wanzala_2014 | irrelevant | 0 | 0 | Nerolidol appears only as a 3.70% GC-MS constituent of Tithonia diversifolia essential oil in a tick repellency study; no kinetic parameters for nerolidol are reported. |
| popPK | Yamane_1995 | irrelevant | 2 | 4 | Nerolidol is only a penetration enhancer for another drug (5-fluorouracil); no toxicokinetic parameters of nerolidol itself are reported. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | Paper on essential oil composition/antioxidant/antibacterial activity; nerolidol merely mentioned as an EO constituent with no kinetic parameters. |
| popPK | Yousaf_2019 | irrelevant | 0 | 0 | Nerolidol appears only as a plant metabolite identified by GC-MS; no toxicokinetic parameters are reported. |
| popPK | Zhang_2022 | irrelevant | 1 | 3 | Nerolidol is only a test compound in insect toxicity bioassays (LD50 efficacy data), with no toxicokinetic parameters. |
| popPK | da_2019 | irrelevant | 0 | 0 | This is a review of anticonvulsant essential oil activities; nerolidol appears only as an oil constituent/comparator with no kinetic parameters reported. |
| popPK | de_2009 | irrelevant | 0 | 0 | Nerolidol appears only as a minor essential-oil constituent in a phytochemical composition study; no toxicokinetic parameters for it are reported. |
| PGx | Špičáková_2019 | not_relevant | 0 | 5 | No gene variant or genotype involved; effects are compound–CYP3A4 inhibition, not pharmacogenomic. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnerolidol%5D&amp;body=Drug%3A%20nerolidol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_nerolidol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
