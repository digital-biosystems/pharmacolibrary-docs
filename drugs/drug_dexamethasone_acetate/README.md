<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dexamethasone acetate&quot;}]"></div>

# Dexamethasone acetate

- **generic name:** Dexamethasone acetate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14649](https://go.drugbank.com/drugs/DB14649) · **PubChem:** [CID 236702](https://pubchem.ncbi.nlm.nih.gov/compound/236702)
- **molar mass:** 434.4977 g/mol (C24H31FO6) — DrugBank
- **groups:** approved, vet_approved

## About

**Description.** Commonly known as decadron, dexamethasone acetate is a glucocorticosteroid previously marketed in the USA for the treatment of inflammatory respiratory, allergic, autoimmune, and other conditions.[T797,L10695,L14348] Developed in 1957, dexamethasone is structurally similar to other corticosteroids such as [hydrocortisone] and [prednisolone].[A188724] Dexamethasone acetate has largely been replaced by [dexamethasone] phosphate and continues to be administered for a large variety of inflammatory conditions.[L10701]

Recently, dexamethasone has been a drug of interest in the treatment of COVID-19. In a June 16 2020 press release highlighting early results of a clinical trial, Randomized Evaluation of COVID-19 Therapy (RECOVERY), it was reported that dexamethasone reduced COVID-19 deaths by approximately one-fifth and one-third in patients on oxygen therapy and mechanical ventilation, respectively. Dexamethasone was therefore recommended as a life-saving treatment for COVID-19 patients experiencing severe respiratory symptoms.[L14318]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB14649">DrugBank DB14649</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| dexamethasone acetate | parent | 434.498 | C24H31FO6 | DrugBank | [236702](https://pubchem.ncbi.nlm.nih.gov/compound/236702) | Szederkenyi_2024 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states skin_slab1, skin_slab2, skin_slab3</sub> | [Szederkenyi_2024_nlmixr2lib](drugs/drug_dexamethasone_acetate/DexamethasoneAcetate_Szederkenyi2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Szederkenyi (2024) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=dexamethasone_acetate).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inducer/inhibitor/substrate, `ABCC2` inducer, `ABCG2` inhibitor, `SLCO1A2` inhibitor | DrugBank actor |
| distribution | blood | `ALB` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inducer/inhibitor/substrate, `ABCG2` inhibitor, `SLCO1A2` inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inducer/inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inducer/inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |
| metabolism | kidney | `CYP3A5` inducer/substrate | DrugBank actor |
| metabolism | liver | `CYP2A6` inducer, `CYP2B6` inducer, `CYP2C19` inducer, `CYP2C8` inducer, `CYP2E1` inducer, `CYP3A4` inducer/inhibitor/substrate, `CYP3A5` inducer/substrate, `CYP3A7` inducer/substrate | DrugBank actor |
| metabolism | lung | `CYP1A1` inducer/inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP1A1` inducer/inhibitor, `CYP3A4` inducer/inhibitor/substrate, `CYP3A5` inducer/substrate | DrugBank actor |
| excretion | kidney | `ABCB1` inducer/inhibitor/substrate, `ABCC2` inducer, `SLC22A8` substrate | DrugBank actor |
| excretion | liver | `ABCB1` inducer/inhibitor/substrate, `ABCB11` inducer, `ABCC2` inducer, `ABCG2` inhibitor | DrugBank actor |
| — | adrenal gland | `CYP11B1` inhibitor, `CYP17A1` inhibitor | DrugBank actor |
| — | testis | `CYP17A1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ANXA1 (target), CYP3A43 (inducer), CYP4A11 (inducer), HSD11B1 (substrate), HSD11B2 (substrate), NOS2 (negative modulator), NR0B1 (stimulator), NR1I2 (target), NR3C1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| not captured | not captured | 1/0/0 | 0/0/0 | 0/0/0 | not captured | not captured | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdexamethasone_acetate%5D&amp;body=Drug%3A%20dexamethasone_acetate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dexamethasone_acetate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
