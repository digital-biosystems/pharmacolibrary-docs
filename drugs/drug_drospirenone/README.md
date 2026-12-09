<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G03A&quot;,&quot;href&quot;:&quot;atc/G03A.md&quot;},{&quot;label&quot;:&quot;drospirenone&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Drospirenone_Reif2013_nlmixr2lib&quot;,&quot;label&quot;:&quot;Reif_2013_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_drospirenone/Drospirenone_Reif2013_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# drospirenone

- **generic name:** drospirenone
- **ATC codes:** `G03AA12`, `G03AA18`, `G03AC10`, `G03FA17`
- **DrugBank:** [DB01395](https://go.drugbank.com/drugs/DB01395) · **PubChem:** [CID 68873](https://pubchem.ncbi.nlm.nih.gov/compound/68873)
- **molar mass:** 366.4932 g/mol (C24H30O3) — DrugBank
- **groups:** approved, investigational

## About

Drospirenone is a progestogen medication used for contraception and hormone therapy in menopause. It is given by mouth in tablets or capsules, and it is well absorbed from the gut. It is widely used worldwide and is available as a generic medication.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q419646](https://www.wikidata.org/wiki/Q419646), [Wikipedia](https://en.wikipedia.org/wiki/Drospirenone?oldid=1363293250) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| drospirenone | parent | 366.493 | C24H30O3 | DrugBank | [68873](https://pubchem.ncbi.nlm.nih.gov/compound/68873) | Reif_2013 |

## Start here

> **Reif_2013_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> healthy young women using combined oral contraception, n = 1096. [Run it in the simulator](drugs/drug_drospirenone/Drospirenone_Reif2013_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_drospirenone/Drospirenone_Reif2013_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Reif_2013_nlmixr2lib](drugs/drug_drospirenone/Drospirenone_Reif2013_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 6 | Reif S et al., Characterisation of the pharmacokinetic…, The journal of family plann… (2013) | [10.1136/jfprhc-2012-100397](https://doi.org/10.1136/jfprhc-2012-100397) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Vd</sub> | [↳ reference](drugs/drug_drospirenone/Drospirenone_Reif2013_reference.md) | held back | 3-compartment, oral | 10 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Cagnacci_2026_Androgenic](drugs/drug_drospirenone/pd_Cagnacci_2026_Androgenic.md) | androgenic effects ← drospirenone · inhibition effect | — | Cagnacci A et al., Natural estrogens: the new reference in…, Expert opinion on pharmacot… (2026) | [10.1080/14656566.2026.2725109](https://doi.org/10.1080/14656566.2026.2725109) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Farris_2017_coagulation_cascade_factors](drugs/drug_drospirenone/pd_Farris_2017_coagulation_cascade_factors.md) | coagulation cascade factors ← drospirenone · model not identified | — | Farris M et al., Pharmacodynamics of combined estrogen-p…, Expert review of clinical p… (2017) | [10.1080/17512433.2017.1356718](https://doi.org/10.1080/17512433.2017.1356718) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Farris_2017_thromboembolic_events](drugs/drug_drospirenone/pd_Farris_2017_thromboembolic_events.md) | thromboembolic events ← drospirenone · model not identified | — | Farris M et al., Pharmacodynamics of combined estrogen-p…, Expert review of clinical p… (2017) | [10.1080/17512433.2017.1356718](https://doi.org/10.1080/17512433.2017.1356718) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=drospirenone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| — | prostate gland | `AR` target | DrugBank actor |

<sub>Actors without a tissue in the table: NR3C1 (binder), NR3C2 (target), PGR (target), PON1 (substrate), PTGS2 (inducer), PTGS2 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 05:23 | 0:00 | 2/0/0 | 0/3/0 | 0/0/0 | 1,270/77 | einfracz / qwen3.8-27b | 13 | 2/8 | 12/1 | 0 |

## Coverage

- **PubMed hits:** 96 matched, 65 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Balazki_2025_PAGE | irrelevant | 1 | 0 | This is a software/methodology paper describing a tool for DDI prediction; it does not report quantitative PK parameters for drospirenone. |
| popPK | Becker_2008_PAGE | irrelevant | 2 | 0 | The paper is a WB-PBPK simulation study validating against observed data, but it does not report specific numeric population pharmacokinetic parameter values (CL, V, etc.) for drospirenone in the text. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The study is a pharmacodynamic model-based meta-analysis of breakthrough bleeding side effects, not a pharmacokinetic study, and does not report quantitative PK parameters for drospirenone. |
| PGx | Chun_2025 | not_relevant | 0 | 0 | The paper establishes a general PK/PD framework for drospirenone involving drug-drug interactions (CYP3A4 induction) and BMI, but does not report pharmacogenomic effects based on gene variants or genotypes. |
| PGx | Cicali_2022 | not_relevant | 0 | 0 | The paper discusses CYP3A4-mediated drug-drug interactions involving inducers/inhibitors (rifampicin), not pharmacogenomic effects (genetic variants). |
| popPK | Dogra_2024 | irrelevant | 0 | 0 | no_text gate: extracted text is mostly non-alphabetic (garbled or binary) |
| PGx | Helmer_2022 | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (ziritaxestat) rather than a gene variant or genotype effect. |
| popPK | Jensen_2023 | irrelevant | 1 | 0 | This is an analytical method validation paper for measuring drug concentrations to check protocol compliance, not a pharmacokinetic study reporting disposition parameters for drospirenone. |
| PGx | Liang_2025 | not_relevant | 0 | 0 | The study investigates the effects of combined oral contraceptives on PON1 enzyme activity and lipid metabolism, not the PK/PD of the drug drospirenone. |
| popPK | Marqueño_2019 | irrelevant | 0 | 0 | The paper is an in vitro toxicology/lipidomics study on fish cells, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| popPK | Massaux_2025_PAGE | irrelevant | 4 | 0 | The paper is a simulation study comparing PBPK software platforms for DDI assessment, and the specific quantitative PK parameters or simulated values for drospirenone are not explicitly listed in the provided text, only general differences and an example for levonorgestrel are shown. |
| PGx | Piscitelli_2012 | not_relevant | 0 | 0 | The paper evaluates drug-drug interactions of GSK2248761 and does not investigate any pharmacogenomic effects on drospirenone. |
| PGx | Richter_2020 | not_relevant | 0 | 0 | The paper studies drug-drug interactions (drospirenone and ethinyl estradiol) and formulation differences, but does not report pharmacogenomic effects or gene variants. |
| popPK | Sutter_2014 | relevant | 10 | 3 | The study describes a population PK model for drospirenone (linear open two-compartment model) in humans, but the specific numeric parameter values (CL, V, Q, ka) are not present in the provided evidence text. |
| PGx | Venter_2021 | not_relevant | 0 | 0 | The paper investigates the effect of drospirenone/EE use on general health status and biotransformation enzyme activity, but does not report a pharmacogenomic effect on a PK or PD parameter of drospirenone. |
| PGx | Wiesinger_2015 | not_relevant | 0 | 0 | The study reports a drug-drug interaction (ketoconazole) affecting drospirenone PK, not a pharmacogenomic effect based on genetic variants. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdrospirenone%5D&amp;body=Drug%3A%20drospirenone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_drospirenone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 08:48 UTC</sub>
