<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G207&quot;}]"></div>

# G207

- **generic name:** G207
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05827](https://go.drugbank.com/drugs/DB05827) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Leven_2022_iv_administration](drugs/drug_g207/G207_Leven2022_iv_administration.md) | — | 1-compartment (no model) | 1 | Leven C et al., Free and Open-Source Posologyr Software…, Pharmaceutics (2022) | [10.3390/pharmaceutics14020442](https://doi.org/10.3390/pharmaceutics14020442) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [↳ oral_administration](drugs/drug_g207/G207_Leven2022_oral_administration.md) | — | 1-compartment (no model) | 2 |  |  |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 15:28 | 23:39 | 2/0/0 | 0/0/0 | 0/0/0 | 890,336/21,738 | einfracz / qwen3.8-27b | 29 | 19/10 | 29/0 | 0 |

## Coverage

- **PubMed hits:** 697 matched, 33 returned
- **screened:** 29  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alrahahleh_2024 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for vancomycin, not g207. |
| popPK | Amooei_2026 | irrelevant | 0 | 0 | The paper is a systematic review of tacrolimus pharmacokinetics, not g207. |
| popPK | Aranzana-Climent_2024 | irrelevant | 0 | 0 | The study focuses on colistin and meropenem PKPD, not g207. |
| popPK | Besbassi_2026 | irrelevant | 0 | 0 | The paper models TGN1412, blinatumomab, and OKT3, not g207. |
| popPK | Cavallaro_2026 | irrelevant | 0 | 0 | The paper is a review of neonatal analgesia and sedation drugs (morphine, fentanyl, etc.) and does not mention or report pharmacokinetic parameters for the drug g207. |
| popPK | Chernevskaya_2026 | irrelevant | 0 | 0 | The paper is a clinical study on antibiotic modulation for sepsis and does not report pharmacokinetic parameters for g207. |
| popPK | Cojutti_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ceftolozane and tazobactam, not for the drug g207. |
| popPK | Gao_2026 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic models for meropenem, not g207. |
| popPK | Gong_2026 | irrelevant | 0 | 0 | The paper is a review of AI applications in medication timing and does not report pharmacokinetic parameters for the drug g207. |
| popPK | Henninger_2026 | irrelevant | 0 | 0 | The study reports PK parameters for DNDI-6148, not g207. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for clesrovimab, not g207. |
| popPK | Iwama_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for febuxostat, not g207. |
| popPK | Jadhav_2023 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for bempedoic acid, not g207. |
| popPK | Johnson_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for osimertinib, not g207. |
| popPK | Leven_2022 | irrelevant | 0 | 0 | The paper is a software validation study using simulated data for generic pharmacokinetic models, not a study reporting specific disposition parameters for the drug g207. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a bibliometric analysis of model-informed precision dosing in anti-infective therapy and does not report pharmacokinetic parameters for the drug g207. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for remimazolam, not g207. |
| popPK | Lim_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for osimertinib, not g207. |
| popPK | Lin_2008 | irrelevant | 0 | 0 | The study focuses on the synergistic cytotoxicity and tumor volume reduction of G207 (an oncolytic virus) and paclitaxel, not the pharmacokinetic parameters (CL, V, etc.) of a drug named g207. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for ciprofol, not g207. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for escitalopram, not g207. |
| popPK | Methaneethorn_2025 | irrelevant | 0 | 0 | The paper is a systematic review of the pharmacokinetics of azithromycin, not g207. |
| popPK | Parrot_2026 | irrelevant | 0 | 0 | The paper is a review on nanoparticle pharmacokinetics and does not contain any data or parameters for the drug g207. |
| popPK | Thompson_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for digoxin, not g207. |
| popPK | Westra_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for osimertinib, not g207. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The paper is a population pharmacokinetic study of caspofungin, not g207. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for durvalumab, not g207. |
| popPK | de_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for piperacillin, not g207. |
| popPK | Świerczek_2024 | irrelevant | 0 | 0 | The paper is a review of pharmacometrics in autoimmune diseases and does not report any pharmacokinetic parameters for the drug g207. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bg207%5D&amp;body=Drug%3A%20g207%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_g207%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-14 15:23 UTC</sub>
