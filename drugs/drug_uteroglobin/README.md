<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Uteroglobin&quot;}]"></div>

# Uteroglobin

- **generic name:** Uteroglobin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14880](https://go.drugbank.com/drugs/DB14880) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Uteroglobin">Wikipedia</a></small></p>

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
| 2026-12-13 11:13 | 6:39 | 0/0/0 | 0/0/0 | 0/0/0 | 86,167/4,088 | einfracz / qwen3.8-27b | 3 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 28 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Andersson_1994.pdf` | Andersson O et al., Heterologous expression of human uterog…, The Journal of biological c… (1994) | pd | 4 |  | [7518449](https://www.ncbi.nlm.nih.gov/pubmed/7518449) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 11:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Billiar_1978 | irrelevant | 2 | 0 | The study measures the pharmacokinetics of progesterone and 20alpha-hydroxypregn-4-en-3-one (ligands), not uteroglobin (the protein/subject drug), and does not report quantitative disposition parameters for uteroglobin itself. |
| popPK | Bin_2003 | irrelevant | 0 | 0 | The paper describes the identification and characterization of a new protein ligand-receptor pair (UGRP1-MARCO) and does not contain pharmacokinetic data for uteroglobin. |
| popPK | Burmeister_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of pitrakinra (an IL-4/13 antagonist), not uteroglobin. |
| popPK | Carrer_2020 | irrelevant | 0 | 0 | The paper investigates antisense oligonucleotides in a mouse asthma model and does not involve the drug uteroglobin or its pharmacokinetics. |
| popPK | Chen_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of dexamethasone's effect on mouse airway epithelial progenitor cells and does not report any pharmacokinetic parameters for uteroglobin. |
| popPK | Chen_2016 | irrelevant | 0 | 0 | The paper focuses on IL-17 receptor signaling and immune defense in mice, containing no data regarding the pharmacokinetics of uteroglobin. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper investigates the role of SCGB1A1 (uteroglobin) in splenic immune dysfunction in a rat COPD model, focusing on gene expression and cellular mechanisms rather than pharmacokinetic parameters. |
| popPK | Choi_2018 | irrelevant | 0 | 0 | The paper concerns Astatine-211 labeled anti-HER2 antibodies and does not involve uteroglobin. |
| popPK | Crother_2004 | irrelevant | 0 | 0 | The paper analyzes Borrelia burgdorferi antigenic composition in rabbit skin and contains no pharmacokinetic data for uteroglobin. |
| popPK | Kamal_2006 | irrelevant | 0 | 0 | The paper is a mechanistic study of receptor binding and cell signaling (FPRL-1) and does not report any pharmacokinetic parameters for uteroglobin. |
| PGx | Leung_2013 | not_relevant | 0 | 0 | The paper uses the UGB gene variant as a predictor for diabetic kidney disease risk using machine learning; it does not report a pharmacokinetic or pharmacodynamic effect of uteroglobin as a drug. |
| popPK | Little_1975 | irrelevant | 0 | 0 | The paper focuses on progesterone pharmacokinetics and metabolism, mentioning uteroglobin only as a protein response indicator rather than characterizing its own pharmacokinetic parameters. |
| popPK | Lukinskiene_2011 | irrelevant | 0 | 0 | The paper investigates the antimicrobial function of PLUNC, not the pharmacokinetics of uteroglobin. |
| popPK | Lwin_2020 | irrelevant | 0 | 0 | The study focuses on an anti-CEA nanobody probe in a mouse model, not the pharmacokinetics of the drug uteroglobin. |
| popPK | Pruszynski_2014 | irrelevant | 0 | 0 | The study investigates the tumor targeting of a radiolabeled nanobody in mice and does not involve uteroglobin or its pharmacokinetics. |
| popPK | Rava_2015 | irrelevant | 0 | 0 | The paper studies CC-16 (CC10/SCGB1A1), a club cell secretory protein, not uteroglobin, and reports no pharmacokinetic parameters. |
| popPK | Sever-Chroneos_2011 | irrelevant | 0 | 0 | The paper investigates the immunological role of GM-CSF in influenza infection and contains no pharmacokinetic data or mention of uteroglobin. |
| popPK | Starnbach_2003 | irrelevant | 0 | 0 | The paper is an immunological study on Chlamydia trachomatis and does not involve uteroglobin or pharmacokinetics. |
| popPK | Sun_2021 | irrelevant | 0 | 0 | The paper is a review on nanobodies for tumor therapy and does not mention uteroglobin or report any pharmacokinetic parameters for it. |
| popPK | Tan_1995 | irrelevant | 0 | 0 | The paper describes the molecular characterization of a virulence-associated protein in Rhodococcus equi and does not involve uteroglobin or pharmacokinetic analysis. |
| popPK | Tijink_2008 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of anti-EGFR Nanobodies and cetuximab in mice, not uteroglobin. |
| popPK | Tompkins_2009 | irrelevant | 0 | 0 | The paper investigates the role of the Sox2 gene in lung cell differentiation and contains no pharmacokinetic data for uteroglobin. |
| popPK | Ventura_2011 | irrelevant | 2 | 0 | The study describes the bio-distribution and therapeutic efficacy of a uteroglobin-based fusion protein in mice but does not provide quantitative population pharmacokinetic parameters (CL, V, ka) for uteroglobin itself, only mentioning qualitatively "fast clearance" and "long residence time" in the abstract. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Buteroglobin%5D&amp;body=Drug%3A%20uteroglobin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_uteroglobin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
