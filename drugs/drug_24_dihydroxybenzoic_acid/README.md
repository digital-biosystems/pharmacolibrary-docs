<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;2,4-Dihydroxybenzoic Acid&quot;}]"></div>

# 2,4-Dihydroxybenzoic Acid

- **generic name:** 2,4-Dihydroxybenzoic Acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02839](https://go.drugbank.com/drugs/DB02839) · **PubChem:** [CID 1491](https://pubchem.ncbi.nlm.nih.gov/compound/1491)
- **molar mass:** 154.1201 g/mol (C7H6O4) — DrugBank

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
| 2026-12-16 13:18 | 0:34 | 0/0/0 | 0/0/0 | 0/0/0 | 15,771/241 | einfracz / qwen4.0-35b | 7 | 5/2 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 47 matched, 26 returned
- **screened:** 7  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Jin_2015.pdf` | Jin MJ et al., Pharmacokinetic Profile of Eight Phenol…, Journal of agricultural and… (2015) | popPK | 7 | [10.1021/acs.jafc.5b01724](https://doi.org/10.1021/acs.jafc.5b01724) | [25998231](https://pubmed.ncbi.nlm.nih.gov/25998231) | Rat pharmacokinetic study of 2,4-dihydroxybenzoic acid after oral Rhus verniciflua extract, but no numeric disposition parameter values are provided in the evidence. |

<sub>queue written 2026-12-16 13:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdullah_2016 | irrelevant | 0 | 0 | This is a phytochemistry and in-vitro α-glucosidase inhibition study of plant isolates, with no pharmacokinetic disposition parameters for 2,4-dihydroxybenzoic acid. |
| popPK | Chen_2008 | irrelevant | 0 | 0 | Phytochemical isolation and in-vitro anti-inflammatory study with no pharmacokinetic parameters for 2,4-dihydroxybenzoic acid. |
| popPK | Escher_2020 | irrelevant | 0 | 0 | In vitro study of Clitoria ternatea petal extracts' bioactive properties with no pharmacokinetic parameters for 24_dihydroxybenzoic_acid. |
| popPK | Feliciano_2017 | irrelevant | 2 | 1 | Human cranberry polyphenol bioavailability study where 2,4-dihydroxybenzoic acid is only one of many food-derived metabolites with dose-response correlations; no CL/V/Q/ka or compartmental PK parameters, and compound-specific Cmax/AUC values are relegated to supplementary tables not provided. |
| popPK | Jin_2015 | relevant | 7 | 0 | Rat pharmacokinetic study of 2,4-dihydroxybenzoic acid after oral Rhus verniciflua extract, but no numeric disposition parameter values are provided in the evidence. |
| popPK | Kuttikrishnan_2022 | irrelevant | 0 | 0 | Minireview on resorcylic acid lactone anticancer chemistry; 2,4-dihydroxybenzoic acid is only a structural moiety and no PK parameters are reported. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | In vitro food-chemistry study of yam polyphenols where 2,4-dihydroxybenzoic acid is only an HPLC reference standard/analyte, with no pharmacokinetic disposition parameters. |
| popPK | Meng_2022 | irrelevant | 0 | 0 | 2,4-dihydroxybenzoic acid is only a cocrystal coformer; the pharmacokinetic parameters measured are for rivaroxaban, not the target drug. |
| popPK | Myo_2024 | irrelevant | 0 | 0 | This is a plant-extraction and antioxidant study in which 2,4-dihydroxybenzoic acid is only an identified phytochemical, with no pharmacokinetic parameters reported. |
| popPK | Nureye_2025 | irrelevant | 0 | 0 | This is a review of antihypertensive medicinal plants in Ethiopia with no population-pharmacokinetic study or quantitative disposition parameters for 24_dihydroxybenzoic_acid. |
| popPK | Popiołek_2023 | irrelevant | 0 | 0 | This is a synthesis and in vitro/in vivo bioactivity study of 2,4-dihydroxybenzoic acid hydrazide-hydrazone derivatives, with no pharmacokinetic disposition parameters reported. |
| PGx | Wongkittichote_2023 | not_relevant | 0 | 0 | The paper studies COQ7 variants and 2,4-dihydroxybenzoic acid rescue in a yeast disease model, not a pharmacogenomic effect on a human PK or PD parameter. |
| popPK | Yusuf_2026 | irrelevant | 0 | 0 | This is a phytochemical isolation and in-vitro antioxidant/α-glucosidase study; 2,4-dihydroxybenzoic acid is merely an isolated compound with no pharmacokinetic parameters reported. |
| popPK | do_2020 | irrelevant | 0 | 0 | In vitro antiparasitic study of camu-camu seed extracts; 2,4-dihydroxybenzoic acid is only a correlated constituent, with no pharmacokinetic parameters. |
| popPK | Şahin_2026 | irrelevant | 0 | 0 | In vitro phytochemical and ADMET-prediction study of fig leaf extracts with no in vivo pharmacokinetic study or quantitative disposition parameters for 2,4-dihydroxybenzoic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B24_dihydroxybenzoic_acid%5D&amp;body=Drug%3A%2024_dihydroxybenzoic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_24_dihydroxybenzoic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
