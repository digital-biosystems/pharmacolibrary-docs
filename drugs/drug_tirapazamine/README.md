<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;tirapazamine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tirapazamine_Murray1993_reference&quot;,&quot;label&quot;:&quot;Murray_1993_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tirapazamine/Tirapazamine_Murray1993_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# tirapazamine

- **generic name:** tirapazamine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04858](https://go.drugbank.com/drugs/DB04858) · **PubChem:** [CID 33776](https://pubchem.ncbi.nlm.nih.gov/compound/33776)
- **molar mass:** 178.151 g/mol (C7H6N4O2) — DrugBank
- **groups:** investigational

## About

**Description.** Tirapazamine, also known as SR-4233, is an experimental anticancer drug that is activated in hypoxic conditions. This activation is very useful as this hypoxic state is found in human solid tumors in a common phenomenon known as tumor hypoxia. Hence, tirapazamine is solely activated in those hypoxic areas of solid tumors. It is important to take into consideration that normally, the cells in these hypoxic regions are resistant to radiotherapy and most anticancer drugs. For all these reasons, the combination of tirapazamine with other anticancer treatments is highly recommended. 

Tirapazamine entered phase III testing in 2006 for patients with head and neck cancer and gynecological cancer, as well as for other solid tumor cancer types.

**Indication.** For the treatment of head and neck cancer.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB04858">DrugBank DB04858</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| tirapazamine | parent | 178.151 | C7H6N4O2 | DrugBank | [33776](https://pubchem.ncbi.nlm.nih.gov/compound/33776) | Murray_1993_PAGE |

## Start here

> **Murray_1993_PAGE_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> adult cancer patients. [Run it in the simulator](drugs/drug_tirapazamine/Tirapazamine_Murray1993_reference.md?tab=Simulation) · [record](drugs/drug_tirapazamine/Tirapazamine_Murray1993_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Murray_1993_PAGE_reference](drugs/drug_tirapazamine/Tirapazamine_Murray1993_reference.md) | ▶ model + simulator | 2-compartment, IV | 4 | L.S. Murray et al., A preliminary Report On The Pharmacokin…, PAGE (1993) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=tirapazamine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP2E1` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: DNA (unknown), TOP2A (modulator), TOP2B (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 10:24 | 0:27 | 1/0/0 | 0/0/0 | 0/0/0 | 7,069/3,329 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 40 matched, 39 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Murray_1993_PAGE.pdf` | L.S. Murray et al., A preliminary Report On The Pharmacokin…, PAGE (1993) | popPK | 10 |  |  | The evidence explicitly lists numeric values for clearance, central volume, intercompartmental clearance, and peripheral volume for tirapazamine. |

<sub>queue written 2026-12-08 10:24 UTC</sub>


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btirapazamine%5D&amp;body=Drug%3A%20tirapazamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tirapazamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 10:24 UTC</sub>
