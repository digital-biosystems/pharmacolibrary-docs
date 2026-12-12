<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Carboxin&quot;}]"></div>

# Carboxin

- **generic name:** Carboxin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04657](https://go.drugbank.com/drugs/DB04657) · **PubChem:** [CID 21307](https://pubchem.ncbi.nlm.nih.gov/compound/21307)
- **molar mass:** 235.302 g/mol (C12H13NO2S) — DrugBank
- **groups:** approved, withdrawn

## About

**Description.** A systemic agricultural fungicide and seed treatment agent.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB04657">DrugBank DB04657</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=carboxin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: SDHA (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 17:28 | 3:31 | 0/0/0 | 0/0/0 | 0/0/0 | 166,193/4,680 | einfracz / qwen3.8-27b | 4 | 1/3 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 39 matched, 39 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Xu_2025.pdf` | Xu K et al., Multiple mutations in succinate dehydro…, Pest management science (2025) | pd | 4 | [10.1002/ps.8885](https://doi.org/10.1002/ps.8885) | [40353615](https://www.ncbi.nlm.nih.gov/pubmed/40353615) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-11 17:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alves_2013 | irrelevant | 0 | 0 | This is an ecotoxicology study measuring toxicity endpoints (LC50, EC50) in earthworms, not a pharmacokinetic study. |
| popPK | Avenot_2008 | irrelevant | 0 | 0 | The paper focuses on fungal resistance mechanisms to fungicides (boscalid and carboxin) and contains no pharmacokinetic data for carboxin. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study focuses on fungicide resistance mechanisms in the fungus Magnaporthe oryzae, not pharmacokinetic parameters for the drug carboxin. |
| popPK | Deng_2025 | irrelevant | 0 | 0 | The paper investigates fungicide resistance mechanisms in a fungus, not the pharmacokinetics of the drug carboxin. |
| popPK | Donli_2003 | irrelevant | 0 | 0 | The study evaluates Moringa seed extract as a biofungicide and only mentions carboxin as an ingredient in a comparator commercial fungicide, containing no pharmacokinetic data. |
| popPK | Giraldo_2024 | irrelevant | 0 | 0 | The study characterizes fungal resistance to carboxin (a fungicide) via EC50 values, not pharmacokinetic parameters of carboxin as a drug. |
| popPK | Glynn_2008 | irrelevant | 0 | 0 | The paper studies fungicide efficacy on fungi (Microdochium), not pharmacokinetics of the drug carboxin. |
| popPK | Hou_2021 | irrelevant | 0 | 0 | The paper is a chemical synthesis and in-vitro antifungal activity study where carboxin is only mentioned as a comparator for mechanism of action, with no pharmacokinetic data provided. |
| popPK | Hua_2020 | irrelevant | 0 | 0 | The paper focuses on the design and synthesis of novel fungicide candidates with in vitro activity; carboxin is only mentioned as a historical reference in the background. |
| popPK | Jiang_2025 | irrelevant | 0 | 0 | The study is about the fungicide difenoconazole and mentions carboxin only as a comparator in a resistance correlation analysis, with no pharmacokinetic data for carboxin. |
| popPK | Kerhoas_2024 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP3A4 induction/inhibition by fungicides, reporting no pharmacokinetic parameters (CL, V, etc.) for carboxin. |
| PGx | Kerhoas_2024 | not_relevant | 0 | 0 | The paper studies the effect of a fungicide (carboxin) on the CYP3A4 enzyme, not the effect of a human gene variant on the pharmacokinetics or pharmacodynamics of the drug carboxin. |
| popPK | Lesmes-Fabian_2013 | irrelevant | 0 | 0 | The paper is an occupational exposure assessment study using a tracer to measure dermal and inhalation uptake, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution for carboxin. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper studies fungicide resistance in a fungus and does not report pharmacokinetic parameters for carboxin. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper studies fungicide resistance in the fungus Magnaporthe oryzae, where carboxin is only a comparator agent, and contains no pharmacokinetic data. |
| popPK | Milenkovski_2010 | irrelevant | 0 | 0 | The study assesses the ecotoxicity of carboxin on bacterial communities in wetlands, not its pharmacokinetic disposition parameters. |
| popPK | Xu_2022 | irrelevant | 0 | 0 | The paper investigates fungicide resistance mechanisms in *Penicillium digitatum* and only mentions carboxin in the context of cross-resistance, containing no pharmacokinetic data. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper concerns fungicide resistance mechanisms in the fungus Magnaporthe oryzae, not the pharmacokinetics of carboxin in animals or humans. |
| popPK | Yan_2025 | irrelevant | 0 | 0 | The paper focuses on the discovery and in vitro antifungal activity of new thiazole-5-carboxamide derivatives, using carboxin only as a reference inhibitor, with no pharmacokinetic data reported. |
| popPK | Zhu_2019 | irrelevant | 0 | 0 | The paper investigates fungicide resistance in a fungal pathogen (Corynespora cassiicola), not the pharmacokinetics of the drug carboxin in a host organism. |
| popPK | Zhu_2022 | irrelevant | 0 | 0 | The paper is a synthesis and biological evaluation study where carboxin serves only as a positive control for antifungal activity, with no pharmacokinetic parameters reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcarboxin%5D&amp;body=Drug%3A%20carboxin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_carboxin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
