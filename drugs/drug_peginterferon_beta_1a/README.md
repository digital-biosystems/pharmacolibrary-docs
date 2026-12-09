<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L03A&quot;,&quot;href&quot;:&quot;atc/L03A.md&quot;},{&quot;label&quot;:&quot;peginterferon beta-1a&quot;}]"></div>

# peginterferon beta-1a

- **generic name:** peginterferon beta-1a
- **ATC codes:** `L03AB13`
- **DrugBank:** [DB09122](https://go.drugbank.com/drugs/DB09122) · **PubChem:** none
- **groups:** approved, investigational

## About

Peginterferon beta-1a is an immunostimulant used to treat multiple sclerosis. It is administered as a subcutaneous or intramuscular injection. The medication is authorised in the European Union for this condition.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q17126885](https://www.wikidata.org/wiki/Q17126885), [Wikipedia](https://en.wikipedia.org/wiki/Peginterferon_beta-1a?oldid=1301078137) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="no"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Hu_2017_nlmixr2lib](drugs/drug_peginterferon_beta_1a/PeginterferonBeta1a_Hu2017_nlmixr2lib.md) | — | 1-compartment (no model) | 3 | Hu X et al., Population-Based Pharmacokinetic and Ex…, Journal of clinical pharmac… (2017) | [10.1002/jcph.883](https://doi.org/10.1002/jcph.883) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Hang_2014_PAGE_Gd_Enhanced_lesion_count_high_activity_subpopulation](drugs/drug_peginterferon_beta_1a/pd_Hang_2014_PAGE_Gd_Enhanced_lesion_count_high_activity_subpop.md) | Gd-Enhanced lesion count ← PEGIFN · direct log-linear effect | — | Yaming Hang et al., Pharmacokinetic and Pharmacodynamic Ana…, PAGE (2014) | — |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Hang_2016_Gd_lesion_count](drugs/drug_peginterferon_beta_1a/pd_Hang_2016_Gd_lesion_count.md) | Gd-enhanced lesion count ← peginterferon_beta_1a · direct linear effect | — | Hang Y et al., Analysis of peginterferon β-1a exposure…, Journal of pharmacokinetics… (2016) | [10.1007/s10928-016-9477-x](https://doi.org/10.1007/s10928-016-9477-x) |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Hang_2016_T2_lesion_count](drugs/drug_peginterferon_beta_1a/pd_Hang_2016_T2_lesion_count.md) | new or newly enlarged T2 hyperintense lesions ← peginterferon_beta_1a · direct linear effect | — | Hang Y et al., Analysis of peginterferon β-1a exposure…, Journal of pharmacokinetics… (2016) | [10.1007/s10928-016-9477-x](https://doi.org/10.1007/s10928-016-9477-x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Hu_2015_PAGE_ARR](drugs/drug_peginterferon_beta_1a/pd_Hu_2015_PAGE_ARR.md) | annualized relapse rate (ARR) ← peginterferon_beta_1a · direct linear effect | — | Xiao Hu et al., Exposure-Response Analysis of Peginterf…, PAGE (2015) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Hang_2014_PAGE_Gd_Enhanced_lesion_count_low_activity_subpopulation](drugs/drug_peginterferon_beta_1a/pd_Hang_2014_PAGE_Gd_Enhanced_lesion_count_low_activity_subpopu.md) | Gd-Enhanced lesion count ← PEGIFN · direct log-linear effect | — | Yaming Hang et al., Pharmacokinetic and Pharmacodynamic Ana…, PAGE (2014) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=peginterferon_beta_1a).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP1A2` downregulator | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: IFNAR1 (activator), IFNAR1 (downregulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:10 | 0:01 | 1/0/0 | 4/1/0 | 0/0/0 | 4,149/121 | einfracz / qwen3.8-27b | 4 | 0/3 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Hang_2014_PAGE | irrelevant | 5 | 2 | The study describes the development of a PK model for peginterferon beta-1a but does not provide specific quantitative disposition parameter estimates (e.g., CL, V, t1/2) in the text, reporting only exposure (AUC) and PD parameters. |
| popPK | Hang_2016 | irrelevant | 2 | 0 | The paper is an exposure-response analysis that references a population PK model developed elsewhere but does not report the specific quantitative PK parameters (CL, V, ka) for peginterferon beta-1a in the provided text. |
| popPK | Hu_2011 | relevant | 9 | 0 | The paper is a PK/PD study of peginterferon_beta_1a in Rhesus monkeys, but the abstract only provides qualitative descriptions (e.g., "greater exposure", "longer half-life") without specific numeric parameter values. |
| popPK | Hu_2014_PAGE | relevant | 5 | 3 | The paper describes a population PK model for peginterferon beta-1a in humans, but the specific quantitative parameter estimates (CL, V, ka) are not reported in the provided abstract, which only lists derived AUC medians and covariate effects. |
| popPK | Hu_2015_PAGE | irrelevant | 5 | 0 | The paper discusses the use of PK parameters (monthly cumulative AUC) for exposure-response modeling, but the actual quantitative PK parameters (CL, V, etc.) are derived from a separate population PK model and are not reported in this evidence text. |
| popPK | Hu_2016_ACoP_3 | irrelevant | 0 | 0 | This is an exposure-response (time-to-event) analysis abstract that references PK parameters derived from a separate population PK model (Reference 2), but does not report the specific quantitative PK parameters (CL, V, etc.) for peginterferon beta-1a in the text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpeginterferon_beta_1a%5D&amp;body=Drug%3A%20peginterferon_beta_1a%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_peginterferon_beta_1a%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 23:15 UTC</sub>
