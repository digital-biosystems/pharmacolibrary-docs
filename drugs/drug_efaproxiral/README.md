<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;efaproxiral&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Efaproxiral_Gastonguay2005_nlmixr2lib&quot;,&quot;label&quot;:&quot;Gastonguay_2005_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_efaproxiral/Efaproxiral_Gastonguay2005_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# efaproxiral

- **generic name:** efaproxiral
- **ATC codes:** `L01XD06`
- **DrugBank:** [DB08486](https://go.drugbank.com/drugs/DB08486) · **PubChem:** [CID 122335](https://pubchem.ncbi.nlm.nih.gov/compound/122335)
- **molar mass:** 341.4009 g/mol (C20H23NO4) — DrugBank
- **groups:** investigational

## About

Efaproxiral is an investigational radio sensitizer developed for use in radiation therapy and to treat conditions such as sickle cell disease and hypoxia. It is given intravenously and can also be absorbed through transdermal, rectal, inhalation, and gastrointestinal routes, though these methods do not achieve effective plasma levels. The drug is not used clinically as it failed to show benefit in phase III trials and is categorized as an investigational agent.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q5347186](https://www.wikidata.org/wiki/Q5347186), [Wikipedia](https://en.wikipedia.org/wiki/Efaproxiral?oldid=1346400678) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| efaproxiral | parent | 341.401 | C20H23NO4 | DrugBank | [122335](https://pubchem.ncbi.nlm.nih.gov/compound/122335) | Gastonguay_2005 |

## Start here

> **Gastonguay_2005_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Adults with cancer receiving radiation therapy. Primary tumor types: lung (50.8%), breast (17.3%), cranial glioblastoma multiforme (16.0%), other (16.0%)., n = 451. [Run it in the simulator](drugs/drug_efaproxiral/Efaproxiral_Gastonguay2005_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_efaproxiral/Efaproxiral_Gastonguay2005_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Gastonguay_2005_nlmixr2lib](drugs/drug_efaproxiral/Efaproxiral_Gastonguay2005_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, IV | 4 | Gastonguay (2005) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Cione_2021_cell_growth](drugs/drug_efaproxiral/pd_Cione_2021_cell_growth.md) | cell growth ← efaproxiral · stimulation effect | — | Cione E et al., Pharmacophore-guided repurposing of fib…, Journal of enzyme inhibitio… (2021) | [10.1080/14756366.2020.1864629](https://doi.org/10.1080/14756366.2020.1864629) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Cione_2021_insulin_secretion](drugs/drug_efaproxiral/pd_Cione_2021_insulin_secretion.md) | insulin secretion ← efaproxiral · stimulation effect | — | Cione E et al., Pharmacophore-guided repurposing of fib…, Journal of enzyme inhibitio… (2021) | [10.1080/14756366.2020.1864629](https://doi.org/10.1080/14756366.2020.1864629) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=efaproxiral).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: HBA1 (inhibitor), HBB (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 12:02 | 0:04 | 1/0/0 | 2/0/0 | 0/0/0 | 4,021/156 | einfracz / qwen3.8-27b | 2 | 1/1 | 1/1 | 0 |

## Coverage

- **PubMed hits:** 2 matched, 2 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cione_2021 | irrelevant | 0 | 0 | This is an in vitro activity study reporting EC50 values, not efaproxiral disposition parameters. |
| popPK | Venitz_2007 | relevant | 3 | 0 | The paper discusses the use of biomarkers and PK/PD modeling for efaproxiral in development, but the provided evidence contains no specific numeric PK parameter values (CL, V, t1/2, etc.). |
| PGx | Venitz_2007 | not_relevant | 0 | 0 | The text discusses pharmacodynamic biomarkers for efaproxiral but does not report any pharmacogenomic effects. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befaproxiral%5D&amp;body=Drug%3A%20efaproxiral%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efaproxiral%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
