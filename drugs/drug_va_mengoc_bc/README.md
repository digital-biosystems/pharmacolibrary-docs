<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;VA-MENGOC-BC\u00ae&quot;}]"></div>

# VA-MENGOC-BC®

- **generic name:** VA-MENGOC-BC®
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15800](https://go.drugbank.com/drugs/DB15800) · **PubChem:** none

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
| 2026-12-14 08:30 | 2:53 | 0/0/0 | 0/0/0 | 0/0/0 | 103,694/3,341 | einfracz / qwen3.8-27b | 4 | 4/0 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 21 matched, 21 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bonvehí_2010 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the safety and immunogenicity of a meningococcal vaccine, not a pharmacokinetic study, and VA-Mengoc-BC is used only as a control. |
| popPK | Camaraza_2004 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers) of a vaccine, not pharmacokinetic parameters (CL, V, etc.) for the drug. |
| popPK | Cruz_2010 | irrelevant | 0 | 0 | The study focuses on immunological memory (B-cell response, antibodies) rather than pharmacokinetic disposition parameters. |
| popPK | Delgado_2007 | irrelevant | 0 | 0 | The paper describes the immunogenicity and protective capacity of a vaccine candidate (NMB0928) in mice and rats, not the pharmacokinetics of va_mengoc_bc. |
| popPK | Díaz_1997 | irrelevant | 0 | 0 | The paper is an immunogenicity and reactogenicity study of a vaccine, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Echeverry_1995 | irrelevant | 0 | 0 | The study evaluates the humoral immune response (serology) to the vaccine, not pharmacokinetic parameters. |
| popPK | Echeverry_1995_2 | irrelevant | 0 | 0 | The paper reports immunogenicity (humoral immune response) data, not pharmacokinetic parameters. |
| popPK | Espinosa-Viñals_2017 | irrelevant | 0 | 0 | The study evaluates immunological responses (antibody titers) to a vaccine in rabbits, not pharmacokinetic parameters. |
| popPK | Jessouroun_2004 | irrelevant | 0 | 0 | The paper is an immunological study in mice evaluating vaccine efficacy and antibody titers, not a pharmacokinetic study of va_mengoc_bc. |
| popPK | Martins_2025 | irrelevant | 0 | 0 | The paper is an immunogenicity and safety study of a meningococcal vaccine, not a pharmacokinetic study, and reports no PK parameters. |
| popPK | Morley_2001 | irrelevant | 0 | 0 | The study assesses the immunogenicity (immune response) of the vaccine, not its pharmacokinetic disposition parameters. |
| popPK | Ochoa-Azze_2018 | irrelevant | 0 | 0 | The paper is a review of the immunological effectiveness and epidemiological impact of the VA-MENGOC-BC vaccine, reporting no pharmacokinetic parameters (CL, V, etc.) for the drug. |
| popPK | Petousis-Harris_2018 | irrelevant | 0 | 0 | The paper is a commentary on the population impact and efficacy of meningococcal vaccines, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Pérez_2001 | irrelevant | 0 | 0 | The paper describes the immunological response (immune mechanisms) to the vaccine, not its pharmacokinetic disposition parameters. |
| popPK | Silva_2013 | irrelevant | 0 | 0 | The study is an immunological assessment of antibody titers (bactericidal, opsonic, neutralizing) in mice, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Tamargo_2013 | irrelevant | 0 | 0 | The paper is an immunological study of a meningococcal vaccine formulation in mice, reporting antibody titers and cytokine expression, not pharmacokinetic parameters. |
| popPK | Tamargo_2019 | irrelevant | 0 | 0 | The paper is an immunological study evaluating vaccine adjuvants and immune responses (HSR, T-cells) in mice, not a pharmacokinetic study reporting disposition parameters for va_mengoc_bc. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bva_mengoc_bc%5D&amp;body=Drug%3A%20va_mengoc_bc%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_va_mengoc_bc%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
