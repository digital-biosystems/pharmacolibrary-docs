<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C08C&quot;,&quot;href&quot;:&quot;atc/C08C.md&quot;},{&quot;label&quot;:&quot;levamlodipine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Levamlodipine_Li2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Li_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_levamlodipine/Levamlodipine_Li2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Levamlodipine_Li2025_base&quot;,&quot;label&quot;:&quot;Li_2025_base&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_levamlodipine/Levamlodipine_Li2025_base.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Levamlodipine_Li2025_final&quot;,&quot;label&quot;:&quot;Li_2025_final&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_levamlodipine/Levamlodipine_Li2025_final.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# levamlodipine

- **generic name:** levamlodipine
- **ATC codes:** `C08CA17`
- **DrugBank:** [DB09237](https://go.drugbank.com/drugs/DB09237) · **PubChem:** [CID 9822750](https://pubchem.ncbi.nlm.nih.gov/compound/9822750)
- **molar mass:** 408.88 g/mol (C20H25ClN2O5) — DrugBank
- **groups:** approved, investigational

## About

Levamlodipine is a dihydropyridine calcium channel blocker used to treat high blood pressure and angina. It is given as an oral tablet.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q6534831](https://www.wikidata.org/wiki/Q6534831), [Wikipedia](https://en.wikipedia.org/wiki/Levamlodipine?oldid=1382843232) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| levamlodipine (S-amlodipine) | parent | 408.88 | C20H25ClN2O5 | DrugBank | [9822750](https://pubchem.ncbi.nlm.nih.gov/compound/9822750) | Li_2025, Park_2012_PAGE, Park_2014_PAGE |
| levamlodipine besylate | metabolite | 567.05 | C26H31ClN2O8S | PubChem | [11365087](https://pubchem.ncbi.nlm.nih.gov/compound/11365087) | Li_2025 |

## Start here

> **Li_2025_nlmixr2lib** — <span class="pk-badge pk-badge--blue">Simulated</span> Essential hypertension on long-term levamlodipine besylate monotherapy; 9 current smokers and 34 non-smokers, n = 43. [Run it in the simulator](drugs/drug_levamlodipine/Levamlodipine_Li2025_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_levamlodipine/Levamlodipine_Li2025_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">1000</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">10000</text><text x="184" y="34.0" font-size="11" text-anchor="end">Park_2012_PAGE · V1</text><circle cx="290.7" cy="30.0" r="4" fill="#ef6c00"><title>Park_2012_PAGE · V1: 1940 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Park_2014_PAGE · V1/F</text><circle cx="286.8" cy="46.0" r="4" fill="#ef6c00"><title>Park_2014_PAGE · V1/F: 1890 L</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Li_2025 · V1/F</text><circle cx="375.3" cy="62.0" r="4" fill="#78909c"><title>Li_2025 · V1/F: 3383 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Li_2025_nlmixr2lib](drugs/drug_levamlodipine/Levamlodipine_Li2025_nlmixr2lib.md) | ▶ model + simulator | 1-compartment, oral | 3 | Li G et al., Model-Informed Precision Dosing of Leva…, Drug design, development an… (2025) | [10.2147/DDDT.S501762](https://doi.org/10.2147/DDDT.S501762) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: parameters that differ from the nlmixr2lib model by more than 5%: V1; model values that differ from the nlmix…</sub><br><sub>blocking: nlmixr2lib_disagrees</sub><br><sub>blocking: unreported model parameter default(s): F</sub> | [↳ base](drugs/drug_levamlodipine/Levamlodipine_Li2025_base.md) | ▶ model + simulator | 1-compartment, oral | 3 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: unreported model parameter default(s): F</sub> | [↳ final](drugs/drug_levamlodipine/Levamlodipine_Li2025_final.md) | ▶ model + simulator | 1-compartment, oral | 3 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl</sub> | [Park_2012_PAGE_reference](drugs/drug_levamlodipine/Levamlodipine_Park2012_reference.md) | held back | 2-compartment, IV | 5 | Sung Min Park et al., Population pharmacokinetics of S-amlodi…, PAGE (2012) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl</sub> | [Park_2014_PAGE_reference](drugs/drug_levamlodipine/Levamlodipine_Park2014_reference.md) | held back | 2-compartment, oral | 5 | Sung Min Park et al., Population pharmacokinetics and CYP3A5…, PAGE (2014) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=levamlodipine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | ileum | `SLC10A2` inhibitor | DrugBank actor |
| absorption | small intestine | `ABCB1` substrate, `SLC22A5` inhibitor | DrugBank actor |
| distribution | blood | `ALB` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | skeletal muscle | `SLC22A5` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` substrate | DrugBank actor |
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | kidney | `ABCB1` substrate, `SLC22A5` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: CACNA1C (target), CACNA1D (target), NOS2 (inducer), NOS2 (target), NOS3 (inducer), NOS3 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:19 | 0:21 | 5/0/0 | 0/0/0 | 0/0/0 | 6,797/2,753 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 4 matched, 4 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 5  ·  extracted 1  ·  needs review 4  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Park_2012_PAGE.pdf` | Sung Min Park et al., Population pharmacokinetics of S-amlodi…, PAGE (2012) | popPK | 10 |  |  | The paper reports a population PK model for S-amlodipine (levamlodipine) with specific numeric parameter values (ke, Vc, Vp, Q) clearly stated in the text. |
| `Kim_2009.pdf` | Kim KA et al., Effect of cytochrome P450 3A5*3 genotyp…, Chirality (2009) | pgx | 8 | [10.1002/chir.20588](https://doi.org/10.1002/chir.20588) | [18752284](https://www.ncbi.nlm.nih.gov/pubmed/18752284) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |

<sub>queue written 2026-12-08 01:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Kim_2009 | not_relevant | 0 | 0 | The paper studies amlodipine, not levamlodipine. |
| PGx | Park_2014_PAGE | not_relevant | 0 | 0 | The study reports that CYP3A5 genotype had no significant effect on the pharmacokinetics of S-amlodipine, and the specific query is for levamlodipine. |
| popPK | Xu_2019 | irrelevant | 0 | 0 | The study is an in-vitro spectroscopic and molecular docking analysis of binding to hemoglobin, not a pharmacokinetic study reporting disposition parameters. |
| PD | Xu_2019 | not_relevant | 0 | 0 | The paper investigates the in vitro binding interaction between levamlodipine and hemoglobin using spectroscopy and docking, not a pharmacodynamic exposure-response or dose-response relationship in a biological system. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blevamlodipine%5D&amp;body=Drug%3A%20levamlodipine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_levamlodipine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 01:18 UTC</sub>
