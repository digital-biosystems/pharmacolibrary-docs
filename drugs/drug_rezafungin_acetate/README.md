<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J02A&quot;,&quot;href&quot;:&quot;atc/J02A.md&quot;},{&quot;label&quot;:&quot;rezafungin acetate&quot;}]"></div>

# rezafungin acetate

- **generic name:** rezafungin acetate
- **ATC codes:** `J02AX08`
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## About

Rezafungin acetate is an antimycotic for systemic use.

<small>⚠️ **Unverified** — written by `qwen3.8-27b` from general knowledge (no Wikidata entry found) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| rezafungin | metabolite | 1226.39 | — | the paper | — | Roepcke_2023, Rubino_2021 |
| rezafungin_acetate | metabolite | 1285.46 | C65H88N8O19 | PubChem | [78318118](https://pubchem.ncbi.nlm.nih.gov/compound/78318118) | Roepcke_2023, Rubino_2021 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: model_quarantined: peripheral parameter(s) of a multi-compartment model left to…</sub> | [Roepcke_2023_reference](drugs/drug_rezafungin_acetate/RezafunginAcetate_Roepcke2023_reference.md) | held back | 2-compartment, IV | 4 (+6 cov.) | Roepcke S et al., Population pharmacokinetic modeling and…, Antimicrobial agents and ch… (2023) | [10.1128/aac.00916-23](https://doi.org/10.1128/aac.00916-23) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: model_quarantined: peripheral parameter(s) of a multi-compartment model left to…</sub> | [Rubino_2021_reference](drugs/drug_rezafungin_acetate/RezafunginAcetate_Rubino2021_reference.md) | held back | 3-compartment, IV | 5 (+4 cov.) | Rubino CM et al., Population Pharmacokinetics of Rezafung…, Antimicrobial agents and ch… (2021) | [10.1128/AAC.00842-21](https://doi.org/10.1128/AAC.00842-21) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 13:02 | 6:48 | 2/0/0 | 0/0/0 | 0/0/0 | 229,181/15,008 | einfracz / qwen3.8-27b | 10 | 1/9 | 9/1 | 0 |

## Coverage

- **PubMed hits:** 40 matched, 11 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Albanell-Fernández_2025 | relevant | 5 | 4 | This is a review article that reports a range of quantitative PK parameter values (CL and Vc) for rezafungin from three underlying population PK studies, though specific model equations and detailed statistics are deferred to supplementary material. |
| popPK | Branda_2025 | irrelevant | 0 | 0 | The paper is a review of antifungal agents that mentions rezafungin only as a "next-generation echinocandin" example in the abstract without reporting any quantitative pharmacokinetic parameters or values. |
| popPK | Fung_2025 | irrelevant | 0 | 0 | The provided text is a clinical summary/focus feature describing efficacy and safety outcomes, containing no quantitative pharmacokinetic parameter values. |
| popPK | Hoenigl_2021 | irrelevant | 1 | 0 | This is a review article that provides only qualitative descriptions (e.g., "half-life of approximately 80 hours") without reporting quantitative compartmental parameters like CL, V, or Q for rezafungin. |
| popPK | Honoré_2024 | irrelevant | 2 | 1 | The paper is a clinical efficacy/safety analysis that only qualitatively compares rezafungin exposure measures (AUC, Cmax, Cmin) between ICU and non-ICU groups, with the specific numeric values located in Supplementary Material Table S3 which is not included in the evidence. |
| popPK | Scorzoni_2021 | irrelevant | 0 | 0 | The paper is a narrative review of pharmacotherapeutic options for candidiasis and does not contain original quantitative pharmacokinetic data for rezafungin. |
| popPK | Thompson_2021 | irrelevant | 2 | 1 | This is a clinical efficacy and safety trial (STRIVE) that reports clinical outcomes and time to culture conversion but does not provide quantitative population pharmacokinetic parameters (CL, V, etc.) for rezafungin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brezafungin_acetate%5D&amp;body=Drug%3A%20rezafungin_acetate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rezafungin_acetate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 12:58 UTC</sub>
