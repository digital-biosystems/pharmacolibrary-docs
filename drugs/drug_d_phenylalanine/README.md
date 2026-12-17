<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Phenylalanine&quot;}]"></div>

# D-Phenylalanine

- **generic name:** D-Phenylalanine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02556](https://go.drugbank.com/drugs/DB02556) · **PubChem:** [CID 71567](https://pubchem.ncbi.nlm.nih.gov/compound/71567)
- **molar mass:** 165.1891 g/mol (C9H11NO2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Phenylalanine">Wikipedia</a></small></p>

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
| 2026-12-15 16:16 | 7:18 | 0/0/0 | 0/0/0 | 0/0/0 | 228,685/7,819 | einfracz / qwen3.8-27b | 4 | 2/2 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 68 matched, 59 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kim_1991.pdf` | Kim KH et al., Slow inward current induced by achatin-…, European journal of pharmac… (1991) | pd | 5 | [10.1016/0014-2999(91)90129-e](https://doi.org/10.1016/0014-2999(91)90129-e) | [1711979](https://www.ncbi.nlm.nih.gov/pubmed/1711979) | metadata signals extractable PD data (Emax) |
| `Akiyoshi_1995.pdf` | Akiyoshi M et al., A new hypoglycemic agent, A-4166, inhib…, The American journal of phy… (1995) | pd | 4 | [10.1152/ajpendo.1995.268.2.E185](https://doi.org/10.1152/ajpendo.1995.268.2.E185) | [7864093](https://www.ncbi.nlm.nih.gov/pubmed/7864093) | metadata signals extractable PD data (IC50) |
| `Dutta_1990.pdf` | Dutta AS et al., Novel inhibitors of human renin. Cyclic…, Journal of medicinal chemis… (1990) | pd | 4 | [10.1021/jm00171a033](https://doi.org/10.1021/jm00171a033) | [2202828](https://www.ncbi.nlm.nih.gov/pubmed/2202828) | metadata signals extractable PD data (IC50) |
| `Pettibone_1991.pdf` | Pettibone DJ et al., Bradykinin agonist activity of a novel,…, European journal of pharmac… (1991) | pd | 4 | [10.1016/0014-2999(91)90435-s](https://doi.org/10.1016/0014-2999(91)90435-s) | [1893911](https://www.ncbi.nlm.nih.gov/pubmed/1893911) | metadata signals extractable PD data (EC50) |
| `Takanohashi_2010.pdf` | Takanohashi T et al., Inhibition of human liver microsomal CY…, The Journal of pharmacy and… (2010) | pd | 4 | [10.1211/jpp.62.05.0005](https://doi.org/10.1211/jpp.62.05.0005) | [20609060](https://www.ncbi.nlm.nih.gov/pubmed/20609060) | metadata signals extractable PD data (IC50) |
| `Takanohashi_2007.pdf` | Takanohashi T et al., Prediction of the metabolic interaction…, Drug metabolism and pharmac… (2007) | pgx | 7 | [10.2133/dmpk.22.409](https://doi.org/10.2133/dmpk.22.409) | [18159128](https://www.ncbi.nlm.nih.gov/pubmed/18159128) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |

<sub>queue written 2026-12-15 16:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akiyoshi_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of channel inhibition, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Alanazi_2025 | irrelevant | 0 | 0 | The paper is a review of Nateglinide (a derivative of D-phenylalanine), not a pharmacokinetic study of D-phenylalanine itself, and contains no quantitative PK parameters for the subject drug. |
| popPK | Azizeh_1997 | irrelevant | 0 | 0 | The paper studies glucagon analogues with D-phenylalanine substitutions for receptor binding and is not a pharmacokinetic study of D-phenylalanine. |
| popPK | Bai_2015 | irrelevant | 0 | 0 | The paper is a phytochemical study isolating compounds from Lepidium meyenii, where d-phenylalanine is merely identified as a constituent (compound 12) and not the subject of any pharmacokinetic analysis. |
| popPK | Başaran_2016 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis and in vitro antiviral activity of novel compounds derived from D-phenylalanine, not a pharmacokinetic study of D-phenylalanine itself. |
| popPK | Beierwaltes_1987 | irrelevant | 0 | 0 | The study investigates bradykinin analogs as pharmacological tools in dogs, and D-phenylalanine is only mentioned as a structural component of the analogs, not as the subject drug for PK analysis. |
| popPK | Burkhart_2004 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro biological evaluation of doxorubicin-peptide conjugates, with D-phenylalanine mentioned only as a structural component of a peptide, not as the subject drug for pharmacokinetic analysis. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper describes a drug delivery system for dabrafenib and doxorubicin where D-phenylalanine is merely a structural component of the peptide carrier, not the subject of pharmacokinetic analysis. |
| popPK | Dutta_1990 | irrelevant | 0 | 0 | The paper describes the synthesis and enzymatic inhibition of cyclic peptides containing D-phenylalanine, not the pharmacokinetics of D-phenylalanine itself. |
| popPK | Egger_2002 | irrelevant | 0 | 0 | The paper studies integrin antagonists (TR14035 and compound 1) for cell adhesion, not the pharmacokinetics of d-phenylalanine. |
| popPK | Fourcroy_1980 | irrelevant | 0 | 0 | The paper studies the enzyme L-phenylalanine ammonia-lyase in radish seedlings, not the pharmacokinetics of the drug d-phenylalanine. |
| popPK | Gong_2022 | irrelevant | 0 | 0 | The paper is a natural product isolation and in vitro cytotoxicity/antioxidant study, not a pharmacokinetic study of d-phenylalanine. |
| popPK | Hinkle_2011 | irrelevant | 0 | 0 | The paper is an in-vitro receptor pharmacology study focusing on melanocortin receptor chimeras, not a pharmacokinetic study of d-phenylalanine. |
| popPK | Hirschberg_2000 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of nateglinide (a D-phenylalanine derivative) and metformin, not D-phenylalanine itself, and no PK parameters for D-phenylalanine are reported. |
| popPK | Hu_2001 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of nateglinide (a D-phenylalanine derivative) on insulin secretion, not a pharmacokinetic study of D-phenylalanine. |
| popPK | Hu_2003 | irrelevant | 0 | 0 | The paper studies nateglinide (a D-phenylalanine derivative) and focuses on receptor binding and pharmacodynamics, not the pharmacokinetic disposition parameters of D-phenylalanine itself. |
| popPK | Ikenoue_2000 | irrelevant | 0 | 0 | The paper is a review of the pharmacology of nateglinide (a D-phenylalanine derivative) and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for D-phenylalanine itself. |
| popPK | Kalghatgi_1975 | irrelevant | 0 | 0 | The paper describes the purification and kinetic properties of an enzyme (phenylalanine ammonia-lyase) and uses D-phenylalanine only as an inhibitor in in-vitro enzyme assays, not as a subject for pharmacokinetic analysis. |
| popPK | Kamatani_1991 | irrelevant | 0 | 0 | The paper describes the isolation and neurophysiological effects of a peptide containing D-phenylalanine, not the pharmacokinetics of D-phenylalanine itself. |
| popPK | Kersemans_2005 | irrelevant | 2 | 0 | The study focuses on the dosimetry and imaging characteristics of a radiolabeled tracer (123I-2-iodo-D-phenylalanine) in mice, not the population pharmacokinetic parameters (CL, V, etc.) of the drug d-phenylalanine itself. |
| popPK | Kersemans_2006 | irrelevant | 2 | 0 | The study focuses on the biodistribution and tumor uptake of radiolabeled 2-iodo-D-phenylalanine (a diagnostic analog) in mice, not the pharmacokinetic parameters (CL, V, etc.) of d-phenylalanine itself, and no numeric PK values are provided in the evidence. |
| popPK | Khan_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and antimicrobial/anticancer activity of peptide analogs, not the pharmacokinetics of d-phenylalanine. |
| popPK | Kim_1991 | irrelevant | 0 | 0 | The paper is an in-vitro structure-activity relationship study on neuroactive peptides in snail neurons, not a pharmacokinetic study of d-phenylalanine. |
| popPK | Kim_1991_2 | irrelevant | 0 | 0 | The paper describes the pharmacological mechanism of a peptide containing D-phenylalanine on snail neurons, not the pharmacokinetics of D-phenylalanine itself. |
| PGx | Koetsier_2011 | not_relevant | 0 | 0 | The paper describes the enzymatic synthesis of aminoacyl-CoA by a fungal enzyme and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of D-phenylalanine in humans. |
| popPK | Mann_1986 | irrelevant | 0 | 0 | The paper studies the mechanism of action of vasopressin analogs on water flux in toad urinary bladder, not the pharmacokinetics of d-phenylalanine. |
| popPK | Mirzaei_2025 | irrelevant | 0 | 0 | The paper studies a radiotheranostic agent for glioblastoma where D-phenylalanine is merely a structural component of the targeting peptide, not the subject of pharmacokinetic analysis. |
| popPK | Patel_2013 | irrelevant | 0 | 0 | The paper reports in vitro synthesis and enzymatic inhibition data (IC50) for HCV NS5B polymerase, not pharmacokinetic parameters for d-phenylalanine. |
| popPK | Pattarini_1998 | irrelevant | 0 | 0 | The paper investigates the mechanism of HIV-1 gp120 binding to NMDA receptors and does not report pharmacokinetic parameters for d_phenylalanine. |
| popPK | Pettibone_1991 | irrelevant | 0 | 0 | The paper studies the pharmacological activity of a synthetic oxytocin antagonist (L-366,811) in rat uterine slices, not the pharmacokinetics of d-phenylalanine. |
| popPK | Schwanstecher_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor binding and channel inhibition, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Song_2005 | irrelevant | 0 | 0 | The study focuses on gemcitabine prodrugs using D-phenylalanine as a promoiet, not the pharmacokinetics of D-phenylalanine itself. |
| PGx | Takanohashi_2007 | not_relevant | 0 | 0 | The paper focuses on drug-drug interactions (inhibition of CYP enzymes by other drugs) affecting nateglinide metabolism, not on pharmacogenomic effects (gene variants) on d-phenylalanine or nateglinide PK/PD. |
| popPK | Takanohashi_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP inhibition by nateglinide and its metabolite, not a pharmacokinetic study of d_phenylalanine. |
| PGx | Takanohashi_2010 | not_relevant | 0 | 0 | The paper investigates CYP inhibition by nateglinide and its metabolite, not the pharmacogenomics of d-phenylalanine. |
| popPK | Takeuchi_1992 | irrelevant | 0 | 0 | The paper describes the neurophysiological effects of a peptide containing D-phenylalanine in Achatina neurones, not the pharmacokinetics of D-phenylalanine itself. |
| popPK | Valderrama_2016 | irrelevant | 0 | 0 | The paper reports in vitro cytotoxic activity (IC50) of synthesized compounds containing d-phenylalanine moieties, not the pharmacokinetic parameters of d-phenylalanine itself. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper describes a chemical biology platform for drug discovery using d-phenylalanine as a reagent, not a pharmacokinetic study of d-phenylalanine. |
| popPK | Wirtz_2018 | irrelevant | 0 | 0 | The study focuses on PSMA inhibitors for prostate cancer imaging, where d-phenylalanine is merely a structural component of the ligand, not the subject of a pharmacokinetic study. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The paper reports in vitro enzyme inhibition (IC50) of xanthine oxidase by synthetic derivatives, not pharmacokinetic parameters for d-phenylalanine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_phenylalanine%5D&amp;body=Drug%3A%20d_phenylalanine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_phenylalanine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
