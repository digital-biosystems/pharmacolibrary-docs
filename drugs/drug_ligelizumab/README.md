<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Ligelizumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ligelizumab_Bienczak2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Bienczak_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ligelizumab/Ligelizumab_Bienczak2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# Ligelizumab

- **generic name:** Ligelizumab
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11856](https://go.drugbank.com/drugs/DB11856) · **PubChem:** none
- **groups:** investigational

## About

**Description.** Ligelizumab is a humanized IgG1k monoclonal antibody targeted against immunoglobulin E (IgE). Similar in mechanism to [omalizumab], another IgE-directed monoclonal antibody, ligelizumab has a distinct binding epitope as compared to its peer (with a small degree of overlap) which appears to confer a greater affinity for free serum IgE and an altered sensitivity to IgE conformation.[A242292]

Ligelizumab is currently under investigation for the treatment of chronic spontaneous urticaria (CSU), an autoimmune-driven inflammatory condition. While the precise pathogenesis of CSU is not entirely clear, autoantibodies against IgE receptors, and sometimes against IgE itself, are thought to exist in 30-40% of patients,[A242362,A242367] and the efficacy anti-IgE antibody therapy in the treatment of CSU has been previously established with omalizumab. Initial trials of ligelizumab suggest a greater efficacy over its predecessor for the treatment of CSU.[A242367]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB11856">DrugBank DB11856</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Start here

> **Bienczak_2025_nlmixr2lib** — <span class="pk-badge pk-badge--blue">Simulated</span> Adolescent and adult patients with chronic spontaneous urticaria (n=1706: 113 adolescent + 1593 adult); pooled with adult healthy volunteers (n=201) for absorption and disposition., n = 1907. [Run it in the simulator](drugs/drug_ligelizumab/Ligelizumab_Bienczak2025_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_ligelizumab/Ligelizumab_Bienczak2025_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.01</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">0.1</text><text x="184" y="34.0" font-size="11" text-anchor="end">Lowe_2018_PAGE · CL</text><circle cx="382.2" cy="30.0" r="4" fill="#ef6c00"><title>Lowe_2018_PAGE · CL: 0.03542 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Bienczak_2025 · CL/F</text><circle cx="329.8" cy="46.0" r="4" fill="#78909c"><title>Bienczak_2025 · CL/F: 0.02508 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Bienczak_2025_nlmixr2lib](drugs/drug_ligelizumab/Ligelizumab_Bienczak2025_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 5 | Bienczak A et al., Model-Informed Drug Development for Lig…, CPT: pharmacometrics & syst… (2025) | [10.1002/psp4.70098](https://doi.org/10.1002/psp4.70098) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Lowe_2018_PAGE_reference](drugs/drug_ligelizumab/Ligelizumab_Lowe2018_reference.md) | — | 1-compartment (no model) | 1 | Philip J. Lowe et al., Ligelizumab Paediatric Investigation Pl…, PAGE (2018) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lowe_2018_PAGE_UAS7](drugs/drug_ligelizumab/pd_Lowe_2018_PAGE_UAS7.md) | UAS7 ← ligelizumab · direct sigmoid Emax (Hill) effect | — | Philip J. Lowe et al., Ligelizumab Paediatric Investigation Pl…, PAGE (2018) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Bienczak_2022_PAGE_UAS7](drugs/drug_ligelizumab/pd_Bienczak_2022_PAGE_UAS7.md) | uriticaria activity scores (UAS7) ← ligelizumab · indirect response — drug inhibits the production of uriticaria activity scores (UAS7) | — | Andrzej Bienczak et al., Application of model informed drug deve…, PAGE (2022) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ligelizumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: IGHE (antibody).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 16:31 | 1:35 | 2/0/0 | 1/1/0 | 0/0/0 | 25,898/8,382 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lowe_2018_PAGE.pdf` | Philip J. Lowe et al., Ligelizumab Paediatric Investigation Pl…, PAGE (2018) | popPK | 10 |  |  | The paper reports specific quantitative PK parameters for ligelizumab, including clearance (0.85 L/d) and bodyweight allometry, derived from a two-compartment model in adult humans. |

<sub>queue written 2026-12-07 16:29 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bienczak_2022_PAGE | irrelevant | 2 | 0 | The text describes a population PK model structure (2-compartment) and covariate relationships (weight) for ligelizumab but does not provide any quantitative numeric parameter values (CL, V, etc.) for extraction. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bligelizumab%5D&amp;body=Drug%3A%20ligelizumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ligelizumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 16:29 UTC</sub>
