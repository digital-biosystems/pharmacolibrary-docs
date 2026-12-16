<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Platelet Lysate&quot;}]"></div>

# Platelet Lysate

- **generic name:** Platelet Lysate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15869](https://go.drugbank.com/drugs/DB15869) · **PubChem:** none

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
| 2026-12-13 00:09 | 6:47 | 0/0/0 | 0/0/0 | 0/0/0 | 151,271/5,957 | einfracz / qwen3.8-27b | 5 | 5/0 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 39 matched, 30 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pénzes_2016.pdf` | Pénzes K et al., Neutralizing autoantibody against facto…, Journal of thrombosis and h… (2016) | pd | 4 | [10.1111/jth.13367](https://doi.org/10.1111/jth.13367) | [27208811](https://www.ncbi.nlm.nih.gov/pubmed/27208811) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 00:09 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aitdafoun_1996 | irrelevant | 0 | 0 | The paper studies phospholipase A2 inhibitors and uses platelet lysate as a source of the enzyme for in-vitro assays, rather than studying the pharmacokinetics of platelet lysate itself. |
| popPK | Atwal_2026 | irrelevant | 0 | 0 | The study focuses on material science (hydrogel formulation) and in vitro/cell-based efficacy of platelet lysate release, lacking any pharmacokinetic parameters (CL, V, etc.) for platelet lysate in a biological system. |
| popPK | Bani-Ahmad_2018 | irrelevant | 0 | 0 | The study uses platelet lysates as a biological matrix to measure oxidative stress markers (protein carbonyls and lipid peroxides) in drug addicts, rather than determining pharmacokinetic parameters (CL, V, etc.) for a drug named platelet_lysate. |
| popPK | Barro_2020 | irrelevant | 0 | 0 | The paper is a study on cell culture media processing, not a pharmacokinetic study of platelet lysate as a drug. |
| popPK | Barro_2021 | irrelevant | 0 | 0 | The study focuses on viral reduction and nanofiltration of growth media containing human platelet lysate, not the pharmacokinetics of platelet lysate. |
| popPK | Bayer_1997 | irrelevant | 0 | 0 | The paper is a microbiology/pathology study investigating *Staphylococcus aureus* virulence and the role of platelet microbicidal proteins in endocarditis, with no pharmacokinetic analysis of "platelet_lysate" as a drug. |
| popPK | Berger_2019 | irrelevant | 0 | 0 | The study is an in vitro mechanistic analysis of platelet lysate's effects on tenocyte cell behavior, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Beura_2025 | irrelevant | 0 | 0 | The paper is a mechanistic/neuroprotective study evaluating the therapeutic efficacy of human platelet lysate in Parkinson's disease models, containing no pharmacokinetic parameter estimation (CL, V, ka, etc.). |
| popPK | Binisti_1997 | irrelevant | 0 | 0 | The study characterizes the enzymatic inhibition of a phospholipase A2 isoenzyme found in platelet lysate, not the pharmacokinetic disposition of platelet lysate as a drug. |
| popPK | Boretti_2026 | irrelevant | 0 | 0 | The paper describes the material characterization (rheology, SEM) and in-vitro biological response (cell cytocompatibility/chondrogenesis) of a hydrogel formulation, not the pharmacokinetic disposition parameters (CL, V, half-life) of platelet lysate in a biological subject. |
| popPK | Carmona_2026 | irrelevant | 0 | 0 | The study characterizes the biological composition (growth factors and cytokines) of platelet-rich gels and lysates in dogs, but does not report any pharmacokinetic parameters (CL, V, ka, half-life) for platelet lysate. |
| popPK | Chou_2017 | irrelevant | 0 | 0 | The paper reports neuroprotective efficacy and toxicity of platelet lysate, not quantitative population pharmacokinetic parameters. |
| popPK | Cipriani_2009 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of platelet lysate's biological effects on fibroblasts, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Cooper_2021 | irrelevant | 0 | 0 | This is a proteomic study of platelets in ground squirrels, not a pharmacokinetic study of platelet lysate as a drug. |
| popPK | Costa-Almeida_2019 | irrelevant | 0 | 0 | The study is a materials science/tissue engineering investigation focusing on the fabrication of platelet lysate hydrogel-coated sutures for cell delivery, not a pharmacokinetic study measuring drug disposition parameters. |
| popPK | Drouin_1989 | irrelevant | 0 | 0 | The study analyzes von Willebrand factor multimers in plasma and platelet lysate as a diagnostic/hematological finding in a disease case, not the pharmacokinetics of platelet lysate as a drug. |
| popPK | González-Rodríguez_2026 | irrelevant | 0 | 0 | The study is a mechanistic/regenerative medicine paper on MSC secretome for nerve repair; platelet lysate is only a culture medium supplement, not the subject drug, and no PK parameters are reported. |
| popPK | Khyrul_2011 | irrelevant | 0 | 0 | The study is mechanistic/in-vitro regarding longistatin and PAI-1 resistance, with platelet lysate used only as an inhibitor, and no PK parameters for platelet lysate are reported. |
| popPK | Lee_1979 | irrelevant | 0 | 0 | The paper investigates the mechanism of platelet aggregation abnormalities in a patient with adenosine deaminase deficiency and does not report pharmacokinetic parameters (CL, V, ka, etc.) for platelet lysate as a drug. |
| popPK | Mary_2024 | irrelevant | 0 | 0 | The study is a formulation and efficacy investigation focusing on wound healing and phage release kinetics, not the pharmacokinetic disposition (CL, V, t1/2) of platelet lysate. |
| popPK | Ospina_2024 | irrelevant | 0 | 0 | The study investigates the effect of NSAIDs on cytokine/growth factor release from platelet lysate in vitro/ex vivo, not the pharmacokinetics of platelet lysate itself. |
| popPK | Pischiutta_2023 | irrelevant | 0 | 0 | The paper describes an in-vitro traumatic brain injury model and the treatment with MSC secretome (which uses platelet lysate as a culture supplement), but it does not study the pharmacokinetics of platelet lysate as a drug. |
| popPK | Pénzes_2016 | irrelevant | 0 | 0 | no_text gate: only 149 chars of text extracted (&lt; 400) |
| popPK | Ranzato_2009 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of wound healing signaling pathways, reporting no pharmacokinetic parameters. |
| popPK | Scopelliti_2022 | irrelevant | 0 | 0 | The paper is a review on the immunomodulatory role of platelet lysate in wound healing and does not contain any pharmacokinetic data or quantitative disposition parameters. |
| popPK | Shichinohe_2017 | irrelevant | 0 | 0 | The paper is a clinical trial protocol for bone marrow stromal cell transplantation where platelet lysate is used only as a culture medium component, not as the subject drug for PK analysis. |
| PGx | Suri_2016 | not_relevant | 0 | 0 | The paper studies human platelet lysate as a culture medium component for stem cells, not as a drug with pharmacogenomic effects on PK/PD parameters. |
| popPK | Tang_1994 | irrelevant | 0 | 0 | The paper is a mechanistic study on phosphodiesterase inhibition in platelet lysates and does not report pharmacokinetic parameters (CL, V, t1/2) for the drug platelet_lysate. |
| popPK | unknown_2015 | irrelevant | 0 | 0 | no_text gate: only 48 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bplatelet_lysate%5D&amp;body=Drug%3A%20platelet_lysate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_platelet_lysate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
