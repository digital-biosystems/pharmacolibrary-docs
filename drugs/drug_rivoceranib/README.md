<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;rivoceranib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Rivoceranib_Zuo2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Zuo_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_rivoceranib/Rivoceranib_Zuo2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# rivoceranib

- **generic name:** rivoceranib
- **ATC codes:** `L01EK05`
- **DrugBank:** [DB14765](https://go.drugbank.com/drugs/DB14765) · **PubChem:** none
- **molar mass:** 397.482 g/mol (C24H23N5O) — DrugBank
- **groups:** investigational

## About

Rivoceranib is a tyrosine kinase inhibitor under study for several cancers, including metastatic gastric carcinoma and breast cancer. It is taken by mouth. The drug is currently an investigational agent undergoing clinical trials.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27262801](https://www.wikidata.org/wiki/Q27262801), [Wikipedia](https://en.wikipedia.org/wiki/Apatinib?oldid=1366293074) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| rivoceranib | parent | 397.482 | C24H23N5O | DrugBank | — | Yu_2017, Zuo_2024 |
| apatinib (rivoceranib) | metabolite | 493.582 | C25H27N5O4S | PubChem | [45139106](https://pubchem.ncbi.nlm.nih.gov/compound/45139106) | Zuo_2024 |

## Start here

> **Zuo_2024_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Adult inpatients with solid tumours receiving oral apatinib as part of routine care; hepatic function spans normal to markedly abnormal (AST 10.5-187 U/L, ALT 5.1-124.3 U/L) and renal function spans normal to severely impaired (eGFR 14.08-144.48 mL/min/1.73 m^2, serum creatinine 35-207 umol/L)., n = 91. [Run it in the simulator](drugs/drug_rivoceranib/Rivoceranib_Zuo2024_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_rivoceranib/Rivoceranib_Zuo2024_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Zuo_2024_nlmixr2lib](drugs/drug_rivoceranib/Rivoceranib_Zuo2024_nlmixr2lib.md) | ▶ model + simulator | 1-compartment, oral | 3 | Zuo L et al., Establishment and validation of a popul…, BMC cancer (2024) | [10.1186/s12885-024-13118-4](https://doi.org/10.1186/s12885-024-13118-4) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [↳ reference](drugs/drug_rivoceranib/Rivoceranib_Zuo2024_reference.md) | — | 1-compartment (no model) | 1 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q321 — no SI value to build from</sub> | [Yu_2017_reference](drugs/drug_rivoceranib/Rivoceranib_Yu2017_reference.md) | — | 1-compartment (no model) | 3 | Yu M et al., Population Pharmacokinetic and Covariat…, Clinical pharmacokinetics (2017) | [10.1007/s40262-016-0427-y](https://doi.org/10.1007/s40262-016-0427-y) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=rivoceranib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: KDR (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 05:37 | 0:03 | 3/0/0 | 0/0/0 | 0/0/0 | 3,874/136 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 3  ·  extracted 1  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Liu_2022 | irrelevant | 1 | 0 | The model reports nifedipine parameters; apatinib is the interacting co-drug, and its input data are only referenced in a table not provided. |
| popPK | Qiu_2017 | irrelevant | 0 | 0 | The paper focuses on P-glycoprotein reversal agents and does not mention rivoceranib or provide any pharmacokinetic data for it. |
| PGx | Qiu_2017 | not_relevant | 0 | 0 | The paper focuses on P-glycoprotein reversal agents and does not mention rivoceranib or pharmacogenomic effects on its PK/PD. |
| popPK | Sachar_2021 | relevant | 5 | 0 | The study describes a population PK analysis of rivoceranib in humans and mentions that apparent clearance, volume of distribution, and rate constants were analyzed, but no specific numeric values for these parameters are provided in the extracted evidence text. |
| PGx | Sachar_2021 | not_relevant | 2 | 5 | The study examines ethnic differences in PK but explicitly reports the absence of significant differences in key PK parameters and does not report a pharmacogenomic effect of CYP2C19/3A4 genotypes on PK. |
| popPK | Xu_2022 | irrelevant | 0 | 0 | The paper focuses on camrelizumab (a PD-1 inhibitor) and apatinib for hepatocellular carcinoma, not rivoceranib. |
| PGx | Xu_2022 | not_relevant | 0 | 0 | The paper discusses camrelizumab, not rivoceranib, and contains no pharmacogenomic data. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for apatinib, not rivoceranib. |
| PGx | Yang_2023 | not_relevant | 0 | 0 | The paper investigates the pharmacogenetics of apatinib, not rivoceranib. |
| popPK | Yu_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of apatinib, not rivoceranib. |
| PGx | Yu_2017 | not_relevant | 0 | 0 | The paper analyzes the pharmacokinetics of apatinib, not rivoceranib, and does not report pharmacogenomic effects. |
| popPK | Zuo_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for apatinib, not rivoceranib. |
| PGx | Zuo_2024 | not_relevant | 0 | 0 | The paper reports the pharmacokinetics of apatinib, not rivoceranib, and does not analyze genetic variants. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brivoceranib%5D&amp;body=Drug%3A%20rivoceranib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rivoceranib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 05:37 UTC</sub>
