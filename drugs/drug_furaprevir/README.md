<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Furaprevir&quot;}]"></div>

# Furaprevir

- **generic name:** Furaprevir
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12785](https://go.drugbank.com/drugs/DB12785) · **PubChem:** [CID 51037069](https://pubchem.ncbi.nlm.nih.gov/compound/51037069)
- **molar mass:** 897.06 g/mol (C47H56N6O10S) — DrugBank

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| furaprevir | parent | 897.06 | C47H56N6O10S | DrugBank | [51037069](https://pubchem.ncbi.nlm.nih.gov/compound/51037069) | Xu_2025 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Xu_2025_reference](drugs/drug_furaprevir/Furaprevir_Xu2025_reference.md) | — | 1-compartment (no model) | 1 | Xu SM et al., Safety, Tolerability, Pharmacokinetics,…, Pharmacology (2025) | [10.1159/000543416](https://doi.org/10.1159/000543416) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 18:08 | 2:39 | 1/0/0 | 0/0/0 | 0/0/0 | 21,292/3,668 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Xu_2025.pdf` | Xu SM et al., Safety, Tolerability, Pharmacokinetics,…, Pharmacology (2025) | popPK | 10 | [10.1159/000543416](https://doi.org/10.1159/000543416) | [39832486](https://pubmed.ncbi.nlm.nih.gov/39832486) | The study reports quantitative population PK parameters (CL 33.4 L/h, V2 219.0 L) for furaprevir in humans using a NONMEM model. |

<sub>queue written 2026-12-15 18:08 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Gentile_2014 | irrelevant | 0 | 0 | The paper is a review of daclatasvir, not furaprevir, and contains no PK parameters for the target drug. |
| popPK | Nettles_2011 | irrelevant | 0 | 0 | The study evaluates BMS-790052, not furaprevir. |
| popPK | Pelosi_2012 | irrelevant | 0 | 0 | The paper focuses on the antiviral efficacy and resistance profiles of HCV inhibitors (asunaprevir, daclatasvir, BMS-791325) and does not mention furaprevir or report any pharmacokinetic parameters. |
| popPK | Smith_2016 | irrelevant | 0 | 0 | The paper is a review of daclatasvir, a different drug, and does not report pharmacokinetic parameters for furaprevir. |
| PGx | Xu_2025 | not_relevant | 0 | 0 | The study explicitly states that the analyzed gene polymorphisms had no statistically significant effects on the pharmacokinetics of furaprevir. |
| popPK | Zong_2015 | irrelevant | 0 | 0 | The study focuses on Daclatasvir (BMS-790052) prodrugs, not furaprevir. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfuraprevir%5D&amp;body=Drug%3A%20furaprevir%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_furaprevir%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 18:08 UTC</sub>
