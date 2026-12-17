<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Fosdagrocorat&quot;}]"></div>

# Fosdagrocorat

- **generic name:** Fosdagrocorat
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12198](https://go.drugbank.com/drugs/DB12198) · **PubChem:** [CID 24872952](https://pubchem.ncbi.nlm.nih.gov/compound/24872952)
- **molar mass:** 574.537 g/mol (C29H30F3N2O5P) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Fosdagrocorat">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| fosdagrocorat | parent | 574.537 | C29H30F3N2O5P | DrugBank | [24872952](https://pubchem.ncbi.nlm.nih.gov/compound/24872952) | Shoji_2017, Weatherley_2018 |
| PF-00251802 | metabolite | — (mass units only) | — | — | — | — |
| PF-00251802 (Metabolite-1) | metabolite | — (mass units only) | — | — | — | — |
| PF-04015475 (Metabolite-2) | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_kpd, effect</sub> | [Shoji_2017_nlmixr2lib_oc](drugs/drug_fosdagrocorat/Fosdagrocorat_Shoji2017_nlmixr2lib_oc.md) | — | nonlinear / manual (no model) | 0 | Shoji S et al., Dissociated Agonist of Glucocorticoid R…, CPT: pharmacometrics & syst… (2017) | [10.1002/psp4.12201](https://doi.org/10.1002/psp4.12201) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_kpd, effect</sub> | [↳ nlmixr2lib_p1np](drugs/drug_fosdagrocorat/Fosdagrocorat_Shoji2017_nlmixr2lib_p1np.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_noxide</sub> | [Weatherley_2018_nlmixr2lib](drugs/drug_fosdagrocorat/Fosdagrocorat_Weatherley2018_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Weatherley B et al., Population Pharmacokinetics of Fosdagro…, Clinical and translational… (2018) | [10.1111/cts.12515](https://doi.org/10.1111/cts.12515) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Stock_2017_fosdagrocorat_10_mg](drugs/drug_fosdagrocorat/Fosdagrocorat_Stock2017_fosdagrocorat_10_mg.md) | — | parent + metabolite (no model) | 0 | Stock T et al., Improved disease activity with fosdagro…, International journal of rh… (2017) | [10.1111/1756-185x.13053](https://doi.org/10.1111/1756-185x.13053) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ fosdagrocorat_25_mg](drugs/drug_fosdagrocorat/Fosdagrocorat_Stock2017_fosdagrocorat_25_mg.md) | — | parent + metabolite (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ placebo](drugs/drug_fosdagrocorat/Fosdagrocorat_Stock2017_placebo.md) | — | parent + metabolite (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.85).">human + animal</span> | [Jakob_2025_cortisol](drugs/drug_fosdagrocorat/pd_Jakob_2025_cortisol.md) | plasma cortisol ← GRM-01 (fosdagrocorat) · indirect response — drug inhibits the production of plasma cortisol | — | Jakob F et al., Novel selective glucocorticoid receptor…, Frontiers in pharmacology (2025) | [10.3389/fphar.2025.1542351](https://doi.org/10.3389/fphar.2025.1542351) |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Shoji_2017_OC](drugs/drug_fosdagrocorat/pd_Shoji_2017_OC.md) | osteocalcin ← fosdagrocorat (virtual effect-compartment amount, IR = KDE·A) · indirect response — drug inhibits the production of osteocalcin | — | Shoji S et al., Dissociated Agonist of Glucocorticoid R…, CPT: pharmacometrics & syst… (2017) | [10.1002/psp4.12201](https://doi.org/10.1002/psp4.12201) |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Shoji_2017_P1NP](drugs/drug_fosdagrocorat/pd_Shoji_2017_P1NP.md) | amino-terminal propeptide of type I collagen ← fosdagrocorat (virtual effect-compartment amount, IR = KDE·A) · indirect response — drug inhibits the production of amino-terminal propeptide of type I collagen | — | Shoji S et al., Dissociated Agonist of Glucocorticoid R…, CPT: pharmacometrics & syst… (2017) | [10.1002/psp4.12201](https://doi.org/10.1002/psp4.12201) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=fosdagrocorat).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: NR3C1 (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:32 | 14:39 | 3/3/0 | 3/0/0 | 0/0/0 | 238,240/51,974 | einfracz / qwen4.0-35b | 5 | 1/4 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 4  ·  **relevant:** 1
- **records:** 6  ·  extracted 0  ·  needs review 3  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Miyoshi_2016.pdf` | Miyoshi S et al., Pharmacokinetics and food-effect of fos…, International journal of cl… (2016) | popPK | 5 | [10.5414/CP202659](https://doi.org/10.5414/CP202659) | [27781421](https://pubmed.ncbi.nlm.nih.gov/27781421) | This is a clinical PK study of fosdagrocorat in humans reporting AUC and half-life for the active moiety PF-00251802 and its metabolite, but no formal compartmental/population-PK model parameters (CL, V, Q, ka) are present in the provided evidence; full PK tables may reside in figures or supplementary material not included. |

<sub>queue written 2026-12-16 13:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Jakob_2025 | irrelevant | 1 | 2 | The paper studies GRM-01, a different SEGRAM; fosdagrocorat is mentioned only once as a comparator in the introduction with no PK data provided. |
| popPK | Miyoshi_2016 | relevant | 5 | 4 | This is a clinical PK study of fosdagrocorat in humans reporting AUC and half-life for the active moiety PF-00251802 and its metabolite, but no formal compartmental/population-PK model parameters (CL, V, Q, ka) are present in the provided evidence; full PK tables may reside in figures or supplementary material not included. |
| popPK | Ripp_2018 | irrelevant | 1 | 1 | This is a DDI study measuring midazolam PK in the presence of fosdagrocorat; no quantitative disposition parameters (CL, V, Q, ka) for fosdagrocorat or its active moiety are reported. |
| popPK | Shoji_2017 | irrelevant | 2 | 3 | This is a pharmacodynamic (K-PD) study of bone biomarkers (P1NP, OC); no pharmacokinetic disposition parameters (CL, V, Q, ka) for fosdagrocorat are reported — the model uses virtual compartments without PK data. |
| popPK | Stock_2017 | relevant | 6 | 4 | A population PK model (two-compartment) for PF-00251802 (active metabolite of fosdagrocorat) is described with oral clearance (4.74 L/h) and half-life (35 h) reported in text, but full parameter estimates (V, Q, ka, IIV) are not tabulated in the provided evidence and likely reside in figures/supplementary material. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfosdagrocorat%5D&amp;body=Drug%3A%20fosdagrocorat%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fosdagrocorat%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-16 13:27 UTC</sub>
