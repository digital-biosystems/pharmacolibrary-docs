<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A16A&quot;,&quot;href&quot;:&quot;atc/A16A.md&quot;},{&quot;label&quot;:&quot;triheptanoin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Triheptanoin_Lee2022_reference&quot;,&quot;label&quot;:&quot;Lee_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_triheptanoin/Triheptanoin_Lee2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# triheptanoin

- **generic name:** triheptanoin
- **ATC codes:** `A16AX17`
- **DrugBank:** [DB11677](https://go.drugbank.com/drugs/DB11677) · **PubChem:** [CID 69286](https://pubchem.ncbi.nlm.nih.gov/compound/69286)
- **molar mass:** 428.61 g/mol (C24H44O6) — DrugBank
- **groups:** approved, investigational

## About

Triheptanoin is a lipid-based medication indicated for treating long-chain fatty acid oxidation disorders in children and adults. It is given orally in liquid form.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q414576](https://www.wikidata.org/wiki/Q414576), [Wikipedia](https://en.wikipedia.org/wiki/Triheptanoin?oldid=1338049242) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| triheptanoin | parent | 428.61 | C24H44O6 | DrugBank | [69286](https://pubchem.ncbi.nlm.nih.gov/compound/69286) | Lee_2022 |
| heptanoate | metabolite | — (mass units only) | — | — | — | — |
| trihexanoin | metabolite | 428.61 | — | the paper | — | Lee_2022 |

## Start here

> **Lee_2022_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> healthy adults and patients with long-chain fatty acid oxidation disorders. [Run it in the simulator](drugs/drug_triheptanoin/Triheptanoin_Lee2022_reference.md?tab=Simulation) · [record](drugs/drug_triheptanoin/Triheptanoin_Lee2022_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot2</sub> | [Lee_2022_nlmixr2lib](drugs/drug_triheptanoin/Triheptanoin_Lee2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Lee SK et al., Population Pharmacokinetics of Heptanoa…, Clinical pharmacology in dr… (2022) | [10.1002/cpdd.1145](https://doi.org/10.1002/cpdd.1145) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: cross_check_disputed</sub> | [↳ reference](drugs/drug_triheptanoin/Triheptanoin_Lee2022_reference.md) | ▶ model + simulator | 1-compartment, oral | 5 |  |  |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=triheptanoin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` binder | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 17:59 | 3:02 | 2/0/0 | 0/0/0 | 0/0/0 | 119,697/40,781 | einfracz / qwen3.8-27b | 6 | 1/5 | 4/2 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 7 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Ambrose_2026 | not_relevant | 1 | 0 | This is a single case report on the clinical efficacy of triheptanoin in treating a specific metabolic disorder (PDE-ALDH7A1); it does not report pharmacogenomic associations between gene variants and PK/PD parameters. |
| popPK | Lee_2021 | relevant | 8 | 2 | Study reports NCA PK parameters for triheptanoin metabolites (heptanoate), but specific numeric values for CL, Vd, and t1/2 are not present in the text (referenced to Tables 3 and 6 which are not included). |
| PGx | Yamada_2019 | not_relevant | 1 | 0 | The paper discusses the management of VLCAD deficiency and mentions a trial for triheptanoin, but it does not report any pharmacogenomic analysis linking specific gene variants to changes in PK or PD parameters of triheptanoin. |
| popPK | Yoon_2026 | irrelevant | 0 | 0 | This is a clinical efficacy and safety study evaluating the reduction of major clinical events in patients with LC-FAOD, containing no pharmacokinetic parameter estimates (CL, V, ka, etc.) for triheptanoin. |
| PGx | Zimmern_2022 | not_relevant | 0 | 0 | The paper reviews genetic epilepsies in general and mentions triheptanoin in relation to GLUT1 deficiency, but it does not report any pharmacogenomic effect (gene variant changing PK/PD) for triheptanoin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btriheptanoin%5D&amp;body=Drug%3A%20triheptanoin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_triheptanoin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 17:56 UTC</sub>
