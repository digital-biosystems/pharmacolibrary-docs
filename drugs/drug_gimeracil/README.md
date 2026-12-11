<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Gimeracil&quot;}]"></div>

# Gimeracil

- **generic name:** Gimeracil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09257](https://go.drugbank.com/drugs/DB09257) · **PubChem:** [CID 54679224](https://pubchem.ncbi.nlm.nih.gov/compound/54679224)
- **molar mass:** 145.54 g/mol (C5H4ClNO2) — DrugBank
- **groups:** approved, investigational

## About

**Description.** Gimeracil is an adjunct to antineoplastic therapy, used to increase the concentration and effect of the main active componets within chemotherapy regimens. Approved by the European Medicines Agency (EMA) in March 2011, Gimeracil is available in combination with [DB03209] and [DB09256] within the commercially available product "Teysuno". The main active ingredient in Teysuno is [DB09256], a pro-drug of [DB00544] (5-FU), which is a cytotoxic anti-metabolite drug that acts on rapidly dividing cancer cells. By mimicking a class of compounds called "pyrimidines" that are essential components of RNA and DNA, 5-FU is able to insert itself into strands of DNA and RNA, thereby halting the replication process necessary for continued cancer growth. 

Gimeracil's main role within Teysuno is to prevent the breakdown of [DB00544] (5-FU), which helps to maintin high enough concentrations for sustained effect against cancer cells [L933]. It functions by reversibly and selectively blocking the enzyme dihydropyrimidine dehydrogenase (DPD), which is involved in the degradation of 5-FU [A31408]. This allows higher concentrations of 5-FU to be achieved with a lower dose of tegafur, thereby also reducing toxic side effects.

**Indication.** Gimeracil is used as an adjunct to antineoplastic therapy. When used within the product Teysuno, gimeracil is indicated for the treatment of adults with advanced gastric (stomach) cancer when given in combination with cisplatin.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB09257">DrugBank DB09257</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=gimeracil).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | blood | `DPYD` inhibitor | DrugBank actor |
| metabolism | liver | `DPYD` inhibitor | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 08:11 | 0:00 | 0/0/0 | 0/0/0 | 0/0/0 | 1,053/80 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 25 matched, 25 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Comets_2003_PAGE.pdf` | Emmanuelle Comets et al., Comparison of the pharmacokinetics of S…, PAGE (2003) | popPK | 9 |  |  | The paper describes a population pharmacokinetic model for gimeracil (CDHP), but the extracted evidence lacks the specific numeric parameter values (CL, V, etc.), which are likely in the full text or tables not provided. |

<sub>queue written 2026-12-08 08:11 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Comets_2003_PAGE | relevant | 9 | 1 | The paper describes a population pharmacokinetic model for gimeracil (CDHP), but the extracted evidence lacks the specific numeric parameter values (CL, V, etc.), which are likely in the full text or tables not provided. |
| popPK | Lim_2013_PAGE | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of S-1 (tegafur, CDHP, oxonate) and does not contain data for gimeracil. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgimeracil%5D&amp;body=Drug%3A%20gimeracil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gimeracil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
