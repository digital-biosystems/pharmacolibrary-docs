<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J06B&quot;,&quot;href&quot;:&quot;atc/J06B.md&quot;},{&quot;label&quot;:&quot;hepatitis B immunoglobulin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;HepatitisBImmunoglobulin_Han2017_reference&quot;,&quot;label&quot;:&quot;Han_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_hepatitis_b_immunoglobulin/HepatitisBImmunoglobulin_Han2017_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# hepatitis B immunoglobulin

- **generic name:** hepatitis B immunoglobulin
- **ATC codes:** `J06BB04`
- **DrugBank:** [DB05276](https://go.drugbank.com/drugs/DB05276) · **PubChem:** none
- **groups:** approved, investigational

## About

Hepatitis B immunoglobulin is a specific immunoglobulin used to prevent hepatitis B infection and treat acute exposure. It is administered via intramuscular or intravenous injection. The drug is approved and also has investigational status.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q5731700](https://www.wikidata.org/wiki/Q5731700), [Wikipedia](https://en.wikipedia.org/wiki/Hepatitis_B_immune_globulin?oldid=1370038377) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Start here

> **Han_2017_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> adult liver transplant recipients. [Run it in the simulator](drugs/drug_hepatitis_b_immunoglobulin/HepatitisBImmunoglobulin_Han2017_reference.md?tab=Simulation) · [record](drugs/drug_hepatitis_b_immunoglobulin/HepatitisBImmunoglobulin_Han2017_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: T1_t_half_terminal</sub> | [Han_2017_reference](drugs/drug_hepatitis_b_immunoglobulin/HepatitisBImmunoglobulin_Han2017_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Han S et al., A 6-month mixed-effect pharmacokinetic…, Drug design, development an… (2017) | [10.2147/DDDT.S134711](https://doi.org/10.2147/DDDT.S134711) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Wahl_1983_reference](drugs/drug_hepatitis_b_immunoglobulin/HepatitisBImmunoglobulin_Wahl1983_reference.md) | — | 1-compartment (no model) | 0 | Wahl M et al., Recovery and turnover rate of hepatitis…, Developments in biological… (1983) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 21:05 | 0:01 | 1/1/0 | 0/0/0 | 0/0/0 | 3,833/97 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 4 matched, 4 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Filmann_2015_PAGE.pdf` | N Filmann et al., Modeling the PK/PD of hepatitis B immun…, PAGE (2015) | popPK | 9 |  |  | The paper describes a PK/PD model for hepatitis B immunoglobulin in humans, but specific numeric parameter values are not present in the provided abstract or evidence. |

<sub>queue written 2026-12-07 21:05 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Anley_2023 | irrelevant | 0 | 0 | This is an epidemiological compartmental model of HBV vertical transmission; HBIG is only an intervention with assumed efficacy, no PK parameters (CL, V, half-life) for hepatitis_b_immunoglobulin are reported. |
| popPK | Bierhoff_2019 | irrelevant | 0 | 0 | This is a systematic review of tenofovir pharmacokinetics; hepatitis B immunoglobulin is only mentioned as a co-intervention, with no HBIG PK parameters reported. |
| popPK | Filmann_2015_PAGE | relevant | 9 | 0 | The paper describes a PK/PD model for hepatitis B immunoglobulin in humans, but specific numeric parameter values are not present in the provided abstract or evidence. |
| PGx | Wahl_1983 | not_relevant | 0 | 0 | The paper reports standard pharmacokinetic parameters (recovery rate, half-life) in healthy volunteers but contains no data on gene variants, genotypes, or pharmacogenomic effects. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhepatitis_b_immunoglobulin%5D&amp;body=Drug%3A%20hepatitis_b_immunoglobulin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_hepatitis_b_immunoglobulin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 00:05 UTC</sub>
