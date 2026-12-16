<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Zilovertamab vedotin&quot;}]"></div>

# Zilovertamab vedotin

- **generic name:** Zilovertamab vedotin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18457](https://go.drugbank.com/drugs/DB18457) · **PubChem:** none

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
| 2026-12-13 23:41 | 7:59 | 0/0/0 | 0/0/0 | 0/0/0 | 190,457/6,993 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 56 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zweers_2024.pdf` | Zweers TJ et al., A Sequential Population Pharmacokinetic…, Clinical pharmacokinetics (2024) | popPK | 10 | [10.1007/s40262-024-01429-5](https://doi.org/10.1007/s40262-024-01429-5) | [39438409](https://pubmed.ncbi.nlm.nih.gov/39438409) | The paper describes a population pharmacokinetic model for zilovertamab vedotin, but the specific numeric parameter values are not present in the provided evidence text. |

<sub>queue written 2026-12-13 23:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alley_2010 | irrelevant | 0 | 0 | The paper is a general review of antibody-drug conjugates and does not report specific pharmacokinetic parameters for zilovertamab vedotin. |
| popPK | Aziz_2026 | irrelevant | 0 | 0 | The paper studies a radiolabeled antibody (Enfortumab) for imaging, not the pharmacokinetics of zilovertamab vedotin. |
| popPK | Bai_2025 | irrelevant | 0 | 0 | The study evaluates tecotabart vedotin, which is a different drug from zilovertamab vedotin. |
| popPK | Brachet_2016 | irrelevant | 0 | 0 | The study focuses on the in vitro binding of brentuximab vedotin (a different drug) to FcRn, not the pharmacokinetics of zilovertamab vedotin. |
| popPK | Bradley_2013 | irrelevant | 0 | 0 | The paper is a review of brentuximab vedotin, not zilovertamab vedotin, and does not report quantitative PK parameters for the target drug. |
| popPK | Camidge_2021 | irrelevant | 0 | 0 | The study investigates telisotuzumab vedotin, not zilovertamab vedotin. |
| popPK | Camidge_2023 | irrelevant | 0 | 0 | The study evaluates Telisotuzumab vedotin, not zilovertamab vedotin, and does not report quantitative PK parameters for the target drug. |
| popPK | Chen_2015 | irrelevant | 0 | 0 | The paper focuses on brentuximab vedotin and MMAE, not zilovertamab vedotin, and does not report specific PK parameters for the target drug. |
| popPK | Choi_2026 | irrelevant | 2 | 1 | The paper reports only a non-compartmental half-life (~28 days) without clearance, volume, or compartmental model parameters, and the primary focus is on pharmacodynamics and clinical efficacy. |
| popPK | Chudasama_2026 | irrelevant | 0 | 0 | The paper studies enfortumab vedotin, not zilovertamab vedotin. |
| popPK | Collette_2022 | irrelevant | 0 | 0 | The paper is a case report on enfortumab vedotin, not zilovertamab vedotin, and does not report quantitative PK parameters for the target drug. |
| popPK | Deng_2024 | irrelevant | 0 | 0 | The paper studies polatuzumab vedotin, not zilovertamab vedotin. |
| popPK | Feng_2025 | irrelevant | 0 | 0 | The paper studies tisotumab vedotin, not zilovertamab vedotin, and focuses on exposure-safety modeling rather than PK parameter estimation. |
| popPK | Gibiansky_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for tisotumab vedotin, not zilovertamab vedotin. |
| popPK | Hanna_2020 | irrelevant | 0 | 0 | The paper discusses enfortumab vedotin, not zilovertamab vedotin, and is a clinical overview without specific PK parameter values for the target drug. |
| popPK | Hedrich_2018 | irrelevant | 0 | 0 | The paper is a general review of antibody-drug conjugates and does not contain specific quantitative pharmacokinetic data for zilovertamab vedotin. |
| popPK | Horinouchi_2025 | irrelevant | 0 | 0 | The study evaluates telisotuzumab vedotin, not zilovertamab vedotin. |
| popPK | Huang_2025 | irrelevant | 0 | 0 | The study focuses on a radiolabeled F(ab')2 fragment of enfortumab vedotin for PET imaging, not the pharmacokinetics of zilovertamab vedotin. |
| popPK | Huang_2025_2 | irrelevant | 0 | 0 | The study focuses on immuno-PET imaging of a radiolabeled antibody fragment (enfortumab vedotin) in mice, not the pharmacokinetics of zilovertamab vedotin. |
| popPK | Igarashi_2026 | irrelevant | 0 | 0 | The paper is a clinical case series regarding enfortumab vedotin, not zilovertamab vedotin, and contains no pharmacokinetic parameters. |
| popPK | Jain_2024 | irrelevant | 0 | 0 | The study focuses on Losatuxizumab vedotin and Depatux-M, not zilovertamab vedotin. |
| popPK | Jona_2021 | irrelevant | 0 | 0 | The paper is a clinical study on pulmonary toxicity in Hodgkin lymphoma patients and does not report pharmacokinetic parameters for zilovertamab_vedotin. |
| popPK | Kratschmer_2018 | irrelevant | 0 | 0 | The paper is an in-vitro study on aptamer-conjugated toxins (MMAE/MMAF) and does not report pharmacokinetic parameters for zilovertamab_vedotin. |
| popPK | Kwon_2026 | irrelevant | 0 | 0 | The paper focuses on the preclinical development of ABL206, using zilovertamab vedotin only as a comparator agent in efficacy studies without reporting its pharmacokinetic parameters. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for brentuximab vedotin, not zilovertamab vedotin. |
| popPK | Liao_2024 | irrelevant | 0 | 0 | The paper discusses polatuzumab vedotin, not zilovertamab vedotin, and is a review of clinical pharmacology strategies rather than a primary PK study for the target drug. |
| popPK | Lu_2020 | irrelevant | 0 | 0 | The study focuses on polatuzumab vedotin, not zilovertamab vedotin. |
| popPK | Lu_2020_2 | irrelevant | 0 | 0 | The paper reports population PK parameters for polatuzumab vedotin, not zilovertamab vedotin. |
| popPK | Lu_2020_3 | irrelevant | 0 | 0 | The paper studies polatuzumab vedotin, not zilovertamab vedotin. |
| popPK | Luu_2023 | irrelevant | 0 | 0 | The paper is a review of tisotumab vedotin, which is a different drug from zilovertamab vedotin, and does not report PK parameters for the target drug. |
| popPK | Minich_2012 | irrelevant | 0 | 0 | The paper is a review of brentuximab vedotin, which is a different drug from zilovertamab vedotin. |
| popPK | Neff-LaFord_2024 | irrelevant | 0 | 0 | The paper evaluates 14 vedotin ADCs (e.g., brentuximab, enfortumab) but does not mention or provide data for zilovertamab vedotin. |
| popPK | Okeley_2014 | irrelevant | 0 | 0 | The paper is a review of brentuximab vedotin, not zilovertamab vedotin, and contains no quantitative PK parameters for the target drug. |
| popPK | Park_2025 | irrelevant | 0 | 0 | The paper is a review of ADC chemical design and does not report quantitative PK parameters for zilovertamab vedotin. |
| popPK | Peng_2026 | irrelevant | 0 | 0 | The paper describes a different drug (SDP-LIV1) and does not report pharmacokinetic parameters for zilovertamab vedotin. |
| popPK | Peters_2026 | irrelevant | 0 | 0 | The paper studies sigvotatug vedotin, not zilovertamab vedotin. |
| popPK | Riad_2025 | irrelevant | 0 | 0 | The paper studies telisotuzumab vedotin, not zilovertamab vedotin. |
| popPK | Rylova_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a radiolabeled antibody (89Zr-DFO-AC-10) for imaging, not the drug zilovertamab_vedotin. |
| popPK | Shemesh_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for polatuzumab vedotin, not zilovertamab vedotin. |
| popPK | Smith_2024 | irrelevant | 0 | 0 | The paper is a review of preclinical efficacy (tumor response rates) and does not report pharmacokinetic parameters for zilovertamab vedotin. |
| popPK | Strickler_2018 | irrelevant | 0 | 0 | The study evaluates telisotuzumab vedotin, not zilovertamab vedotin. |
| popPK | Suri_2018 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for brentuximab vedotin, not zilovertamab vedotin. |
| popPK | Suri_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for brentuximab vedotin, not zilovertamab vedotin. |
| popPK | Tang_2024 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of enfortumab vedotin, not zilovertamab vedotin. |
| popPK | Tsujino_2026 | irrelevant | 0 | 0 | The paper is a clinical outcomes study of enfortumab vedotin (a different drug) and contains no pharmacokinetic parameters for zilovertamab vedotin. |
| popPK | Wang_2022 | irrelevant | 2 | 0 | The abstract mentions pharmacokinetic data but does not provide any quantitative disposition parameters (CL, V, t1/2, etc.) in the text. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study investigates disitamab vedotin, not zilovertamab vedotin. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper studies disitamab vedotin, not zilovertamab vedotin. |
| popPK | Yasuda_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of polatuzumab vedotin, not zilovertamab vedotin. |
| popPK | Yonemori_2022 | irrelevant | 0 | 0 | The paper studies Tisotumab vedotin, not zilovertamab vedotin, and does not report quantitative PK parameters for the target drug. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The study focuses on brentuximab vedotin, not zilovertamab vedotin. |
| popPK | Zhang_2024_2 | irrelevant | 0 | 0 | The study focuses on brentuximab vedotin, not zilovertamab vedotin. |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | The paper studies brentuximab vedotin, not zilovertamab vedotin. |
| popPK | Zuo_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for enfortumab vedotin, not zilovertamab vedotin. |
| popPK | Zweers_2024 | relevant | 10 | 0 | The paper describes a population pharmacokinetic model for zilovertamab vedotin, but the specific numeric parameter values are not present in the provided evidence text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bzilovertamab_vedotin%5D&amp;body=Drug%3A%20zilovertamab_vedotin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_zilovertamab_vedotin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
