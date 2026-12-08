<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10A&quot;,&quot;href&quot;:&quot;atc/A10A.md&quot;},{&quot;label&quot;:&quot;insulin lispro&quot;}]"></div>

# insulin lispro

- **generic name:** insulin lispro
- **ATC codes:** `A10AB04`, `A10AB04;A10AD04`, `A10AC04`, `A10AD04`
- **DrugBank:** [DB00046](https://go.drugbank.com/drugs/DB00046) · **PubChem:** none
- **groups:** approved, investigational

## About

Insulin lispro is a fast-acting insulin analogue that manages type 1 and type 2 diabetes as well as other hyperglycemic conditions. This medication is usually administered via subcutaneous injection or through an insulin pump, though intravenous and intramuscular routes are also possible. The product is widely utilized globally and is listed among essential medicines, with multiple approved brands available within the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q3492616](https://www.wikidata.org/wiki/Q3492616), [Wikipedia](https://en.wikipedia.org/wiki/Insulin_lispro?oldid=1379823732) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| insulin_lispro | metabolite | 5813.68 | C257H389N65O77S6 | PubChem | [16132438](https://pubchem.ncbi.nlm.nih.gov/compound/16132438) | Ruan_2014, Tham_2017 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Baseline endogen…</sub> | [Tham_2017_reference](drugs/drug_insulin_lispro/InsulinLispro_Tham2017_reference.md) | — | 1-compartment (no model) | 6 (+2 cov.) | Tham LS et al., Modeling Pharmacokinetic Profiles of In…, Journal of clinical pharmac… (2017) | [10.1002/jcph.899](https://doi.org/10.1002/jcph.899) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Ruan_2014_reference](drugs/drug_insulin_lispro/InsulinLispro_Ruan2014_reference.md) | — | 1-compartment (no model) | 2 | Ruan Y et al., Pharmacokinetics of insulin lispro in t…, Computer methods and progra… (2014) | [10.1016/j.cmpb.2014.07.004](https://doi.org/10.1016/j.cmpb.2014.07.004) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Fancourt_2016_ACoP_GIR](drugs/drug_insulin_lispro/pd_Fancourt_2016_ACoP_GIR.md) | glucose infusion rate ← insulin · direct sigmoid Emax (Hill) effect | — | Craig Fancourt et al., A PKPD Model-Based Meta-Analysis of Sub… (2016) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=insulin_lispro).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP1A2` inducer | DrugBank actor |

<sub>Actors without a tissue in the table: IDE (substrate), IGF1R (activator), INSR (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 00:52 | 0:14 | 1/1/0 | 1/0/0 | 0/0/0 | 6,656/1,832 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fancourt_2016_ACoP.pdf` | Craig Fancourt et al., A PKPD Model-Based Meta-Analysis of Sub… (2016) | popPK | 10 |  |  | The study reports a population PK/PD model for insulin lispro, but specific numeric values for clearance, volume, and intercompartmental clearance are not explicitly listed in the abstract, only absorption and elimination half-lives. |
| `Chang_2025.pdf` | Chang YC et al., Comparing the Efficacy of Various Insul…, Journal of clinical pharmac… (2025) | pd | 5 | [10.1002/jcph.70010](https://doi.org/10.1002/jcph.70010) | [39982761](https://www.ncbi.nlm.nih.gov/pubmed/39982761) | metadata signals extractable PD data (PharmacodynamicModel) |

<sub>queue written 2026-12-08 00:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chang_2025 | irrelevant | 0 | 0 | no_text gate: only 140 chars of text extracted (&lt; 400) |
| popPK | Fancourt_2016_ACoP | relevant | 10 | 2 | The study reports a population PK/PD model for insulin lispro, but specific numeric values for clearance, volume, and intercompartmental clearance are not explicitly listed in the abstract, only absorption and elimination half-lives. |
| popPK | Hovorka_2004 | irrelevant | 2 | 0 | The paper focuses on a glucose control algorithm (model predictive control) rather than reporting the specific quantitative pharmacokinetic parameters (CL, V, ka) for insulin lispro itself. |
| popPK | Ma_2015_ACoP | irrelevant | 4 | 0 | The paper describes a simulation study using a PK model for insulin lispro, but specific numeric parameter values (CL, V, ka) are not provided in the evidence text. |
| popPK | Ramanathan_2025 | irrelevant | 2 | 0 | The study is a mechanistic model of diffusion dimensionality using previously published data, and no specific numeric PK parameter values for insulin lispro are present in the provided text. |
| popPK | Schneck_2015_ACoP_2 | relevant | 10 | 1 | The paper describes a population PK model for insulin lispro, but no quantitative parameter values (CL, V, Q, etc.) are present in the provided abstract text. |
| PGx | Selivanova_2017 | not_relevant | 0 | 0 | The paper describes the biophysical mechanisms of amyloid aggregation for insulin lispro but does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Shimoda_1997 | irrelevant | 4 | 0 | The paper describes a control algorithm based on a three-compartment model of Insulin Lispro dynamics, but specific quantitative PK parameter values (CL, V, etc.) are not provided in the evidence. |
| popPK | Su_2017 | irrelevant | 0 | 0 | The study is a Phase 4 clinical trial comparing efficacy (HbA1c reduction) and safety of two premixed insulin formulations, with no pharmacokinetic parameters reported. |
| popPK | Wilinska_2004 | irrelevant | 0 | 0 | The study models interstitial glucose kinetics, not the pharmacokinetic disposition parameters (CL, V, ka) of insulin lispro itself. |
| popPK | Woodworth_2004 | irrelevant | 2 | 0 | The study focuses on glucodynamic modeling (blood glucose response) rather than pharmacokinetic parameters (clearance, volume, half-life) of insulin lispro. |
| popPK | de_2015 | irrelevant | 3 | 2 | The study reports non-compartmental exposure metrics (AUC, Cmax) and glucodynamic parameters, but lacks compartmental or population PK parameters (CL, V, Q, ka) required for the extraction criteria. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Binsulin_lispro%5D&amp;body=Drug%3A%20insulin_lispro%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_insulin_lispro%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 21:13 UTC</sub>
