<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Anti-GD2 monoclonal antibody 3F8&quot;}]"></div>

# Anti-GD2 monoclonal antibody 3F8

- **generic name:** Anti-GD2 monoclonal antibody 3F8
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15388](https://go.drugbank.com/drugs/DB15388) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Bergman_1999_reference](drugs/drug_anti_gd2_monoclonal_antibody_3f8/AntiGd2MonoclonalAntibody3f8_Bergman1999_reference.md) | — | 1-compartment (no model) | 2 | Bergman I et al., Intrathecal administration of an anti-g…, Journal of immunotherapy (H… (1999) | [10.1097/00002371-199903000-00003](https://doi.org/10.1097/00002371-199903000-00003) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Daghighian_1993_reference](drugs/drug_anti_gd2_monoclonal_antibody_3f8/AntiGd2MonoclonalAntibody3f8_Daghighian1993_reference.md) | — | 1-compartment (no model) | 0 | Daghighian F et al., Development of a method to measure kine…, European journal of nuclear… (1993) | [10.1007/BF00208998](https://doi.org/10.1007/BF00208998) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 14:59 | 3:47 | 0/2/0 | 0/0/0 | 0/0/0 | 99,109/10,584 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 48 matched, 24 returned
- **screened:** 4  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cheung_2017.pdf` | Cheung IY et al., Phase I trial of anti-GD2 monoclonal an…, Oncoimmunology (2017) | popPK | 9 | [10.1080/2162402X.2017.1358331](https://doi.org/10.1080/2162402X.2017.1358331) | [29147617](https://pubmed.ncbi.nlm.nih.gov/29147617) | The study reports pharmacokinetic modeling for hu3F8 (anti-GD2 mAb) in humans, but the extracted text lacks specific numeric values for clearance or volume, which are likely in figures or tables not provided. |
| `Daghighian_1993.pdf` | Daghighian F et al., Development of a method to measure kine…, European journal of nuclear… (1993) | popPK | 8 | [10.1007/BF00208998](https://doi.org/10.1007/BF00208998) | [8519259](https://pubmed.ncbi.nlm.nih.gov/8519259) | The study reports quantitative kinetic parameters (K1, k2, k3, k4, BP) from a 3-compartment model for 3F8 monoclonal antibody in a human subject. |
| `He_2011.pdf` | He P et al., Two-compartment model of radioimmunothe…, European journal of nuclear… (2011) | popPK | 8 | [10.1007/s00259-010-1633-8](https://doi.org/10.1007/s00259-010-1633-8) | [20936407](https://pubmed.ncbi.nlm.nih.gov/20936407) | The paper describes a two-compartment PK model for iodinated 3F8 antibody (the radiolabeled form of anti-GD2 monoclonal antibody 3F8) in human CSF, reporting model fit statistics (R-values) and predictive parameters (AUC ratios, dose schedules) but lacks a table of specific population parameter estimates (CL, V, Q) for the antibody. |
| `Kramer_1997.pdf` | Kramer K et al., Pharmacokinetics and acute toxicology o…, Journal of neuro-oncology (1997) | popPK | 8 | [10.1023/a:1005822524905](https://doi.org/10.1023/a:1005822524905) | [9266446](https://pubmed.ncbi.nlm.nih.gov/9266446) | The study reports pharmacokinetics of 3F8 in cynomolgus monkeys, but specific numeric PK parameters (CL, V, t1/2) are not provided in the text, only qualitative descriptions of clearance changes and radiation dose estimates. |
| `Bergman_1999.pdf` | Bergman I et al., Intrathecal administration of an anti-g…, Journal of immunotherapy (H… (1999) | popPK | 7 | [10.1097/00002371-199903000-00003](https://doi.org/10.1097/00002371-199903000-00003) | [10093036](https://pubmed.ncbi.nlm.nih.gov/10093036) | The study reports quantitative pharmacokinetic parameters (AUC values, concentration-time profiles, and clearance implications) for the anti-GD2 MAb 3F8 in nude rats. |
| `Kushner_2018.pdf` | Kushner BH et al., Humanized 3F8 Anti-GD2 Monoclonal Antib…, JAMA oncology (2018) | popPK | 5 | [10.1001/jamaoncol.2018.4005](https://doi.org/10.1001/jamaoncol.2018.4005) | [30326045](https://pubmed.ncbi.nlm.nih.gov/30326045) | The study is a Phase 1 clinical trial of the target drug hu3F8 that includes pharmacokinetics as a main outcome, but the provided evidence text contains no numeric PK parameter values (e.g., CL, V, t1/2). |

<sub>queue written 2026-12-12 14:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Arbit_1995 | relevant | 4 | 3 | The paper reports plasma and tumor half-lives (18 h, 49 h, 62 h) for 3F8, but lacks specific compartmental PK parameters (CL, V) required for a robust population-PK model extraction. |
| popPK | Cheung_2017 | relevant | 9 | 3 | The study reports pharmacokinetic modeling for hu3F8 (anti-GD2 mAb) in humans, but the extracted text lacks specific numeric values for clearance or volume, which are likely in figures or tables not provided. |
| popPK | Dauer_2007 | irrelevant | 2 | 1 | The study reports effective half-lives from whole-body dosimetry (physical + biological) rather than quantitative population pharmacokinetic parameters (CL, V, Q) derived from serum concentration-time data. |
| popPK | He_2011 | relevant | 8 | 4 | The paper describes a two-compartment PK model for iodinated 3F8 antibody (the radiolabeled form of anti-GD2 monoclonal antibody 3F8) in human CSF, reporting model fit statistics (R-values) and predictive parameters (AUC ratios, dose schedules) but lacks a table of specific population parameter estimates (CL, V, Q) for the antibody. |
| popPK | Kramer_1997 | relevant | 8 | 2 | The study reports pharmacokinetics of 3F8 in cynomolgus monkeys, but specific numeric PK parameters (CL, V, t1/2) are not provided in the text, only qualitative descriptions of clearance changes and radiation dose estimates. |
| popPK | Kramer_2007 | irrelevant | 3 | 2 | The study reports only a CSF half-life range (3-12.9 hours) without providing the required compartmental parameters (clearance, volume, or rate constants) for a population PK model. |
| popPK | Kushner_2018 | relevant | 5 | 0 | The study is a Phase 1 clinical trial of the target drug hu3F8 that includes pharmacokinetics as a main outcome, but the provided evidence text contains no numeric PK parameter values (e.g., CL, V, t1/2). |
| popPK | Mora_2015 | irrelevant | 0 | 0 | The paper is a clinical oncology outcome study reporting response rates and survival, with no pharmacokinetic modeling or parameter estimation for 3F8. |
| popPK | Yerrabelli_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 131I-omburtamab (8H9), not anti_GD2 monoclonal antibody 3F8, which is only mentioned in the purpose section as prior context. |
| popPK | Yu_2022 | irrelevant | 1 | 0 | The study focuses on antibody affinity, binding characteristics, and qualitative PET imaging, lacking quantitative population pharmacokinetic parameters like clearance or volume of distribution. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Banti_gd2_monoclonal_antibody_3f8%5D&amp;body=Drug%3A%20anti_gd2_monoclonal_antibody_3f8%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_anti_gd2_monoclonal_antibody_3f8%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 14:57 UTC</sub>
