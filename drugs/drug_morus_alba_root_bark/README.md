<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Morus alba root bark&quot;}]"></div>

# Morus alba root bark

- **generic name:** Morus alba root bark
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14271](https://go.drugbank.com/drugs/DB14271) · **PubChem:** none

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
| 2026-12-12 22:27 | 10:19 | 0/0/0 | 0/0/0 | 0/0/0 | 330,315/6,199 | einfracz / qwen3.8-27b | 13 | 2/11 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 26 returned
- **screened:** 11  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dong_2025.pdf` | Dong W et al., Study on the compatibility of japonica…, Journal of ethnopharmacology (2025) | popPK | 6 | [10.1016/j.jep.2025.119791](https://doi.org/10.1016/j.jep.2025.119791) | [40250637](https://pubmed.ncbi.nlm.nih.gov/40250637) | The study reports pharmacokinetic parameters for specific constituents (e.g., kuwanon G) derived from Morus alba (Sangbaipi) in an animal model, but the specific numeric values are not provided in the extracted evidence text. |
| `Qi_2016.pdf` | Qi SZ et al., Effects of Morus root bark extract and…, Journal of ethnopharmacology (2016) | pd | 4 | [10.1016/j.jep.2016.01.024](https://doi.org/10.1016/j.jep.2016.01.024) | [26806569](https://www.ncbi.nlm.nih.gov/pubmed/26806569) | metadata signals extractable PD data (IC50) |
| `Wang_2018.pdf` | Wang Z et al., A strategy for screening of α-glucosida…, Talanta (2018) | pd | 4 | [10.1016/j.talanta.2017.12.065](https://doi.org/10.1016/j.talanta.2017.12.065) | [29332820](https://www.ncbi.nlm.nih.gov/pubmed/29332820) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 22:26 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cornely_2021 | irrelevant | 0 | 0 | no_text gate: only 181 chars of text extracted (&lt; 400) |
| popPK | Dong_2025 | relevant | 6 | 2 | The study reports pharmacokinetic parameters for specific constituents (e.g., kuwanon G) derived from Morus alba (Sangbaipi) in an animal model, but the specific numeric values are not provided in the extracted evidence text. |
| popPK | Haseeb_2022 | irrelevant | 0 | 0 | The paper is a systematic review of beta-lactam antibiotics (e.g., amoxicillin, piperacillin, meropenem) and does not contain any data for morus_alba_root_bark. |
| popPK | Kharouba_2025 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetic parameters for levetiracetam, not morus_alba_root_bark. |
| popPK | Kumta_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for piperacillin and tazobactam, not for morus_alba_root_bark. |
| popPK | Lee_2011 | irrelevant | 0 | 0 | The paper reports in vitro cell viability and antioxidant effects of compounds from Morus alba root bark, not pharmacokinetic parameters. |
| popPK | Lee_2012 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study investigating the neuroprotective effects of isolated compounds on cell viability, reporting no pharmacokinetic parameters. |
| popPK | Paudel_2019 | irrelevant | 0 | 0 | The paper is an in vitro and in silico mechanistic study focusing on enzyme inhibition and receptor binding, containing no pharmacokinetic data or disposition parameters. |
| popPK | Qiu_1996 | irrelevant | 0 | 0 | The provided evidence consists of metadata regarding the document extraction software (GROBID) and contains no scientific content, pharmacokinetic data, or reference to morus_alba_root_bark. |
| popPK | Reis_2026 | irrelevant | 0 | 0 | The paper describes in vitro antiviral activity of synthetic eugenol derivatives against arboviruses and does not involve morus_alba_root_bark or any pharmacokinetic studies. |
| popPK | Roggeveen_2020 | irrelevant | 0 | 0 | The paper focuses on the development of a clinical decision support system for antibiotics (meropenem, ciprofloxacin, etc.) and does not contain any pharmacokinetic data for morus_alba_root_bark. |
| popPK | Setiawan_2023 | irrelevant | 0 | 0 | The paper discusses pharmacokinetics of antimicrobial drugs such as meropenem, imipenem, and vancomycin, not morus_alba_root_bark. |
| popPK | Setiawan_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for ceftriaxone, not morus_alba_root_bark. |
| popPK | Xiong_2023 | irrelevant | 1 | 1 | The study reports pharmacokinetics for a commercial extract of Mori Cortex, not a specific defined compound or standardized formulation suitable for a single population PK model, and only provides AUC/Cmax without compartmental parameters like clearance or volume. |
| popPK | unknown_2021 | irrelevant | 0 | 0 | no_text gate: only 24 chars of text extracted (&lt; 400) |
| popPK | Čulenová_2020 | irrelevant | 0 | 0 | The paper focuses on in vitro biological activities (antiviral, antibacterial, anti-inflammatory) and in vivo efficacy (paw edema), not on pharmacokinetic parameters like clearance or volume of distribution. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmorus_alba_root_bark%5D&amp;body=Drug%3A%20morus_alba_root_bark%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_morus_alba_root_bark%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
