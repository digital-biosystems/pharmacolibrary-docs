<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Recombinant alpha 1-antitrypsin&quot;}]"></div>

# Recombinant alpha 1-antitrypsin

- **generic name:** Recombinant alpha 1-antitrypsin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05481](https://go.drugbank.com/drugs/DB05481) · **PubChem:** none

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
| 2026-12-13 17:38 | 4:23 | 0/0/0 | 0/0/0 | 0/0/0 | 109,689/4,136 | einfracz / qwen3.8-27b | 4 | 3/1 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 19 matched, 19 returned
- **screened:** 3  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bao_2025 | irrelevant | 0 | 0 | The paper is a clinical study on hemodynamic monitoring in sepsis shock and does not involve recombinant alpha-1 antitrypsin or pharmacokinetic modeling. |
| popPK | Chowanadisai_2003 | irrelevant | 0 | 0 | The study focuses on the stability of recombinant AAT in infant formula using in vitro digestion and biochemical assays, not on pharmacokinetic parameters. |
| popPK | Griffiths_2002 | irrelevant | 0 | 0 | The paper is a mechanistic study of protein structure and methionine oxidation kinetics, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Griffiths_2002_2 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of protein oxidation chemistry, not a pharmacokinetic study. |
| popPK | Huang_2009 | irrelevant | 0 | 0 | The paper focuses on bioreactor strategies for producing recombinant alpha-1 antitrypsin in plant cell cultures, not on its pharmacokinetics in a biological host. |
| popPK | Hubbard_1989 | irrelevant | 2 | 0 | The study reports qualitative and semi-quantitative changes in epithelial lining fluid (ELF) and serum levels (e.g., "40-fold increase", "detectable") but does not provide quantitative pharmacokinetic parameters such as clearance, volume of distribution, or half-life for recombinant alpha-1 antitrypsin. |
| popPK | Koyuturk_2022 | irrelevant | 0 | 0 | The paper describes the production and characterization of recombinant A1AT in CHO cells (in vitro) and does not report any pharmacokinetic parameters (CL, V, t1/2) in vivo. |
| popPK | Lemarchand_1992 | irrelevant | 0 | 0 | The study is an in vitro/ex vivo gene transfer experiment measuring protein secretion rates, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Luisetti_1990 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of elastase inhibitory activity and oxidant resistance, not a pharmacokinetic study reporting disposition parameters. |
| popPK | McDonald_2005 | irrelevant | 0 | 0 | The paper describes the production of recombinant alpha-1-antitrypsin in a plant cell bioreactor and does not report any pharmacokinetic parameters. |
| popPK | Pallister_2020 | irrelevant | 0 | 0 | The paper describes in vitro enzymatic modification and mass spectrometry analysis of glycosylation, not pharmacokinetic disposition parameters. |
| popPK | Rosenfeld_1991 | irrelevant | 0 | 0 | The study focuses on gene therapy and protein expression/secretion in cotton rats, not on the pharmacokinetic disposition parameters (CL, V, t1/2) of the drug itself. |
| popPK | Schapira_1987 | irrelevant | 0 | 0 | The paper reports in vitro kinetic constants (inhibition rates) and in vivo functional effects (blood pressure, thrombin time) of a recombinant alpha-1-antitrypsin mutant, but does not report pharmacokinetic disposition parameters (CL, V, t1/2) for the drug itself. |
| popPK | Silberstein_2018 | irrelevant | 0 | 0 | The paper describes the production and in vitro functional activity of recombinant alpha-1 antitrypsin but does not report any pharmacokinetic parameters (CL, V, t1/2, etc.). |
| popPK | Vogelmeier_1990 | irrelevant | 1 | 0 | The study focuses on recombinant SLPI as the subject drug, with recombinant alpha-1-antitrypsin serving only as a comparator for lymph-to-ELF ratios, and no quantitative PK parameters (CL, V, etc.) for rAAT are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brecombinant_alpha_1_antitrypsin%5D&amp;body=Drug%3A%20recombinant_alpha_1_antitrypsin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_recombinant_alpha_1_antitrypsin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
