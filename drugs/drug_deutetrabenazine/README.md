<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N07X&quot;,&quot;href&quot;:&quot;atc/N07X.md&quot;},{&quot;label&quot;:&quot;deutetrabenazine&quot;}]"></div>

# deutetrabenazine

- **generic name:** deutetrabenazine
- **ATC codes:** `N07XX16`
- **DrugBank:** [DB12161](https://go.drugbank.com/drugs/DB12161) · **PubChem:** [CID 73442840](https://pubchem.ncbi.nlm.nih.gov/compound/73442840)
- **molar mass:** 323.466 g/mol (C19H27NO3) — DrugBank
- **groups:** approved, investigational

## About

Deutetrabenazine is a nervous system drug used to treat tardive dyskinesia. It is authorised in the European Union.

<small>⚠️ **Unverified** — written by `qwen3.8-27b` from general knowledge (no Wikidata entry found) and the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Guiastrennec_2023_PAGE_2_somnolence](drugs/drug_deutetrabenazine/pd_Guiastrennec_2023_PAGE_2_somnolence.md) | somnolence ← none · time-to-event model | — | Benjamin Guiastrennec et al., A Time-to-event Modeling Approach Suppo…, PAGE (2023) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=deutetrabenazine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `CYP2D6` substrate | DrugBank actor |
| metabolism | kidney | `CYP3A5` substrate | DrugBank actor |
| metabolism | liver | `CYP1A2` substrate, `CYP2D6` substrate, `CYP3A4` substrate, `CYP3A5` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate, `CYP3A5` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CBR1 (substrate), CBR3 (substrate), SLC18A2 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 11:57 | 0:00 | 0/0/0 | 1/0/0 | 0/0/0 | 1,444/65 | einfracz / qwen3.8-27b | 5 | 0/1 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 10 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Guiastrennec_2021_PAGE_2.pdf` | Benjamin Guiastrennec et al., Population pharmacokinetic analysis of…, PAGE (2021) | popPK | 5 |  |  | The paper describes a population PK model for deutetrabenazine, but no specific numeric parameter values (CL, V, etc.) are provided in the text. |

<sub>queue written 2026-12-07 11:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Citrome_2017 | irrelevant | 0 | 0 | The paper is a systematic review of efficacy and safety (NNT/NNH) for tardive dyskinesia and does not report pharmacokinetic parameters or disposition values. |
| PGx | Citrome_2017 | not_relevant | 0 | 0 | The paper is a systematic review of clinical efficacy and safety (NNT/NNH) and contains no discussion of genetic variants or pharmacogenomics. |
| popPK | Frank_2017 | irrelevant | 0 | 0 | The study focuses on safety and efficacy (chorea scores) of switching from tetrabenazine to deutetrabenazine and does not report pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| PGx | Frank_2017 | not_relevant | 0 | 0 | The paper reports on the safety and efficacy of switching from tetrabenazine to deutetrabenazine but does not investigate the impact of gene variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Guiastrennec_2021_PAGE_2 | relevant | 5 | 0 | The paper describes a population PK model for deutetrabenazine, but no specific numeric parameter values (CL, V, etc.) are provided in the text. |
| popPK | Guiastrennec_2023_PAGE_2 | irrelevant | 1 | 0 | The paper describes an exposure-response time-to-event analysis using simulated PK inputs and does not report original quantitative PK parameter estimates (CL, V, etc.) for deutetrabenazine. |
| popPK | Heo_2017 | irrelevant | 1 | 0 | This is a clinical review focusing on efficacy and safety that mentions the pharmacokinetic profile qualitatively but contains no numeric population pharmacokinetic parameter values (CL, V, ka, etc.) for deutetrabenazine. |
| PGx | Heo_2017 | not_relevant | 0 | 0 | The paper reviews clinical efficacy and safety of deutetrabenazine but does not report any pharmacogenomic effects of gene variants on its PK or PD parameters. |
| popPK | Margolius_2019 | irrelevant | 0 | 0 | The paper is a narrative review of tardive dyskinesia treatments and does not report original quantitative pharmacokinetic parameters (CL, V, Q, ka, etc.) for deutetrabenazine. |
| PGx | Margolius_2019 | not_relevant | 0 | 0 | The paper is a review of treatments for tardive dyskinesia and mentions deutetrabenazine as a VMAT2 inhibitor but does not report any pharmacogenomic effects on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Russak_2019 | irrelevant | 0 | 0 | The paper is a review article describing the general impact of deuterium substitution on pharmacokinetics and does not report original quantitative disposition parameters (e.g., CL, V, ka) for deutetrabenazine. |
| PGx | Russak_2019 | not_relevant | 0 | 0 | The paper discusses the general impact of deuterium substitution on pharmacokinetics and mentions deutetrabenazine as an example, but does not report any gene variants, genotypes, or phenotypes affecting its PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdeutetrabenazine%5D&amp;body=Drug%3A%20deutetrabenazine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_deutetrabenazine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
