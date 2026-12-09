<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;siltuximab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Siltuximab_Nikanjam2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Nikanjam_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_siltuximab/Siltuximab_Nikanjam2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# siltuximab

- **generic name:** siltuximab
- **ATC codes:** `L04AC11`
- **DrugBank:** [DB09036](https://go.drugbank.com/drugs/DB09036) · **PubChem:** none
- **groups:** approved, investigational

## About

It is given by intravenous injection. It is authorised in the European Union for Giant Lymph Node Hyperplasia.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q3960572](https://www.wikidata.org/wiki/Q3960572), [Wikipedia](https://en.wikipedia.org/wiki/Siltuximab?oldid=1337881200) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Nikanjam_2019_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Pooled cohort: healthy volunteers (T08, n=141) plus oncology and plasma-cell-disorder patients across renal cell carcinoma (T01), non-Hodgkin's lymphoma / multiple myeloma / Castleman's disease (T03), multicentric Castleman's disease (MCD2001), MGUS / smoldering and active multiple myeloma (SMM1001), n = 460. [Run it in the simulator](drugs/drug_siltuximab/Siltuximab_Nikanjam2019_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_siltuximab/Siltuximab_Nikanjam2019_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Nikanjam_2019_nlmixr2lib](drugs/drug_siltuximab/Siltuximab_Nikanjam2019_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, IV | 4 | Nikanjam M et al., Population pharmacokinetics of siltuxim…, Cancer chemotherapy and pha… (2019) | [10.1007/s00280-019-03939-7](https://doi.org/10.1007/s00280-019-03939-7) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states plasma, tight, leaky, lymph</sub> | [Cao_2013_nlmixr2lib](drugs/drug_siltuximab/Siltuximab_Cao2013_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Cao (2013) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Puchalski_2010_CRP](drugs/drug_siltuximab/pd_Puchalski_2010_CRP.md) | C-reactive protein ← siltuximab · indirect response — drug inhibits the production of C-reactive protein | — | Puchalski T et al., Pharmacokinetic and pharmacodynamic mod…, Clinical cancer research :… (2010) | [10.1158/1078-0432.CCR-09-2581](https://doi.org/10.1158/1078-0432.CCR-09-2581) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=siltuximab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` inducer | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inducer | DrugBank actor |

<sub>Actors without a tissue in the table: IL6 (antibody), IL6 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 20:03 | 0:01 | 2/0/0 | 0/1/0 | 0/0/0 | 3,746/114 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Grandoni_2021_PAGE | irrelevant | 2 | 0 | The study is a clinical trial simulation (CTS) for therapeutic effect in COVID-19/MIS-C using a pre-existing PK model, and it does not report new quantitative disposition parameter values (CL, V, etc.) for siltuximab in the provided evidence. |
| popPK | Mayer_2015 | relevant | 9 | 0 | The study reports a two-compartment PK model for siltuximab, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Nikanjam_2019 | relevant | 10 | 4 | The paper reports a population PK model for siltuximab with specific quantitative values for half-life and qualitative ranges for clearance covariates, but specific numeric values for CL, V, and Q are not explicitly listed in the provided abstract text. |
| popPK | Puchalski_2010 | relevant | 9 | 1 | The study reports a two-compartment PK model for siltuximab, but specific numeric parameter values are not provided in the extracted text. |
| popPK | Vernon_2016 | irrelevant | 0 | 0 | The paper focuses on health utility values and QALYs (health economics) rather than pharmacokinetic parameters such as clearance or volume of distribution. |
| popPK | Zheng_2014_ACoP | irrelevant | 1 | 0 | The study is a methodological assessment of parameter identifiability in a target-mediated drug disposition model using data from a previous monkey study, and no numeric PK parameter values for siltuximab are reported in the text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsiltuximab%5D&amp;body=Drug%3A%20siltuximab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_siltuximab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 00:33 UTC</sub>
