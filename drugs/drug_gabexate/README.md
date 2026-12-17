<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Gabexate&quot;}]"></div>

# Gabexate

- **generic name:** Gabexate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12831](https://go.drugbank.com/drugs/DB12831) · **PubChem:** [CID 3447](https://pubchem.ncbi.nlm.nih.gov/compound/3447)
- **molar mass:** 321.377 g/mol (C16H23N3O4) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Gabexate">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.95).">rat</span> | [Zhigulin_2022_NMDA](drugs/drug_gabexate/pd_Zhigulin_2022_NMDA.md) | NMDA receptor current inhibition ← gabexate · inhibition effect | — | Zhigulin AS et al., Mechanisms of NMDA receptor inhibition…, European journal of pharmac… (2022) | [10.1016/j.ejphar.2022.174795](https://doi.org/10.1016/j.ejphar.2022.174795) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:34 | 4:10 | 0/0/0 | 1/0/0 | 0/0/0 | 208,529/8,051 | einfracz / qwen4.0-35b | 5 | 5/0 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 33 matched, 33 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zhigulin_2022.pdf` | Zhigulin AS et al., Mechanisms of NMDA receptor inhibition…, European journal of pharmac… (2022) | pd | 4 | [10.1016/j.ejphar.2022.174795](https://doi.org/10.1016/j.ejphar.2022.174795) | [35122868](https://www.ncbi.nlm.nih.gov/pubmed/35122868) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-16 13:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Branson_2011 | irrelevant | 0 | 0 | no_text gate: only 39 chars of text extracted (&lt; 400) |
| popPK | C_2023 | irrelevant | 0 | 0 | This is an in-vitro enzymology/molecular docking study of gabexate as a serine protease inhibitor against a bacterial protease (LmHtrA); no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported for gabexate. |
| popPK | Cofini_2014 | irrelevant | 0 | 0 | This is a clinical case series on pediatric acute pancreatitis management; gabexate is merely mentioned as part of treatment with no pharmacokinetic parameters reported. |
| popPK | Fujita_1998 | irrelevant | 0 | 0 | Gabexate is only used as a protease inhibitor co-administered to study tetragastrin permeability; no PK parameters for gabexate are reported. |
| popPK | Gao_2015 | irrelevant | 1 | 0 | This is a formulation/efficacy study of a thermosensitive in-situ gel of gabexate for traumatic pancreatitis; no quantitative pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Heitz_1990 | irrelevant | 0 | 0 | This is an efficacy study of gabexate in an experimental pancreatitis model in minipigs; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Hoogerwerf_2005 | irrelevant | 0 | 0 | This is a narrative review on pharmacological management of pancreatitis with no quantitative pharmacokinetic parameters for gabexate or any other drug. |
| popPK | Kim_2006 | irrelevant | 0 | 0 | This is a clinical efficacy study of gabexate for hepatoprotection during hepatectomy; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Kinoshita_2022 | irrelevant | 0 | 0 | This paper studies camostat mesilate for SARS-CoV-2; gabexate is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Kobayashi_1989 | irrelevant | 0 | 0 | Gabexate is used only as a co-administered protease inhibitor to prevent cisplatin nephrotoxicity; no pharmacokinetic parameters are reported for gabexate. |
| popPK | Kong_2008 | irrelevant | 0 | 0 | This is a pharmacodynamic/manometric study measuring Sphincter of Oddi motility effects, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported for gabexate. |
| popPK | Nishijima_1983 | irrelevant | 3 | 2 | Reports only a half-life (55 seconds) from an HPLC method development paper without any compartmental model, clearance, volume, or population-PK parameters; no species or dosing details provided. |
| popPK | Oh_2012 | irrelevant | 0 | 0 | Gabexate is only mentioned as prophylactic co-medication in a study comparing endoscopic procedures for bile duct stones; no pharmacokinetic parameters are reported. |
| popPK | Okumura_1990 | irrelevant | 0 | 0 | Gabexate is used only as a protease inhibitor/stabilizer for EGF in wound healing; no pharmacokinetic parameters are reported. |
| popPK | Pezzilli_2001 | irrelevant | 0 | 0 | no_text gate: only 108 chars of text extracted (&lt; 400) |
| popPK | Ranucci_1999 | irrelevant | 0 | 0 | This is a clinical efficacy study on anticoagulation strategies; no pharmacokinetic parameters (CL, V, Q, ka, half-life) for gabexate are reported. |
| popPK | Ranucci_2004 | irrelevant | 0 | 0 | This is a pharmacodynamic study measuring heparin responsiveness (activated clotting time) after gabexate infusion; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Rha_2002 | irrelevant | 0 | 0 | This is an in-vitro/ex-vivo study measuring IC50 of gabexate mesylate against MMP-9 in gastric cancer tissue; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Sasaki_1989 | irrelevant | 0 | 0 | This is a pharmacodynamic/therapeutic efficacy study of FOY (gabexate) as a renal protective agent in ischemia-reperfusion; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Seeger_1983 | irrelevant | 0 | 0 | This is a mechanistic/pharmacodynamic study of gabexate's effect on arachidonic acid release in isolated rabbit lungs, with no pharmacokinetic parameters reported. |
| popPK | Shibata_1997 | irrelevant | 0 | 0 | This is an isolated working rat heart study on cardioplegia; gabexate is used as a protease inhibitor in cardioplegic solution, not studied for pharmacokinetic parameters. |
| popPK | Shrimp_2020 | irrelevant | 0 | 0 | This is an in-vitro biochemical assay study measuring TMPRSS2 protease inhibition IC50 values; gabexate is tested only as an enzyme inhibitor with no pharmacokinetic or disposition parameters reported. |
| popPK | Toor_2021 | irrelevant | 0 | 0 | This is an in-silico molecular docking/structural bioinformatics study of SARS-CoV-2 spike glycoprotein with various drug candidates; gabexate is not studied and no pharmacokinetic disposition parameters are reported. |
| popPK | Tsukagoshi_2000 | irrelevant | 0 | 0 | The paper concerns nafamostat mesilate (FUT), a different drug; gabexate is not the subject and no PK parameters for gabexate are reported. |
| popPK | Yang_1987 | irrelevant | 1 | 0 | This is a controlled clinical trial of gabexate for acute pancreatitis efficacy, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Zhigulin_2022 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of NMDA receptor inhibition by gabexate; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Zhigulin_2023 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of NMDA receptor inhibition by sepimostat; gabexate is only mentioned as a comparator compound, and no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for any drug. |
| popPK | Zhigulin_2023_2 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study of acid-sensing ion channel inhibition; gabexate is merely one of several compounds tested and no pharmacokinetic parameters are reported. |
| popPK | Zhigulin_2024 | irrelevant | 0 | 0 | Gabexate was found to be inactive against AMPA receptors in this electrophysiology study; no pharmacokinetic parameters are reported for gabexate or any other compound. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgabexate%5D&amp;body=Drug%3A%20gabexate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gabexate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
