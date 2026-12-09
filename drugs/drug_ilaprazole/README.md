<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A02B&quot;,&quot;href&quot;:&quot;atc/A02B.md&quot;},{&quot;label&quot;:&quot;ilaprazole&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ilaprazole_Yu2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Yu_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ilaprazole/Ilaprazole_Yu2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# ilaprazole

- **generic name:** ilaprazole
- **ATC codes:** `A02BC11`
- **DrugBank:** [DB11964](https://go.drugbank.com/drugs/DB11964) · **PubChem:** [CID 214351](https://pubchem.ncbi.nlm.nih.gov/compound/214351)
- **molar mass:** 366.44 g/mol (C19H18N4O2S) — DrugBank
- **groups:** investigational

## About

Ilaprazole is a proton pump inhibitor prescribed for conditions like peptic ulcer disease and gastroesophageal reflux disease. It is administered orally as a delayed-release tablet. While it is still under clinical trials for broader approval, it is available in Korea, China, and Mexico.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q15051261](https://www.wikidata.org/wiki/Q15051261), [Wikipedia](https://en.wikipedia.org/wiki/Ilaprazole?oldid=1378030613) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ilaprazole | parent | 366.44 | C19H18N4O2S | DrugBank | [214351](https://pubchem.ncbi.nlm.nih.gov/compound/214351) | Jia_2021, Yu_2023 |

## Start here

> **Yu_2023_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> 48 healthy subjects (four phase I studies: CTR20132848 single-dose 4x4 crossover, CTR20140147 multiple-dose, CTR20150686 high-dose, CTR20150685 loading-dose) and 10 patients with duodenal ulcer (phase IIa CTR20132846; ulcer diameter &lt;= 15 mm, no combined ulcer bleeding, no history of smoking or drin, n = 58. [Run it in the simulator](drugs/drug_ilaprazole/Ilaprazole_Yu2023_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_ilaprazole/Ilaprazole_Yu2023_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Yu_2023_nlmixr2lib](drugs/drug_ilaprazole/Ilaprazole_Yu2023_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, IV | 4 | Yu M et al., Population pharmacokinetic modeling of…, Frontiers in pharmacology (2023) | [10.3389/fphar.2023.1306222](https://doi.org/10.3389/fphar.2023.1306222) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ reference](drugs/drug_ilaprazole/Ilaprazole_Yu2023_reference.md) | — | 2-compartment (no model) | 3 (+2 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Jia_2021_reference](drugs/drug_ilaprazole/Ilaprazole_Jia2021_reference.md) | — | 2-compartment (no model) | 3 | Jia R et al., Accelerating Development of Benziamidaz…, Pharmaceutics (2021) | [10.3390/pharmaceutics13030392](https://doi.org/10.3390/pharmaceutics13030392) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Jia_2021_pH](drugs/drug_ilaprazole/pd_Jia_2021_pH.md) | intra-gastric pH ← ilaprazole · indirect response — drug inhibits the production of intra-gastric pH | — | Jia R et al., Accelerating Development of Benziamidaz…, Pharmaceutics (2021) | [10.3390/pharmaceutics13030392](https://doi.org/10.3390/pharmaceutics13030392) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 19:30 | 1:09 | 1/2/0 | 0/1/0 | 0/0/0 | 78,678/5,401 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 4 matched, 4 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 1  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Leis_2021 | irrelevant | 0 | 0 | The paper investigates ilaprazole as an antiviral agent (inhibiting viral budding in cell culture) and reports EC50 values for viral release, not pharmacokinetic disposition parameters (CL, V, half-life). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bilaprazole%5D&amp;body=Drug%3A%20ilaprazole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ilaprazole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 19:29 UTC</sub>
