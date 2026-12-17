<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Hydracrylic acid&quot;}]"></div>

# Hydracrylic acid

- **generic name:** Hydracrylic acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03688](https://go.drugbank.com/drugs/DB03688) · **PubChem:** [CID 68152](https://pubchem.ncbi.nlm.nih.gov/compound/68152)
- **molar mass:** 90.0779 g/mol (C3H6O3) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/3-Hydroxypropionic_acid">Wikipedia</a></small></p>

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
| 2026-12-15 18:27 | 2:30 | 0/0/0 | 0/0/0 | 0/0/0 | 53,104/2,853 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 15 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Muhrez_2017.pdf` | Muhrez K et al., Single nucleotide polymorphisms of ABCC…, Biochemical pharmacology (2017) | pgx | 8 | [10.1016/j.bcp.2017.05.012](https://doi.org/10.1016/j.bcp.2017.05.012) | [28532626](https://www.ncbi.nlm.nih.gov/pubmed/28532626) | metadata signals extractable PGX data (ABCC2, PK/PD-context) |

<sub>queue written 2026-12-15 18:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Armstrong_2021 | irrelevant | 0 | 0 | The paper describes a small molecule therapy (HST5040) for metabolic disorders and does not report pharmacokinetic parameters for hydracrylic acid. |
| PGx | Cho_2026 | not_relevant | 0 | 0 | The paper describes metabolic engineering in E. coli for 3-hydroxypropionic acid production, not pharmacogenomics of hydracrylic acid. |
| PGx | Konkoľová_2017 | not_relevant | 0 | 0 | The paper reports on a genetic disorder (Primary Hyperoxaluria Type 2) and its metabolic consequences, not the pharmacokinetics or pharmacodynamics of the drug hydracrylic acid. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for meldonium, not hydracrylic acid. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper focuses on the biosynthesis of 3-hydroxypropionic acid in yeast, not the pharmacokinetics of hydracrylic acid. |
| PGx | Muhrez_2017 | not_relevant | 0 | 0 | The paper studies the effect of ABCC2 variants on endogenous organic anions, not the pharmacokinetics or pharmacodynamics of hydracrylic acid. |
| PGx | Mussap_2020 | not_relevant | 0 | 0 | The paper investigates the urine metabolome in autistic children and does not report pharmacogenomic effects on the PK/PD of hydracrylic acid. |
| PGx | Na_2026 | not_relevant | 0 | 0 | The paper describes protein engineering of an enzyme for industrial bioproduction, not a pharmacogenomic study of hydracrylic acid. |
| popPK | Qiu_2021 | irrelevant | 0 | 0 | The paper is a phytochemical study on natural products from Astragalus bhotanensis and does not report pharmacokinetic parameters for hydracrylic acid. |
| PGx | Rallapalli_2026 | not_relevant | 0 | 0 | The paper reports a case of propionic acidemia and Imerslund-Gräsbeck syndrome, not the pharmacogenomics of hydracrylic acid. |
| PGx | Seok_2021 | not_relevant | 0 | 0 | The paper discusses metabolic engineering and evolution in E. coli for 3-hydroxypropionic acid production, not pharmacogenomics or PK/PD of hydracrylic acid. |
| popPK | Yoshisue_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of MET-88 (3-(2,2,2-trimethylhydrazinium)propionate), not hydracrylic acid. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper discusses metabolic engineering in yeast for chemical production, not human pharmacogenomics or the pharmacokinetics/pharmacodynamics of hydracrylic acid. |
| popPK | Zou_2021 | irrelevant | 0 | 0 | The paper studies acrolein adducts and cytotoxicity, not the pharmacokinetics of hydracrylic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhydracrylic_acid%5D&amp;body=Drug%3A%20hydracrylic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_hydracrylic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
