<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M09A&quot;,&quot;href&quot;:&quot;atc/M09A.md&quot;},{&quot;label&quot;:&quot;nusinersen&quot;}]"></div>

# nusinersen

- **generic name:** nusinersen
- **ATC codes:** `M09AX07`
- **DrugBank:** [DB13161](https://go.drugbank.com/drugs/DB13161) · **PubChem:** none
- **groups:** approved, investigational

## About

Nusinersen is an antisense oligonucleotide used to treat spinal muscular atrophy. It is given by intrathecal injection as a solution. It is authorised in the European Union and holds orphan drug designation in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q25105466](https://www.wikidata.org/wiki/Q25105466), [Wikipedia](https://en.wikipedia.org/wiki/Nusinersen?oldid=1380731963) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.1</text><line x1="277.5" y1="18" x2="277.5" y2="58" stroke="#ddd"/><text x="277.5" y="72" font-size="10" text-anchor="middle">1</text><line x1="365.0" y1="18" x2="365.0" y2="58" stroke="#ddd"/><text x="365.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="452.5" y1="18" x2="452.5" y2="58" stroke="#ddd"/><text x="452.5" y="72" font-size="10" text-anchor="middle">100</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">1000</text><text x="184" y="34.0" font-size="11" text-anchor="end">East_2018_ACoP · V</text><circle cx="241.8" cy="30.0" r="4" fill="#ef6c00"><title>East_2018_ACoP · V: 0.391 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">East_2018_ACoP · V1</text><circle cx="497.2" cy="46.0" r="4" fill="#ef6c00"><title>East_2018_ACoP · V1: 324 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="monkey" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (monkey), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">monkey</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states csf, spinal_cord_cervical, brain, spin…</sub> | [Biliouris_2018_nlmixr2lib](drugs/drug_nusinersen/Nusinersen_Biliouris2018_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Biliouris K et al., A Semi-Mechanistic Population Pharmacok…, CPT: pharmacometrics & syst… (2018) | [10.1002/psp4.12323](https://doi.org/10.1002/psp4.12323) |
| <span class="pk-rf" hidden data-species="monkey" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (monkey), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">monkey</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ reference](drugs/drug_nusinersen/Nusinersen_Biliouris2018_reference.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C9 clearance/volume outside the adult human window — check the species, the rou…</sub><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Vplasma' 39.3 L…</sub> | [East_2018_ACoP_reference](drugs/drug_nusinersen/Nusinersen_East2018_reference.md) | — | 3-compartment (no model) | 5 | Lilly East et al., Population Pharmacokinetic Modeling of… (2018) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states csf, cns_tissue</sub> | [Luu_2017_nlmixr2lib](drugs/drug_nusinersen/Nusinersen_Luu2017_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Luu KT et al., Population Pharmacokinetics of Nusiners…, Journal of clinical pharmac… (2017) | [10.1002/jcph.884](https://doi.org/10.1002/jcph.884) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ reference](drugs/drug_nusinersen/Nusinersen_Luu2017_reference.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states csf, spinal_cord_cervical, brain, spin…</sub> | [Paris_2023_nlmixr2lib_qsp](drugs/drug_nusinersen/Nusinersen_Paris2023_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 | Paris (2023) | — |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [MacCannell_2022_reference](drugs/drug_nusinersen/Nusinersen_MacCannell2022_reference.md) | — | 1-compartment (no model) | 1 | MacCannell D et al., Restoration of Nusinersen Levels Follow…, CNS drugs (2022) | [10.1007/s40263-022-00899-0](https://doi.org/10.1007/s40263-022-00899-0) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Paris_2023_PAGE_pNfH](drugs/drug_nusinersen/pd_Paris_2023_PAGE_pNfH.md) | pNfH in CSF ← nusinersen · delayed effect through transit (transduction) compartments | — | Alessio Paris et al., An age-dependent QSP model of Nf traffi…, PAGE (2023) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Paris_2023_PAGE_pNfH_2](drugs/drug_nusinersen/pd_Paris_2023_PAGE_pNfH_2.md) | pNfH in blood ← nusinersen · delayed effect through transit (transduction) compartments | — | Alessio Paris et al., An age-dependent QSP model of Nf traffi…, PAGE (2023) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=nusinersen).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | brain | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | brain | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: SMN1 (antisense oligonucleotide).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 06:03 | 5:18 | 4/3/0 | 2/0/0 | 0/0/0 | 27,441/5,807 | einfracz / qwen3.8-27b | 7 | 1/6 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 12 returned
- **screened:** 4  ·  **relevant:** 4
- **records:** 7  ·  extracted 0  ·  needs review 4  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `East_2018_ACoP.pdf` | Lilly East et al., Population Pharmacokinetic Modeling of… (2018) | popPK | 10 |  |  | The paper explicitly reports quantitative population PK parameters (CL, V, Q) for nusinersen in the abstract text. |

<sub>queue written 2026-12-08 05:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Crawford_2025 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial for apitegromab where nusinersen is only a background therapy, with no PK parameters reported. |
| popPK | Desai_2025 | relevant | 5 | 3 | The paper describes a PBPK model for nusinersen in humans and animals, and the abstract provides specific renal clearance values for multiple species (including 405 mL/h for humans), but does not explicitly list other parameters like Vd or CL/F. |
| popPK | Duong_2021 | irrelevant | 0 | 0 | The study reports clinical efficacy and safety outcomes (motor and respiratory function) in SMA patients but does not report any pharmacokinetic or pharmacodynamic parameters (e.g., clearance, volume, half-life) for nusinersen. |
| popPK | Finkel_2022 | relevant | 5 | 2 | The paper applies a population PK model to nusinersen and reports derived PK/PD parameters (CSF steady-state concentrations, fold-changes, half-life description), but the specific compartmental parameter values (CL, V, Q, ka) are not listed in the evidence and are likely in the referenced supplementary material or figures. |
| popPK | MacCannell_2021 | relevant | 9 | 0 | The paper describes a population pharmacokinetic model for nusinersen and discusses resulting exposures, but the specific numeric parameter values (CL, V, etc.) are not provided in the text. |
| popPK | Pane_2026 | irrelevant | 0 | 0 | The paper is a clinical efficacy study for onasemnogene abeparvovec in SMA and does not report pharmacokinetic parameters for nusinersen, which is only mentioned as a prior comparator therapy. |
| popPK | Paris_2023_PAGE | irrelevant | 0 | 0 | The study models neurofilament biomarker trafficking, not the pharmacokinetics of nusinersen, which is only mentioned as an integrated PK model for context. |
| popPK | Tisnikar_2026 | irrelevant | 0 | 0 | The study is an in vitro efficacy/mechanistic optimization using cell lines (HEK293, fibroblasts) and reports no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Vercoelen_2026 | irrelevant | 0 | 0 | The study evaluates lung function and respiratory muscle strength outcomes (FVC, FEV1, MEP) in SMA patients, not pharmacokinetic parameters (CL, V, t1/2) for nusinersen. |
| popPK | Yeo_2020 | irrelevant | 0 | 0 | This is a clinical outcome study for Spinal Muscular Atrophy assessing motor function scales, not a pharmacokinetic study. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnusinersen%5D&amp;body=Drug%3A%20nusinersen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nusinersen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 05:57 UTC</sub>
