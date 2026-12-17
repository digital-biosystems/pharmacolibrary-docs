<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human vaccinia virus immune globulin&quot;}]"></div>

# Human vaccinia virus immune globulin

- **generic name:** Human vaccinia virus immune globulin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14112](https://go.drugbank.com/drugs/DB14112) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Vaccinia_immune_globulin">Wikipedia</a></small></p>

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
| 2026-12-14 15:37 | 2:42 | 0/0/0 | 0/0/0 | 0/0/0 | 45,994/1,665 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hopkins_2004.pdf` | Hopkins RJ et al., Safety and pharmacokinetic evaluation o…, Clinical infectious disease… (2004) | popPK | 8 | [10.1086/422998](https://doi.org/10.1086/422998) | [15472804](https://pubmed.ncbi.nlm.nih.gov/15472804) | The paper is a PK study of the target drug (VIG) in humans, but the provided evidence only contains qualitative statements (linear PK, relative titers) and lacks specific numeric disposition parameters like CL, V, or half-life. |

<sub>queue written 2026-12-14 15:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Altmann_2011 | irrelevant | 0 | 0 | The study is a therapeutic efficacy trial in a rabbit model of keratitis, not a pharmacokinetic study, and reports no quantitative disposition parameters (CL, V, t1/2) for VIG. |
| popPK | Anis_2009 | irrelevant | 0 | 0 | The paper reports on a mass vaccination campaign and immunogenicity (antibody response) outcomes, not pharmacokinetic parameters (CL, V, t1/2) for vaccinia immune globulin. |
| popPK | He_2017 | irrelevant | 0 | 0 | The study is a mechanistic in vivo/in vitro investigation of vaccinia disease pathogenesis and treatment efficacy, not a pharmacokinetic study reporting quantitative disposition parameters for VIG. |
| popPK | Hopkins_2004 | relevant | 8 | 2 | The paper is a PK study of the target drug (VIG) in humans, but the provided evidence only contains qualitative statements (linear PK, relative titers) and lacks specific numeric disposition parameters like CL, V, or half-life. |
| popPK | Jones-Trower_2005 | irrelevant | 0 | 0 | The paper is an immunological study characterizing antigens recognized by VIG, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Kennedy_2022 | irrelevant | 0 | 0 | The paper is a proteomic assessment of humoral immune responses (antibody titers) to smallpox vaccine proteins, not a pharmacokinetic study of human_vaccinia_virus_immune_globulin. |
| popPK | Lustig_2009 | irrelevant | 2 | 0 | The study is a preclinical efficacy/toxicology study in mice that mentions "fast clearance" qualitatively but does not report quantitative pharmacokinetic parameters (CL, V, t1/2) or a PK model. |
| popPK | Pashazadeh_2024 | irrelevant | 0 | 0 | The paper is a review of innate immune responses and evasion mechanisms in monkeypox, with no pharmacokinetic data or quantitative disposition parameters for human vaccinia virus immune globulin. |
| popPK | Shin_2019 | irrelevant | 0 | 0 | The paper describes the isolation and in vitro characterization (affinity and neutralization) of monoclonal antibodies against vaccinia virus, not the pharmacokinetics of human vaccinia virus immune globulin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_vaccinia_virus_immune_globulin%5D&amp;body=Drug%3A%20human_vaccinia_virus_immune_globulin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_vaccinia_virus_immune_globulin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
