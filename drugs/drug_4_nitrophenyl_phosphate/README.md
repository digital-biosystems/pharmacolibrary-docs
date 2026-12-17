<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;4-Nitrophenyl Phosphate&quot;}]"></div>

# 4-Nitrophenyl Phosphate

- **generic name:** 4-Nitrophenyl Phosphate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04214](https://go.drugbank.com/drugs/DB04214) · **PubChem:** [CID 378](https://pubchem.ncbi.nlm.nih.gov/compound/378)
- **molar mass:** 219.0887 g/mol (C6H6NO6P) — DrugBank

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
| 2026-12-15 18:42 | 3:56 | 0/0/0 | 0/0/0 | 0/0/0 | 93,905/4,765 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 35 matched, 38 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Diczfalusy_1999.pdf` | Diczfalusy MA et al., Formation of fatty acid ethyl esters in…, European journal of biochem… (1999) | pd | 4 | [10.1046/j.1432-1327.1999.00052.x](https://doi.org/10.1046/j.1432-1327.1999.00052.x) | [9914520](https://www.ncbi.nlm.nih.gov/pubmed/9914520) | metadata signals extractable PD data (IC50) |
| `Pang_2011.pdf` | Pang XB et al., [High-throughput screening of human sol…, Yao xue xue bao = Acta phar… (2011) | pd | 4 |  | [22121775](https://www.ncbi.nlm.nih.gov/pubmed/22121775) | metadata signals extractable PD data (IC50) |
| `Ramirez_2021.pdf` | Ramirez J et al., Influence of N-acetyltransferase 2 gene…, British journal of clinical… (2021) | pgx | 8 | [10.1111/bcp.14848](https://doi.org/10.1111/bcp.14848) | [33818816](https://www.ncbi.nlm.nih.gov/pubmed/33818816) | metadata signals extractable PGX data (NAT2, PK/PD-context) |

<sub>queue written 2026-12-15 18:42 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Anbu_2011 | irrelevant | 0 | 0 | The study reports in-vitro enzymatic kinetic parameters (kcat, KM) for the hydrolysis of 4-nitrophenyl phosphate by a copper complex, not pharmacokinetic disposition parameters (CL, V, etc.) for the drug itself. |
| popPK | Anbu_2012 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of zinc complexes catalyzing the hydrolysis of 4-nitrophenyl phosphate, not a pharmacokinetic study of the drug's disposition in a biological system. |
| popPK | Brooke_2023 | irrelevant | 0 | 0 | The paper reports in-vitro enzyme kinetic parameters (Km, Vmax, Ki) for 4-nitrophenyl phosphate as a substrate, not pharmacokinetic disposition parameters (CL, V, t1/2) in a biological system. |
| popPK | Chang_2023 | irrelevant | 0 | 0 | 4-nitrophenyl phosphate (specifically bis(4-nitrophenyl)phosphate) is used as a carboxylesterase inhibitor/probe to study molnupiravir pharmacokinetics, not as the subject drug for which PK parameters are reported. |
| popPK | Chao_2005 | irrelevant | 0 | 0 | 4-nitrophenyl phosphate is used as a substrate for enzyme activity measurement, not as a drug subject to pharmacokinetic analysis. |
| popPK | Crispim_2024 | irrelevant | 0 | 0 | The paper focuses on malaria parasite metabolism and fosmidomycin/clindamycin, with no mention of 4-nitrophenyl phosphate pharmacokinetics. |
| popPK | Diczfalusy_1999 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| PGx | Higuchi_2013 | not_relevant | 0 | 0 | The paper studies prilocaine and lidocaine, not 4-nitrophenyl phosphate, and does not report pharmacogenomic effects on the PK/PD of 4-nitrophenyl phosphate. |
| popPK | Jamis-Dow_1997 | irrelevant | 0 | 0 | The paper studies the metabolism of rifampin and rifabutin, using 4-nitrophenyl phosphate only as an inhibitor in in-vitro experiments, not as the subject drug for PK parameter estimation. |
| PGx | Jan_2016 | not_relevant | 0 | 0 | The paper investigates the effect of a chemical inhibitor (menadione) on parathion metabolism, not the effect of a genetic variant on the pharmacokinetics or pharmacodynamics of 4-nitrophenyl phosphate. |
| popPK | Khan_2008 | irrelevant | 0 | 0 | 4-nitrophenyl phosphate is used only as a carboxylesterase inhibitor (probe) to study the pharmacology of a different drug (isosorbide-2-benzylcarbamate-5-benzoate), not as the subject of PK analysis. |
| popPK | Knoth-Anderson_1993 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on catecholamine secretion and does not report pharmacokinetic parameters for 4-nitrophenyl phosphate. |
| popPK | Lagas_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vinorelbine, and 4-nitrophenyl phosphate is used only as an in-vitro inhibitor of carboxylesterase, not as the subject drug. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of simvastatin and simvastatin acid, using 4-nitrophenyl phosphate (BNPP) only as an esterase inhibitor, not as the subject drug. |
| popPK | Makhaeva_2025 | irrelevant | 0 | 0 | The paper focuses on the synthesis and in vitro biological activity of ferrocene derivatives for Alzheimer's disease and does not involve 4-nitrophenyl phosphate pharmacokinetics. |
| popPK | Mizutani_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of 123I-iomazenil, using 4-nitrophenyl phosphate (specifically bis(4-nitrophenyl) phosphate) only as an enzyme inhibitor, not as the subject drug. |
| popPK | Pang_2011 | irrelevant | 0 | 0 | The paper describes an in-vitro enzyme assay where 4-nitrophenyl phosphate is used as a substrate, not a pharmacokinetic study of the compound's disposition. |
| PGx | Plernsub_2016 | not_relevant | 0 | 0 | The paper reports insecticide resistance in mosquitoes, not a pharmacogenomic effect on the PK/PD of 4-nitrophenyl phosphate in humans. |
| popPK | Quistad_2006 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assay measuring enzyme inhibition (IC50) of lipases by organophosphorus compounds, not a pharmacokinetic study of 4-nitrophenyl phosphate disposition. |
| PGx | Ramirez_2021 | not_relevant | 0 | 0 | The paper studies the metabolism of rociletinib, not 4-nitrophenyl phosphate. |
| popPK | Ratnatilaka_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of curcumin diethyl disuccinate and curcumin, using 4-nitrophenyl phosphate (BNPP) only as an esterase inhibitor, not as the subject drug. |
| popPK | Sobolev_2021 | irrelevant | 0 | 0 | The study investigates the nephrotoxic effects of paraoxon (4-nitrophenyl phosphate) in rats and reports histopathological and biochemical markers of kidney damage, but it does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Somwang_2011 | irrelevant | 0 | 0 | The study investigates pyrethroid resistance mechanisms in mosquitoes using bis(4-nitrophenyl)-phosphate (BNPP) as an esterase inhibitor, not as the subject drug for pharmacokinetic analysis. |
| popPK | Stevanoska_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of 8-prenylnaringenin (a hop phytoestrogen), not 4-nitrophenyl phosphate. |
| popPK | Tsugoshi_2020 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme inhibition where 4-nitrophenyl phosphate is used as a substrate or comparator, not as a subject drug for pharmacokinetic modeling. |
| popPK | Wang_2011 | irrelevant | 0 | 0 | The paper is an in-vitro enzymology study characterizing carboxylesterases using 4-nitrophenyl acetate and bis(4-nitrophenyl) phosphate as substrates/inhibitors, not a pharmacokinetic study of 4-nitrophenyl phosphate. |
| PGx | Wang_2025 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on the metabolism of remimazolam, not 4-nitrophenyl phosphate (which is used only as an inhibitor in the study). |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of xylocarpin H, using 4-nitrophenyl phosphate (BNPP) only as an esterase inhibitor in sample preparation, not as the subject drug. |
| PGx | Zhu_2013 | not_relevant | 0 | 0 | The paper studies the pharmacogenomics of clopidogrel metabolism, and 4-nitrophenyl phosphate is only used as a chemical inhibitor, not as the drug of interest. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B4_nitrophenyl_phosphate%5D&amp;body=Drug%3A%204_nitrophenyl_phosphate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_4_nitrophenyl_phosphate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
