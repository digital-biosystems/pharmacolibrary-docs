<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Neridronic Acid&quot;}]"></div>

# Neridronic Acid

- **generic name:** Neridronic Acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11620](https://go.drugbank.com/drugs/DB11620) · **PubChem:** [CID 71237](https://pubchem.ncbi.nlm.nih.gov/compound/71237)
- **molar mass:** 277.15 g/mol (C6H17NO7P2) — DrugBank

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
| 2026-12-15 16:52 | 4:38 | 0/0/0 | 0/0/0 | 0/0/0 | 111,851/2,631 | einfracz / qwen3.8-27b | 4 | 4/0 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 11 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fernández_2017.pdf` | Fernández D et al., New insights into human farnesyl pyroph…, Journal of computer-aided m… (2017) | pd | 4 | [10.1007/s10822-017-0034-5](https://doi.org/10.1007/s10822-017-0034-5) | [28631130](https://www.ncbi.nlm.nih.gov/pubmed/28631130) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 16:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adami_2002 | irrelevant | 0 | 0 | The study reports clinical efficacy and safety (biochemical markers) but contains no pharmacokinetic parameters (CL, V, t1/2) for neridronic acid. |
| popPK | Adami_2008 | irrelevant | 0 | 0 | The paper reports clinical efficacy outcomes (BMD, bone turnover markers) for neridronate but does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Braga_2025 | irrelevant | 0 | 0 | The study is a clinical trial investigating the association between bone mineral density and pain response to neridronate treatment, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Chebbi_2010 | irrelevant | 0 | 0 | The study is an in vitro mechanistic assessment of liposomal neridronate on cancer cell lines and does not report pharmacokinetic parameters. |
| popPK | Fernández_2017 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study focusing on enzyme inhibition (IC50) and binding energies, not pharmacokinetic disposition parameters. |
| popPK | Gatti_2009 | irrelevant | 0 | 0 | The text is a clinical review describing pharmacodynamic effects and therapeutic outcomes, containing no quantitative pharmacokinetic parameters (CL, V, t1/2) for neridronic acid. |
| popPK | Ghorbanizamani_2026 | irrelevant | 0 | 0 | The paper is a review of upconversion nanoparticles (UCNPs) and does not contain pharmacokinetic data for neridronic acid. |
| popPK | Ironside_2010 | irrelevant | 0 | 0 | The study is an in-vitro solid-state NMR analysis of bisphosphonate binding to bone mineral, reporting no pharmacokinetic parameters. |
| popPK | Mavroudis_2022 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of anti-TGF-beta antibodies (GC2008, Fresolimumab, 1D11) for osteogenesis imperfecta and does not mention or study neridronic acid. |
| popPK | Messina_2026 | irrelevant | 0 | 0 | The paper is a clinical observational study on bone marrow edema outcomes and does not report any pharmacokinetic parameters for neridronic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bneridronic_acid%5D&amp;body=Drug%3A%20neridronic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_neridronic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
