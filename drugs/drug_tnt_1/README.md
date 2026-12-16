<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;TNT-1&quot;}]"></div>

# TNT-1

- **generic name:** TNT-1
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17348](https://go.drugbank.com/drugs/DB17348) · **PubChem:** none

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
| 2026-12-13 05:03 | 5:41 | 0/0/0 | 0/0/0 | 0/0/0 | 110,566/5,119 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 60 matched, 32 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Khawli_2002.pdf` | Khawli LA et al., Pharmacokinetic characteristics and bio…, Cancer biotherapy & radioph… (2002) | popPK | 8 | [10.1089/108497802760363150](https://doi.org/10.1089/108497802760363150) | [12396700](https://pubmed.ncbi.nlm.nih.gov/12396700) | The study reports pharmacokinetic and biodistribution data for chTNT-1 in vivo, but specific numeric parameter values (CL, V, etc.) are not provided in the evidence text. |

<sub>queue written 2026-12-13 05:02 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agathokleous_2026 | irrelevant | 0 | 0 | The paper is a review of hormetic (biological growth/stimulation) effects of TNT across various species, containing no pharmacokinetic modeling or quantitative disposition parameters (CL, V, etc.). |
| popPK | Barua_2026 | irrelevant | 0 | 0 | The paper is a review of computational toxicity models and contains no pharmacokinetic data for tnt_1. |
| popPK | Chen_1989 | irrelevant | 2 | 0 | The paper describes radioimmunotherapy dosimetry in mice and mentions a four-compartment model for discussion, but does not provide the specific quantitative PK parameters (CL, V, etc.) in the text. |
| popPK | Cheng_1991 | irrelevant | 0 | 0 | The study is an in vitro/in vitro spheroid pharmacodynamics/uptake study, not a population pharmacokinetic study of the drug tnt_1 in a physiological subject. |
| popPK | Chughlay_2022 | irrelevant | 0 | 0 | The paper describes a controlled human malaria infection study evaluating parasite clearance kinetics with artemether-lumefantrine, not the pharmacokinetics of the drug tnt_1. |
| popPK | Davidson_2022 | irrelevant | 0 | 0 | The paper is a clinical review of IL-1 blocking agents for COVID-19 and contains no pharmacokinetic data for the drug tnt_1. |
| popPK | Hatzl_2021 | irrelevant | 0 | 0 | The paper is a clinical observational study on antifungal prophylaxis efficacy and contains no pharmacokinetic parameters for tnt_1. |
| popPK | Hornick_1998 | irrelevant | 0 | 0 | The paper focuses on the radioimmunotherapy antibody chTNT-3, using TNT-1 only as a historical comparator, and does not provide quantitative PK parameters for TNT-1. |
| popPK | Hui_2022 | irrelevant | 0 | 0 | The paper is a study protocol for vancomycin, not tnt_1, and contains no quantitative pharmacokinetic parameter values. |
| popPK | Hui_2022_2 | irrelevant | 0 | 0 | The study focuses on the population pharmacokinetics of vancomycin, not the subject drug tnt_1. |
| popPK | Karnjanapiboonwong_2009 | irrelevant | 0 | 0 | The paper reports reproductive toxicity (EC50) in crickets, not pharmacokinetic parameters (CL, V, etc.) for the drug tnt_1. |
| popPK | Khawli_1996 | irrelevant | 1 | 0 | TNT-1 is a monoclonal antibody (reagent) used for imaging, not the small molecule drug "tnt_1", and no quantitative PK parameter values (CL, V, etc.) are reported in the text. |
| popPK | Khawli_2002 | relevant | 8 | 1 | The study reports pharmacokinetic and biodistribution data for chTNT-1 in vivo, but specific numeric parameter values (CL, V, etc.) are not provided in the evidence text. |
| popPK | Krischke_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of doxorubicin, not the target drug tnt_1. |
| popPK | Leal_2023 | irrelevant | 0 | 0 | The study analyzes dosage modification patterns in prescription records and does not report quantitative pharmacokinetic parameters for tnt_1. |
| popPK | Lee_2015 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of a cholesterol-conjugated aptamer, not the drug tnt_1. |
| popPK | Luo_2025 | irrelevant | 0 | 0 | The paper describes a nanocarrier imaging method in mice and does not report pharmacokinetic parameters for the drug tnt_1. |
| popPK | Matthews_2024 | irrelevant | 0 | 0 | The paper focuses on gene expression signatures and cardiotoxicity mechanisms in iPSC-derived cardiomyocytes for anthracyclines, not on population pharmacokinetic parameters for the drug tnt_1. |
| popPK | Nguyen_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of mRNA-encoded antibodies (BNT141, BNT142, mRNA-1944) and does not involve the drug tnt_1. |
| popPK | Priya_2026 | irrelevant | 0 | 0 | The paper is a methodological review on mass spectrometry workflows for biomarker discovery and does not contain pharmacokinetic parameters for tnt_1. |
| popPK | Quagliariello_2026 | irrelevant | 0 | 0 | The paper describes an in-vitro cardiotoxicity study of immune checkpoint inhibitors and contains no pharmacokinetic data for the subject drug tnt_1. |
| popPK | Ranasinghe_2025 | irrelevant | 0 | 0 | The paper is a systematic review on diabetic cardiomyopathy biomarkers (HMGB1) in mice and rats, with no mention of the drug tnt_1 or its pharmacokinetics. |
| popPK | Schwach_2024 | irrelevant | 0 | 0 | The study is an in-vitro cardiotoxicity assay for anthracyclines and does not involve tnt_1 or report any pharmacokinetic parameters. |
| popPK | Taylor_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for methotrexate, not for the subject drug tnt_1. |
| popPK | Thakur_1992 | irrelevant | 0 | 0 | The paper describes Tc-99m labeled TNF/TNT-1 as a tumor imaging agent, reporting uptake metrics (%ID/g) rather than pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Tomasek_2025 | irrelevant | 0 | 0 | The study focuses on the mechanism of action of OM-89 (a bacterial lysate) and intracellular bacterial clearance, not the pharmacokinetics of the drug tnt_1. |
| popPK | Tomasek_2026 | irrelevant | 0 | 0 | The paper describes a study on OM-89 and its mechanism of action on bacteria in epithelial cells, and does not involve the drug tnt_1 or any pharmacokinetic parameters. |
| popPK | Zoetemelk_2020 | irrelevant | 0 | 0 | The paper is a cancer treatment optimization study focusing on drug combinations in cell lines and mice; it does not report PK parameters for tnt_1. |
| popPK | de_2018 | irrelevant | 0 | 0 | The study focuses on pharmacodynamic modeling of cardiac biomarkers in response to anthracyclines and trastuzumab, and does not report pharmacokinetic parameters for the drug tnt_1. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btnt_1%5D&amp;body=Drug%3A%20tnt_1%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tnt_1%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
