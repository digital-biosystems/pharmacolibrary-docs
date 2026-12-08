<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;necitumumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Necitumumab_Chigutsa2015_reference&quot;,&quot;label&quot;:&quot;Chigutsa_2015_ACoP_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_necitumumab/Necitumumab_Chigutsa2015_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Chigutsa_2017_Basehaz&quot;,&quot;label&quot;:&quot;Chigutsa_2017 \u00b7 Basehaz&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_necitumumab/pd_Chigutsa_2017_Basehaz.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# necitumumab

- **generic name:** necitumumab
- **ATC codes:** `L01FE03`
- **DrugBank:** [DB09559](https://go.drugbank.com/drugs/DB09559) · **PubChem:** none
- **groups:** approved, investigational

## About

Necitumumab is a monoclonal antibody that inhibits the epidermal growth factor receptor, indicated for the treatment of metastatic squamous non-small-cell lung carcinoma. The drug is given as an intravenous solution or concentrate. It is authorized in the European Union for this indication.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q6985503](https://www.wikidata.org/wiki/Q6985503), [Wikipedia](https://en.wikipedia.org/wiki/Necitumumab?oldid=1253476994) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Chigutsa_2015_ACoP_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> patients with squamous non-small cell lung cancer. [Run it in the simulator](drugs/drug_necitumumab/Necitumumab_Chigutsa2015_reference.md?tab=Simulation) · [record](drugs/drug_necitumumab/Necitumumab_Chigutsa2015_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Chigutsa_2015_ACoP_reference](drugs/drug_necitumumab/Necitumumab_Chigutsa2015_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Emmanuel Chigutsa et al., The Effect of Body Weight on Necitumuma… (2015) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--stale">stale</span><br><sub>stale — current check: Needs review</sub><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: Michaelis-Menten elimination</sub> | [Long_2017_nlmixr2lib](drugs/drug_necitumumab/Necitumumab_Long2017_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Long A et al., Population Pharmacokinetics of Necitumu…, Clinical pharmacokinetics (2017) | [10.1007/s40262-016-0452-x](https://doi.org/10.1007/s40262-016-0452-x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ reference](drugs/drug_necitumumab/Necitumumab_Long2017_reference.md) | — | 2-compartment (no model) | 3 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Chigutsa_2015_ACoP_tumor_size](drugs/drug_necitumumab/pd_Chigutsa_2015_ACoP_tumor_size.md) | tumor size ← necitumumab · disease-progression model | — | Emmanuel Chigutsa et al., The Effect of Body Weight on Necitumuma… (2015) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Chigutsa_2017_Shrink](drugs/drug_necitumumab/pd_Chigutsa_2017_Shrink.md) | Shrink rate of tumor ← necitumumab · direct sigmoid Emax (Hill) effect | — | Chigutsa E et al., Exposure-Response Analysis of Necitumum…, CPT: pharmacometrics & syst… (2017) | [10.1002/psp4.12209](https://doi.org/10.1002/psp4.12209) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Wallin_2015_PAGE_CTS](drugs/drug_necitumumab/pd_Wallin_2015_PAGE_CTS.md) | change in tumor size ← necitumumab · disease-progression model | — | Johan Wallin et al., Overall survival and change in tumor si…, PAGE (2015) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Chigutsa_2017_Basehaz](drugs/drug_necitumumab/pd_Chigutsa_2017_Basehaz.md) | Baseline hazard ← necitumumab · direct sigmoid Emax (Hill) effect | ▶ model + simulator | Chigutsa E et al., Exposure-Response Analysis of Necitumum…, CPT: pharmacometrics & syst… (2017) | [10.1002/psp4.12209](https://doi.org/10.1002/psp4.12209) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Wallin_2015_PAGE_OS](drugs/drug_necitumumab/pd_Wallin_2015_PAGE_OS.md) | Overall survival ← necitumumab · time-to-event model | — | Johan Wallin et al., Overall survival and change in tumor si…, PAGE (2015) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=necitumumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: EGFR (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:29 | 0:56 | 2/1/0 | 5/0/0 | 0/0/0 | 22,307/6,443 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 2 matched, 2 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 1  ·  needs review 1  ·  rejected 1  ·  stale 1
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chigutsa_2015_ACoP.pdf` | Emmanuel Chigutsa et al., The Effect of Body Weight on Necitumuma… (2015) | popPK | 9 |  |  | The paper describes a population PK model for necitumumab with specific allometric scaling exponents for clearance and volume, but lacks the absolute numeric parameter values (e.g., typical CL or V in L/h) which are likely in the full text or supplementary materials. |

<sub>queue written 2026-12-07 22:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chigutsa_2017 | irrelevant | 2 | 0 | The paper is an exposure-response (PD) analysis that uses PK parameters from a separate study and does not report quantitative PK disposition parameters (CL, V, etc.) for necitumumab in the provided text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnecitumumab%5D&amp;body=Drug%3A%20necitumumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_necitumumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 22:28 UTC</sub>
