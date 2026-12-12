<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Aloe ferox leaf&quot;}]"></div>

# Aloe ferox leaf

- **generic name:** Aloe ferox leaf
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14257](https://go.drugbank.com/drugs/DB14257) · **PubChem:** none
- **groups:** approved

## About

**Description.** Aloe ferox leaf is a plant/plant extract used in some OTC (over-the-counter) products. It is not an approved drug.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB14257">DrugBank DB14257</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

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
| 2026-12-11 15:29 | 2:41 | 0/0/0 | 0/0/0 | 0/0/0 | 55,210/3,907 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 29 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Yu_2024.pdf` | Yu M et al., In vivo metabolism combined network pha…, Journal of ethnopharmacolog… (2024) | popPK | 7 | [10.1016/j.jep.2023.117200](https://doi.org/10.1016/j.jep.2023.117200) | [37726070](https://pubmed.ncbi.nlm.nih.gov/37726070) | The study investigates the pharmacokinetics of specific constituents in rat plasma but lacks a population PK model or clear quantitative parameters (CL, V) for the specific drug 'aloe_ferox_leaf' as a single entity. |

<sub>queue written 2026-12-11 15:29 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agbeniyi_2025 | irrelevant | 0 | 0 | The paper is a computational study of Aloe vera bioactive compounds (campesterol, tocopherol) targeting BCL-2, with no pharmacokinetic data for Aloe ferox leaf. |
| popPK | Annie_2026 | irrelevant | 0 | 0 | The paper is a review of aloe-emodin (a metabolite of aloe ferox compounds), not a population-PK study, and it does not provide the specific quantitative disposition parameters (CL, V, ka, etc.) required for extraction; it only mentions PK challenges qualitatively. |
| popPK | Basu_2013 | irrelevant | 0 | 0 | The paper reports on the efficacy of a polyherbal cream containing aloe vera for HPV clearance, not the pharmacokinetic parameters of aloe ferox leaf. |
| popPK | Chou_2023 | irrelevant | 0 | 0 | The paper is an in-vitro study on the synthesis and biological activities (antioxidant, cell proliferation) of acemannan from *Aloe vera*, not a pharmacokinetic study of *aloe_ferox_leaf*. |
| popPK | Djuv_2013 | irrelevant | 0 | 0 | This is a cross-sectional survey of herbal usage prevalence and does not report any pharmacokinetic parameters or quantitative disposition data. |
| popPK | Dong_2020 | irrelevant | 0 | 0 | The paper is a review of aloe-emodin, a different drug, not aloe_ferox_leaf. |
| popPK | Fawole_2010 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of anti-inflammatory and antioxidant properties, not a pharmacokinetic study. |
| popPK | Flondor_2025 | irrelevant | 0 | 0 | The study evaluates clinical efficacy and microbial clearance of aloe vera, not pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Ghagane_2022 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy of Aloe vera in a PCOS mouse model, reporting no pharmacokinetic parameters. |
| popPK | Gozde_2026 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of Aloe barbadensis for HPV clearance, not its pharmacokinetic parameters. |
| popPK | Gull_2027 | irrelevant | 0 | 0 | The paper is about a chitosan-pectin hydrogel formulation for wound healing, not the pharmacokinetics of aloe_ferox_leaf. |
| popPK | Haroon_2026 | irrelevant | 0 | 0 | The paper is a review of the anticancer mechanisms of Aloe vera, not the specific drug aloe_ferox_leaf, and it contains no quantitative pharmacokinetic parameters. |
| popPK | J_2026 | irrelevant | 0 | 0 | The paper focuses on the clinical treatment of pyoderma gangrenosum and does not report pharmacokinetic parameters for aloe_ferox_leaf. |
| popPK | Jebahi_2025 | irrelevant | 0 | 0 | The study focuses on zinc oxide nanoparticles synthesized from plants and does not investigate the pharmacokinetics of aloe_ferox_leaf. |
| popPK | Luo_2024 | irrelevant | 0 | 0 | The paper is a review of aloe-emodin (a specific anthraquinone component) and does not report original quantitative pharmacokinetic parameters for the drug aloe_ferox_leaf. |
| popPK | Nagpal_2025 | irrelevant | 0 | 0 | The paper is a review on dietary interventions for neurodegenerative disorders and does not report any quantitative pharmacokinetic parameters for aloe_ferox_leaf. |
| popPK | Pirouzzadeh_2025 | irrelevant | 0 | 0 | The paper focuses on wound healing and probiotic stability using aloe vera (not aloe ferox) as an adjunct, containing no pharmacokinetic modeling or quantitative disposition parameters for aloe ferox. |
| popPK | Prueksrisakul_2015 | irrelevant | 0 | 0 | The study investigates antioxidant capacity and antibacterial effects of Aloe vera, not pharmacokinetic parameters, and the drug is Aloe vera, not Aloe ferox. |
| popPK | Roney_2024 | irrelevant | 0 | 0 | The study focuses on in-silico molecular docking and molecular dynamics of aloe emodin (a metabolite/constituent) against a protein target, not on population pharmacokinetic parameter estimation (CL, V, ka) for aloe ferox leaf in vivo. |
| popPK | Saberi_2021 | irrelevant | 0 | 0 | The study focuses on the anti-leishmanial efficacy of a topical herbal mixture in mice and does not report pharmacokinetic parameters for aloe_ferox_leaf. |
| popPK | Sudhakar_2008 | irrelevant | 0 | 0 | The study evaluates diltiazem hydrochloride pharmacokinetics using aloe vera only as a permeation enhancer, not aloe vera itself as the subject drug. |
| popPK | Velasquez_2011 | irrelevant | 0 | 0 | The study focuses on the immunogenicity of a Norwalk virus vaccine formulation using Aloe vera as a delivery vehicle, not on the pharmacokinetics of aloe_ferox_leaf. |
| popPK | Wallis_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for indinavir, not for aloe_ferox_leaf, which is used as a drug interaction agent. |
| popPK | Yimam_2013 | irrelevant | 0 | 0 | The study evaluates the metabolic efficacy (glucose/insulin levels) of an aloe composition in mice, not its pharmacokinetic disposition parameters. |
| popPK | Yimam_2014 | irrelevant | 0 | 0 | The study investigates the metabolic efficacy of an aloe-based composition (UP780) in a diabetes model and does not report any pharmacokinetic parameters for aloe_ferox_leaf. |
| popPK | Yu_2024 | relevant | 7 | 3 | The study investigates the pharmacokinetics of specific constituents in rat plasma but lacks a population PK model or clear quantitative parameters (CL, V) for the specific drug 'aloe_ferox_leaf' as a single entity. |
| popPK | Yun_2009 | irrelevant | 0 | 0 | The study investigates the pharmacological mechanism of Aloe vera (not ferox) in a sepsis model and does not report any quantitative pharmacokinetic parameters for aloe_ferox_leaf. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baloe_ferox_leaf%5D&amp;body=Drug%3A%20aloe_ferox_leaf%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aloe_ferox_leaf%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
