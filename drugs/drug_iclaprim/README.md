<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01E&quot;,&quot;href&quot;:&quot;atc/J01E.md&quot;},{&quot;label&quot;:&quot;iclaprim&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Iclaprim_Lodise2018_nlmixr2lib&quot;,&quot;label&quot;:&quot;Lodise_2018_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_iclaprim/Iclaprim_Lodise2018_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# iclaprim

- **generic name:** iclaprim
- **ATC codes:** `J01EA03`
- **DrugBank:** [DB06358](https://go.drugbank.com/drugs/DB06358) · **PubChem:** none
- **molar mass:** 354.41 g/mol (C19H22N4O3) — DrugBank
- **groups:** investigational

## About

Iclaprim is an investigational trimethoprim derivative antibiotic designed to treat infections caused by Gram-positive organisms. The medication is administered intravenously. It remains an investigational drug candidate.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q907480](https://www.wikidata.org/wiki/Q907480), [Wikipedia](https://en.wikipedia.org/wiki/Iclaprim?oldid=1335570756) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| iclaprim | parent | 354.41 | C19H22N4O3 | DrugBank | — | Lodise_2018 |

## Start here

> **Lodise_2018_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Adult patients with complicated skin and skin-structure infections (cSSSI). Patients with BMI &gt; 40 and estimated creatinine clearance &lt; 30 mL/min were excluded from the ASSIST studies. cSSSI severity (severe vs not severe) was retained as a covariate on inter-compartmental clearance Q in the final m, n = 470. [Run it in the simulator](drugs/drug_iclaprim/Iclaprim_Lodise2018_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_iclaprim/Iclaprim_Lodise2018_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Lodise_2018_nlmixr2lib](drugs/drug_iclaprim/Iclaprim_Lodise2018_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, IV | 4 | Lodise TP et al., Pharmacokinetic and Pharmacodynamic Ana…, Antimicrobial agents and ch… (2018) | [10.1128/AAC.01184-17](https://doi.org/10.1128/AAC.01184-17) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=iclaprim).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: DHFR (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 10:36 | 1:48 | 1/0/0 | 0/0/0 | 0/0/0 | 15,864/419 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 13 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Huang_2019.pdf` | Huang DB, A pharmacokinetic and pharmacodynamic e…, Journal of medical microbio… (2019) | pd | 5 | [10.1099/jmm.0.000878](https://doi.org/10.1099/jmm.0.000878) | [30451652](https://www.ncbi.nlm.nih.gov/pubmed/30451652) | metadata signals extractable PD data (PK/PD) |
| `Lodise_2018.pdf` | Lodise TP et al., Pharmacokinetic and Pharmacodynamic Ana…, Antimicrobial agents and ch… (2018) | pd | 5 | [10.1128/AAC.01184-17](https://doi.org/10.1128/AAC.01184-17) | [29133566](https://www.ncbi.nlm.nih.gov/pubmed/29133566) | metadata signals extractable PD data (PK/PD) |
| `Aliouat_2018.pdf` | Aliouat EM et al., In vitro and in vivo activity of iclapr…, European journal of clinica… (2018) | pd | 4 | [10.1007/s10096-018-3184-z](https://doi.org/10.1007/s10096-018-3184-z) | [29330709](https://www.ncbi.nlm.nih.gov/pubmed/29330709) | metadata signals extractable PD data (Emax) |

<sub>queue written 2026-10-07 10:36 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aliouat_2018 | irrelevant | 0 | 0 | The study reports anti-Pneumocystis efficacy and in vitro/in vivo pharmacodynamics (EC50, inhibition rates), but does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Lodise_2018 | irrelevant | 0 | 0 | no_text gate: only 186 chars of text extracted (&lt; 400) |
| popPK | Lodise_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of ceftazidime, avibactam, and aztreonam, not iclaprim. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Biclaprim%5D&amp;body=Drug%3A%20iclaprim%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_iclaprim%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 10:36 UTC</sub>
