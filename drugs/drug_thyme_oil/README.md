<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Thyme oil&quot;}]"></div>

# Thyme oil

- **generic name:** Thyme oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16610](https://go.drugbank.com/drugs/DB16610) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Thyme">Wikipedia</a></small></p>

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
| 2026-12-14 18:09 | 4:14 | 0/0/0 | 0/0/0 | 0/0/0 | 157,151/3,438 | einfracz / qwen3.8-27b | 5 | 4/1 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 6  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kohlert_2002.pdf` | Kohlert C et al., Systemic availability and pharmacokinet…, Journal of clinical pharmac… (2002) | popPK | 10 | [10.1177/009127002401102678](https://doi.org/10.1177/009127002401102678) | [12092740](https://pubmed.ncbi.nlm.nih.gov/12092740) | The study reports quantitative pharmacokinetic parameters (Cmax, Tmax, t1/2) for thymol sulfate, the primary metabolite of thyme oil, in humans. |
| `Dehghani_2019.pdf` | Dehghani N et al., In vitro and in vivo evaluation of thym…, Journal of animal science (2019) | pd | 4 | [10.1093/jas/skz179](https://doi.org/10.1093/jas/skz179) | [31119279](https://www.ncbi.nlm.nih.gov/pubmed/31119279) | metadata signals extractable PD data (IC50) |
| `Pérez-Rosés_2015.pdf` | Pérez-Rosés R et al., Effect of some essential oils on phagoc…, Journal of agricultural and… (2015) | pd | 4 | [10.1021/jf504761m](https://doi.org/10.1021/jf504761m) | [25599399](https://www.ncbi.nlm.nih.gov/pubmed/25599399) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 18:08 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | AbdelRazek_2026 | irrelevant | 0 | 0 | The paper is a phytochemical and in vitro biological activity study (cytotoxicity, enzyme inhibition, wound healing) with no pharmacokinetic data. |
| popPK | Aghaei_2025 | irrelevant | 0 | 0 | The study is an in-vitro investigation of antifungal efficacy and gene expression of thyme oil nanoparticles, containing no pharmacokinetic parameters. |
| popPK | Ait_2007 | irrelevant | 0 | 0 | The study investigates the in vitro cytotoxicity and in vivo antitumor efficacy of thyme oil, reporting IC50 values and tumor volumes, but contains no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Damiani_2009 | irrelevant | 0 | 0 | The study evaluates the acaricidal and insecticidal toxicity (LC50) of essential oils on mites and bees, not the pharmacokinetic disposition parameters of thyme oil. |
| popPK | Dehghani_2019 | irrelevant | 0 | 0 | The study evaluates thyme oil as a dietary additive for growth promotion and antioxidant properties in quail, not as a pharmacokinetic study of the drug itself. |
| popPK | Doghish_2023 | irrelevant | 0 | 0 | The paper reports in vitro antimicrobial and anticancer activities (MIC, IC50) of thyme oil nanoemulsions, not pharmacokinetic parameters. |
| popPK | Hamed_2022 | irrelevant | 0 | 0 | The study focuses on the antimicrobial efficacy and antibiotic residue reduction in chickens, not the pharmacokinetic parameters (CL, V, etc.) of thyme oil. |
| popPK | Jeong_2008 | irrelevant | 0 | 0 | The study assesses the acaricidal activity (toxicity) of thyme oil against mites, not its pharmacokinetics. |
| popPK | Koch_2008 | irrelevant | 0 | 0 | The study is an in-vitro virology experiment measuring antiviral activity (IC50) of thyme oil against HSV-2, not a pharmacokinetic study. |
| popPK | Mullen_2014 | irrelevant | 0 | 0 | The study is an in vitro assessment of antibacterial activity, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Pérez-Rosés_2015 | irrelevant | 0 | 0 | The study is an in vitro investigation of immunological effects (phagocytosis and complement activity) and does not report any pharmacokinetic parameters for thyme oil. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bthyme_oil%5D&amp;body=Drug%3A%20thyme_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_thyme_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
