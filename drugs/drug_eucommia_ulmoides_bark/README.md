<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Eucommia ulmoides bark&quot;}]"></div>

# Eucommia ulmoides bark

- **generic name:** Eucommia ulmoides bark
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14259](https://go.drugbank.com/drugs/DB14259) · **PubChem:** none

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
| 2026-12-13 01:50 | 1:34 | 0/0/0 | 0/0/0 | 0/0/0 | 49,624/3,540 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 25 matched, 25 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Huang_2014.pdf` | Huang YX et al., LC/MS/MS determination and pharmacokine…, Chinese journal of natural… (2014) | popPK | 10 | [10.1016/S1875-5364(14)60073-X](https://doi.org/10.1016/S1875-5364(14)60073-X) | [24969529](https://pubmed.ncbi.nlm.nih.gov/24969529) | The study is a pharmacokinetic analysis of *Eucommia ulmoides* constituents in rats, reporting qualitative trends (Cmax changes) and method parameters, though specific numeric PK values for the herb itself are likely in figures/tables not fully detailed in the text excerpt. |
| `An_2016.pdf` | An J et al., Pharmacokinetics and tissue distributio…, Xenobiotica; the fate of fo… (2016) | popPK | 7 | [10.3109/00498254.2015.1129470](https://doi.org/10.3109/00498254.2015.1129470) | [27232980](https://pubmed.ncbi.nlm.nih.gov/27232980) | The paper reports pharmacokinetic parameters (AUC, Cmax) for the active ingredients of Eucommiae cortex, but specific numeric values are not present in the provided evidence. |
| `Yang_2023.pdf` | Yang RY et al., Pharmacokinetics, anti-rheumatoid arthr…, Fitoterapia (2023) | popPK | 6 | [10.1016/j.fitote.2023.105667](https://doi.org/10.1016/j.fitote.2023.105667) | [37673275](https://pubmed.ncbi.nlm.nih.gov/37673275) | The study performs multi-component pharmacokinetic profiling of Eucommia ulmoides constituents in humans, but specific quantitative PK parameters (CL, V, half-life) are not provided in the extracted evidence. |
| `Hu_2015.pdf` | Hu F et al., UPLC-MS/MS determination and gender-rel…, Journal of ethnopharmacology (2015) | popPK | 5 | [10.1016/j.jep.2015.04.007](https://doi.org/10.1016/j.jep.2015.04.007) | [25910535](https://pubmed.ncbi.nlm.nih.gov/25910535) | The study investigates the pharmacokinetics of Eucommia ulmoides bark ingredients in rats, but the specific quantitative parameter values (AUC, Cmax, etc.) are not included in the provided evidence. |

<sub>queue written 2026-12-13 01:50 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | An_2016 | relevant | 7 | 0 | The paper reports pharmacokinetic parameters (AUC, Cmax) for the active ingredients of Eucommiae cortex, but specific numeric values are not present in the provided evidence. |
| popPK | Deng_2026 | irrelevant | 0 | 0 | The study focuses on the mechanistic effects (PANoptosis pathway) and efficacy of Eucommia ulmoides extract in sepsis, without reporting quantitative population-pharmacokinetic parameters (CL, V, etc.). |
| popPK | Gong_2017 | irrelevant | 3 | 8 | The study reports PK parameters for specific bioactive compounds (pinoresinol glucoside, chlorogenic acid) rather than the whole bark extract, and lacks compartmental modeling parameters like clearance (CL) or volume (V). |
| popPK | He_2014 | irrelevant | 0 | 0 | This is a review article focusing on ethnopharmacology and phytochemistry, and it does not report original quantitative pharmacokinetic parameters for Eucommia ulmoides bark. |
| popPK | Hu_2015 | relevant | 5 | 0 | The study investigates the pharmacokinetics of Eucommia ulmoides bark ingredients in rats, but the specific quantitative parameter values (AUC, Cmax, etc.) are not included in the provided evidence. |
| popPK | Hu_2020 | irrelevant | 1 | 0 | The study reports in situ intestinal perfusion data, which is a local absorption model rather than systemic population pharmacokinetics (no CL, V, or half-life), and the specific numeric values are not provided in the text. |
| popPK | Li_1999 | irrelevant | 0 | 0 | The paper studies the dermatological effects of Eucommia ulmoides on skin turnover in rats and does not report any pharmacokinetic parameters (CL, V, ka, t1/2) for the drug or its components. |
| popPK | Li_2023 | irrelevant | 1 | 0 | The study is an in-vitro cellular assay measuring compound concentrations in cultured cells, not an in-vivo pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Nakano_1997 | irrelevant | 0 | 0 | The study is an in vitro antiviral assay and does not report pharmacokinetic parameters for Eucommia ulmoides bark. |
| popPK | Neelima_2024 | irrelevant | 0 | 0 | The study is an in vitro investigation of gutta-percha removal in endodontic retreatment and does not involve the pharmacokinetics of eucommia_ulmoides_bark. |
| popPK | Varshasree_2025 | irrelevant | 0 | 0 | The paper evaluates the antimicrobial properties of Piper longum on root canals and does not involve eucommia_ulmoides_bark or pharmacokinetic parameters. |
| popPK | Wang_2012 | irrelevant | 4 | 0 | The study reports the pharmacokinetics of a specific constituent (+)-pinoresinol-di-β-D-glucopyranoside) rather than the whole extract 'eucommia_ulmoides_bark', and no specific numeric parameter values (CL, V, etc.) are provided in the text, only qualitative descriptions (one-compartment model, elimination time). |
| PGx | Wang_2026 | not_relevant | 0 | 0 | The paper studies the pharmacological effects of a formula on hyperuricemia in mice but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Wu_2024 | irrelevant | 0 | 0 | The study focuses on chemical fingerprinting, efficacy in KYDS, and network pharmacology, containing no pharmacokinetic parameters for eucommia ulmoides bark. |
| popPK | Yang_2023 | irrelevant | 6 | 2 | The study performs multi-component pharmacokinetic profiling of Eucommia ulmoides constituents in humans, but specific quantitative PK parameters (CL, V, half-life) are not provided in the extracted evidence. |
| popPK | Zeng_2020 | irrelevant | 0 | 0 | The paper is a review of the specific compound aucubin, not a PK study of Eucommia ulmoides bark as a whole drug, and contains no original quantitative PK parameters for the bark. |
| popPK | Zhang_2014 | irrelevant | 1 | 0 | The study measures the pharmacokinetics of specific metabolites (geniposidic acid and aucubin) from a tea extract, does not report quantitative PK parameters for the parent compound, and lacks numeric PK values in the provided text. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper is a comprehensive review focused on loganin, not Eucommia ulmoides bark as the primary subject, and provides no original quantitative PK parameters for the target drug. |
| popPK | Zhao_2024 | irrelevant | 1 | 0 | The paper is a comprehensive review that summarizes pharmacokinetics but does not provide original quantitative parameter values (CL, V, etc.) in the provided evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Beucommia_ulmoides_bark%5D&amp;body=Drug%3A%20eucommia_ulmoides_bark%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_eucommia_ulmoides_bark%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
