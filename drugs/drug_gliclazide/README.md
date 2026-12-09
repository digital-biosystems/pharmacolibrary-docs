<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10B&quot;,&quot;href&quot;:&quot;atc/A10B.md&quot;},{&quot;label&quot;:&quot;gliclazide&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Gliclazide_Mim2023_reference&quot;,&quot;label&quot;:&quot;Mim_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_gliclazide/Gliclazide_Mim2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Frey_2003_FPG&quot;,&quot;label&quot;:&quot;Frey_2003 \u00b7 FPG&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_gliclazide/pd_Frey_2003_FPG.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# gliclazide

- **generic name:** gliclazide
- **ATC codes:** `A10BB09`
- **DrugBank:** [DB01120](https://go.drugbank.com/drugs/DB01120) · **PubChem:** [CID 3475](https://pubchem.ncbi.nlm.nih.gov/compound/3475)
- **molar mass:** 323.41 g/mol (C15H21N3O3S) — DrugBank
- **groups:** approved, investigational

## About

It is taken by mouth, where it is well absorbed. Gliclazide is listed as a WHO essential medicine but is not available in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q290001](https://www.wikidata.org/wiki/Q290001), [Wikipedia](https://en.wikipedia.org/wiki/Gliclazide?oldid=1337490079) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Start here

> **Mim_2023_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> review reference. [Run it in the simulator](drugs/drug_gliclazide/Gliclazide_Mim2023_reference.md?tab=Simulation) · [record](drugs/drug_gliclazide/Gliclazide_Mim2023_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: cross_check_disputed</sub> | [Mim_2023_reference](drugs/drug_gliclazide/Gliclazide_Mim2023_reference.md) | ▶ model + simulator | 2-compartment, oral | 5 | Mim SR et al., Optimal dosing of gliclazide-A model-ba…, Basic & clinical pharmacolo… (2023) | [10.1111/bcpt.13868](https://doi.org/10.1111/bcpt.13868) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: split column 'intersubject variability' is a table statistic/structure column,…</sub> | [Frey_2003_intersubject_variability](drugs/drug_gliclazide/Gliclazide_Frey2003_intersubject_variability.md) | — | 1-compartment (no model) | 4 | Frey N et al., Population PKPD modelling of the long-t…, British journal of clinical… (2003) | [10.1046/j.1365-2125.2003.01751.x](https://doi.org/10.1046/j.1365-2125.2003.01751.x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: split column 'parameters' is a table statistic/structure column, not a study po…</sub> | [↳ parameters](drugs/drug_gliclazide/Gliclazide_Frey2003_parameters.md) | — | 1-compartment (no model) | 5 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: split column 'residual variability' is a table statistic/structure column, not…</sub> | [↳ residual_variability](drugs/drug_gliclazide/Gliclazide_Frey2003_residual_variability.md) | — | 1-compartment (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="rabbit" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Shaik_2018_2_reference](drugs/drug_gliclazide/Gliclazide_Shaik2018v2_reference.md) | — | 1-compartment (no model) | 0 | Shaik M et al., Population pharmacokinetics of gliclazi…, Biopharmaceutics & drug dis… (2018) | [10.1002/bdd.2132](https://doi.org/10.1002/bdd.2132) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Holford_2008_PAGE_2_BF](drugs/drug_gliclazide/pd_Holford_2008_PAGE_2_BF.md) | beta cell function ← gliclazide · disease-progression model | — | Nick Holford et al., Delayed response to hypoglycaemic agent…, PAGE (2008) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Holford_2008_PAGE_2_IP](drugs/drug_gliclazide/pd_Holford_2008_PAGE_2_IP.md) | insulin potency ← gliclazide · disease-progression model | — | Nick Holford et al., Delayed response to hypoglycaemic agent…, PAGE (2008) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Frey_2003_FPG](drugs/drug_gliclazide/pd_Frey_2003_FPG.md) | fasting plasma glucose (FPG) ← gliclazide AUC · delayed effect through an effect compartment | ▶ model + simulator | Frey N et al., Population PKPD modelling of the long-t…, British journal of clinical… (2003) | [10.1046/j.1365-2125.2003.01751.x](https://doi.org/10.1046/j.1365-2125.2003.01751.x) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Holford_2008_PAGE_2_glucose](drugs/drug_gliclazide/pd_Holford_2008_PAGE_2_glucose.md) | glucose ← none · disease-progression model | — | Nick Holford et al., Delayed response to hypoglycaemic agent…, PAGE (2008) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Holford_2008_PAGE_2_insulin](drugs/drug_gliclazide/pd_Holford_2008_PAGE_2_insulin.md) | insulin ← none · disease-progression model | — | Nick Holford et al., Delayed response to hypoglycaemic agent…, PAGE (2008) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Frey_2003_disease_progression](drugs/drug_gliclazide/pd_Frey_2003_disease_progression.md) | disease progression ← none · disease-progression model | — | Frey N et al., Population PKPD modelling of the long-t…, British journal of clinical… (2003) | [10.1046/j.1365-2125.2003.01751.x](https://doi.org/10.1046/j.1365-2125.2003.01751.x) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=gliclazide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` unknown | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP2C19` substrate, `CYP2C9` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: ABCC8 (binder), VEGFA (other/unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 09:44 | 0:02 | 1/4/0 | 5/1/0 | 0/0/0 | 3,716/112 | einfracz / qwen3.8-27b | 11 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 7  ·  **relevant:** 1
- **records:** 5  ·  extracted 0  ·  needs review 1  ·  rejected 4  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Frey_1997_PAGE.pdf` | Frey et al., Population Pharmacokinetics/Pharmacodyn…, PAGE (1997) | popPK | 8 |  |  | The paper describes a population PK study of gliclazide using NONMEM, but it is a conference abstract that lacks specific numeric parameter estimates (CL, V, etc.), stating only that results are "in progress" or to be presented later. |

<sub>queue written 2026-12-08 09:44 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adiwidjaja_2021 | relevant | 5 | 0 | The study reports population PK parameters (clearance, volume, bioavailability changes) for gliclazide in rats, but the specific numeric values for these parameters are not present in the provided abstract text. |
| popPK | Brendel_2006 | irrelevant | 3 | 0 | The paper focuses on defining statistical metrics for model validation rather than reporting new population pharmacokinetic parameter estimates, and the evidence provided does not contain any specific numeric values for CL, V, or other PK parameters. |
| popPK | Brendel_2010 | irrelevant | 1 | 0 | The paper is a methodological simulation study on external model evaluation statistics that uses gliclazide data as a background example, but it does not report the underlying quantitative pharmacokinetic parameter values (CL, V, etc.) in the provided evidence. |
| popPK | Cho_2009 | relevant | 8 | 2 | The study is a PK study for gliclazide in humans, but it only reports bioequivalence ratios (point estimates) and qualitative findings (like tmax and t1/2 existence) without providing the absolute numeric values for clearance, volume, or half-life in the provided text. |
| popPK | Frey_1997_PAGE | relevant | 8 | 0 | The paper describes a population PK study of gliclazide using NONMEM, but it is a conference abstract that lacks specific numeric parameter estimates (CL, V, etc.), stating only that results are "in progress" or to be presented later. |
| popPK | Frey_2003 | relevant | 4 | 2 | The study describes a population PK/PD model for gliclazide, but the specific quantitative PK parameters (clearance, volume) are reported as being published elsewhere and are not provided in the text, only used as covariates/inputs for the PD model. |
| popPK | LemenuelDiot_2004_PAGE | irrelevant | 2 | 0 | This is a methodological oral presentation on mixture modeling applied to gliclazide PK/PD, but no quantitative pharmacokinetic parameter values (CL, V, etc.) are reported in the evidence. |
| popPK | Lim_2004 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology/binding assay in Xenopus oocytes focused on the mechanism of taurine on KATP channels, not a pharmacokinetic study, and gliclazide is only used as a comparator ligand in binding assays. |
| PD | Lim_2004 | not_relevant | 0 | 0 | The paper reports IC50 values for taurine (not gliclazide) and states that gliclazide binding was not modified by taurine, but it does not provide a concentration-effect curve or numeric PD parameters for gliclazide itself. |
| popPK | Mim_2023 | relevant | 10 | 2 | The paper develops a compartmental PK model for gliclazide, but the specific numeric parameter estimates (CL, V, Q, ka) are stated to be in Appendix B (Table B2) which is not provided in the evidence; only PD/glucose-insulin model parameters are explicitly listed in the main text. |
| popPK | Rojanasthien_2003 | relevant | 2 | 4 | The study is a bioequivalence trial for gliclazide in humans that reports specific pharmacokinetic parameters like Tmax and t1/2 in the abstract, though it uses non-compartmental analysis rather than population modeling. |
| popPK | Rojanasthien_2012 | irrelevant | 3 | 6 | This is a non-compartmental bioequivalence study in humans that reports AUC and Cmax but lacks the specific compartmental or disposition parameters (CL, V, Q, ka, or t1/2 with volume) required for the extraction task. |
| popPK | Samad_2011 | irrelevant | 1 | 0 | The study reports non-compartmental bioequivalence parameters (AUC, Cmax, t1/2) without providing specific numeric values for clearance, volume of distribution, or a population PK model, and the specific results table is missing from the evidence. |
| PD | Samad_2011 | not_relevant | 4 | 2 | The paper reports PK/PD bioequivalence using surrogate PD parameters (Cmin_glu, Tmax_glu) but does not provide a concentration-effect model or numeric PD parameters (e.g., Emax, EC50) in the text. |
| popPK | Stetinová_2007 | relevant | 7 | 0 | The study investigates gliclazide PK in rats and reports parameters, but the specific numeric values (CL, V, etc.) are not provided in the abstract or evidence text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgliclazide%5D&amp;body=Drug%3A%20gliclazide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gliclazide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 21:15 UTC</sub>
