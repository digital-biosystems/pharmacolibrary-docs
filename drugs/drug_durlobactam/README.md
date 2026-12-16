<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Durlobactam&quot;}]"></div>

# Durlobactam

- **generic name:** Durlobactam
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16704](https://go.drugbank.com/drugs/DB16704) · **PubChem:** none
- **molar mass:** 277.25 g/mol (C8H11N3O6S) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Durlobactam">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| durlobactam | parent | 277.25 | C8H11N3O6S | DrugBank | — | Abouelhassan_2025, Cammarata_2025, Larson_2026 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human + animal" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.20).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no reference value for covariates RRT_CRRT_EF…</sub> | [Abouelhassan_2025_nlmixr2lib](drugs/drug_durlobactam/Durlobactam_Abouelhassan2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Abouelhassan Y et al., Ex vivo assessment of sulbactam-durloba…, Antimicrobial agents and ch… (2025) | [10.1128/aac.01674-23](https://doi.org/10.1128/aac.01674-23) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_sbt, peripheral1_sbt</sub> | [Cammarata_2025_nlmixr2lib_sulbactam](drugs/drug_durlobactam/Durlobactam_Cammarata2025_nlmixr2lib_sulbactam.md) | — | nonlinear / manual (no model) | 0 | Cammarata AP et al., Population pharmacokinetic analyses for…, Antimicrobial agents and ch… (2025) | [10.1128/aac.00485-24](https://doi.org/10.1128/aac.00485-24) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C2 negative clearance/volume in a covariate scenario or base (implausible — bas…</sub><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [↳ final](drugs/drug_durlobactam/Durlobactam_Cammarata2025_final.md) | — | 3-compartment (no model) | 9 (+1 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ final_final_model_shrink](drugs/drug_durlobactam/Durlobactam_Cammarata2025_final_final_model_shrink.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_sbt, peripheral1_sbt</sub> | [Larson_2026_nlmixr2lib_sulbactam_pediatric_allometry](drugs/drug_durlobactam/Durlobactam_Larson2026_nlmixr2lib_sulbactam_pediatric_allome.md) | — | nonlinear / manual (no model) | 0 | Larson (2026) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_sbt, peripheral1_sbt</sub> | [↳ nlmixr2lib_sulbactam_pediatric_allometry_crcl](drugs/drug_durlobactam/Durlobactam_Larson2026_nlmixr2lib_sulbactam_pediatric_allome.md) | — | nonlinear / manual (no model) | 0 |  |  |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-22 10:36 | 6:38 | 4/2/0 | 0/0/0 | 0/0/0 | 235,833/15,594 | einfracz / qwen3.8-27b | 26 | 0/12 | 26/0 | 0 |

## Coverage

- **PubMed hits:** 82 matched, 54 returned
- **screened:** 5  ·  **relevant:** 2
- **records:** 6  ·  extracted 0  ·  needs review 4  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abouelhassan_2025 | relevant | 9 | 3 | The paper reports quantitative ex-vivo transmembrane clearance (CLTM) and AUC values for durlobactam, but the specific population PK parameters (CL, V) are stated to be from an established model "on file" rather than listed in the text. |
| popPK | Cojutti_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of piperacillin and tazobactam, not durlobactam. |
| PGx | Gatti_2026 | not_relevant | 0 | 0 | The paper is a clinical review on real-world evidence for antibiotic use and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Huang_2024 | irrelevant | 0 | 0 | The study evaluates FL058, not durlobactam. |
| popPK | Ma_2024 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on bacterial resistance selection dynamics using beta-lactam inhibitors (clavulanic acid, sulbactam, tazobactam), not a pharmacokinetic study reporting disposition parameters for durlobactam. |
| popPK | Mezcord_2026 | irrelevant | 0 | 0 | The paper investigates cefiderocol resistance mechanisms in Acinetobacter baumannii and only mentions durlobactam in passing as a last-line antimicrobial agent, providing no pharmacokinetic data. |
| popPK | ODonnell_2024 | irrelevant | 1 | 2 | This is an in vitro pharmacodynamic (PD) study using hollow fiber and one-compartment infection models, not a pharmacokinetic study reporting population parameters (CL, V) or half-life for the drug in a biological system. |
| popPK | Onita_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for sulbactam, not durlobactam, which is only mentioned as a co-administered agent in the introduction. |
| popPK | Pai_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ceftolozane and tazobactam; durlobactam is only mentioned in the discussion as another approved drug. |
| popPK | Zasheva_2024 | irrelevant | 0 | 0 | The paper is a review of market access and regulatory approval timelines for new antibacterial drugs, containing no pharmacokinetic data for durlobactam. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdurlobactam%5D&amp;body=Drug%3A%20durlobactam%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_durlobactam%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-22 10:31 UTC</sub>
