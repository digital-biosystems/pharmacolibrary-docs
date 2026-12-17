<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;2-Chlorophenol&quot;}]"></div>

# 2-Chlorophenol

- **generic name:** 2-Chlorophenol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03110](https://go.drugbank.com/drugs/DB03110) · **PubChem:** [CID 7245](https://pubchem.ncbi.nlm.nih.gov/compound/7245)
- **molar mass:** 128.556 g/mol (C6H5ClO) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/2-Chlorophenol">Wikipedia</a></small></p>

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
| 2026-12-17 12:24 | 2:26 | 0/0/0 | 0/0/0 | 0/0/0 | 150,318/5,924 | einfracz / qwen4.0-35b | 2 | 2/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 59 matched, 37 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chen_2024.pdf` | Chen J et al., Nitrite facilitated transformation of h…, Water research (2024) | pd | 4 | [10.1016/j.watres.2024.122158](https://doi.org/10.1016/j.watres.2024.122158) | [39088882](https://www.ncbi.nlm.nih.gov/pubmed/39088882) | metadata signals extractable PD data (concentrationeffect) |

<sub>queue written 2026-12-17 12:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alkhatip_2026 | irrelevant | 0 | 0 | This is a computational molecular docking/MD study of ketamine-related scaffolds; 2-chlorophenol is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Calace_2002 | irrelevant | 0 | 0 | This is an environmental chemistry study on sorption of phenols by papermill sludge, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported for 2-chlorophenol. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | This paper is about computational drug design using TransformerCPI2.0 and has nothing to do with pharmacokinetics or 2-chlorophenol. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | This is an environmental chemistry study on the transformation of halophenols in ice; it has nothing to do with pharmacokinetics or population-PK parameters. |
| PGx | Collins_2005 | not_relevant | 0 | 0 | This paper studies anaerobic bioreactor treatment of chlorinated phenols in wastewater; it has no pharmacogenomic content, no gene variant/genotype effects, and no PK/PD parameters in a pharmacological sense. |
| popPK | Dadson_2013 | irrelevant | 1 | 0 | 2-chlorophenol is not the subject drug; 4-bromo-2-chlorophenol is a metabolite of profenofos, and only in-vitro CYP kinetic parameters (Km, Vmax) are reported, not in-vivo disposition parameters. |
| PGx | Dadson_2013 | not_relevant | 2 | 1 | The paper studies CYP-mediated metabolism of profenofos to 4-bromo-2-chlorophenol as a biomarker; it only speculates about CYP2C19/2B6 polymorphisms without reporting any actual genotype-stratified PK or PD effect for 2-chlorophenol itself. |
| popPK | Dashti_2024 | irrelevant | 0 | 0 | This paper is about photocatalytic degradation of pesticides in water using machine learning models, not pharmacokinetics; 2-chlorophenol is merely one of many pesticides studied for environmental degradation, with no PK parameters reported. |
| popPK | Didier_2026 | irrelevant | 0 | 0 | This paper is about Chagas disease drug discovery using yeast chemogenomic data against Trypanosoma cruzi; 2-chlorophenol is not studied and no pharmacokinetic parameters are reported. |
| popPK | Dobaradaran_2018 | irrelevant | 0 | 0 | This is an environmental chemistry/catalytic degradation study of 2-chlorophenol, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Eleren_2009 | irrelevant | 0 | 0 | This is an environmental engineering study on biodegradation toxicity in activated sludge, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Foszpańczyk_2018 | irrelevant | 0 | 0 | This is an environmental chemistry study on photocatalytic degradation of chlorophenols in water with ecotoxicity assessment (V. fischeri bioassay); no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for 2-chlorophenol in any organism. |
| popPK | García-Cruz_2010 | irrelevant | 0 | 0 | This is a microbial/ecotoxicology study on inhibitory effects of chlorophenols on sulfate-reducing biofilms, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported for 2-chlorophenol. |
| popPK | Küçük_2018 | irrelevant | 0 | 0 | This is a cytogenotoxicity study on Allium cepa (onion) root cells, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported for 2-chlorophenol. |
| popPK | Li_2023 | irrelevant | 0 | 0 | This is a toxicological/cytotoxicity study of halophenolic DBPs in HepG2 cells with no pharmacokinetic parameters reported for 2-chlorophenol. |
| popPK | Lu_2024 | irrelevant | 0 | 0 | This is a bioremediation/environmental microbiology study on dechlorination of 2,3-dichlorophenol by bacteria; no pharmacokinetic parameters for 2-chlorophenol are reported. |
| popPK | Mruthunjaya_2024 | irrelevant | 0 | 0 | This paper is about an electrochemical sensor for factor-Xa inhibitors (rivaroxaban, edoxaban, enoxaparin, dalteparin) and has nothing to do with 2-chlorophenol or its pharmacokinetics. |
| popPK | Omwenga_2021 | irrelevant | 1 | 1 | The study is about profenofos PBK modeling; 2-chlorophenol is not the subject drug and no PK parameters for it are reported. |
| popPK | Pacholak_2021 | irrelevant | 0 | 0 | 2-chlorophenol is merely a starting material for synthesis of benzosiloxaboroles; no pharmacokinetic study or disposition parameters are reported. |
| PGx | Park_2003 | not_relevant | 0 | 0 | This is a bacterial biosensor study on phenolic compound degradation in Pseudomonas/E. coli, not a pharmacogenomic study examining how a gene variant affects PK or PD parameters of 2-chlorophenol in a therapeutic context. |
| popPK | Rocha-Valderrama_2025 | irrelevant | 0 | 0 | This paper is about antiparasitic coumarin-3-thiosemicarbazone derivatives against T. cruzi and T. gondii; 2-chlorophenol is not studied and no pharmacokinetic parameters are reported. |
| popPK | Rout_2022 | irrelevant | 0 | 0 | This is an environmental chemistry/adsorption study for removing phenolic pollutants from wastewater, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Salgado_2025 | irrelevant | 0 | 0 | This is a review on bacterial cytological profiling for antibiotic discovery; 2-chlorophenol is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Shehata_2012 | irrelevant | 0 | 0 | This is an in vitro genotoxicity study measuring DNA double-strand breaks in human gingival fibroblasts, not a pharmacokinetic study; no disposition parameters are reported. |
| popPK | Wang_2009 | irrelevant | 0 | 0 | This is a biosensor acute toxicity study reporting EC50 values for E. coli, not a pharmacokinetic study with disposition parameters for 2-chlorophenol. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | This paper is about deep learning-based discovery of a YTHDC2 inhibitor and has nothing to do with 2-chlorophenol or its pharmacokinetics. |
| popPK | Zhong_2023 | irrelevant | 0 | 0 | This is an environmental remediation/catalysis study on chemical degradation of 2-chlorophenol as a soil contaminant, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Zhu_2018 | irrelevant | 0 | 0 | This is an electrochemical sensor study for environmental detection of o-chlorophenol, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B2_chlorophenol%5D&amp;body=Drug%3A%202_chlorophenol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_2_chlorophenol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
