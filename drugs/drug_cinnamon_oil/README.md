<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cinnamon oil&quot;}]"></div>

# Cinnamon oil

- **generic name:** Cinnamon oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15986](https://go.drugbank.com/drugs/DB15986) · **PubChem:** none
- **groups:** approved, investigational

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Hakeem_2019_IE](drugs/drug_cinnamon_oil/pd_Hakeem_2019_IE.md) | Inhibitory effect ← cinnamon oil · direct sigmoid Emax (Hill) effect | — | Hakeem MJ et al., A Novel Mathematical Model for Studying…, Frontiers in microbiology (2019) | [10.3389/fmicb.2019.01038](https://doi.org/10.3389/fmicb.2019.01038) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 16:26 | 8:20 | 0/0/0 | 0/1/0 | 0/0/0 | 241,392/6,913 | einfracz / qwen3.8-27b | 9 | 2/7 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 28 matched, 28 returned
- **screened:** 8  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aliyah_2022 | irrelevant | 0 | 0 | The study is an in-vitro investigation of the anticancer mechanism and cytotoxicity of cinnamon oil, with no pharmacokinetic parameters reported. |
| popPK | Balakumar_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rosuvastatin calcium, with cinnamon oil used only as a formulation excipient. |
| popPK | Chang_2008 | irrelevant | 0 | 0 | The study investigates the antibacterial activity and disinfection efficacy of cinnamon oil, not its pharmacokinetics. |
| popPK | Feng_2019 | irrelevant | 0 | 0 | The study investigates the antioxidant and tyrosinase inhibition properties of Torreya grandis essential oil in vitro, containing no pharmacokinetic data for cinnamon oil. |
| popPK | Hakeem_2019 | irrelevant | 0 | 0 | The paper is an in vitro antimicrobial study measuring MICs and bactericidal effects against bacteria, not a pharmacokinetic study of cinnamon oil. |
| popPK | Husain_2025 | irrelevant | 2 | 6 | The study reports in-vitro metabolic clearance (CLint) and half-life of cinnamaldehyde, the major constituent, rather than a pharmacokinetic model of cinnamon oil as a whole subject drug. |
| PGx | Husain_2025 | not_relevant | 0 | 0 | The paper investigates the general pharmacokinetics and receptor interactions of cinnamaldehyde/cinnamon oil but does not report any differences based on specific gene variants or genotypes (pharmacogenomics). |
| popPK | Jacob_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tadalafil (a PDE-5 inhibitor), using cinnamon oil only as a formulation excipient (oil phase) rather than the subject drug for PK analysis. |
| popPK | Jiang_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ibuprofen, with cinnamon oil used only as a penetration enhancer, not as the subject drug. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper evaluates the antifungal activity of Z24, and cinnamon oil is only mentioned as a solvent, with no pharmacokinetic data provided. |
| popPK | Mahnashi_2021 | irrelevant | 0 | 0 | The paper reports in-vitro cholinesterase inhibition and antioxidant potentials, containing no pharmacokinetic parameters. |
| popPK | Mutlu_2023 | irrelevant | 0 | 0 | The study reports chemical composition and in-vitro enzymatic inhibition/antioxidant data, not pharmacokinetic parameters. |
| popPK | Pannee_2014 | irrelevant | 0 | 0 | The study investigates the in vitro anti-inflammatory effects of cassia oil on J774A.1 macrophage cells and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for the drug. |
| popPK | Patel_2025 | irrelevant | 0 | 0 | Cinnamon oil is used only as a formulation excipient for apalutamide; no pharmacokinetic parameters for cinnamon oil itself are reported. |
| popPK | Purkait_2020 | irrelevant | 0 | 0 | The study focuses on antibacterial, antifungal, and antioxidant efficacy and chemical characterization, with no pharmacokinetic parameters reported for cinnamon oil. |
| popPK | Purkait_2021 | irrelevant | 0 | 0 | The study focuses on antimicrobial and antioxidant activities of cinnamon oil components in vitro, not pharmacokinetics. |
| popPK | Saifullah_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Cefixime (CFX), with cinnamon oil serving only as a formulation excipient (oil phase) for the self-emulsifying drug delivery system. |
| popPK | Tung_2010 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study investigating anti-inflammatory activity (NO inhibition) rather than pharmacokinetics. |
| popPK | Zheng_2019 | irrelevant | 0 | 0 | The study evaluates the in vitro antifungal activity of cinnamon oil against a fungus, not its pharmacokinetic parameters in an organism. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcinnamon_oil%5D&amp;body=Drug%3A%20cinnamon_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cinnamon_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
