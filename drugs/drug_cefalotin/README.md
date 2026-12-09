<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01D&quot;,&quot;href&quot;:&quot;atc/J01D.md&quot;},{&quot;label&quot;:&quot;cefalotin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cefalotin_Kuroda2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Kuroda_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cefalotin/Cefalotin_Kuroda2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# cefalotin

- **generic name:** cefalotin
- **ATC codes:** `J01DB03`
- **DrugBank:** [DB00456](https://go.drugbank.com/drugs/DB00456) · **PubChem:** [CID 6024](https://pubchem.ncbi.nlm.nih.gov/compound/6024)
- **molar mass:** 396.438 g/mol (C16H16N2O6S2) — DrugBank
- **groups:** approved, vet_approved, withdrawn

## About

Cefalotin is a first-generation cephalosporin antibiotic that treats staphylococcal, urinary tract, and upper respiratory tract infections. It is given by intramuscular or intravenous injection. It is widely used.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2736126](https://www.wikidata.org/wiki/Q2736126), [Wikipedia](https://en.wikipedia.org/wiki/Cefalotin?oldid=1328960480) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| cefalotin | parent | 396.438 | C16H16N2O6S2 | DrugBank | [6024](https://pubchem.ncbi.nlm.nih.gov/compound/6024) | Kuroda_2023 |

## Start here

> **Kuroda_2023_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> healthy, n = 20. [Run it in the simulator](drugs/drug_cefalotin/Cefalotin_Kuroda2023_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_cefalotin/Cefalotin_Kuroda2023_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Kuroda_2023_nlmixr2lib](drugs/drug_cefalotin/Cefalotin_Kuroda2023_nlmixr2lib.md) | ▶ model + simulator | 3-compartment, oral | 8 | Kuroda (2023) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=cefalotin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC15A1` inhibitor, `SLC22A5` inhibitor | DrugBank actor |
| distribution | blood | `ALB` binder | DrugBank actor |
| distribution | skeletal muscle | `SLC22A5` inhibitor | DrugBank actor |
| metabolism | kidney | `SLC22A7` inhibitor | DrugBank actor |
| metabolism | liver | `SLC22A7` inhibitor | DrugBank actor |
| excretion | kidney | `SLC15A2` inhibitor, `SLC22A5` inhibitor, `SLC22A6` inhibitor, `SLC22A8` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: SLC22A11 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 10:47 | 0:16 | 1/0/0 | 0/0/0 | 0/0/0 | 15,017/493 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Brandis_1975 | irrelevant | 0 | 0 | The paper is a clinical case report discussing acute renal failure etiology where cefalotin was co-administered, with no pharmacokinetic parameters reported. |
| popPK | Dalley_2007 | irrelevant | 2 | 1 | The study reports qualitative/summary time-duration metrics (time above MIC) rather than quantitative pharmacokinetic disposition parameters (clearance, volume, rate constants). |
| popPK | Jungers_1977 | irrelevant | 0 | 0 | The study focuses on the nephrotoxicity of gentamicin, with cefalotin mentioned only as a co-administered antibiotic and not as the subject of a PK analysis. |
| popPK | Rolin_1984 | irrelevant | 0 | 0 | The study measures in-vitro effects on bacterial cell wall synthesis, not pharmacokinetic disposition parameters in humans or animals. |
| popPK | Shah_1976 | irrelevant | 0 | 0 | The paper describes in-vitro bactericidal dose-activity relationships for cefalotin and does not report any pharmacokinetic parameters (CL, V, t1/2) for the drug in a biological system. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcefalotin%5D&amp;body=Drug%3A%20cefalotin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cefalotin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
