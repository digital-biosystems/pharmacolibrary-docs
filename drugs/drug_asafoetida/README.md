<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Asafoetida&quot;}]"></div>

# Asafoetida

- **generic name:** Asafoetida
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15928](https://go.drugbank.com/drugs/DB15928) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Asafoetida">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Esmaeili_2020_AEO](drugs/drug_asafoetida/pd_Esmaeili_2020_AEO.md) | contractile response of rat thoracic aorta to KCl (60 mM) ← asafoetida essential oil · direct sigmoid Emax (Hill) effect | — | Esmaeili H et al., Role of the potassium channels in vasor…, Avicenna journal of phytome… (2020) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 12:05 | 5:09 | 0/0/0 | 0/1/0 | 0/0/0 | 134,672/4,523 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 18 matched, 19 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kiyanmehr_2016.pdf` | Kiyanmehr M et al., Possible Mechanisms for Functional Anta…, The Malaysian journal of me… (2016) | pd | 4 |  | [27540324](https://www.ncbi.nlm.nih.gov/pubmed/27540324) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-13 12:05 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Al-Jenoobi_2014 | not_relevant | 0 | 0 | The study investigates the effect of asafoetida on drug metabolism (CYP inhibition/induction) but does not report a pharmacogenomic effect (gene variant/genotype) on a PK/PD parameter. |
| popPK | Bagheri_2016 | irrelevant | 0 | 0 | The study investigates the diuretic effect and renal function (creatinine clearance) of asafoetida, not its pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Esmaeili_2017 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasodilatory effects on rat aorta rings and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for asafoetida. |
| popPK | Esmaeili_2020 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasorelaxant mechanisms (potassium/calcium channels) and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Iranshahy_2019 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity assay of isolated compounds from asafoetida, not a pharmacokinetic study. |
| popPK | Kiyanmehr_2016 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor antagonism in tracheal smooth muscle and does not report pharmacokinetic parameters. |
| popPK | Lebang_2026 | irrelevant | 0 | 0 | The paper is a review of Clerodendrum plants for metabolic syndrome and does not study asafoetida or report any pharmacokinetic parameters. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper is a review of ferulic acid (a component) and does not report quantitative pharmacokinetic parameters for asafoetida itself. |
| popPK | Mohammed_2018 | irrelevant | 0 | 0 | The study focuses on the antibacterial and cytotoxic properties of silver nanoparticles synthesized using asafoetida extract, not on the pharmacokinetics of asafoetida itself. |
| PGx | Moudgil_2023 | not_relevant | 0 | 0 | The paper evaluates the acaricidal efficacy of asafoetida extracts on ticks and does not report any pharmacogenomic effects on human PK or PD parameters. |
| popPK | Muturi_2019 | irrelevant | 0 | 0 | The study reports LC50 values for mosquito larvae (toxicity), not pharmacokinetic parameters (CL, V, t1/2) for asafoetida. |
| popPK | Rollinger_2008 | irrelevant | 0 | 0 | The study focuses on antiviral activity and virtual screening of asafetida constituents, not pharmacokinetic parameters. |
| popPK | Singh_2022 | irrelevant | 0 | 0 | The study is an in-silico (computational) screening and ADMET prediction, not an experimental pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for asafoetida. |
| popPK | Subramaniam_2022 | irrelevant | 0 | 0 | The study focuses on the synthesis and characterization of silver nanoparticles using asafoetida extract, not on the pharmacokinetics of asafoetida itself. |
| popPK | Thulluri_2025 | irrelevant | 0 | 0 | The paper is a review of the protective effects of asafoetida against formaldehyde toxicity and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for asafoetida. |
| popPK | Vijayasteltar_2017 | irrelevant | 0 | 0 | The paper describes a formulation and its pharmacological effects (toxicity, anti-ulcer, anti-inflammatory) but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for asafoetida. |
| popPK | Xu_2020 | irrelevant | 0 | 0 | The study investigates growth performance and digestive enzyme activity in fish, not pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Basafoetida%5D&amp;body=Drug%3A%20asafoetida%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_asafoetida%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
