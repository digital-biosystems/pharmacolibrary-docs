<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dioxybenzone&quot;}]"></div>

# Dioxybenzone

- **generic name:** Dioxybenzone
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11221](https://go.drugbank.com/drugs/DB11221) · **PubChem:** none
- **molar mass:** 244.246 g/mol (C14H12O4) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Dioxybenzone">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| dioxybenzone | parent | 244.246 | C14H12O4 | DrugBank | — | Golbamaki_2025 |
| oxybenzone | metabolite | 228.2 | — | the paper | — | Golbamaki_2025 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Golbamaki_2025_formulation_1](drugs/drug_dioxybenzone/Dioxybenzone_Golbamaki2025_formulation_1.md) | — | 1-compartment (no model) | 1 | Golbamaki N et al., A Novel Workflow for Non-Animal PBK Mod…, Pharmaceuticals (Basel, Swi… (2025) | [10.3390/ph18111607](https://doi.org/10.3390/ph18111607) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [↳ formulation_2](drugs/drug_dioxybenzone/Dioxybenzone_Golbamaki2025_formulation_2.md) | — | 1-compartment (no model) | 1 |  |  |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 03:17 | 3:56 | 0/2/0 | 0/0/0 | 0/0/0 | 17,975/41,871 | einfracz / qwen4.0-35b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 13 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Roy_2026.pdf` | Roy KR et al., Physiologically Based Pharmacokinetic (…, AAPS PharmSciTech (2026) | popPK | 7 | [10.1208/s12249-026-03583-4](https://doi.org/10.1208/s12249-026-03583-4) | [43026442](https://pubmed.ncbi.nlm.nih.gov/43026442) | PBPK model for oxybenzone (a synonym for dioxybenzone/benzophenone-3) is relevant, but no numeric PK parameter values (CL, V, ka, etc.) are present in the provided evidence — only prediction error percentages for Cmax and AUC. |

<sub>queue written 2026-12-17 03:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baviera_2026 | irrelevant | 3 | 1 | In vitro study using human liver microsomes with IVIVE predictions; no quantitative PK parameters (CL, V, Q, ka) for dioxybenzone are reported in the provided evidence, and the drug studied is oxybenzone, not dioxybenzone. |
| popPK | Dancik_2025 | irrelevant | 1 | 0 | The study models skin permeation of avobenzone, octocrylene, and oxybenzone (not dioxybenzone) using in vitro PBPK models; no quantitative systemic PK parameters for dioxybenzone are reported. |
| popPK | Dutta_2025 | irrelevant | 1 | 0 | This is a narrative review/critical appraisal of oxybenzone and octinoxate as endocrine disruptors in PCOS context, with no quantitative pharmacokinetic parameters (CL, V, Q, ka) for dioxybenzone or any drug. |
| popPK | Hamadeh_2024 | irrelevant | 1 | 0 | The paper models oxybenzone (not dioxybenzone) and no quantitative PK parameters for dioxybenzone are present in the evidence. |
| popPK | Locatelli_2019 | irrelevant | 0 | 0 | This is an analytical method development paper (FPSE-HPLC-PDA) for UV filters; dioxybenzone (DHMB) is merely one of six analytes measured, with no pharmacokinetic parameters reported. |
| popPK | Matta_2020 | irrelevant | 1 | 0 | The study examines avobenzone, oxybenzone, octocrylene, homosalate, octisalate, and octinoxate — not dioxybenzone; no PK parameters for dioxybenzone are reported. |
| popPK | Roy_2026 | relevant | 7 | 2 | PBPK model for oxybenzone (a synonym for dioxybenzone/benzophenone-3) is relevant, but no numeric PK parameter values (CL, V, ka, etc.) are present in the provided evidence — only prediction error percentages for Cmax and AUC. |
| popPK | Song_2025 | irrelevant | 1 | 0 | This is an in vitro toxicology/metabolism study examining glucuronide conjugate formation and cell viability, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, Q, ka, half-life) for dioxybenzone. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | This is an ecotoxicology study on oxybenzone (BP-3) in fish embryos, not a pharmacokinetic study of dioxybenzone; no PK parameters are reported. |
| popPK | Xiong_2021 | irrelevant | 0 | 0 | The paper studies Methylene Blue as a sunscreen alternative and only mentions Oxybenzone as a comparator; no pharmacokinetic parameters for dioxybenzone are reported. |
| popPK | Zambrana_2023 | irrelevant | 2 | 1 | The study concerns oxybenzone (benzophenone-3), not dioxybenzone (benzophenone-8); no PK parameters for dioxybenzone are reported, and even for oxybenzone only AUC/Cmax with %PE are given without compartmental or population-PK parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdioxybenzone%5D&amp;body=Drug%3A%20dioxybenzone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dioxybenzone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-16 14:51 UTC</sub>
