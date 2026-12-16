<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Escherichia coli strain Nissle 1917&quot;}]"></div>

# Escherichia coli strain Nissle 1917

- **generic name:** Escherichia coli strain Nissle 1917
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16603](https://go.drugbank.com/drugs/DB16603) · **PubChem:** none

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
| 2026-12-13 10:07 | 5:57 | 0/0/0 | 0/0/0 | 0/0/0 | 135,210/7,203 | einfracz / qwen3.8-27b | 3 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 49 matched, 49 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cabral_2025 | irrelevant | 0 | 0 | The study focuses on the therapeutic effects of Klebsiella ARO112 in IBD mice, with E. coli Nissle 1917 mentioned only as a comparator for safety, and no pharmacokinetic parameters are reported. |
| popPK | Canale_2021 | irrelevant | 0 | 0 | The paper describes an immunotherapy study using engineered bacteria, not a pharmacokinetic study of Escherichia coli Nissle 1917 as a drug. |
| popPK | Chen_2025_2 | irrelevant | 0 | 0 | The paper describes a cancer immunotherapy study using E. coli Nissle 1917 as a delivery vehicle for nanoparticles, not a pharmacokinetic study of the bacterium itself as a drug. |
| popPK | Cherrak_2025 | irrelevant | 0 | 0 | The paper investigates the immunological mechanism of probiotic pathogen displacement in mice, not the pharmacokinetic disposition parameters of E. coli Nissle 1917. |
| popPK | Chi_2026 | irrelevant | 0 | 0 | The study describes the biological efficacy of an engineered probiotic strain (M12U) for urate degradation in mice, but does not report pharmacokinetic disposition parameters (CL, V, t1/2) for the bacteria itself as a drug substance. |
| popPK | Deng_2026 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy and immune response of an engineered bacterial delivery system in mice, rather than reporting quantitative pharmacokinetic parameters (CL, V, ka) for the bacteria itself. |
| popPK | Evbuomwan_2026 | irrelevant | 0 | 0 | The study focuses on the efficacy of an engineered probiotic for phenylketonuria management and does not report pharmacokinetic parameters (e.g., clearance, volume of distribution) for Escherichia coli Nissle 1917 as a drug. |
| popPK | Gao_2025 | irrelevant | 0 | 0 | The paper describes the use of E. coli Nissle 1917 as a vehicle for 5-HTP production in a depression model, not as the subject drug for which pharmacokinetic parameters (CL, V, etc.) are being estimated. |
| PGx | Gao_2025 | not_relevant | 0 | 0 | The paper describes metabolic engineering of a probiotic strain to produce a drug, not a pharmacogenomic analysis of host gene variants affecting the drug's PK or PD. |
| popPK | Hahn_2026 | irrelevant | 2 | 0 | The paper describes a theoretical/computational pharmacokinetic model for bacterial therapy, but no quantitative numeric disposition parameter values (e.g., specific CL or V numbers) are provided in the evidence. |
| popPK | Harimoto_2022 | irrelevant | 2 | 2 | The study focuses on the immunology and bioavailability (survival/clearance kinetics) of bacterial cells rather than the quantitative pharmacokinetic parameters (CL, Vd) of a chemical drug. |
| PGx | Jourová_2017 | not_relevant | 0 | 0 | The paper describes the effect of gut microbiota on CYP mRNA expression, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of Escherichia coli Nissle 1917. |
| popPK | Kunes_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 5-aminosalicylic acid, with Escherichia coli Nissle 1917 serving only as a co-administered probiotic comparator, not the subject drug. |
| popPK | Lan_2026 | irrelevant | 0 | 0 | The paper describes a synthetic biology application (engineered living vehicle) for osteomyelitis treatment in rats, reporting efficacy and bone regeneration outcomes, but does not provide pharmacokinetic parameters (CL, V, etc.) for the E. coli Nissle 1917 strain itself. |
| popPK | Larsson_2026 | irrelevant | 0 | 0 | The paper is a microbiology study focused on phage-steering and bacterial colonization dynamics in mice, not a pharmacokinetic study of the bacterium as a drug. |
| PGx | Lei_2016 | not_relevant | 0 | 0 | The paper discusses the probiotic efficacy of E. coli Nissle 1917 against norovirus infection and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper describes a microbiome intervention for colitis therapy, not a pharmacokinetic study of Escherichia coli strain Nissle 1917 as a drug. |
| PGx | Li_2026 | not_relevant | 0 | 0 | The paper describes a biohybrid microrobot for cancer immunotherapy, not a pharmacogenomic study of *E. coli* Nissle 1917 as a drug or its PK/PD parameters influenced by gene variants. |
| popPK | Lian_2026 | irrelevant | 0 | 0 | The paper describes an engineered probiotic (E. coli Nissle 1917) used as a delivery vehicle for cancer immunotherapy, not a pharmacokinetic study of the bacterial strain itself, and reports no disposition parameters (CL, V, ka). |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper describes a radiobiological and immunological therapeutic strategy using *E. coli* Nissle 1917, containing no pharmacokinetic disposition parameters (CL, V, etc.) for the strain. |
| popPK | Luo_2025 | irrelevant | 0 | 0 | The study investigates the therapeutic efficacy of the probiotic in mice for diabetes management and does not report pharmacokinetic parameters (CL, V, etc.) for the bacterium or its secreted GLP-1. |
| PGx | Matuskova_2009 | not_relevant | 0 | 0 | The study investigates the effect of a probiotic on host (rat) CYP enzymes, not the pharmacogenomics of the probiotic itself. |
| popPK | Matuskova_2014 | irrelevant | 0 | 0 | The study investigates the effect of E. coli Nissle 1917 as a probiotic on the pharmacokinetics of amiodarone, not the pharmacokinetic parameters of E. coli Nissle 1917 itself. |
| popPK | Matuskova_2017 | irrelevant | 1 | 0 | The study measures the pharmacokinetics of the drug amiodarone in rats, with Escherichia coli Nissle 1917 mentioned only as a previously tested comparator strain. |
| popPK | Nzakizwanayo_2015 | irrelevant | 0 | 0 | The study investigates the mechanistic effect of the bacterium E. coli Nissle 1917 on serotonin pharmacology in mouse tissue, not the pharmacokinetics of the bacterium itself as a drug. |
| popPK | Palenca_2026 | irrelevant | 0 | 0 | The paper is a perspective on engineered probiotics as vaccine vectors and does not report pharmacokinetic disposition parameters (CL, V, etc.) for Escherichia coli Nissle 1917. |
| popPK | Patil_2023 | irrelevant | 0 | 0 | The paper is a general review of engineered bacteria as drug delivery systems and does not report specific quantitative pharmacokinetic parameters for the E. coli Nissle 1917 strain. |
| popPK | Redenti_2024 | irrelevant | 0 | 0 | The paper focuses on the immunological efficacy of E. coli Nissle 1917 as a cancer vaccine in mice, not on pharmacokinetic parameters (CL, V, etc.) for a drug. |
| popPK | Stritzker_2007 | irrelevant | 0 | 0 | The study describes tumor colonization and gene expression dynamics, not pharmacokinetic parameters like clearance, volume, or half-life. |
| popPK | Tong_2023 | irrelevant | 0 | 0 | The paper describes the metabolic engineering of E. coli Nissle 1917 for purine degradation and its efficacy in a Drosophila model, but it does not report pharmacokinetic disposition parameters (CL, V, ka, etc.) for the strain itself as a drug. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper reports the therapeutic efficacy of a probiotic strain in a radiation enteritis model, not quantitative pharmacokinetic disposition parameters (CL, V, ka, etc.) for the bacteria as a drug. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | This is a microbiome/immunology study using EcN Nissle 1917 as an engineered probiotic vector, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for the bacteria as a drug. |
| popPK | Windemuth_2024 | irrelevant | 0 | 0 | The paper studies E. coli Nissle 1917 as a probiotic therapeutic agent in a cancer model, not as a small molecule drug for which population pharmacokinetic parameters (CL, V, etc.) are derived. |
| popPK | Xie_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of urokinase (uPA) delivered by E. coli Nissle 1917-propelled micromotors, not the pharmacokinetic parameters of the bacteria itself. |
| popPK | Yin_2026 | irrelevant | 0 | 0 | The paper focuses on the antitumor efficacy and immune response of a photosensitized bacterial construct, not on the quantitative pharmacokinetic parameters (CL, V, etc.) of the bacterium itself. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study investigates the immunological mechanism of a probiotic strain in an animal infection model and does not report pharmacokinetic parameters. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper describes a phenotypic screening method using FTIR spectroscopy for bacterial fitness, not the pharmacokinetic parameters (CL, V, t1/2) of the drug Escherichia coli Nissle 1917. |
| popPK | Zhu_2024 | irrelevant | 0 | 0 | The study investigates the immunological mechanisms of extracellular vesicles in sepsis, not the pharmacokinetic disposition parameters (CL, V, etc.) of E. coli Nissle 1917. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The paper describes the engineering of E. coli Nissle 1917 as a delivery chassis for a nanobody and its therapeutic efficacy in colitis, but does not report pharmacokinetic parameters (CL, V, etc.) for the bacteria itself or its metabolites. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bescherichia_coli_strain_nissle_1917%5D&amp;body=Drug%3A%20escherichia_coli_strain_nissle_1917%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_escherichia_coli_strain_nissle_1917%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
