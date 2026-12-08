<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10A&quot;,&quot;href&quot;:&quot;atc/A10A.md&quot;},{&quot;label&quot;:&quot;insulin glargine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;InsulinGlargine_Tham2017_reference&quot;,&quot;label&quot;:&quot;Tham_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_insulin_glargine/InsulinGlargine_Tham2017_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Fancourt_2016_ACoP_GIR&quot;,&quot;label&quot;:&quot;Fancourt_2016_ACoP \u00b7 GIR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_insulin_glargine/pd_Fancourt_2016_ACoP_GIR.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# insulin glargine

- **generic name:** insulin glargine
- **ATC codes:** `A10AE04`, `A10AE54`
- **DrugBank:** [DB00047](https://go.drugbank.com/drugs/DB00047) · **PubChem:** none
- **groups:** approved, investigational

## About

Insulin glargine is a long-acting insulin used to treat type 1 diabetes and hyperglycemia. It is administered by subcutaneous injection as a solution. It is authorized in the European Union and is a commonly prescribed essential medicine.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q417317](https://www.wikidata.org/wiki/Q417317), [Wikipedia](https://en.wikipedia.org/wiki/Insulin_glargine?oldid=1382462334) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| insulin glargine (insulin_glargine) | parent | 6062.95 | C267H404N72O78S6 | PubChem | [118984454](https://pubchem.ncbi.nlm.nih.gov/compound/118984454) | Tham_2017 |

## Start here

> **Tham_2017_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> healthy adults. [Run it in the simulator](drugs/drug_insulin_glargine/InsulinGlargine_Tham2017_reference.md?tab=Simulation) · [record](drugs/drug_insulin_glargine/InsulinGlargine_Tham2017_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Tham_2017_reference](drugs/drug_insulin_glargine/InsulinGlargine_Tham2017_reference.md) | ▶ model + simulator | 1-compartment, oral | 6 (+2 cov.) | Tham LS et al., Modeling Pharmacokinetic Profiles of In…, Journal of clinical pharmac… (2017) | [10.1002/jcph.899](https://doi.org/10.1002/jcph.899) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_glar, central_glar, depot_regu10…</sub> | [↳ nlmixr2lib](drugs/drug_insulin_glargine/InsulinGlargine_Tham2017_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Schiavon_2020_reference](drugs/drug_insulin_glargine/InsulinGlargine_Schiavon2020_reference.md) | — | 1-compartment (no model) | 0 | Schiavon M et al., Modeling Subcutaneous Absorption of Lon…, IEEE transactions on bio-me… (2020) | [10.1109/TBME.2019.2919250](https://doi.org/10.1109/TBME.2019.2919250) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Sommerfeld_2010_IGF1R](drugs/drug_insulin_glargine/pd_Sommerfeld_2010_IGF1R.md) | IGF1R affinity ← insulin_glargine · direct sigmoid Emax (Hill) effect | — | Sommerfeld MR et al., In vitro metabolic and mitogenic signal…, PloS one (2010) | [10.1371/journal.pone.0009540](https://doi.org/10.1371/journal.pone.0009540) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Sommerfeld_2010_IGF1R_auto_phosphorylation](drugs/drug_insulin_glargine/pd_Sommerfeld_2010_IGF1R_auto_phosphorylation.md) | IGF1R auto-phosphorylation ← insulin_glargine · direct sigmoid Emax (Hill) effect | — | Sommerfeld MR et al., In vitro metabolic and mitogenic signal…, PloS one (2010) | [10.1371/journal.pone.0009540](https://doi.org/10.1371/journal.pone.0009540) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Sommerfeld_2010_IR_A](drugs/drug_insulin_glargine/pd_Sommerfeld_2010_IR_A.md) | IR-A affinity ← insulin_glargine · direct sigmoid Emax (Hill) effect | — | Sommerfeld MR et al., In vitro metabolic and mitogenic signal…, PloS one (2010) | [10.1371/journal.pone.0009540](https://doi.org/10.1371/journal.pone.0009540) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Sommerfeld_2010_IR_A_auto_phosphorylation](drugs/drug_insulin_glargine/pd_Sommerfeld_2010_IR_A_auto_phosphorylation.md) | IR-A auto-phosphorylation ← insulin_glargine · direct sigmoid Emax (Hill) effect | — | Sommerfeld MR et al., In vitro metabolic and mitogenic signal…, PloS one (2010) | [10.1371/journal.pone.0009540](https://doi.org/10.1371/journal.pone.0009540) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Sommerfeld_2010_IR_B](drugs/drug_insulin_glargine/pd_Sommerfeld_2010_IR_B.md) | IR-B affinity ← insulin_glargine · direct sigmoid Emax (Hill) effect | — | Sommerfeld MR et al., In vitro metabolic and mitogenic signal…, PloS one (2010) | [10.1371/journal.pone.0009540](https://doi.org/10.1371/journal.pone.0009540) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Sommerfeld_2010_IR_B_auto_phosphorylation](drugs/drug_insulin_glargine/pd_Sommerfeld_2010_IR_B_auto_phosphorylation.md) | IR-B auto-phosphorylation ← insulin_glargine · direct sigmoid Emax (Hill) effect | — | Sommerfeld MR et al., In vitro metabolic and mitogenic signal…, PloS one (2010) | [10.1371/journal.pone.0009540](https://doi.org/10.1371/journal.pone.0009540) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Sommerfeld_2010_Metabolic_potency](drugs/drug_insulin_glargine/pd_Sommerfeld_2010_Metabolic_potency.md) | Metabolic potency ← insulin_glargine · direct sigmoid Emax (Hill) effect | — | Sommerfeld MR et al., In vitro metabolic and mitogenic signal…, PloS one (2010) | [10.1371/journal.pone.0009540](https://doi.org/10.1371/journal.pone.0009540) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Sommerfeld_2010_Mitogenic_potency](drugs/drug_insulin_glargine/pd_Sommerfeld_2010_Mitogenic_potency.md) | Mitogenic potency ← insulin_glargine · direct sigmoid Emax (Hill) effect | — | Sommerfeld MR et al., In vitro metabolic and mitogenic signal…, PloS one (2010) | [10.1371/journal.pone.0009540](https://doi.org/10.1371/journal.pone.0009540) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Fancourt_2016_ACoP_GIR](drugs/drug_insulin_glargine/pd_Fancourt_2016_ACoP_GIR.md) | glucose infusion rate ← insulin · direct sigmoid Emax (Hill) effect | ▶ model + simulator | Craig Fancourt et al., A PKPD Model-Based Meta-Analysis of Sub… (2016) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Sebastien_2018_PAGE_hypoglycemic_risk](drugs/drug_insulin_glargine/pd_Sebastien_2018_PAGE_hypoglycemic_risk.md) | Time to first hypoglycemic event ← none · time-to-event model | — | Bernard Sebastien et al., Hypoglycemic risk kinetics modeling as…, PAGE (2018) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=insulin_glargine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP1A2` inducer | DrugBank actor |

<sub>Actors without a tissue in the table: IGF1R (activator), INS (modulator), INSR (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 03:14 | 0:01 | 2/1/0 | 10/0/0 | 0/0/0 | 2,587/33 | einfracz / qwen3.8-27b | 6 | 1/5 | 5/1 | 0 |

## Coverage

- **PubMed hits:** 20 matched, 18 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 1  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chang_2025.pdf` | Chang YC et al., Comparing the Efficacy of Various Insul…, Journal of clinical pharmac… (2025) | pd | 5 | [10.1002/jcph.70010](https://doi.org/10.1002/jcph.70010) | [39982761](https://www.ncbi.nlm.nih.gov/pubmed/39982761) | metadata signals extractable PD data (PharmacodynamicModel) |

<sub>queue written 2026-12-08 00:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Araki_2015 | irrelevant | 0 | 0 | The study is a clinical efficacy trial comparing dulaglutide and insulin glargine, reporting HbA1c and safety outcomes rather than pharmacokinetic parameters. |
| popPK | Chang_2025 | irrelevant | 0 | 0 | no_text gate: only 140 chars of text extracted (&lt; 400) |
| popPK | Faggionato_2021 | relevant | 10 | 0 | The paper describes a population PK model for insulin glargine, but the specific numeric parameter values are not present in the provided evidence. |
| popPK | Fancourt_2016_ACoP | irrelevant | 4 | 1 | The paper reports only qualitative PK parameters (absorption half-life range) for insulin glargine and does not provide quantitative values for clearance, volume, or intercompartmental clearance required for PK extraction. |
| popPK | Fawcett_2004 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cellular hormone metabolism and metabolic effects in cell lines, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Gupta_2018 | irrelevant | 0 | 0 | The paper is a retrospective observational study of clinical outcomes (HbA1c, hypoglycemia) and dosing patterns, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| PGx | Heise_2023 | not_relevant | 0 | 0 | The paper reports PK/PD properties of a novel insulin fusion protein (insulin efsitora alfa) and compares it to insulin glargine, but it does not report any pharmacogenomic effects (gene variants) on insulin glargine. |
| PGx | Kohn_2007 | not_relevant | 0 | 0 | The paper describes the structural modification and in vivo testing of new insulin analogs, not the effect of human genetic variants on the PK/PD of insulin glargine. |
| popPK | Kumar_2014_ACoP | irrelevant | 2 | 0 | This is a simulation study using a general model where specific clearance, volume, and bioavailability values for insulin glargine are not provided in the text, only absorption rate (Ka) targets for theoretical analogs are discussed. |
| popPK | Ma_2015_ACoP | irrelevant | 2 | 0 | The study is a simulation using a GIG model primarily for insulin lispro, with glargine acting as a baseline/comparator component, and no specific quantitative PK parameter values for glargine are provided in the evidence. |
| PGx | Pillai_2018 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on safety markers (liver enzymes, fat) for Basal Insulin Peglispro, not for insulin glargine. |
| popPK | Rendell_2013 | irrelevant | 0 | 0 | The paper is a review of insulin degludec, and insulin glargine is only mentioned as a comparator without specific quantitative PK parameters provided. |
| PD | Rendell_2013 | not_relevant | 1 | 0 | The text is a qualitative review comparing insulin degludec and glargine, mentioning PK parameters (tmax, t1/2) but providing no numeric PD parameters, concentration-effect curves, or dose-response data. |
| popPK | Rhoads_2011 | irrelevant | 0 | 0 | The study is a retrospective cohort analysis of clinical outcomes (HbA1c, costs) and does not report pharmacokinetic parameters. |
| popPK | Sommerfeld_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic analysis of receptor binding and signaling, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Sun_2021 | irrelevant | 0 | 0 | The study focuses on immunogenicity (antibody response) and safety/efficacy, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Tuttle_2023 | irrelevant | 0 | 0 | The study is a clinical trial comparing kidney fibrosis biomarkers where insulin glargine is used only as a comparator, with no pharmacokinetic parameters reported. |
| popPK | Utzschneider_2025 | irrelevant | 0 | 0 | The study focuses on beta-cell function parameters (ISR, sensitivity) derived from OGTT modeling, not the pharmacokinetic disposition parameters (CL, V, ka) of insulin glargine. |
| popPK | Warnken_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of proliferative effects and receptor binding, not a pharmacokinetic study reporting disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Binsulin_glargine%5D&amp;body=Drug%3A%20insulin_glargine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_insulin_glargine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-04 22:02 UTC</sub>
