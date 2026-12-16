<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cnidium monnieri fruit&quot;}]"></div>

# Cnidium monnieri fruit

- **generic name:** Cnidium monnieri fruit
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16638](https://go.drugbank.com/drugs/DB16638) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Kiba_2021_furin_like_enzymatic_activities](drugs/drug_cnidium_monnieri_fruit/pd_Kiba_2021_furin_like_enzymatic_activities.md) | furin-like enzymatic activities ← Cnidii Monnieris Fructus · direct sigmoid Emax (Hill) effect | — | Kiba Y et al., Screening for inhibitory effects of cru…, Journal of natural medicines (2021) | [10.1007/s11418-021-01519-9](https://doi.org/10.1007/s11418-021-01519-9) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Tashiro_2018_URAT1_uptake](drugs/drug_cnidium_monnieri_fruit/pd_Tashiro_2018_URAT1_uptake.md) | uptake of uric acid via URAT1 ← Cnidii Monnieris Fructus extract · direct Emax (saturable) effect | — | Tashiro Y et al., Effects of Osthol Isolated from Cnidium…, Molecules (Basel, Switzerla… (2018) | [10.3390/molecules23112837](https://doi.org/10.3390/molecules23112837) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 12:45 | 6:03 | 0/0/0 | 2/0/0 | 0/0/0 | 149,631/10,028 | einfracz / qwen3.8-27b | 5 | 2/3 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 16 returned
- **screened:** 5  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zhang_2014.pdf` | Zhang L et al., Bioavailability enhancement of osthole…, Journal of ethnopharmacology (2014) | popPK | 8 | [10.1016/j.jep.2013.09.045](https://doi.org/10.1016/j.jep.2013.09.045) | [24140583](https://pubmed.ncbi.nlm.nih.gov/24140583) | The study reports pharmacokinetic parameters for osthole (the main active ingredient of Cnidium monnieri fruit) in rats, but the specific numeric values are not present in the provided evidence text. |
| `He_2021.pdf` | He YH et al., Antifungal Activity and Action Mechanis…, Chemistry & biodiversity (2021) | pd | 4 | [10.1002/cbdv.202100633](https://doi.org/10.1002/cbdv.202100633) | [34643056](https://www.ncbi.nlm.nih.gov/pubmed/34643056) | metadata signals extractable PD data (EC50) |
| `Lv_2024.pdf` | Lv Z et al., Spectrum-effect relationship study betw…, Biomedical chromatography :… (2024) | pd | 4 | [10.1002/bmc.5847](https://doi.org/10.1002/bmc.5847) | [38368628](https://www.ncbi.nlm.nih.gov/pubmed/38368628) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 12:45 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bai_2025 | irrelevant | 2 | 0 | The study is an in-vitro method validation for cellular pharmacokinetics of Cnidii Fructus components, but no quantitative PK parameters (CL, V, ka, etc.) are reported in the evidence. |
| popPK | Feng_2025 | irrelevant | 0 | 0 | The study is a network pharmacology and molecular docking analysis that uses in silico ADME screening for compound filtering, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for the drug. |
| popPK | Gou_2026 | irrelevant | 0 | 0 | The paper is a narrative review of dermatological evidence for coumarins in Apiaceae and does not report quantitative pharmacokinetic parameters for Cnidium monnieri fruit. |
| popPK | He_2021 | irrelevant | 0 | 0 | The study focuses on the antifungal activity and mechanism of action of coumarins from Cnidium monnieri fruit, not on the pharmacokinetics of the drug itself. |
| popPK | Kiba_2021 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic screening for furin-like enzyme inhibition and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for Cnidium monnieri fruit. |
| popPK | Lin_2024 | irrelevant | 2 | 0 | The paper is a review of osthole (a compound from Cnidium monnieri) and does not report original quantitative PK parameters for the fruit itself, nor are specific numeric values provided in the evidence. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The study focuses on serum pharmacochemistry (identification of absorbed compounds) and network pharmacology/mechanistic validation in a mouse model, but does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for Cnidium monnieri fruit. |
| popPK | Lv_2024 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of anti-hepatoma effects and chemical fingerprinting, containing no pharmacokinetic parameters. |
| popPK | Sun_2020 | irrelevant | 0 | 0 | The paper is a review of phytochemistry, ethnopharmacology, pharmacokinetics, and toxicology, but the provided evidence contains no original quantitative PK parameter values (CL, V, ka, etc.) for Cnidium monnieri. |
| popPK | Tashiro_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of URAT1 inhibition by osthol (a compound from Cnidium monnieri fruit) and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for the drug or its metabolites. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The paper is a review of Cnidii Fructus (Cnidium monnieri) focusing on anti-osteoporotic mechanisms and does not report original quantitative pharmacokinetic parameters for the drug itself. |
| popPK | Zhang_2014 | relevant | 8 | 2 | The study reports pharmacokinetic parameters for osthole (the main active ingredient of Cnidium monnieri fruit) in rats, but the specific numeric values are not present in the provided evidence text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcnidium_monnieri_fruit%5D&amp;body=Drug%3A%20cnidium_monnieri_fruit%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cnidium_monnieri_fruit%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
