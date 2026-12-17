<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Tricarballylic acid&quot;}]"></div>

# Tricarballylic acid

- **generic name:** Tricarballylic acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04562](https://go.drugbank.com/drugs/DB04562) · **PubChem:** [CID 14925](https://pubchem.ncbi.nlm.nih.gov/compound/14925)
- **molar mass:** 176.1241 g/mol (C6H8O6) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Propane-1%2C2%2C3-tricarboxylic_acid">Wikipedia</a></small></p>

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
| 2026-12-15 19:17 | 1:47 | 0/0/0 | 0/0/0 | 0/0/0 | 33,965/1,862 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dombrink-Kurtzman_2003.pdf` | Dombrink-Kurtzman MA, Fumonisin and beauvericin induce apopto…, Mycopathologia (2003) | pd | 5 | [10.1023/b:myco.0000003607.69016.d2](https://doi.org/10.1023/b:myco.0000003607.69016.d2) | [14682463](https://www.ncbi.nlm.nih.gov/pubmed/14682463) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 19:17 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Chandra_2017 | not_relevant | 0 | 0 | The paper discusses environmental microbiology and phytotoxicity of distillery waste, not human pharmacogenomics or the pharmacokinetics of tricarballylic acid. |
| popPK | Dombrink-Kurtzman_2003 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of mycotoxin-induced apoptosis where tricarballylic acid is used as a control compound, not a pharmacokinetic study. |
| popPK | Fan_2023 | irrelevant | 0 | 0 | The study investigates the solid-state polymorphic phase transformation of piracetam in the presence of tricarballylic acid as an additive, not the pharmacokinetics of tricarballylic acid. |
| popPK | Gelderblom_1993 | irrelevant | 0 | 0 | The study focuses on the carcinogenicity and cytotoxicity of fumonisins, with tricarballylic acid serving only as a comparator in cytotoxicity assays, and no pharmacokinetic parameters are reported. |
| PGx | Li_2026 | not_relevant | 0 | 0 | The paper discusses tricarballylic acid only as a gut microbiota metabolite binding to the RORA protein in a sepsis context, not as a drug with pharmacokinetic or pharmacodynamic parameters affected by genetic variants. |
| popPK | Maragos_1996 | irrelevant | 0 | 0 | The paper describes an analytical method (ELISA) for detecting fumonisin B1 in corn and explicitly states that the antibody did not react with tricarballylic acid, containing no pharmacokinetic data. |
| popPK | Pascoa_2023 | irrelevant | 0 | 0 | The paper describes the structural basis of human ceramide synthase 6 and its inhibition by fumonisin B1, with no mention of tricarballylic acid or its pharmacokinetics. |
| popPK | Pascoa_2025 | irrelevant | 0 | 0 | The paper describes the structural basis of human ceramide synthase 6 and its inhibition by fumonisin B1, with no mention of tricarballylic acid or its pharmacokinetics. |
| popPK | Wu_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of curcumin delivered via nanoparticles, not the pharmacokinetics of tricarballylic acid itself. |
| popPK | Wulfmeier_2024 | irrelevant | 0 | 0 | The paper focuses on the binding mechanism of thallium-201 in Prussian blue nanoparticles for nuclear medicine and does not involve tricarballylic acid or its pharmacokinetics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btricarballylic_acid%5D&amp;body=Drug%3A%20tricarballylic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tricarballylic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
