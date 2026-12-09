<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N03A&quot;,&quot;href&quot;:&quot;atc/N03A.md&quot;},{&quot;label&quot;:&quot;oxcarbazepine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Oxcarbazepine_Jang2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Jang_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_oxcarbazepine/Oxcarbazepine_Jang2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Oxcarbazepine_Milosheska2019_reference&quot;,&quot;label&quot;:&quot;Milosheska_2019_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_oxcarbazepine/Oxcarbazepine_Milosheska2019_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Oxcarbazepine_Rodrigues2016_reference&quot;,&quot;label&quot;:&quot;Rodrigues_2016_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_oxcarbazepine/Oxcarbazepine_Rodrigues2016_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

# oxcarbazepine

- **generic name:** oxcarbazepine
- **ATC codes:** `N03AF02`
- **DrugBank:** [DB00776](https://go.drugbank.com/drugs/DB00776) · **PubChem:** [CID 34312](https://pubchem.ncbi.nlm.nih.gov/compound/34312)
- **molar mass:** 252.268 g/mol (C15H12N2O2) — DrugBank
- **groups:** approved, investigational

## About

Oxcarbazepine is an anticonvulsant medication used to treat epilepsy, mood disorders, and trigeminal neuralgia. It is given by mouth in tablet or suspension forms and is well absorbed from the gut. The drug is widely available as a generic medication and is used in various settings.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q176301](https://www.wikidata.org/wiki/Q176301), [Wikipedia](https://en.wikipedia.org/wiki/Oxcarbazepine?oldid=1356507495) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| oxcarbazepine | parent | 252.268 | C15H12N2O2 | DrugBank | [34312](https://pubchem.ncbi.nlm.nih.gov/compound/34312) | Jang_2021, Majid_2016, Milosheska_2019_PAGE, Rodrigues_2016_PAGE, Rodrigues_2017, Sinha_2026, Wu_2024 |
| 10-monohydroxy derivative | metabolite | — (mass units only) | — | — | — | — |
| 10-monohydroxycarbamazepine | metabolite | — (mass units only) | — | — | — | — |
| MHD | metabolite | 254.289 | C15H14N2O2 | PubChem | [114709](https://pubchem.ncbi.nlm.nih.gov/compound/114709) | Wu_2024 |

## Start here

> **Jang_2021_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Adults with epilepsy on chronic oxcarbazepine therapy (Study 1, Epilepsy Registry Cohort; 65.3% on at least one concomitant antiseizure medication, most often levetiracetam or topiramate; 5.1% on an enzyme-inducing antiseizure medication; 63.8% seizure-free), pooled with a single-dose oral-loading s, n = 487. [Run it in the simulator](drugs/drug_oxcarbazepine/Oxcarbazepine_Jang2021_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_oxcarbazepine/Oxcarbazepine_Jang2021_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Jang_2021_nlmixr2lib](drugs/drug_oxcarbazepine/Oxcarbazepine_Jang2021_nlmixr2lib.md) | ▶ model + simulator | 1-compartment, oral | 3 | Jang (2021) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [Majid_2016_nlmixr2lib](drugs/drug_oxcarbazepine/Oxcarbazepine_Majid2016_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Majid (2016) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_mhd</sub> | [Rodrigues_2017_nlmixr2lib](drugs/drug_oxcarbazepine/Oxcarbazepine_Rodrigues2017_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Rodrigues (2017) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_mhd</sub> | [Sinha_2026_nlmixr2lib](drugs/drug_oxcarbazepine/Oxcarbazepine_Sinha2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Sinha J et al., Population Pharmacokinetic Modeling of…, Clinical pharmacokinetics (2026) | [10.1007/s40262-025-01579-0](https://doi.org/10.1007/s40262-025-01579-0) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ bsv_estimates_cv](drugs/drug_oxcarbazepine/Oxcarbazepine_Sinha2026_bsv_estimates_cv.md) | — | general linear (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ population_estimates](drugs/drug_oxcarbazepine/Oxcarbazepine_Sinha2026_population_estimates.md) | — | general linear (no model) | 6 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Chen_2021_reference](drugs/drug_oxcarbazepine/Oxcarbazepine_Chen2021_reference.md) | — | parent + metabolite (no model) | 0 | Chen YT et al., Population pharmacokinetics of oxcarbaz…, Expert review of clinical p… (2021) | [10.1080/17512433.2021.1917377](https://doi.org/10.1080/17512433.2021.1917377) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Faison_2020_n](drugs/drug_oxcarbazepine/Oxcarbazepine_Faison2020_n.md) | — | parent + metabolite (no model) | 0 | Faison S et al., Predicted Efficacy of Once-Daily Extend…, Clinical pharmacology : adv… (2020) | [10.2147/CPAA.S256972](https://doi.org/10.2147/CPAA.S256972) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ pop](drugs/drug_oxcarbazepine/Oxcarbazepine_Faison2020_pop.md) | — | parent + metabolite (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ population](drugs/drug_oxcarbazepine/Oxcarbazepine_Faison2020_population.md) | — | parent + metabolite (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Li_2023_reference](drugs/drug_oxcarbazepine/Oxcarbazepine_Li2023_reference.md) | — | 1-compartment (no model) | 0 | Li X et al., Population pharmacokinetics of oxcarbaz…, European journal of pediatr… (2023) | [10.1007/s00431-023-05092-z](https://doi.org/10.1007/s00431-023-05092-z) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="yes"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: T3_output_variable</sub><br><sub>blocking: T3_topology_template</sub> | [Milosheska_2019_PAGE_reference](drugs/drug_oxcarbazepine/Oxcarbazepine_Milosheska2019_reference.md) | ▶ model + simulator | 2-compartment, oral | 7 | Daniela Milosheska et al., Oxcarbazepine and its active metabolite…, PAGE (2019) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="yes"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: T3_output_variable</sub><br><sub>blocking: T3_topology_template</sub> | [Rodrigues_2016_PAGE_reference](drugs/drug_oxcarbazepine/Oxcarbazepine_Rodrigues2016_reference.md) | ▶ model + simulator | 2-compartment, oral | 5 | Christelle Rodrigues et al., Population pharmacokinetics of oxcarbaz…, PAGE (2016) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C2 negative clearance/volume in a covariate scenario or base (implausible — bas…</sub> | [Wu_2024_reference](drugs/drug_oxcarbazepine/Oxcarbazepine_Wu2024_reference.md) | — | 1-compartment (no model) | 5 | Wu W et al., Population pharmacokinetics of oxcarbaz…, Basic & clinical pharmacolo… (2024) | [10.1111/bcpt.14000](https://doi.org/10.1111/bcpt.14000) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Wamil_1994_percentage_of_neurons_capable_of_sustained_action_potential_firing](drugs/drug_oxcarbazepine/pd_Wamil_1994_percentage_of_neurons_capable_of_sustained_action.md) | percentage of neurons capable of sustained action potential firing ← oxcarbazepine · direct sigmoid Emax (Hill) effect | — | Wamil AW et al., Effects of oxcarbazepine and 10-hydroxy…, European journal of pharmac… (1994) | [10.1016/0014-2999(94)90787-0](https://doi.org/10.1016/0014-2999(94)90787-0) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Faison_2020_PCH](drugs/drug_oxcarbazepine/pd_Faison_2020_PCH.md) | percent change from baseline 28-day seizure frequency ← monohydroxy derivative · direct log-linear effect | model (no simulator) | Faison S et al., Predicted Efficacy of Once-Daily Extend…, Clinical pharmacology : adv… (2020) | [10.2147/CPAA.S256972](https://doi.org/10.2147/CPAA.S256972) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Faison_2020_PCH_2](drugs/drug_oxcarbazepine/pd_Faison_2020_PCH_2.md) | percent change from baseline 28-day seizure frequency ← monohydroxy derivative · direct log-linear effect | model (no simulator) | Faison S et al., Predicted Efficacy of Once-Daily Extend…, Clinical pharmacology : adv… (2020) | [10.2147/CPAA.S256972](https://doi.org/10.2147/CPAA.S256972) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Faison_2020_PCH_3](drugs/drug_oxcarbazepine/pd_Faison_2020_PCH_3.md) | percent change from baseline 28-day seizure frequency ← monohydroxy derivative · direct log-linear effect | model (no simulator) | Faison S et al., Predicted Efficacy of Once-Daily Extend…, Clinical pharmacology : adv… (2020) | [10.2147/CPAA.S256972](https://doi.org/10.2147/CPAA.S256972) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Faison_2020_PCH_4](drugs/drug_oxcarbazepine/pd_Faison_2020_PCH_4.md) | percent change from baseline 28-day seizure frequency ← monohydroxy derivative · direct log-linear effect | model (no simulator) | Faison S et al., Predicted Efficacy of Once-Daily Extend…, Clinical pharmacology : adv… (2020) | [10.2147/CPAA.S256972](https://doi.org/10.2147/CPAA.S256972) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=oxcarbazepine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate | DrugBank actor |
| distribution | blood | `ALB` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate | DrugBank actor |
| metabolism | kidney | `CYP3A5` inducer/inhibitor | DrugBank actor |
| metabolism | liver | `CYP2C19` inhibitor, `CYP3A4` inducer/inhibitor, `CYP3A5` inducer/inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inducer/inhibitor, `CYP3A5` inducer/inhibitor | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: AKR1C1 (substrate), AKR1C2 (substrate), AKR1C3 (substrate), AKR1C4 (substrate), CBR1 (substrate), CBR3 (substrate), SCN11A (blocker), SCN1A (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 03:44 | 0:03 | 4/10/0 | 5/0/0 | 0/0/0 | 3,897/443 | einfracz / qwen3.8-27b | 12 | 10/2 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 58 matched, 16 returned
- **screened:** 14  ·  **relevant:** 5
- **records:** 14  ·  extracted 1  ·  needs review 3  ·  rejected 10  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `DiIorio_2010_PAGE.pdf` | V.L. Di Iorio et al., Impact of Seizures and Efflux Mechanism…, PAGE (2010) | popPK | 6 |  |  | The paper describes a PKPD model for MHD (the active metabolite of oxcarbazepine), which is considered relevant, but no quantitative parameter values are provided in the evidence. |

<sub>queue written 2026-12-08 03:44 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Banach_2015 | irrelevant | 1 | 0 | The paper is a review of eslicarbazepine, with oxcarbazepine mentioned only as a comparator, and no quantitative PK parameters for oxcarbazepine are provided. |
| popPK | Chen_2021_2 | irrelevant | 4 | 0 | The paper is a systematic review of population PK models, but no specific quantitative parameter values (CL, V, ka, etc.) are present in the provided evidence text. |
| popPK | Citraro_2016 | irrelevant | 0 | 0 | The study reports pharmacodynamic interactions and qualitative changes in plasma/brain levels of antiepileptic drugs (including oxcarbazepine) but does not provide quantitative population-pharmacokinetic parameters (CL, V, etc.). |
| popPK | DiIorio_2010_PAGE | relevant | 6 | 0 | The paper describes a PKPD model for MHD (the active metabolite of oxcarbazepine), which is considered relevant, but no quantitative parameter values are provided in the evidence. |
| popPK | Faison_2020 | relevant | 7 | 1 | The paper reports a population PK model for oxcarbazepine metabolite MHD (relevant as PK of oxcarbazepine) but the specific numeric parameter estimates (CL, V, Q, etc.) are explicitly stated to be in the Supplemental Material, which is not provided. |
| popPK | Li_2024 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of perampanel, with oxcarbazepine serving only as a covariate affecting perampanel's clearance. |
| popPK | Nedelman_2007 | relevant | 8 | 1 | The paper describes a population PK/PD study of oxcarbazepine that likely includes quantitative parameters, but the specific numeric values are not present in the provided evidence. |
| popPK | Takenaka_2018 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of perampanel, with oxcarbazepine serving only as a co-administered drug that influences perampanel exposure. |
| popPK | Vashi_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cenobamate, and oxcarbazepine is only mentioned as a comparator co-administered drug without reporting its PK parameters. |
| popPK | Wamil_1994 | irrelevant | 1 | 0 | This is a pharmacodynamic/mechanistic study reporting efficacy (ED50) and in vitro electrophysiology, not quantitative pharmacokinetic disposition parameters (CL, V, ka). |
| popPK | Wei_2023 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of topiramate, using oxcarbazepine only as a covariate in the model. |
| popPK | Wu_2025 | relevant | 8 | 2 | The paper reports on the external validation of population PK models for oxcarbazepine's active metabolite (MHD) in humans, but the specific numeric parameter estimates are not provided in the evidence; only qualitative assessment metrics and the number of data points are listed. |
| popPK | Yang_2023 | relevant | 9 | 0 | The study develops a population PK model for oxcarbazepine's active metabolite (MHD) in humans, which is considered relevant, but no specific numeric parameter values (CL, V, etc.) are provided in the evidence text. |
| popPK | Yoon_2016_PAGE | relevant | 10 | 3 | Study develops a population PK model for oxcarbazepine in humans, but specific central PK parameter values (CL, V, ka) are not listed in the evidence, only covariate effects and trough concentrations. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | The study models the pharmacokinetics of perampanel, using oxcarbazepine only as a covariate for drug-drug interaction, not as the subject drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boxcarbazepine%5D&amp;body=Drug%3A%20oxcarbazepine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_oxcarbazepine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 19:26 UTC</sub>
