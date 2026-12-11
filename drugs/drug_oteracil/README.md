<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Oteracil&quot;}]"></div>

# Oteracil

- **generic name:** Oteracil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03209](https://go.drugbank.com/drugs/DB03209) · **PubChem:** [CID 4604](https://pubchem.ncbi.nlm.nih.gov/compound/4604)
- **molar mass:** 157.0843 g/mol (C4H3N3O4) — DrugBank
- **groups:** approved, investigational

## About

**Description.** Oteracil is an adjunct to antineoplastic therapy, used to reduce the toxic side effects associated with chemotherapy. Approved by the European Medicines Agency (EMA) in March 2011, Oteracil is available in combination with [DB09257] and [DB09256] within the commercially available product "Teysuno". The main active ingredient in Teysuno is [DB09256], a pro-drug of [DB00544] (5-FU), which is a cytotoxic anti-metabolite drug that acts on rapidly dividing cancer cells. By mimicking a class of compounds called "pyrimidines" that are essential components of RNA and DNA, 5-FU is able to insert itself into strands of DNA and RNA, thereby halting the replication process necessary for continued cancer growth.

Oteracil's main role within Teysuno is to reduce the activity of 5-FU within normal gastrointestinal mucosa, and therefore reduce's gastrointestinal toxicity [L933]. It functions by blocking the enzyme orotate phosphoribosyltransferase (OPRT), which is involved in the production of 5-FU.

**Indication.** Oteracil is used as an adjunct to antineoplastic therapy. When used within the product Teysuno, oteracil is indicated for the treatment of adults with advanced gastric (stomach) cancer when given in combination with cisplatin.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB03209">DrugBank DB03209</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=oteracil).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | stomach | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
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
| 2026-12-08 08:14 | 0:00 | 0/0/0 | 0/0/0 | 0/0/0 | 1,053/72 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 105 matched, 47 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Comets_2003_PAGE.pdf` | Emmanuelle Comets et al., Comparison of the pharmacokinetics of S…, PAGE (2003) | popPK | 10 |  |  | The paper describes a population pharmacokinetic analysis of oteracil in cancer patients, but specific numeric parameter values (CL, V, etc.) are not present in the provided text. |

<sub>queue written 2026-12-08 08:14 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Comets_2003_PAGE | relevant | 10 | 2 | The paper describes a population pharmacokinetic analysis of oteracil in cancer patients, but specific numeric parameter values (CL, V, etc.) are not present in the provided text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boteracil%5D&amp;body=Drug%3A%20oteracil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_oteracil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
