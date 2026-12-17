<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Asparagine&quot;}]"></div>

# D-Asparagine

- **generic name:** D-Asparagine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03943](https://go.drugbank.com/drugs/DB03943) · **PubChem:** [CID 439600](https://pubchem.ncbi.nlm.nih.gov/compound/439600)
- **molar mass:** 132.1179 g/mol (C4H8N2O3) — DrugBank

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
| 2026-12-15 18:03 | 7:43 | 0/0/0 | 0/0/0 | 0/0/0 | 246,687/5,966 | einfracz / qwen3.8-27b | 8 | 0/8 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 130 matched, 41 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Boess_1997.pdf` | Boess FG et al., Analysis of the ligand binding site of…, Neuropharmacology (1997) | pd | 4 | [10.1016/s0028-3908(97)00044-0](https://doi.org/10.1016/s0028-3908(97)00044-0) | [9225289](https://www.ncbi.nlm.nih.gov/pubmed/9225289) | metadata signals extractable PD data (concentrationeffect) |

<sub>queue written 2026-12-15 18:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Algov_2026 | irrelevant | 0 | 0 | The paper describes a protease activity mapping platform for tumor detection and does not involve d_asparagine or any pharmacokinetic parameters. |
| popPK | Boess_1997 | irrelevant | 0 | 0 | The paper is a mechanistic study on 5-HT3 receptor mutagenesis and does not involve d_asparagine pharmacokinetics. |
| popPK | Cantwell_2026 | irrelevant | 0 | 0 | The paper focuses on the structural and mechanistic study of a GlyT2 inhibitor for neuropathic pain and does not report pharmacokinetic parameters for d_asparagine. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper focuses on the molecular basis of antibody polyreactivity and does not contain any pharmacokinetic data for d_asparagine. |
| popPK | Christensen_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methotrexate (MTX) and the impact of hypoalbuminemia (caused by asparaginase) on MTX clearance, not on the pharmacokinetic parameters of d_asparagine itself. |
| popPK | Dam_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for peg-asparaginase (an enzyme), not for the drug d-asparagine. |
| popPK | Dreute_2025 | irrelevant | 0 | 0 | The paper focuses on the synergistic metabolic effects of (R)-GNE-140 and BMS-986205 in cancer cells and does not mention d_asparagine or report any pharmacokinetic parameters for it. |
| PGx | Duarte_2025 | not_relevant | 0 | 0 | The paper discusses the chemical stability of an HIV peptide drug (CIGB-210) and the effect of D-asparagine substitution on that stability, not the pharmacokinetics or pharmacodynamics of the drug L-asparagine (or d-asparagine as a drug) in relation to human genetic variants. |
| popPK | El-Shanshoury_2025 | irrelevant | 0 | 0 | The paper characterizes the production and in-vitro bioactivity of L-asparaginase (an enzyme) and does not report pharmacokinetic parameters for d-asparagine. |
| popPK | Fukae_2026 | irrelevant | 0 | 0 | The study uses d-asparagine as a diagnostic biomarker for GFR estimation and does not report pharmacokinetic disposition parameters (CL, V, ka, etc.) for the drug. |
| popPK | Guerra_2025 | irrelevant | 0 | 0 | The paper describes an antibody-drug conjugate (CDX0239-PBD) for ALK-expressing cancers and does not mention d_asparagine or its pharmacokinetics. |
| popPK | Haymer_2026 | irrelevant | 0 | 0 | The paper studies amprenavir and its analogues, not d_asparagine. |
| popPK | Jia_2025 | irrelevant | 0 | 0 | The paper focuses on the formulation of enrofloxacin and colistin, not the pharmacokinetics of d_asparagine. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The paper describes a covalent inhibitor of fucosyltransferase 8 (FUT8) and its effects on glycosylation, with no mention of d_asparagine or its pharmacokinetics. |
| popPK | Kimura_2023 | irrelevant | 0 | 0 | The paper discusses D-Serine, not D-Asparagine, and focuses on renal physiology rather than PK parameters for the target drug. |
| popPK | Koh_2025 | irrelevant | 0 | 0 | The study evaluates pegaspargase (asparaginase), not d_asparagine, and reports enzyme activity rather than d_asparagine pharmacokinetic parameters. |
| popPK | Krishnan_2025 | irrelevant | 0 | 0 | The paper describes the design of de novo antibiotics using deep learning and is unrelated to the pharmacokinetics of d_asparagine. |
| popPK | Králová_2026 | irrelevant | 0 | 0 | The paper investigates creatine analogues and transporters, not the pharmacokinetics of d_asparagine. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The paper focuses on tau protein proteomics in neurodegenerative diseases and does not study the pharmacokinetics of d_asparagine. |
| popPK | Lin_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the enzyme JZP-458 (asparaginase), not for the substrate drug d_asparagine. |
| popPK | Lin_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for JZP458 (an asparaginase enzyme), not for the drug d_asparagine. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper describes the discovery of a TRPV1 pentapeptide inhibitor for allergic skin disorders and contains no pharmacokinetic data for d_asparagine. |
| popPK | Maqsood_2020 | irrelevant | 0 | 0 | The paper characterizes an enzyme (L-asparaginase) and its kinetic properties (Km, Vmax) in vitro, rather than reporting pharmacokinetic parameters (CL, V, t1/2) for the drug d_asparagine in a biological system. |
| popPK | Panetta_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of asparaginase (pegaspargase/erwinase) and its effect on depleting asparagine, rather than the pharmacokinetics of d-asparagine as a subject drug. |
| popPK | Sethuramalingam_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of asparaginase (an enzyme), not the drug L-asparagine (or D-asparagine). |
| popPK | Sharma_2026 | irrelevant | 0 | 0 | The paper is a computational study on PD-1 inhibitors (Mahuannin D) and does not involve d_asparagine or its pharmacokinetics. |
| popPK | Siebel_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PEGylated Asparaginase (an enzyme), not the drug L-asparagine (or D-asparagine). |
| popPK | Spanke_2026 | irrelevant | 0 | 0 | The paper focuses on antibody developability and framework region analysis, containing no pharmacokinetic data for d_asparagine. |
| popPK | Tanaka_2025 | irrelevant | 2 | 0 | The study uses d-asparagine as a diagnostic marker for GFR and urine volume estimation, not to characterize its population pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Tanaka_2025_2 | irrelevant | 0 | 0 | The paper discusses d-asparagine as a biomarker for GFR (clearance) rather than a drug subject to pharmacokinetic modeling, and no specific PK parameter values (CL, V, etc.) for d-asparagine are provided in the text. |
| popPK | Taniguchi_2023 | irrelevant | 2 | 8 | The study reports renal clearance (GFR) of D-asparagine as a biomarker for kidney function, not pharmacokinetic disposition parameters (CL, V, ka, half-life) for D-asparagine as a drug. |
| popPK | Varga_2025 | irrelevant | 0 | 0 | The paper describes the structure-guided design of an opioid receptor partial agonist (C6-Quino) and contains no pharmacokinetic data for d_asparagine. |
| popPK | Würthwein_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for PEGylated Asparaginase (an enzyme drug), not for the amino acid d_asparagine. |
| popPK | Würthwein_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for PEGylated asparaginase (an enzyme), not the amino acid L-asparagine. |
| popPK | Yao_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the antibody SIG001, not d_asparagine. |
| popPK | Zemheri-Navruz_2026 | irrelevant | 0 | 0 | The study investigates the toxicity of acrylamide and the protective effects of vanillic acid in Drosophila, with no mention of d_asparagine or its pharmacokinetics. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is a metabolomic and genetic study of purine metabolism in kidney disease, not a pharmacokinetic study of d_asparagine. |
| popPK | Świerczek_2024 | irrelevant | 0 | 0 | The paper is a general review of pharmacometrics in autoimmune diseases and does not report specific quantitative PK parameters for d_asparagine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_asparagine%5D&amp;body=Drug%3A%20d_asparagine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_asparagine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
