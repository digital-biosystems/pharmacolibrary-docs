<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Boldo leaf extract&quot;}]"></div>

# Boldo leaf extract

- **generic name:** Boldo leaf extract
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15815](https://go.drugbank.com/drugs/DB15815) · **PubChem:** none
- **groups:** approved, withdrawn

## About

**Description.** Boldo leaf extract allergenic extract is used in allergenic testing.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB15815">DrugBank DB15815</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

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
| 2026-12-11 15:00 | 3:58 | 0/0/0 | 0/0/0 | 0/0/0 | 116,947/3,808 | einfracz / qwen3.8-27b | 5 | 1/4 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 22 matched, 25 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hroch_2013.pdf` | Hroch M et al., Development of an HPLC fluorescence met…, Journal of chromatography.… (2013) | popPK | 8 | [10.1016/j.jchromb.2013.07.009](https://doi.org/10.1016/j.jchromb.2013.07.009) | [23973534](https://pubmed.ncbi.nlm.nih.gov/23973534) | The study reports a pilot pharmacokinetic experiment with concentration-time profiles and identifies metabolites, but specific quantitative disposition parameters (CL, V, ka) are not provided in the text. |
| `Zeng_2015.pdf` | Zeng RJ et al., A novel UPLC-MS/MS method for sensitive…, Biomedical chromatography :… (2015) | popPK | 8 | [10.1002/bmc.3297](https://doi.org/10.1002/bmc.3297) | [25065486](https://pubmed.ncbi.nlm.nih.gov/25065486) | The paper reports a PK study of boldine (the primary alkaloid of boldo leaf) in rats, but the extracted evidence contains only the analytical method validation data and lacks the actual numerical PK parameters (Cmax, AUC, CL, etc.). |
| `Schmeda-Hirschmann_2003.pdf` | Schmeda-Hirschmann G et al., Free-radical scavengers and antioxidant…, Free radical research (2003) | pd | 4 | [10.1080/1071576031000090000](https://doi.org/10.1080/1071576031000090000) | [12747739](https://www.ncbi.nlm.nih.gov/pubmed/12747739) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-11 15:00 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abushammala_2021 | not_relevant | 1 | 2 | The paper describes drug-herb interactions involving boldo affecting tacrolimus PK, but it does not report a pharmacogenomic effect (gene variant/genotype) on PK or PD parameters for boldo_leaf_extract. |
| popPK | Akotkar_2023 | irrelevant | 2 | 0 | The paper is a review article discussing boldine (a component of boldo) that qualitatively mentions PK properties like low bioavailability and short half-life but does not provide quantitative disposition parameters for the specified drug boldo_leaf_extract. |
| popPK | Alves_2013 | irrelevant | 0 | 0 | The study evaluates swallowing mechanics (oral/pharyngeal/esophageal transit) using boldo as a bitter probe, not pharmacokinetic disposition parameters like clearance or volume. |
| popPK | Cermanova_2015 | irrelevant | 0 | 0 | The study investigates the choleretic mechanism of boldine (an alkaloid) and does not report population pharmacokinetic parameters (CL, V, etc.) for boldo_leaf_extract. |
| popPK | Cermanova_2016 | irrelevant | 1 | 8 | The study reports pharmacokinetic parameters for the specific alkaloid boldine, not for the complex mixture boldo_leaf_extract. |
| popPK | Hroch_2013 | relevant | 8 | 2 | The study reports a pilot pharmacokinetic experiment with concentration-time profiles and identifies metabolites, but specific quantitative disposition parameters (CL, V, ka) are not provided in the text. |
| popPK | Jiménez_2000 | irrelevant | 4 | 2 | The paper studies the alkaloid boldine (a metabolite/constituent) rather than the full boldo leaf extract, and reports qualitative/qualitative-numeric descriptions (concentrations, timing) without explicit compartmental PK parameters like CL, V, or Q for the extract itself. |
| popPK | Kang_1998 | irrelevant | 0 | 0 | The study investigates the mechanistic effects of boldine (a single alkaloid) on muscle contractions in vitro, not the pharmacokinetics of boldo leaf extract. |
| popPK | Moser_2023 | irrelevant | 0 | 0 | The study is an ex-vivo pharmacological investigation of vasorelaxant effects in rat aorta, not a pharmacokinetic study, and reports no disposition parameters for boldo leaf extract. |
| popPK | Oladipupo_2024 | irrelevant | 0 | 0 | The study focuses on compounds from Olax subscorpioidea (including boldine, a related alkaloid, but not boldo_leaf_extract itself) and is a computational/in vitro study, not a pharmacokinetic study for boldo_leaf_extract. |
| popPK | Sáez_2024 | irrelevant | 2 | 5 | The paper is a narrative review of boldine (an alkaloid in boldo) pharmacology that cites PK values from other studies (rats), rather than being an original study reporting population-PK models for "boldo_leaf_extract" as a distinct subject drug. |
| popPK | Tao_2024 | irrelevant | 0 | 0 | The paper is a review of *Lindera aggregata*, which is a different plant species from *boldo_leaf_extract* (*Peumus boldus*), and does not contain PK data for the target drug. |
| popPK | Tolou-Ghamari_2025 | irrelevant | 0 | 0 | The paper is a review focusing on tacrolimus, and boldo is only mentioned as a food variable that may affect tacrolimus bioavailability, not as the subject of PK parameter modeling. |
| popPK | Zeng_2015 | relevant | 8 | 2 | The paper reports a PK study of boldine (the primary alkaloid of boldo leaf) in rats, but the extracted evidence contains only the analytical method validation data and lacks the actual numerical PK parameters (Cmax, AUC, CL, etc.). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bboldo_leaf_extract%5D&amp;body=Drug%3A%20boldo_leaf_extract%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_boldo_leaf_extract%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
