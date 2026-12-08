<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C07A&quot;,&quot;href&quot;:&quot;atc/C07A.md&quot;},{&quot;label&quot;:&quot;metoprolol&quot;}]"></div>

# metoprolol

- **generic name:** metoprolol
- **ATC codes:** `C07AB02`, `C07BB02`, `C07BB52`, `C07CB02`, `C07FB02`, `C07FB13`, `C07FX03`, `C07FX05`
- **DrugBank:** [DB00264](https://go.drugbank.com/drugs/DB00264) · **PubChem:** [CID 4171](https://pubchem.ncbi.nlm.nih.gov/compound/4171)
- **molar mass:** 267.3639 g/mol (C15H25NO3) — DrugBank
- **groups:** approved, investigational

## About

Metoprolol is a selective beta-blocker used to treat high blood pressure, angina, and various heart rhythm disorders. It is usually taken by mouth, which it absorbs well, or given intravenously. It is a widely used essential medicine available as a generic drug.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q409468](https://www.wikidata.org/wiki/Q409468), [Wikipedia](https://en.wikipedia.org/wiki/Metoprolol?oldid=1384198218) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| metoprolol | parent | 267.364 | C15H25NO3 | DrugBank | [4171](https://pubchem.ncbi.nlm.nih.gov/compound/4171) | Bortolotti_1989, Höcht_2006, Kir_2025, Taguchi_2004 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Höcht_2006_reference](drugs/drug_metoprolol/Metoprolol_Hcht2006_reference.md) | — | 1-compartment (no model) | 1 | Höcht C et al., Pharmacokinetic-pharmacodynamic (PK-PD)…, Naunyn-Schmiedeberg's archi… (2006) | [10.1007/s00210-006-0078-x](https://doi.org/10.1007/s00210-006-0078-x) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q27, Q76 — no SI value to build from</sub> | [Taguchi_2004_reference](drugs/drug_metoprolol/Metoprolol_Taguchi2004_reference.md) | — | 1-compartment (no model) | 3 | Taguchi M et al., Nonlinear mixed effects model analysis…, Biological & pharmaceutical… (2004) | [10.1248/bpb.27.1642](https://doi.org/10.1248/bpb.27.1642) |
| <span class="pk-rf" hidden data-species="rabbit" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rabbit</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Bortolotti_1989_reference](drugs/drug_metoprolol/Metoprolol_Bortolotti1989_reference.md) | — | 1-compartment (no model) | 6 | Bortolotti A et al., Pharmacokinetic and pharmacodynamic mod…, European journal of drug me… (1989) | [10.1007/BF03190855](https://doi.org/10.1007/BF03190855) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Kir_2025_reference](drugs/drug_metoprolol/Metoprolol_Kir2025_reference.md) | — | 1-compartment (no model) | 7 | Kir F et al., Minimal Physiologically-Based Pharmacok…, European journal of drug me… (2025) | [10.1007/s13318-025-00943-6](https://doi.org/10.1007/s13318-025-00943-6) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rabbit</span> | [Bortolotti_1989_HR](drugs/drug_metoprolol/pd_Bortolotti_1989_HR.md) | heart rate ← metoprolol · delayed effect through an effect compartment | — | Bortolotti A et al., Pharmacokinetic and pharmacodynamic mod…, European journal of drug me… (1989) | [10.1007/BF03190855](https://doi.org/10.1007/BF03190855) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Di_2008_BP](drugs/drug_metoprolol/pd_Di_2008_BP.md) | blood pressure ← metoprolol · delayed effect through an effect compartment | — | Di Verniero CA et al., In vitro and in vivo pharmacodynamic pr…, Journal of cardiovascular p… (2008) | [10.1097/FJC.0b013e3181730306](https://doi.org/10.1097/FJC.0b013e3181730306) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Di_2008_HR](drugs/drug_metoprolol/pd_Di_2008_HR.md) | heart rate ← metoprolol · delayed effect through an effect compartment | — | Di Verniero CA et al., In vitro and in vivo pharmacodynamic pr…, Journal of cardiovascular p… (2008) | [10.1097/FJC.0b013e3181730306](https://doi.org/10.1097/FJC.0b013e3181730306) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Höcht_2004_HR](drugs/drug_metoprolol/pd_H_cht_2004_HR.md) | heart rate ← metoprolol · delayed effect through an effect compartment | — | Höcht C et al., Pharmacokinetic-pharmacodynamic propert…, Naunyn-Schmiedeberg's archi… (2004) | [10.1007/s00210-004-0945-2](https://doi.org/10.1007/s00210-004-0945-2) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Höcht_2004_MAP](drugs/drug_metoprolol/pd_H_cht_2004_MAP.md) | mean arterial pressure ← metoprolol · delayed effect through an effect compartment | — | Höcht C et al., Pharmacokinetic-pharmacodynamic propert…, Naunyn-Schmiedeberg's archi… (2004) | [10.1007/s00210-004-0945-2](https://doi.org/10.1007/s00210-004-0945-2) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Höcht_2005_HR](drugs/drug_metoprolol/pd_H_cht_2005_HR.md) | heart rate ← metoprolol · direct Emax (saturable) effect | — | Höcht C et al., Applicability of microdialysis as a tec…, Journal of pharmacological… (2005) | [10.1016/j.vascn.2005.01.002](https://doi.org/10.1016/j.vascn.2005.01.002) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Höcht_2005_MAP](drugs/drug_metoprolol/pd_H_cht_2005_MAP.md) | mean arterial pressure ← metoprolol · delayed effect through an effect compartment | — | Höcht C et al., Applicability of microdialysis as a tec…, Journal of pharmacological… (2005) | [10.1016/j.vascn.2005.01.002](https://doi.org/10.1016/j.vascn.2005.01.002) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span> | [Höcht_2006_BP](drugs/drug_metoprolol/pd_H_cht_2006_BP.md) | blood pressure change ← metoprolol · delayed effect through an effect compartment | — | Höcht C et al., Pharmacokinetic-pharmacodynamic (PK-PD)…, Naunyn-Schmiedeberg's archi… (2006) | [10.1007/s00210-006-0078-x](https://doi.org/10.1007/s00210-006-0078-x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ritchie_1998_HR](drugs/drug_metoprolol/pd_Ritchie_1998_HR.md) | spontaneous heart rate ← metoprolol · delayed effect through an effect compartment | — | Ritchie RH et al., Myocardial effect compartment modeling…, Journal of pharmaceutical s… (1998) | [10.1021/js9702776](https://doi.org/10.1021/js9702776) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ritchie_1998_PR](drugs/drug_metoprolol/pd_Ritchie_1998_PR.md) | electrocardiographic PR interval ← metoprolol · delayed effect through an effect compartment | — | Ritchie RH et al., Myocardial effect compartment modeling…, Journal of pharmaceutical s… (1998) | [10.1021/js9702776](https://doi.org/10.1021/js9702776) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ritchie_1998_dP_dt](drugs/drug_metoprolol/pd_Ritchie_1998_dP_dt.md) | contractile index peak positive rate of left ventricular pressure rise ← metoprolol · delayed effect through an effect compartment | — | Ritchie RH et al., Myocardial effect compartment modeling…, Journal of pharmaceutical s… (1998) | [10.1021/js9702776](https://doi.org/10.1021/js9702776) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span> | [Höcht_2006_HR](drugs/drug_metoprolol/pd_H_cht_2006_HR.md) | heart rate ← metoprolol · delayed effect through an effect compartment | — | Höcht C et al., Pharmacokinetic-pharmacodynamic (PK-PD)…, Naunyn-Schmiedeberg's archi… (2006) | [10.1007/s00210-006-0078-x](https://doi.org/10.1007/s00210-006-0078-x) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange" title="the extraction is incomplete or inconsistent.">needs review</span> | **CYP2D6** | `Q22` · Clearance | metabolism | [RowlandYeo_2024_PAGE](drugs/drug_metoprolol/pgx_RowlandYeo_2024_PAGE_CYP2D6_Q22.md) | Karen Rowland Yeo et al., Relative impact of CYP2D6 phenotype, ph…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange" title="the extraction is incomplete or inconsistent.">needs review</span> | **CYP2D6** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Wojtyniak_2019_PAGE](drugs/drug_metoprolol/pgx_Wojtyniak_2019_PAGE_CYP2D6_Q100.md) | Jan-Georg Wojtyniak et al., Physiologically-based Pharmaokinetic Mo…, PAGE (2019) | — |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 19:10 | 0:05 | 2/2/0 | 12/0/0 | 2/0/0 | 4,596/190 | einfracz / qwen3.8-27b | 14 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 104 matched, 20 returned
- **screened:** 7  ·  **relevant:** 7
- **records:** 4  ·  extracted 0  ·  needs review 2  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abduljalil_2016_PAGE | irrelevant | 2 | 0 | The paper describes an interoperability software workflow using metoprolol as a simulation case, but no specific quantitative PK parameter values (CL, V, etc.) for metoprolol are reported in the provided text. |
| popPK | Bundkirchen_2001 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cardiac calcium sensitivity and does not report any pharmacokinetic parameters for metoprolol. |
| PD | Bundkirchen_2001 | not_relevant | 0 | 0 | The study investigates direct pharmacological effects on cardiac muscle mechanics (Ca2+ sensitivity) in isolated preparations, not the systemic pharmacodynamic exposure-response relationship of the drug in vivo. |
| popPK | DeSousaMendes_2018_PAGE | irrelevant | 1 | 0 | The study focuses on in-vitro permeability and absorption modeling rather than reporting population pharmacokinetic parameters like clearance (CL) or volume of distribution (V). |
| popPK | De_2017 | relevant | 10 | 0 | The study reports a population PK model for metoprolol in dogs and rabbits, but the specific numeric parameter values are not present in the provided evidence text. |
| popPK | Di_2008 | irrelevant | 2 | 0 | The study focuses on pharmacodynamics (PD) and receptor binding, and while it mentions PK, no quantitative PK parameters (CL, V, t1/2) are reported in the evidence. |
| popPK | Feng_2017_PAGE | irrelevant | 2 | 0 | The paper describes a simulation-based methodology using PBPK for subpopulation classification and does not report original quantitative pharmacokinetic parameter values (CL, V, etc.) for metoprolol. |
| PGx | Feng_2017_PAGE | not_relevant | 1 | 0 | The paper proposes a methodological approach for subpopulation classification using PBPK simulations and mentions metoprolol only as a conceptual example, reporting no observed or fitted pharmacokinetic data or effect sizes. |
| popPK | Fukao_2014 | relevant | 8 | 0 | The study reports a population PK model for metoprolol in humans, but the specific numeric parameter values are not present in the provided evidence. |
| popPK | Ghazi_2022 | irrelevant | 0 | 0 | The study is a clinical cohort analysis of blood pressure response to antihypertensive treatment and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for metoprolol. |
| popPK | Höcht_2004 | relevant | 8 | 0 | The study reports a PK-PD model for metoprolol in rats, but the specific numeric PK parameter values (CL, V, etc.) are not present in the provided evidence, only qualitative statements and PD values. |
| popPK | Höcht_2005 | relevant | 8 | 2 | The study reports PK-PD modeling of metoprolol in rats, but specific quantitative PK parameter values (CL, V, etc.) are not explicitly listed in the provided text, only qualitative descriptions and PD parameters. |
| popPK | Jankovic_2014 | irrelevant | 2 | 0 | The paper is a review of pharmacokinetics of beta-blockers and does not report original quantitative parameter values for metoprolol in the provided evidence. |
| popPK | Loer_2024_PAGE | irrelevant | 2 | 0 | This is a PBPK simulation study focused on CYP2D6 interactions where metoprolol is one of many substrates, and no standalone quantitative disposition parameters (CL, V, etc.) for metoprolol are reported in the provided text. |
| PGx | Loer_2024_PAGE | not_relevant | 6 | 6 | This is a PBPK modeling study validating a network, not a primary report of pharmacogenomic effect sizes. |
| popPK | Momčilović_2019 | irrelevant | 0 | 0 | The study focuses on the population pharmacokinetics of bisoprolol, not metoprolol. |
| popPK | Ozbey_2024_PAGE | irrelevant | 0 | 0 | This is a poster abstract for a PBPK modeling study using metoprolol as one of seven "cocktail" probe drugs, and it does not report specific quantitative PK parameters (CL, V, ka) for metoprolol, nor does it include the underlying numeric data. |
| popPK | Qian_2024 | relevant | 9 | 2 | The study reports quantitative PK parameters (AUC, t1/2) for metoprolol in humans, but specific numeric values are not present in the provided text, only relative changes (2-3 times). |
| popPK | Ritchie_1998 | relevant | 8 | 2 | The study reports a compartmental model for metoprolol myocardial uptake, but specific numeric parameter values (clearance, volume, rate constants) are not explicitly listed in the provided text. |
| popPK | Stader_2019_PAGE | irrelevant | 2 | 1 | Metoprolol is one of eight drugs used as a secondary validation case in a PBPK modeling study focused on age-related changes, and specific quantitative PK parameters (CL, V) are not reported in the evidence, only an AUC ratio. |
| popPK | Suenderhauf_2018_PAGE | relevant | 5 | 0 | The study reports non-compartmental PK parameters and metabolic ratios for metoprolol used as a CYP2D6 probe drug, but the specific numeric values (CL, V, MRs) are not provided in the text, only statistical correlations. |
| PGx | Suenderhauf_2018_PAGE | not_relevant | 3 | 2 | The paper uses metoprolol only as a CYP2D6 phenotyping probe to characterize a tool; it does not report a pharmacogenomic effect (e.g., comparing genotypes) on metoprolol's PK or PD parameters. |
| popPK | VandeKreeke_2024_PAGE | irrelevant | 2 | 1 | Metoprolol is used only as a CYP2D6 probe drug in a PBPK modeling study to assess phenotyping sensitivity/specificity, not as the primary subject for extracting population PK parameters; no specific PK parameter values (CL, V, etc.) for metoprolol are provided. |
| popPK | Wojtyniak_2019_PAGE | irrelevant | 7 | 1 | The paper describes a PBPK model for metoprolol but is a conference abstract that reports only qualitative model validation metrics (AUC ratios) without providing specific quantitative pharmacokinetic parameter values (e.g., clearance, volume of distribution, or rate constants). |
| popPK | Yin_1997 | relevant | 9 | 2 | The study reports a two-compartment PK model for metoprolol stereoisomers in rats, but specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Yin_1997_2 | relevant | 9 | 2 | The study reports a two-compartment PK model for metoprolol enantiomers in dogs, but specific numeric values for clearance (CL), volume (V), and rate constants are not explicitly listed in the provided text, only qualitative descriptions and PD parameters. |
| popPK | Zhao_2016 | relevant | 8 | 0 | The study reports pharmacokinetic parameters for metoprolol in beagle dogs, but the specific numeric values are not present in the provided evidence text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmetoprolol%5D&amp;body=Drug%3A%20metoprolol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_metoprolol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 00:08 UTC</sub>
