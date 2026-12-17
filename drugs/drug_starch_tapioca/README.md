<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Starch, tapioca&quot;}]"></div>

# Starch, tapioca

- **generic name:** Starch, tapioca
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10913](https://go.drugbank.com/drugs/DB10913) · **PubChem:** none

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
| 2026-12-14 17:49 | 1:08 | 0/0/0 | 0/0/0 | 0/0/0 | 52,642/2,122 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 15 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Yang_2016.pdf` | Yang J et al., The inhibition effect of starch nanopar…, Food & function (2016) | pd | 4 | [10.1039/c6fo01228k](https://doi.org/10.1039/c6fo01228k) | [27872930](https://www.ncbi.nlm.nih.gov/pubmed/27872930) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 17:49 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Annachhatre_2001 | irrelevant | 0 | 0 | The paper describes wastewater treatment processes for tapioca starch industry effluent, not the pharmacokinetics of starch_tapioca as a drug. |
| popPK | Casas_2011 | irrelevant | 0 | 0 | The paper studies the release kinetics of riboflavin from tapioca starch-based drug delivery matrices, not the pharmacokinetics of starch_tapioca itself. |
| popPK | Forsido_2013 | irrelevant | 0 | 0 | The paper is a nutritional analysis of food ingredients (including tapioca) and does not contain any pharmacokinetic data. |
| popPK | Harahap_2019 | irrelevant | 0 | 0 | The study is a preformulation investigation of a plant extract where tapioca starch is used only as an excipient, not as the subject drug for pharmacokinetic analysis. |
| popPK | Lian_2022 | irrelevant | 0 | 0 | The study focuses on the fabrication and in vitro characterization of starch nanoparticles as carriers for polyphenols, not on the pharmacokinetics of starch_tapioca itself. |
| popPK | Rahmat_2003 | irrelevant | 0 | 0 | The paper investigates antioxidant activity and cytotoxicity of vegetable extracts, not the pharmacokinetics of starch_tapioca. |
| popPK | Rahmat_2004 | irrelevant | 0 | 0 | The paper investigates antioxidant activity and cytotoxicity of vegetable extracts, not the pharmacokinetics of starch_tapioca. |
| popPK | Schrama_1998 | irrelevant | 0 | 0 | The study is a nutritional/energetic balance study in pigs, not a pharmacokinetic study, and reports no PK parameters for starch_tapioca. |
| popPK | Varas_2026 | irrelevant | 0 | 0 | The study focuses on the formulation, stability, and dermatological safety of essential oil dry shampoos, not the pharmacokinetics of starch_tapioca. |
| popPK | Xia_2020 | irrelevant | 0 | 0 | The study focuses on the fabrication and in vitro characterization of myricetin adsorption onto starch nanoparticles, not the pharmacokinetics of starch_tapioca as a drug. |
| popPK | Yang_2016 | irrelevant | 0 | 0 | The study investigates the in vitro enzymatic inhibition of tyrosinase by starch nanoparticles, not the pharmacokinetics of starch_tapioca. |
| popPK | Yin_2023 | irrelevant | 0 | 0 | The paper describes the adsorption of pigments from sugarcane juice onto starch-based nanocomposites, which is a materials science/food processing study, not a pharmacokinetic study of starch_tapioca as a drug. |
| popPK | Zaklan_2025 | irrelevant | 0 | 0 | The study investigates the rheological and physical absorption properties of starch in a topical paste formulation, not the pharmacokinetics of starch_tapioca as a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bstarch_tapioca%5D&amp;body=Drug%3A%20starch_tapioca%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_starch_tapioca%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
