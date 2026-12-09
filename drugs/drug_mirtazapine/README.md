<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06A&quot;,&quot;href&quot;:&quot;atc/N06A.md&quot;},{&quot;label&quot;:&quot;mirtazapine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Mirtazapine_Yan2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Yan_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_mirtazapine/Mirtazapine_Yan2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# mirtazapine

- **generic name:** mirtazapine
- **ATC codes:** `N06AX11`
- **DrugBank:** [DB00370](https://go.drugbank.com/drugs/DB00370) · **PubChem:** [CID 4205](https://pubchem.ncbi.nlm.nih.gov/compound/4205)
- **molar mass:** 265.3529 g/mol (C17H19N3) — DrugBank
- **groups:** approved, investigational

## About

Mirtazapine is an atypical tetracyclic antidepressant primarily used to treat depression, particularly when accompanied by anxiety or insomnia. It is administered orally in the form of tablets or orally disintegrating tablets. The medication is widely used, with generic versions available since patent expiry.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q421930](https://www.wikidata.org/wiki/Q421930), [Wikipedia](https://en.wikipedia.org/wiki/Mirtazapine?oldid=1386239531) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| mirtazapine | parent | 265.353 | C17H19N3 | DrugBank | [4205](https://pubchem.ncbi.nlm.nih.gov/compound/4205) | Yan_2026 |

## Start here

> **Yan_2026_nlmixr2lib** — <span class="pk-badge pk-badge--orange">Needs review</span> Inpatients with depressive disorders (major depressive disorder, recurrent depressive disorder, post-schizophrenic depression, mixed anxiety and depressive disorder, depressive disorder with anxious distress or severe depressive episode), ICD-11 / DSM-5., n = 105. [Run it in the simulator](drugs/drug_mirtazapine/Mirtazapine_Yan2026_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_mirtazapine/Mirtazapine_Yan2026_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: T1_t_half_beta</sub> | [Yan_2026_nlmixr2lib](drugs/drug_mirtazapine/Mirtazapine_Yan2026_nlmixr2lib.md) | ▶ model + simulator | 1-compartment, oral | 3 | Yan H et al., Optimizing Mirtazapine Initial Dosing:…, Drug design, development an… (2026) | [10.2147/DDDT.S601238](https://doi.org/10.2147/DDDT.S601238) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub><br><sub>blocking: C2 negative clearance/volume in a covariate scenario or base (implausible — bas…</sub> | [↳ reference](drugs/drug_mirtazapine/Mirtazapine_Yan2026_reference.md) | — | 1-compartment (no model) | 4 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Park_2023_5_HT3_current](drugs/drug_mirtazapine/pd_Park_2023_5_HT3_current.md) | 5-HT3 receptor current inhibition ← mirtazapine · direct sigmoid Emax (Hill) effect | — | Park YS et al., Atypical antidepressant mirtazapine inh…, Journal of pharmacological… (2023) | [10.1016/j.jphs.2022.12.002](https://doi.org/10.1016/j.jphs.2022.12.002) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Pawlyk_2006_5_HT_2A](drugs/drug_mirtazapine/pd_Pawlyk_2006_5_HT_2A.md) | 5-HT2A receptor signaling ← mirtazapine · direct sigmoid Emax (Hill) effect | — | Pawlyk AC et al., Effects of the 5-HT2A antagonist mirtaz…, Brain research (2006) | [10.1016/j.brainres.2006.09.050](https://doi.org/10.1016/j.brainres.2006.09.050) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2D6** | `Q88` · AUC of S-mirtazapine | metabolism | [Marok_2024_PAGE](drugs/drug_mirtazapine/pgx_Marok_2024_PAGE_CYP2D6_Q88.md) | Fatima Zahra Marok et al., Parent-Metabolite Physiologically Based…, PAGE (2024) | — |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=mirtazapine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | brain | `CYP2D6` metabolism/substrate | DrugBank actor |
| metabolism | liver | `CYP1A2` substrate, `CYP2D6` metabolism/substrate, `CYP3A4` inhibitor/substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| — | brain | `SLC6A4` inhibitor/substrate | DrugBank actor |
| — | platelet | `SLC6A4` inhibitor/substrate | DrugBank actor |

<sub>Actors without a tissue in the table: 5HT3 serotonin receptor (target), ADRA1A (target), ADRA2A (target), HRH1 (target), HTR2A (target), HTR2C (target), OPRK1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 14:50 | 0:00 | 1/1/0 | 2/0/0 | 0/0/1 | 1,424/75 | einfracz / qwen3.8-27b | 11 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 18 matched, 12 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Blumenthal_2014 | irrelevant | 0 | 0 | This is a pharmacovigilance study on weight gain side effects, not a pharmacokinetic study, and contains no PK parameters for mirtazapine. |
| PGx | Blumenthal_2014 | not_relevant | 0 | 0 | The paper studies weight gain (a clinical outcome) associated with antidepressants but does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Cardon-Dunbar_2017 | irrelevant | 0 | 0 | The study focuses on pramipexole pharmacokinetics in an overdose case where mirtazapine was only a co-ingested drug, with no PK parameters reported for mirtazapine. |
| PGx | Cardon-Dunbar_2017 | not_relevant | 0 | 0 | The paper describes a pramipexole overdose case involving mirtazapine co-ingestion but contains no pharmacogenomic data or analysis of gene variants affecting PK/PD. |
| popPK | Furukawa_2018 | irrelevant | 0 | 0 | The paper is an efficacy meta-analysis of antidepressants and does not report pharmacokinetic parameters for mirtazapine. |
| PGx | Furukawa_2018 | not_relevant | 0 | 0 | The paper is a meta-analysis of clinical trial efficacy (response to treatment) based on baseline severity, not a pharmacogenomic study examining how genetic variants affect pharmacokinetic or pharmacodynamic parameters. |
| popPK | Grasmäder_2004 | relevant | 10 | 3 | The study is a population PK analysis of mirtazapine in humans, but the specific numeric values for clearance and other parameters are not listed in the provided abstract text. |
| popPK | Luecht_2019_PAGE | irrelevant | 0 | 0 | The study is a poster abstract describing a PBPK model for drug-drug interactions but does not provide numeric PK parameter values (CL, V, etc.) for mirtazapine in the evidence provided. |
| popPK | Marok_2024_PAGE | irrelevant | 5 | 0 | The paper describes a physiologically based pharmacokinetic (PBPK) model for mirtazapine, which is relevant, but it does not report standard population pharmacokinetic parameter values (such as CL/F, Vd/F, or t1/2) in the provided evidence, only model performance metrics (GMFE, MRD). |
| popPK | Munk_2011 | irrelevant | 3 | 2 | PET receptor-binding study of radiolabeled mirtazapine reporting distribution volumes/binding potentials in tables, not systemic disposition PK parameters (CL, V, ka); numeric values referenced in tables not fully present in evidence. |
| popPK | Nowakowska_1999 | irrelevant | 0 | 0 | This is a behavioral pharmacology study reporting memory and activity effects, not a pharmacokinetic study with disposition parameters. |
| PGx | Nowakowska_1999 | not_relevant | 0 | 0 | The paper reports general behavioral and memory effects of mirtazapine in rats but does not investigate any pharmacogenomic effects or gene variants. |
| popPK | Park_2023 | irrelevant | 0 | 0 | In-vitro electrophysiology study of receptor currents, no pharmacokinetic parameters for mirtazapine. |
| popPK | Pawlyk_2006 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of thermoregulation and receptor binding (EC50), not a pharmacokinetic study, and contains no disposition parameters. |
| PGx | Pawlyk_2006 | not_relevant | 0 | 0 | The study investigates the pharmacodynamic effects of mirtazapine on thermoregulation in rats and does not examine the influence of any genetic variant or genotype on these responses. |
| popPK | Puzhko_2021 | irrelevant | 0 | 0 | This is a prescribing pattern study examining odds ratios of drug selection based on patient weight, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Puzhko_2021 | not_relevant | 0 | 0 | The study analyzes prescribing patterns based on BMI/obesity status, not pharmacogenomic variations, and does not report changes in pharmacokinetic or pharmacodynamic parameters. |
| popPK | Schneier_2015 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of combined therapy for PTSD and does not report any pharmacokinetic parameters or disposition data. |
| PGx | Schneier_2015 | not_relevant | 0 | 0 | The study evaluates the clinical efficacy and tolerability of combined sertraline and mirtazapine treatment in PTSD, without reporting pharmacogenomic effects on PK or PD parameters. |
| popPK | Ueno_2015 | irrelevant | 0 | 0 | The paper is a clinical efficacy study focusing on depression outcomes (HDRS-17 scores) and dosing strategies, reporting no pharmacokinetic parameters. |
| PGx | Ueno_2015 | not_relevant | 0 | 0 | The study evaluates dosage adjustment strategies for clinical response and does not report any pharmacogenomic effects or genetic analyses. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmirtazapine%5D&amp;body=Drug%3A%20mirtazapine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mirtazapine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 23:41 UTC</sub>
