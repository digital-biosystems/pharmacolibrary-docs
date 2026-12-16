<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Conbercept&quot;}]"></div>

# Conbercept

- **generic name:** Conbercept
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12460](https://go.drugbank.com/drugs/DB12460) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rabbit" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Li_2012_reference](drugs/drug_conbercept/Conbercept_Li2012_reference.md) | — | 1-compartment (no model) | 0 | Li H et al., Pharmacokinetics of a long-lasting anti…, Experimental eye research (2012) | [10.1016/j.exer.2011.09.002](https://doi.org/10.1016/j.exer.2011.09.002) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 07:57 | 2:53 | 0/1/0 | 0/0/0 | 0/0/0 | 97,895/6,298 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 28 matched, 27 returned
- **screened:** 3  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Li_2012.pdf` | Li H et al., Pharmacokinetics of a long-lasting anti…, Experimental eye research (2012) | popPK | 10 | [10.1016/j.exer.2011.09.002](https://doi.org/10.1016/j.exer.2011.09.002) | [21933673](https://pubmed.ncbi.nlm.nih.gov/21933673) | The study reports quantitative PK parameters for conbercept in rabbits, including terminal half-life (2.5-4.2 days) and bioavailability (~44%). |
| `Yao_2020.pdf` | Yao TT et al., Intraocular pharmacokinetics of anti-va…, Acta ophthalmologica (2020) | popPK | 9 | [10.1111/aos.14386](https://doi.org/10.1111/aos.14386) | [32114709](https://pubmed.ncbi.nlm.nih.gov/32114709) | The study reports quantitative intraocular pharmacokinetic parameters (MRT, clearance trends, concentrations) for conbercept in humans, with specific values provided in the text. |
| `Cheng_2022.pdf` | Cheng Y et al., Systemic conbercept pharmacokinetics an…, The British journal of opht… (2022) | popPK | 5 | [10.1136/bjophthalmol-2021-319131](https://doi.org/10.1136/bjophthalmol-2021-319131) | [33836990](https://pubmed.ncbi.nlm.nih.gov/33836990) | Reports single-timepoint serum concentrations and VEGF levels for conbercept in human infants, but lacks compartmental model parameters (CL, V, t1/2) and most conbercept values are below limit of quantitation. |

<sub>queue written 2026-12-13 07:56 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cheng_2022 | relevant | 5 | 2 | Reports single-timepoint serum concentrations and VEGF levels for conbercept in human infants, but lacks compartmental model parameters (CL, V, t1/2) and most conbercept values are below limit of quantitation. |
| popPK | Ferro_2020 | irrelevant | 2 | 0 | The paper is a narrative review of conbercept's clinical use and pharmacology, and the provided evidence contains no quantitative pharmacokinetic parameter values (e.g., CL, V, t1/2). |
| popPK | Jairam_2026 | irrelevant | 4 | 0 | The paper describes a modeling study where conbercept is one of several drugs in a rabbit study, but no specific quantitative PK parameter values for conbercept are provided in the evidence. |
| popPK | Jiang_2018 | irrelevant | 1 | 0 | The study focuses on the PK of RC28, using conbercept only as a comparator in vitro, and no quantitative PK parameters for conbercept are provided. |
| PGx | Jing_2018 | not_relevant | 0 | 0 | This paper is a study protocol for a prospective observational study and does not report any results, data, or findings regarding pharmacogenomic effects. |
| popPK | Panos_2026 | irrelevant | 0 | 0 | The paper is a narrative review that discusses conbercept only in the context of molecular architecture and general PK principles, without reporting original quantitative PK parameter values (CL, V, etc.) for the drug. |
| popPK | Shen_2026 | irrelevant | 2 | 0 | The paper reports phase I/IIa clinical trial results for conbercept eye drops but the provided evidence contains only efficacy and safety data, with no quantitative pharmacokinetic parameters (CL, V, t1/2, etc.) listed. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study is a clinical evaluation of anatomical and visual outcomes (efficacy) for conbercept, containing no pharmacokinetic parameters or disposition data. |
| popPK | Xie_2025 | irrelevant | 0 | 0 | The study is a clinical efficacy and biomarker prediction analysis for diabetic macular edema, not a pharmacokinetic study; it reports no disposition parameters (CL, V, t1/2, etc.) for conbercept. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | This is a clinical study evaluating the efficacy of conbercept in treating submacular hemorrhage, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Zhu_2025 | irrelevant | 0 | 0 | The study investigates the mechanism of conbercept in enhancing phagocytosis in vitro and clinical efficacy on hard exudates, reporting no pharmacokinetic parameters. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The paper is a systematic review and network meta-analysis focused on clinical efficacy and safety outcomes for retinopathy of prematurity, containing no pharmacokinetic parameter estimates for conbercept. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bconbercept%5D&amp;body=Drug%3A%20conbercept%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_conbercept%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 07:56 UTC</sub>
