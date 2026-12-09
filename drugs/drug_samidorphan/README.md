<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;Samidorphan&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Samidorphan_Sun2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Sun_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Sun_2020_QTcF&quot;,&quot;label&quot;:&quot;Sun_2020 \u00b7 QTcF&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_samidorphan/pd_Sun_2020_QTcF.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Samidorphan

- **generic name:** Samidorphan
- **ATC codes:** `N05AH53`
- **DrugBank:** [DB12543](https://go.drugbank.com/drugs/DB12543) · **PubChem:** [CID 11667832](https://pubchem.ncbi.nlm.nih.gov/compound/11667832)
- **molar mass:** 370.449 g/mol (C21H26N2O4) — DrugBank
- **groups:** approved, investigational

## About

Samidorphan is an opioid antagonist primarily used in combination with olanzapine to treat schizophrenia and bipolar disorder. It is administered orally, typically as a film-coated tablet. Development of the drug as a standalone medication has ceased, while its fixed-dose combination remains approved.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q7409428](https://www.wikidata.org/wiki/Q7409428), [Wikipedia](https://en.wikipedia.org/wiki/Samidorphan?oldid=1385202210) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| samidorphan | parent | 370.449 | C21H26N2O4 | DrugBank | [11667832](https://pubchem.ncbi.nlm.nih.gov/compound/11667832) | Sun_2021 |

## Start here

> **Sun_2021_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Healthy adults (57%) and adults with schizophrenia (43%), n = 521. [Run it in the simulator](drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Sun_2021_nlmixr2lib](drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 6 | Sun L et al., Population Pharmacokinetics of Olanzapi…, Journal of clinical pharmac… (2021) | [10.1002/jcph.1911](https://doi.org/10.1002/jcph.1911) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ reference](drugs/drug_samidorphan/Samidorphan_Sun2021_reference.md) | — | 2-compartment (no model) | 6 (+13 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [McDougall_2018_ACoP_2_reference](drugs/drug_samidorphan/Samidorphan_McDougall2018_reference.md) | — | 1-compartment (no model) | 0 | David McDougall et al., A Population Pharmacokinetic Model of S… (2018) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Tan_2022_DOR_occupancy](drugs/drug_samidorphan/pd_Tan_2022_DOR_occupancy.md) | DOR receptor occupancy ← samidorphan · direct sigmoid Emax (Hill) effect | — | Tan LA et al., In vivo Characterization of the Opioid…, Neuropsychiatric disease an… (2022) | [10.2147/NDT.S373195](https://doi.org/10.2147/NDT.S373195) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Tan_2022_KOR_occupancy](drugs/drug_samidorphan/pd_Tan_2022_KOR_occupancy.md) | KOR receptor occupancy ← samidorphan · direct sigmoid Emax (Hill) effect | — | Tan LA et al., In vivo Characterization of the Opioid…, Neuropsychiatric disease an… (2022) | [10.2147/NDT.S373195](https://doi.org/10.2147/NDT.S373195) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Tan_2022_MOR_occupancy](drugs/drug_samidorphan/pd_Tan_2022_MOR_occupancy.md) | MOR receptor occupancy ← samidorphan · direct sigmoid Emax (Hill) effect | — | Tan LA et al., In vivo Characterization of the Opioid…, Neuropsychiatric disease an… (2022) | [10.2147/NDT.S373195](https://doi.org/10.2147/NDT.S373195) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Sun_2020_QTcF](drugs/drug_samidorphan/pd_Sun_2020_QTcF.md) | QTcF ← samidorphan · direct linear effect | ▶ model + simulator | Sun L et al., Combination of olanzapine and samidorph…, Progress in neuro-psychopha… (2020) | [10.1016/j.pnpbp.2020.109881](https://doi.org/10.1016/j.pnpbp.2020.109881) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=samidorphan).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | kidney | `CYP3A5` substrate | DrugBank actor |
| metabolism | liver | `CYP2C19` substrate, `CYP2C8` substrate, `CYP3A4` substrate, `CYP3A5` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate, `CYP3A5` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: OPRD1 (partial agonist), OPRK1 (partial agonist), OPRM1 (inhibitor), OPRM1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 06:22 | 0:00 | 1/2/0 | 4/0/0 | 0/0/0 | 1,263/82 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 1  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sun_2018_ACoP_2.pdf` | Lei Sun et al., Physiologically-Based Pharmacokinetic M… (2018) | popPK | 6 |  |  | This is a PBPK modeling study of samidorphan in humans that reports relative exposure ratios (Cmax/AUC fold-changes) and dose ranges, but lacks explicit standalone clearance (CL), volume (V), or rate constants (ka). |

<sub>queue written 2026-12-08 06:22 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Pathak_2019 | irrelevant | 0 | 0 | The study focuses on the abuse potential of samidorphan using subjective behavioral endpoints (Drug Liking scores) and does not report any quantitative pharmacokinetic parameters. |
| PGx | Pathak_2019 | not_relevant | 0 | 0 | The study evaluates the abuse potential of samidorphan in healthy volunteers but does not involve pharmacogenomic analysis or genetic variants affecting PK/PD parameters. |
| popPK | Pathak_2019_2 | irrelevant | 0 | 0 | The study focuses on the abuse potential and psychopharmacological effects of samidorphan, not on its pharmacokinetic disposition parameters (clearance, volume, etc.). |
| PGx | Pathak_2019_2 | not_relevant | 0 | 0 | The paper reports abuse potential and PD effects of a drug combination in a general population but does not investigate any pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Sun_2017_ACoP | irrelevant | 2 | 0 | The study is a PBPK modeling exercise for drug-drug interactions of the ALKS 3831 combination, and no numeric PK parameter values (CL, V, ka, etc.) for samidorphan are reported in the provided text. |
| PGx | Sun_2017_ACoP | not_relevant | 0 | 1 | The paper focuses on drug-drug interactions involving CYP enzymes and smoking status, but does not report on specific gene variants (polymorphisms) affecting the pharmacokinetics of samidorphan. |
| popPK | Sun_2018_ACoP_2 | relevant | 6 | 4 | This is a PBPK modeling study of samidorphan in humans that reports relative exposure ratios (Cmax/AUC fold-changes) and dose ranges, but lacks explicit standalone clearance (CL), volume (V), or rate constants (ka). |
| popPK | Sun_2019 | relevant | 8 | 3 | The study reports significant changes in samidorphan PK metrics (Cmax, AUC) due to drug interaction, but does not provide explicit absolute quantitative disposition parameters like clearance (CL), volume (V), or half-life (t1/2) in the text. |
| PGx | Sun_2019 | not_relevant | 0 | 0 | This is a drug-drug interaction study using rifampin as a CYP3A4 inducer, not a pharmacogenomic study examining the effect of genetic variants on samidorphan's PK. |
| popPK | Sun_2020 | irrelevant | 1 | 1 | The study is a thorough QT assessment that does not report quantitative pharmacokinetic disposition parameters (clearance, volume, half-life) or a PK model for samidorphan. |
| PGx | Sun_2020 | not_relevant | 0 | 0 | The paper reports a QT/QTc safety study for the combination drug OLZ/SAM but contains no data or analysis regarding pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Sun_2020_2 | irrelevant | 2 | 1 | This is a DDI study of lithium/valproate with OLZ/SAM; samidorphan is only co-administered, and no samidorphan PK parameters (CL, V, t½) are reported—only trough concentrations in a figure. |
| popPK | Tan_2022 | irrelevant | 2 | 2 | This is a rat receptor-occupancy study; the only PK values (bioavailability 69%, half-life 7–9 h) are cited from prior human studies, not original disposition parameters, and no CL/V/ka values are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsamidorphan%5D&amp;body=Drug%3A%20samidorphan%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_samidorphan%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 06:22 UTC</sub>
