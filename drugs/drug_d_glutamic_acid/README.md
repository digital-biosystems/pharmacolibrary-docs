<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Glutamic Acid&quot;}]"></div>

# D-Glutamic Acid

- **generic name:** D-Glutamic Acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02517](https://go.drugbank.com/drugs/DB02517) · **PubChem:** [CID 23327](https://pubchem.ncbi.nlm.nih.gov/compound/23327)
- **molar mass:** 147.1293 g/mol (C5H9NO4) — DrugBank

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
| 2026-12-15 17:25 | 6:01 | 0/0/0 | 0/0/0 | 0/0/0 | 133,960/6,019 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 39 matched, 42 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Aherne_1996.pdf` | Aherne GW et al., Immunoreactive dUMP and TTP pools as an…, Biochemical pharmacology (1996) | pd | 5 | [10.1016/0006-2952(96)00035-4](https://doi.org/10.1016/0006-2952(96)00035-4) | [8787544](https://www.ncbi.nlm.nih.gov/pubmed/8787544) | metadata signals extractable PD data (IC50) |
| `Vaganay_1996.pdf` | Vaganay S et al., Study of the reaction mechanism of the…, Microbial drug resistance (… (1996) | pd | 4 | [10.1089/mdr.1996.2.51](https://doi.org/10.1089/mdr.1996.2.51) | [9158722](https://www.ncbi.nlm.nih.gov/pubmed/9158722) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 17:25 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aherne_1996 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of thymidylate synthase inhibition by antifolates in mouse cells and does not report pharmacokinetic parameters for d-glutamic acid. |
| popPK | Barreteau_2012 | irrelevant | 0 | 0 | The paper is an in-vitro enzymology study of MurD ligase inhibitors, not a pharmacokinetic study of D-glutamic acid. |
| popPK | Chan_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Depsipeptide (FR901228), not d-glutamic acid, which is only used as an internal standard. |
| PGx | Chua_2025 | not_relevant | 0 | 0 | The paper compares pharmacokinetics of different PEGylated enzyme variants in mice but does not report any pharmacogenomic effects (gene variants) on the PK/PD of d-glutamic acid. |
| popPK | Galli_2024 | irrelevant | 0 | 0 | The study investigates the mechanism of glutamate transporter trafficking and cellular uptake in pancreatic islets, not the systemic pharmacokinetic disposition parameters (CL, V, etc.) of d-glutamic acid. |
| popPK | He_2026 | irrelevant | 0 | 0 | The study is a mechanistic investigation of a traditional Chinese medicine formula in Alzheimer's disease models and does not report pharmacokinetic parameters for d-glutamic acid. |
| popPK | Holzleitner_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of radiolabeled CCK-2R targeting peptides (radiohybrids), not the disposition of D-glutamic acid itself. |
| popPK | Holzleitner_2024 | irrelevant | 0 | 0 | The paper studies radiolabeled minigastrin analogs (peptides) for cancer therapy, not the pharmacokinetics of the drug d_glutamic_acid. |
| popPK | Hrast_2019 | irrelevant | 0 | 0 | The paper is a mechanistic enzymology study on bacterial Mur ligases and does not report pharmacokinetic parameters for D-glutamic acid. |
| popPK | Humljan_2008 | irrelevant | 0 | 0 | The paper describes the synthesis and biochemical evaluation of D-glutamic acid derivatives as enzyme inhibitors (IC50), not the pharmacokinetics of D-glutamic acid itself. |
| popPK | Kaur_2015 | irrelevant | 0 | 0 | The paper describes structural characterization of a monoclonal antibody using chemical labeling, not the pharmacokinetics of d-glutamic acid. |
| popPK | Kazuta_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of radiolabeled PSMA-targeting ligands where d-glutamic acid is merely a structural linker component, not the subject drug. |
| popPK | Kazuta_2025 | irrelevant | 0 | 0 | The paper studies PSMA-targeting radioligands where d-glutamic acid is a structural linker component, not the subject drug for pharmacokinetic parameter extraction. |
| PGx | Kossatz_2013 | not_relevant | 0 | 0 | The paper investigates the chemical structure of peptide imaging probes (specifically spacer sequences containing d-glutamic acid) and their pharmacokinetic properties in mice, but does not report on human pharmacogenomic variants affecting the PK/PD of d-glutamic acid as a drug. |
| popPK | Ksander_1985 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro/in vivo pharmacological activity (ACE inhibition) of D-glutamic acid dipeptides, not the pharmacokinetic disposition parameters of D-glutamic acid itself. |
| popPK | Kumar_2025 | irrelevant | 0 | 0 | The study is a computational investigation of glutamate racemase inhibitors in bacteria and contains no pharmacokinetic data for d-glutamic acid. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The study is a mechanistic/metabolomic analysis in rats where D-glutamic acid is only mentioned as a metabolic pathway associated with identified metabolites, not as a subject drug with PK parameters. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper focuses on the discovery of a TRPV1 pentapeptide inhibitor and its anti-allergic efficacy, containing no pharmacokinetic data for d-glutamic acid. |
| popPK | London_1979 | irrelevant | 0 | 0 | The study is an in-vitro receptor binding assay measuring inhibition potency and cooperativity, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Martinez_2020 | irrelevant | 0 | 0 | The paper focuses on the antimicrobial mechanism of action of BSTHQ derivatives targeting bacterial enzymes (MurD/GlmU) and does not report pharmacokinetic parameters for D-glutamic acid. |
| popPK | Menter_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of aminopterin (AMT) enantiomers, not d-glutamic acid, which is only mentioned as part of the chemical name of the investigational drug. |
| popPK | Piris-Gimenez_2009 | irrelevant | 0 | 0 | The paper studies the virulence mechanism of Bacillus anthracis capsule (poly-D-glutamate) in a mouse model, not the pharmacokinetics of D-glutamic acid as a drug. |
| popPK | Raj_2001 | irrelevant | 2 | 0 | The study describes qualitative changes in plasma concentration and excretion percentages following an oral load but does not report quantitative pharmacokinetic parameters such as clearance (CL), volume of distribution (V), or half-life. |
| popPK | Richter_2009 | irrelevant | 0 | 0 | The paper describes the mechanism of capsule anchoring in Bacillus anthracis and the inhibition of the enzyme CapD, not the pharmacokinetics of D-glutamic acid. |
| popPK | Sayaf_2024 | irrelevant | 0 | 0 | The paper is a computational study on PHD inhibitors and does not report pharmacokinetic parameters for d_glutamic_acid. |
| popPK | Seal_1998 | irrelevant | 0 | 0 | The paper describes the cloning and characterization of a glutamate transporter gene in Drosophila, not the pharmacokinetics of D-glutamic acid. |
| popPK | Sharma_2020 | irrelevant | 0 | 0 | The paper investigates the immunological mechanism of the Bacillus anthracis capsule (poly-γ-D-glutamic acid) in evading phagocytosis, not the pharmacokinetics of D-glutamic acid as a drug. |
| popPK | Strancar_2006 | irrelevant | 0 | 0 | The paper describes the synthesis of enzyme inhibitors (MurD) and reports IC50 values, which are pharmacodynamic/efficacy metrics, not pharmacokinetic disposition parameters for d-glutamic acid. |
| popPK | Sutherland_2008 | irrelevant | 0 | 0 | The study examines the distribution of a bacterial capsular polypeptide (poly-gamma-D-glutamic acid) in mice, not the pharmacokinetics of the drug D-glutamic acid. |
| popPK | Sutherland_2009 | irrelevant | 0 | 0 | The study focuses on the cellular uptake and degradation of poly-gamma-D-glutamic acid (a polymer) in macrophage cell lines, not the pharmacokinetics of the small molecule D-glutamic acid. |
| popPK | Tanner_1996 | irrelevant | 0 | 0 | The paper describes the synthesis and enzymatic inhibition of a bacterial enzyme (MurD) using D-glutamic acid analogs, not the pharmacokinetics of D-glutamic acid as a drug. |
| popPK | Tomasić_2011 | irrelevant | 0 | 0 | The paper describes the structure-based design and in vitro enzymatic inhibition of MurD by D-glutamic acid derivatives, containing no pharmacokinetic data. |
| popPK | Tomašić_2012 | irrelevant | 0 | 0 | The paper describes the synthesis and antibacterial activity of a d-glutamic acid-containing inhibitor, not the pharmacokinetics of d-glutamic acid itself. |
| popPK | Vaganay_1996 | irrelevant | 0 | 0 | The paper describes the in vitro reaction mechanism of the enzyme MurD in E. coli, not the pharmacokinetics of D-glutamic acid in a biological subject. |
| popPK | Wang_2004 | irrelevant | 0 | 0 | The paper describes an immunological study on antibody induction against a bacterial capsule component, not the pharmacokinetics of D-glutamic acid. |
| popPK | Wu_2005 | irrelevant | 0 | 0 | The study is an in-vitro antiviral efficacy and synthesis study for a nucleoside analogue (beta-L-D4A) derived from D-glutamic acid, not a pharmacokinetic study of D-glutamic acid itself. |
| popPK | de_2002 | irrelevant | 0 | 0 | The paper describes D-glutamic acid analogues as antibacterial enzyme inhibitors (glutamate racemase inhibitors) and reports in vitro/in vivo efficacy data, not the pharmacokinetic disposition parameters of D-glutamic acid itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_glutamic_acid%5D&amp;body=Drug%3A%20d_glutamic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_glutamic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
