<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Blosozumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Blosozumab_Tang2015_reference&quot;,&quot;label&quot;:&quot;Tang_2015_ACoP_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_blosozumab/Blosozumab_Tang2015_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# Blosozumab

- **generic name:** Blosozumab
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12560](https://go.drugbank.com/drugs/DB12560) · **PubChem:** none
- **groups:** investigational

## About

**Description.** Blosozumab has been used in trials studying the basic science and treatment of Osteoporosis and Osteoporosis, Postmenopausal.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB12560">DrugBank DB12560</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Start here

> **Tang_2015_ACoP_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> postmenopausal women. [Run it in the simulator](drugs/drug_blosozumab/Blosozumab_Tang2015_reference.md?tab=Simulation) · [record](drugs/drug_blosozumab/Blosozumab_Tang2015_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Tang_2015_ACoP_reference](drugs/drug_blosozumab/Blosozumab_Tang2015_reference.md) | ▶ model + simulator | 1-compartment, IV | 3 | Cheng Cai Tang et al., Population Pharmacokinetics and Pharmac… (2015) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Tang_2015_ACoP_LS_BMD](drugs/drug_blosozumab/pd_Tang_2015_ACoP_LS_BMD.md) | bone mineral density (BMD) changes in lumbar spine ← blosozumab · indirect response — drug inhibits the production of bone mineral density (BMD) changes in lumbar spine | — | Cheng Cai Tang et al., Population Pharmacokinetics and Pharmac… (2015) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Tang_2015_ACoP_TH_BMD](drugs/drug_blosozumab/pd_Tang_2015_ACoP_TH_BMD.md) | bone mineral density (BMD) changes in total hip ← blosozumab · indirect response — drug inhibits the production of bone mineral density (BMD) changes in total hip | — | Cheng Cai Tang et al., Population Pharmacokinetics and Pharmac… (2015) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Eudy_2015_PAGE_BTM](drugs/drug_blosozumab/pd_Eudy_2015_PAGE_BTM.md) | bone turnover markers ← blosozumab · model not identified | — | Rena J. Eudy et al., Sclerostin-Mediated Osteocyte Control i…, PAGE (2015) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Eudy_2015_PAGE_lsBMD](drugs/drug_blosozumab/pd_Eudy_2015_PAGE_lsBMD.md) | lumbar spine bone mineral density ← blosozumab · stimulation effect | — | Rena J. Eudy et al., Sclerostin-Mediated Osteocyte Control i…, PAGE (2015) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Eudy_2015_PAGE_thBMD](drugs/drug_blosozumab/pd_Eudy_2015_PAGE_thBMD.md) | total hip bone mineral density ← blosozumab · stimulation effect | — | Rena J. Eudy et al., Sclerostin-Mediated Osteocyte Control i…, PAGE (2015) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 21:59 | 0:43 | 1/0/0 | 5/0/0 | 0/0/0 | 16,366/5,619 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 2 matched, 2 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Tang_2015_ACoP.pdf` | Cheng Cai Tang et al., Population Pharmacokinetics and Pharmac… (2015) | popPK | 10 |  |  | The abstract explicitly reports quantitative population PK parameters for blosozumab in humans, including linear clearance (8.82 mL/h) and volume of distribution (3.96 L). |

<sub>queue written 2026-12-07 21:58 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Eudy_2015_PAGE | irrelevant | 6 | 0 | The paper describes a mechanistic bone remodeling model and reports pharmacodynamic endpoints (BMD changes) but does not provide extractable numeric PK parameter values (CL, V, etc.) for blosozumab in the evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bblosozumab%5D&amp;body=Drug%3A%20blosozumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_blosozumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 21:58 UTC</sub>
