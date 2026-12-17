<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;MANF&quot;}]"></div>

# MANF

- **generic name:** MANF
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17885](https://go.drugbank.com/drugs/DB17885) · **PubChem:** none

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
| 2026-12-14 15:42 | 11:36 | 0/0/0 | 0/0/0 | 0/0/0 | 511,209/10,282 | einfracz / qwen3.8-27b | 17 | 16/1 | 17/0 | 0 |

## Coverage

- **PubMed hits:** 82 matched, 51 returned
- **screened:** 17  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abu-Hijleh_2021 | irrelevant | 0 | 0 | The study investigates the mechanism of action of lithium on MANF gene expression, not the pharmacokinetics of the drug manf. |
| popPK | Albert_2021 | irrelevant | 0 | 0 | The paper investigates the interaction between CDNF and alpha-synuclein in the context of Parkinson's disease, not the pharmacokinetics of the drug manf. |
| popPK | Barua_2015 | irrelevant | 2 | 0 | The study reports a volume of distribution (Vd) ratio for local convection-enhanced delivery in porcine brain tissue, which is a local distribution metric rather than systemic population pharmacokinetic parameters (CL, V, ka, t1/2) for the drug. |
| popPK | Bautista_2023 | irrelevant | 0 | 0 | The paper is a proteomics study on nerve regeneration in rats where MANF is a protein of interest, not a pharmacokinetic study of a drug. |
| popPK | Chen_2015 | irrelevant | 0 | 0 | The paper describes a protein-protein interaction study (MANF and RTN1-C) and contains no pharmacokinetic data or disposition parameters. |
| popPK | Danilova_2018 | irrelevant | 0 | 0 | The paper is a review of the biological function of MANF (a neurotrophic factor) in diabetes and ER stress, not a pharmacokinetic study of a drug named manf. |
| popPK | Dernoncourt_2021 | irrelevant | 0 | 0 | The paper studies MANF (a neurotrophic factor) as a biomarker in multiple myeloma, not the drug manf (or its pharmacokinetics). |
| popPK | Eesmaa_2021 | irrelevant | 0 | 0 | The paper investigates the molecular mechanisms of MANF (a neurotrophic protein) in ER stress and UPR signaling, not the pharmacokinetics of a drug named manf. |
| popPK | Gong_2023 | irrelevant | 0 | 0 | The paper investigates the biological role of the protein MANF in an in vitro inflammatory model, not the pharmacokinetics of a drug named manf. |
| popPK | Han_2022 | irrelevant | 0 | 0 | The paper studies MANF (a neurotrophic factor) as a therapeutic agent in mice, not the drug manf (or its pharmacokinetics). |
| popPK | Hou_2019 | irrelevant | 0 | 0 | The paper describes a material science study on hydrogels for tissue regeneration and does not report pharmacokinetic parameters for the drug manf. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper investigates MANF as a protein dependency in multiple myeloma cells, not as a drug, and contains no pharmacokinetic parameters. |
| popPK | Jia_2025 | irrelevant | 0 | 0 | The paper investigates the mechanism of Manf as a ligand for the Np55 receptor in adipose tissue browning, not its pharmacokinetic disposition parameters. |
| popPK | Kim_2023 | irrelevant | 0 | 0 | The paper investigates the therapeutic mechanism of MANF in a mouse model of kidney disease, not its pharmacokinetic parameters. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper studies the neurotrophic factor MANF (Mesencephalic astrocyte-derived neurotrophic factor) in the context of Parkinson's disease mechanisms, not the pharmacokinetics of a drug named manf. |
| popPK | Li_2022_2 | irrelevant | 0 | 0 | The paper investigates the metabolic effects of Torularhodin in mice, and MANF is only mentioned as a protein in proteomic analysis, not as the subject drug for PK parameter extraction. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study investigates the neuroprotective mechanism of rosmarinic acid on MANF expression in mice and cells, not the pharmacokinetics of MANF. |
| popPK | Li_2025_2 | irrelevant | 0 | 0 | The paper investigates the neuroprotective mechanism of MANF (a neurotrophic factor) in stroke models, not the pharmacokinetics of a drug named manf. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper studies MANF (mesencephalic astrocyte-derived neurotrophic factor) as a protein in a diabetes model, not the drug manf (or its pharmacokinetics). |
| popPK | Lin_2020 | irrelevant | 0 | 0 | The paper investigates the neuroprotective mechanisms of a traditional Chinese medicine compound in a rat model of Parkinson's disease, focusing on protein expression (including MANF) rather than the pharmacokinetics of the drug manf. |
| popPK | Liu_2018 | irrelevant | 0 | 0 | The paper investigates the therapeutic mechanism of MANF in a Parkinson's disease model, not its pharmacokinetic parameters. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper investigates the biological role of the neurotrophic factor MANF in sepsis-induced cardiomyopathy, not the pharmacokinetics of a drug named manf. |
| popPK | McLaughlin_2018 | irrelevant | 0 | 0 | The paper investigates the neuroprotective role of p58 IPK and MANF in retinal ganglion cells, not the pharmacokinetics of the drug manf. |
| popPK | Montaser_2021 | irrelevant | 0 | 0 | The paper studies MANF (a neurotrophic factor protein) as a gene/protein in diabetes, not the drug "manf" (which is not a standard drug name, likely a confusion with a different entity or a typo for a drug like "manaf" or similar, but regardless, this is a genetic/cell biology study, not a PK study). |
| popPK | Mätlik_2015 | irrelevant | 0 | 0 | The paper studies the neuroprotective mechanisms of the protein MANF (Mesencephalic Astrocyte-Derived Neurotrophic Factor) in rat models of stroke and in vitro, not the pharmacokinetics of a drug named manf. |
| popPK | Norisada_2018 | irrelevant | 0 | 0 | The study investigates the protein dimerization and ERAD pathway of alpha-1-antitrypsin and MANF in cell lines, containing no pharmacokinetic data for the drug manf. |
| PGx | Norisada_2018 | not_relevant | 0 | 0 | The paper investigates the role of MANF in ER-associated degradation of alpha-1-antitrypsin, not the pharmacokinetics or pharmacodynamics of the drug MANF. |
| popPK | Patel_2023 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on Cannabidiol's neuroprotective effects, and MANF is mentioned only as a gene (neurotrophic factor), not as the subject drug for pharmacokinetic analysis. |
| popPK | Petrova_2004 | irrelevant | 0 | 0 | The paper describes the discovery and characterization of the neurotrophic factor MANF (Mesencephalic Astrocyte-Derived Neurotrophic Factor) as a protein, not the pharmacokinetics of a drug named "manf". |
| popPK | Pöyhönen_2019 | irrelevant | 0 | 0 | The paper is a review of neurotrophic factors (including MANF) in glial cells and disease models, containing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Ramírez-Carreto_2026 | irrelevant | 0 | 0 | The paper studies the neurotrophic factor MANF (Mesencephalic Astrocyte-Derived Neurotrophic Factor) in a Parkinson's disease model, not the drug manf, and contains no pharmacokinetic data. |
| popPK | Rigg_2022 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on ketamine neurotoxicity and does not report pharmacokinetic parameters for manf. |
| popPK | Sousa-Victor_2018 | irrelevant | 0 | 0 | The paper is a review of the biological functions of MANF (a neurotrophic factor) in inflammation and regeneration, not a pharmacokinetic study of a drug named manf. |
| popPK | Sousa_2023 | irrelevant | 0 | 0 | The paper investigates the immunological role of MANF in muscle regeneration in mice, not its pharmacokinetic disposition parameters. |
| popPK | Tsai_2023 | irrelevant | 0 | 0 | The paper investigates the mechanism of diabetic nephropathy involving exosomes and miR-92a-1-5p, and does not report pharmacokinetic parameters for the drug manf. |
| popPK | Voutilainen_2011 | irrelevant | 0 | 0 | The study focuses on the neuroprotective effects of CDNF and MANF in a rat Parkinson's model, not on the pharmacokinetic parameters (CL, V, etc.) of the drug manf. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The paper studies the unfolded protein response in mouse brains and mentions MANF (microglial cytosolic factor) as a marker, but does not report pharmacokinetic parameters for a drug named manf. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper studies the neurotrophic factor MANF in mice, not the drug manf, and contains no pharmacokinetic data. |
| popPK | Xie_2024 | irrelevant | 0 | 0 | The paper investigates the immunological role of MANF in HBV tolerance in mice and does not report any pharmacokinetic parameters for the drug manf. |
| popPK | Yan_2022 | irrelevant | 0 | 0 | The paper studies MANF (a neurotrophic factor) in the context of NASH pathophysiology, not the pharmacokinetics of a drug named "manf". |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The paper is a review of MANF (a neurotrophic factor) for Parkinson's disease and does not report pharmacokinetic parameters for the drug manf. |
| popPK | Yu_2024 | irrelevant | 0 | 0 | The paper investigates the anti-inflammatory mechanism of MANF in PCOS and does not report any pharmacokinetic parameters (CL, V, etc.) for the drug. |
| popPK | Yue_2014 | irrelevant | 0 | 0 | The paper is a neuroprotective study on VEGF-B and GDNF in Parkinson's disease models and does not report pharmacokinetic parameters for manf. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper investigates the mechanism of MANF-mediated degradation of alpha-synuclein (SNCA) via autophagy pathways, not the pharmacokinetic disposition (clearance, volume, etc.) of MANF itself. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper studies MANF (a neurotrophic factor) in a Parkinson's disease model, not the drug 'manf' (which is not a standard drug name, likely a confusion or placeholder for a different drug, but regardless, this is a neurobiology study, not a PK study). |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper is a review on environmental adversity, endoplasmic reticulum stress, and neurogenesis, and does not contain any pharmacokinetic data for manf. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper investigates the molecular mechanisms of alcohol-induced neural differentiation and ER stress in mice and cell lines, with no pharmacokinetic data for manf. |
| popPK | Zhao_2024 | irrelevant | 0 | 0 | The paper studies the neuroprotective mechanism of MANF (a neurotrophic factor) in cerebral ischemia, not the pharmacokinetics of a drug named manf. |
| popPK | Zhu_2016 | irrelevant | 0 | 0 | The paper investigates the anti-inflammatory signaling mechanisms of MANF in neural stem cells, not its pharmacokinetic disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmanf%5D&amp;body=Drug%3A%20manf%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_manf%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
