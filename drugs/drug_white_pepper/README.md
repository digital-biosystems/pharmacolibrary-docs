<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;White pepper&quot;}]"></div>

# White pepper

- **generic name:** White pepper
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10679](https://go.drugbank.com/drugs/DB10679) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/White_pepper">Wikipedia</a></small></p>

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
| 2026-12-13 06:17 | 3:50 | 0/0/0 | 0/0/0 | 0/0/0 | 128,921/4,972 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 37 matched, 37 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Li_2016.pdf` | Li C et al., Non-linear pharmacokinetics of piperine…, Journal of pharmaceutical a… (2016) | popPK | 9 | [10.1016/j.jpba.2016.05.041](https://doi.org/10.1016/j.jpba.2016.05.041) | [27288758](https://pubmed.ncbi.nlm.nih.gov/27288758) | The paper studies piperine (the major component of white pepper) PK in rats, but specific quantitative disposition parameters like CL, V, and ka are not explicitly listed in the evidence, only bioavailability and qualitative trends are provided. |
| `Chen_2017.pdf` | Chen Z et al., Pharmacokinetic based study on "lagged…, Phytomedicine : internation… (2017) | popPK | 6 | [10.1016/j.phymed.2017.01.012](https://doi.org/10.1016/j.phymed.2017.01.012) | [28314475](https://pubmed.ncbi.nlm.nih.gov/28314475) | The study reports limited quantitative PK parameters (Cmax, Tmax, T1/2) for piperine, the primary active component of white pepper (Piper nigrum), in rats, but lacks a full compartmental model or clearance/volume estimates. |
| `Chen_2022.pdf` | Chen SX et al., Essential Oils from Spices Inhibit Chol…, Chemistry & biodiversity (2022) | pd | 4 | [10.1002/cbdv.202100443](https://doi.org/10.1002/cbdv.202100443) | [34855291](https://www.ncbi.nlm.nih.gov/pubmed/34855291) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 06:17 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bajad_2002 | irrelevant | 4 | 0 | The paper describes an analytical method and mentions obtaining a plasma concentration-time profile but provides no quantitative pharmacokinetic parameter values (CL, V, t1/2, etc.) in the text. |
| popPK | Balusamy_2026 | irrelevant | 0 | 0 | The study focuses on in-vitro anti-cancer mechanisms (apoptosis, cell cycle) and computational ADMET simulations rather than reporting quantitative experimental population pharmacokinetic parameters for white_pepper. |
| popPK | Biswas_2026 | irrelevant | 0 | 0 | The paper is a narrative review focusing on mechanisms and delivery systems for piperine (analogous to white pepper), not a primary PK study reporting quantitative disposition parameters for the drug white_pepper itself. |
| popPK | Chen_2017 | relevant | 6 | 4 | The study reports limited quantitative PK parameters (Cmax, Tmax, T1/2) for piperine, the primary active component of white pepper (Piper nigrum), in rats, but lacks a full compartmental model or clearance/volume estimates. |
| popPK | Elekofehinti_2024 | irrelevant | 0 | 0 | The study is an in-silico molecular docking analysis of compounds from black pepper as EGFR inhibitors, not a pharmacokinetic study of white pepper disposition. |
| popPK | Hiwale_2002 | irrelevant | 0 | 0 | The study reports pharmacokinetics of amoxycillin and cefotaxime, with piperine (white pepper) acting only as a bioavailability enhancer/comparator. |
| popPK | Hu_2005 | irrelevant | 0 | 0 | The paper is a review of herb-drug interactions and does not report quantitative pharmacokinetic parameters for white pepper as the subject drug. |
| popPK | Khajuria_1998 | irrelevant | 0 | 0 | The study is an in-vitro/in-situ permeability study using intestinal everted sacs, not a pharmacokinetic study in an intact animal or human subject. |
| PGx | Kimura_2010 | not_relevant | 0 | 0 | The paper studies in vitro CYP inhibition by mace and nutmeg and does not investigate pharmacogenomic effects on white pepper's PK/PD parameters. |
| popPK | Kiranmayee_2023 | irrelevant | 0 | 0 | The study focuses on the synthesis and in silico ADMET analysis of copper nanoparticles derived from Piper nigrum (black pepper), not the pharmacokinetics of white pepper as a drug. |
| popPK | Kocyigit_2026 | irrelevant | 0 | 0 | The paper is a comprehensive review of drug interactions between asthma medications and various medicinal plants (including Piper nigrum/white pepper), and does not report original quantitative pharmacokinetic parameters (CL, V, etc.) for white pepper. |
| popPK | Lala_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of diclofenac sodium in the presence of Trikatu (which contains Piper nigrum/white pepper) as a bioavailability enhancer/inhibitor, not the PK parameters of white pepper itself. |
| popPK | Li_2016 | relevant | 9 | 3 | The paper studies piperine (the major component of white pepper) PK in rats, but specific quantitative disposition parameters like CL, V, and ka are not explicitly listed in the evidence, only bioavailability and qualitative trends are provided. |
| popPK | Liang_2014 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of puerarin (the subject drug) in the presence of white pepper (a co-administered agent), not the pharmacokinetics of white pepper itself. |
| popPK | Mueller_2011 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of PPARα activation by culinary spices, containing no pharmacokinetic or disposition parameters. |
| popPK | Pattanaik_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of phenytoin with piperine (white pepper) as a bioavailability enhancer, not the pharmacokinetic parameters of white pepper itself. |
| popPK | Rezaee_2014 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of midazolam (a CYP3A probe) in the presence of white pepper (piperine), rather than measuring the pharmacokinetics of white pepper itself. |
| popPK | Rifai_2016 | irrelevant | 0 | 0 | The study focuses on a synthesized derivative of an epoxy lignan from *Piper nigrum* (black pepper), not the drug *white_pepper* (which typically refers to *Piper longum* or specific compounds like piperine), and no quantitative PK parameters are provided. |
| popPK | Taleb_2023 | irrelevant | 0 | 0 | The paper is a review of phenytoin-herb interactions where white_pepper (Piper nigrum) is listed only as a co-administered agent, and no specific PK parameters for white_pepper are reported. |
| popPK | Tripathi_2025 | irrelevant | 0 | 0 | The paper is a review of piperine as a bioenhancer for other drugs, not a pharmacokinetic study of white pepper (pipering/piperine) as the subject drug with quantitative disposition parameters. |
| popPK | Tripathi_2026 | irrelevant | 1 | 0 | This is a review article focusing on nanocarrier design and general pharmacological properties, and it does not provide original quantitative population-pharmacokinetic parameters (such as CL, V, or Q) for white pepper (piperine) in a specific study. |
| PGx | Tsukamoto_2002 | not_relevant | 0 | 0 | The paper reports the in vitro enzyme inhibition of CYP3A4 by white pepper constituents, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of white pepper as a drug. |
| popPK | Venkatesh_2011 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ibuprofen and piperine's effect on it, not on the PK parameters of white_pepper itself. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper is an in-vitro study of antioxidant and cytotoxic activities of pepper essential oils, containing no pharmacokinetic parameters such as clearance or volume of distribution. |
| popPK | Xia_2024 | irrelevant | 0 | 0 | The study focuses on the anticancer mechanism of piperine (a component of white pepper) in cancer cells and tumor-bearing mice, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bwhite_pepper%5D&amp;body=Drug%3A%20white_pepper%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_white_pepper%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
