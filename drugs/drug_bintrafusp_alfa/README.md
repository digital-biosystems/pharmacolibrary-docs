<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Bintrafusp alfa&quot;}]"></div>

# Bintrafusp alfa

- **generic name:** Bintrafusp alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15387](https://go.drugbank.com/drugs/DB15387) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints pa…</sub><br><sub>blocking: C9 clearance/volume outside the adult human window — check the species, the rou…</sub> | [Wilkins_2019_reference](drugs/drug_bintrafusp_alfa/BintrafuspAlfa_Wilkins2019_reference.md) | — | 2-compartment (no model) | 4 | Wilkins JJ et al., Population Pharmacokinetic Analysis of…, Advances in therapy (2019) | [10.1007/s12325-019-01018-0](https://doi.org/10.1007/s12325-019-01018-0) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Liu_2023_nlmixr2lib](drugs/drug_bintrafusp_alfa/BintrafuspAlfa_Liu2023_nlmixr2lib.md) | — | 2-compartment (no model) | 4 | Liu H et al., A multistate modeling and simulation fr…, CPT: pharmacometrics & syst… (2023) | [10.1002/psp4.12976](https://doi.org/10.1002/psp4.12976) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Vugmeyster_2022_reference](drugs/drug_bintrafusp_alfa/BintrafuspAlfa_Vugmeyster2022_reference.md) | — | 1-compartment (no model) | 0 | Vugmeyster Y et al., Model-informed approach for risk manage…, Cancer chemotherapy and pha… (2022) | [10.1007/s00280-022-04468-6](https://doi.org/10.1007/s00280-022-04468-6) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Liu_2022_PAGE_3_SLD](drugs/drug_bintrafusp_alfa/pd_Liu_2022_PAGE_3_SLD.md) | sum of longest diameters (SLD) of target lesions biomarker turnover ← bintrafusp alfa | — | Han Liu et al., Learning dose-response relationship via…, PAGE (2022) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 22:07 | 5:31 | 1/2/0 | 1/0/0 | 0/0/0 | 121,347/9,412 | einfracz / qwen3.8-27b | 8 | 0/8 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 17 returned
- **screened:** 4  ·  **relevant:** 1
- **records:** 3  ·  extracted 0  ·  needs review 1  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wilkins_2019.pdf` | Wilkins JJ et al., Population Pharmacokinetic Analysis of…, Advances in therapy (2019) | popPK | 10 | [10.1007/s12325-019-01018-0](https://doi.org/10.1007/s12325-019-01018-0) | [31278692](https://pubmed.ncbi.nlm.nih.gov/31278692) | The paper reports a population PK model for bintrafusp alfa with explicit numeric values for clearance, volume of distribution, and half-life in the text. |

<sub>queue written 2026-12-12 22:06 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Doi_2020 | irrelevant | 2 | 0 | The paper is a Phase I clinical study focused on safety and efficacy, mentioning PK only qualitatively ("dose-proportional profile") without providing quantitative compartmental parameters or numeric values for bintrafusp alfa in the text. |
| popPK | Lim_2025 | irrelevant | 0 | 0 | The paper is a clinical efficacy and safety trial of bintrafusp alfa in HCC; while PK was a secondary endpoint, no quantitative pharmacokinetic parameters (CL, V, half-life, etc.) are reported in the provided evidence. |
| popPK | Liu_2022_PAGE_3 | irrelevant | 2 | 0 | The paper describes a PK-TS-mixed effects model framework but does not report any specific numeric PK parameter estimates (CL, V, Q, etc.) for bintrafusp alfa in the provided text. |
| popPK | Liu_2023 | irrelevant | 3 | 0 | The paper focuses on dose-response modeling and uses PK parameters (clearance) derived from a separate, cited reference, with the specific numeric PK values residing in Table S2 which is not provided in the evidence. |
| popPK | Milenković-Grišić_2024 | irrelevant | 2 | 0 | The paper focuses on tumor dynamics modeling and uses previously developed PK models to estimate exposure, but does not report original quantitative pharmacokinetic parameters (CL, V, etc.) for bintrafusp alfa. |
| popPK | Morris_2022 | irrelevant | 0 | 0 | The paper reports clinical trial results (ctDNA clearance and radiographic recurrence) but contains no pharmacokinetic parameter values (CL, V, T1/2) for bintrafusp alfa. |
| popPK | Naing_2025 | relevant | 8 | 0 | The study is a Phase 1 trial evaluating bintrafusp alfa (BA) in combination with M6223 and explicitly includes pharmacokinetics as a secondary objective, but the specific numeric PK parameter values for BA are not present in the provided text or tables (likely in supplementary material or figures not included). |
| popPK | Oaknin_2024 | relevant | 6 | 3 | The paper reports sparse PK summary statistics (AUC, Cmax) for bintrafusp alfa in humans, but detailed disposition parameters and full tables are in supplementary materials. |
| popPK | Vugmeyster_2020 | relevant | 8 | 4 | The paper is a population PK (PopPK) study for bintrafusp alfa, but the specific compartmental parameter estimates (CL, V, etc.) are not fully tabulated in the provided text; only derived exposure metrics (Ctrough, AUC) and clearance units/hazard ratios are explicitly visible. |
| popPK | Vugmeyster_2022 | relevant | 10 | 0 | The paper reports a population PK model for bintrafusp alfa, but the specific numeric parameter values (CL, V, Q) are in the Supplemental Table 1 which is not provided. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The paper focuses on M6903, an anti-TIM-3 antibody, and uses bintrafusp alfa only as a combination agent in functional/in vivo efficacy studies, without reporting quantitative PK parameters for bintrafusp alfa. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbintrafusp_alfa%5D&amp;body=Drug%3A%20bintrafusp_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bintrafusp_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 22:06 UTC</sub>
