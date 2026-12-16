<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human placenta hydrolysate&quot;}]"></div>

# Human placenta hydrolysate

- **generic name:** Human placenta hydrolysate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19297](https://go.drugbank.com/drugs/DB19297) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Gromova_2024_cell_viability](drugs/drug_human_placenta_hydrolysate/pd_Gromova_2024_cell_viability.md) | cell viability ← human_placenta_hydrolysate · direct sigmoid Emax (Hill) effect | — | Gromova OA et al., [Study of antitumor effects of human pl…, Terapevticheskii arkhiv (2024) | [10.26442/00403660.2024.03.202624](https://doi.org/10.26442/00403660.2024.03.202624) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 14:36 | 6:18 | 0/0/0 | 0/1/0 | 0/0/0 | 199,719/6,368 | einfracz / qwen3.8-27b | 7 | 5/2 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 15 matched, 22 returned
- **screened:** 6  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adnan_2023 | irrelevant | 0 | 0 | The paper is a review on nanocarriers for skin cancer and does not mention human_placenta_hydrolysate or report any pharmacokinetic parameters for it. |
| popPK | Buchi_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of esmolol, not human_placenta_hydrolysate. |
| popPK | CHRISTY_1959 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of hydrocortisone and tetrahydrocortisone, not human_placenta_hydrolysate. |
| popPK | Cello_1983 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cimetidine, not human_placenta_hydrolysate. |
| popPK | Cello_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sulfisoxazole, not human_placenta_hydrolysate. |
| popPK | Collazo_2008 | irrelevant | 0 | 0 | The paper is a case report regarding etanercept therapy for psoriasis and does not involve human_placenta_hydrolysate or report any pharmacokinetic parameters. |
| popPK | Freyer_2000 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for doxorubicin, etoposide, and ifosfamide, not human_placenta_hydrolysate. |
| popPK | Gromova_2024 | irrelevant | 0 | 0 | The study is an in-vitro investigation of anti-tumor effects and peptide composition, reporting IC50 values for cytotoxicity rather than pharmacokinetic parameters like clearance or volume. |
| PGx | Hwang_2025 | not_relevant | 0 | 0 | The study investigates the hepatoprotective effects of HPH in a mouse model and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Janus_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the peptide NX210c, not for human_placenta_hydrolysate. |
| popPK | Kim_2021 | irrelevant | 0 | 0 | The study evaluates the antiviral efficacy and immunological effects of human placenta hydrolysate in ferrets and Vero cells, but does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life). |
| popPK | Le_2011 | irrelevant | 0 | 0 | The paper discusses sugar metabolism and virulence in enterobacteria and contains no pharmacokinetic data for human_placenta_hydrolysate. |
| popPK | Lin_2025 | irrelevant | 0 | 0 | The paper is a surgical outcome study for hepatolithiasis and contains no pharmacokinetic data for human_placenta_hydrolysate. |
| popPK | Martin_2012 | irrelevant | 0 | 0 | The paper is a review of acute lung injury pathophysiology and does not contain pharmacokinetic data for human_placenta_hydrolysate. |
| popPK | Nygren_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of insulin, not human_placenta_hydrolysate. |
| popPK | Philippe_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cyclosporine (CsA), not human_placenta_hydrolysate. |
| PGx | Puspita_2026 | not_relevant | 0 | 0 | The paper studies the effect of stem-cell exosomes on liver function in rats and does not involve human_placenta_hydrolysate or pharmacogenomics. |
| popPK | Renz_2025 | irrelevant | 0 | 0 | The paper focuses on computational metabolic modeling and antiviral drug screening (phenformin, Atpenin A5) for viruses, with no mention of human_placenta_hydrolysate or its pharmacokinetics. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The paper is a surgical commentary on hepatolithiasis and does not contain any pharmacokinetic data for human_placenta_hydrolysate. |
| popPK | Umeda_2026 | irrelevant | 0 | 0 | The paper is a surgical review regarding colorectal liver metastases and does not contain any pharmacokinetic data for human_placenta_hydrolysate. |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_placenta_hydrolysate%5D&amp;body=Drug%3A%20human_placenta_hydrolysate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_placenta_hydrolysate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
