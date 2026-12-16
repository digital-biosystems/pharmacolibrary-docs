<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Evening primrose oil&quot;}]"></div>

# Evening primrose oil

- **generic name:** Evening primrose oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11358](https://go.drugbank.com/drugs/DB11358) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Oenothera_biennis">Wikipedia</a></small></p>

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
| 2026-12-13 13:27 | 6:07 | 0/0/0 | 0/0/0 | 0/0/0 | 190,074/4,957 | einfracz / qwen3.8-27b | 7 | 4/3 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 26 matched, 23 returned
- **screened:** 7  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Huang_2025.pdf` | Huang Y et al., Avicularin is a minor aldose reductase…, Food chemistry (2025) | pd | 4 | [10.1016/j.foodchem.2025.143100](https://doi.org/10.1016/j.foodchem.2025.143100) | [39893921](https://www.ncbi.nlm.nih.gov/pubmed/39893921) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 13:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abd-Alhaseeb_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of anticancer activity (apoptosis, cell cycle) in breast cancer cell lines and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for evening primrose oil. |
| popPK | Abd-Allah_2026 | irrelevant | 0 | 0 | The study is a toxicological/therapeutic investigation of obesity complications in rats, reporting biochemical and histological outcomes rather than pharmacokinetic parameters (CL, V, ka, etc.) for evening primrose oil. |
| popPK | Arnold_1989 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of evening primrose oil for ADHD and does not report any pharmacokinetic parameters. |
| popPK | Cameron_1994 | irrelevant | 0 | 0 | The study measures physiological outcomes (blood flow and oxygen tension) rather than pharmacokinetic parameters (CL, V, ka, etc.) for evening primrose oil. |
| popPK | Cespedes_2026 | irrelevant | 0 | 0 | The paper is a narrative review on the clinical efficacy of evening primrose oil for eczema and does not report any pharmacokinetic parameters. |
| popPK | Chung_2013 | irrelevant | 0 | 0 | The study measures serum fatty acid levels and clinical EASI scores, not pharmacokinetic parameters like clearance, volume, or half-life. |
| PGx | Claassen_1995 | not_relevant | 0 | 0 | The study investigates the physiological effects of evening primrose oil on bone status in rats and does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Cui_2025 | irrelevant | 0 | 0 | The paper is a bibliometric analysis of literature trends and does not report any original pharmacokinetic data or quantitative disposition parameters for evening primrose oil. |
| popPK | Hardy_2000 | irrelevant | 0 | 0 | The paper is a clinical review of herbal efficacy and safety for women's health conditions and does not report any pharmacokinetic parameters for evening primrose oil. |
| popPK | Huang_2025 | irrelevant | 0 | 0 | The study focuses on the in vitro enzymatic inhibition of aldose reductase by avicularin, a compound from evening primrose seeds, and does not report pharmacokinetic parameters for evening primrose oil. |
| popPK | Jalbert_2013 | irrelevant | 0 | 0 | The paper is a review of diet and tear film health, discussing evening primrose oil as a nutraceutical for dry eye, but it does not report any pharmacokinetic parameters. |
| popPK | Leiva-Castro_2025 | irrelevant | 0 | 0 | The paper is a review of nutraceuticals (probiotics, CoQ10, etc.) in rheumatoid arthritis and does not report pharmacokinetic parameters for evening primrose oil. |
| popPK | Miller_1998 | irrelevant | 0 | 0 | The paper is a review of drug-herb interactions and does not report any quantitative pharmacokinetic parameters for evening primrose oil. |
| popPK | Mills_1989 | irrelevant | 0 | 0 | The study investigates the physiological effects of evening primrose oil on blood pressure in rats, not its pharmacokinetic parameters. |
| popPK | Morphake_1994 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of evening primrose oil on cyclosporine toxicity, not the pharmacokinetic disposition parameters of evening primrose oil itself. |
| popPK | Papanikolaou_1996 | irrelevant | 0 | 0 | The study focuses on cyclosporine-induced renal dysfunction in rats, and evening primrose oil is only mentioned as a comparator agent without any pharmacokinetic parameter reporting. |
| popPK | Pokimica_2026 | irrelevant | 0 | 0 | The study is a nutrigenetic trial measuring plasma fatty acid levels (concentrations) in response to supplementation, not a pharmacokinetic study reporting disposition parameters (CL, V, ka) for evening primrose oil. |
| popPK | Rasmussen_1986 | irrelevant | 0 | 0 | The paper is a clinical study on nasal symptoms in Sjögren's syndrome patients and does not report any pharmacokinetic parameters for evening primrose oil. |
| popPK | Saied_2007 | irrelevant | 0 | 0 | The paper is a clinical trial comparing laser therapy and drug treatment for mastalgia, reporting no pharmacokinetic parameters for evening primrose oil. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper is an in-vitro study on the nutritional and antioxidant properties of defatted evening primrose seeds, not a pharmacokinetic study of evening primrose oil. |
| popPK | Zou_2002 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP450 inhibition by evening primrose oil components, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Zou_2002 | not_relevant | 0 | 0 | The paper reports in vitro CYP inhibition by evening primrose oil components, not a pharmacogenomic effect on PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bevening_primrose_oil%5D&amp;body=Drug%3A%20evening_primrose_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_evening_primrose_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
