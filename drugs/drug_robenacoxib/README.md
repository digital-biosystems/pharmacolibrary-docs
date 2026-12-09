<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;robenacoxib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Robenacoxib_Pelligand2015_reference&quot;,&quot;label&quot;:&quot;Pelligand_2015_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_robenacoxib/Robenacoxib_Pelligand2015_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# robenacoxib

- **generic name:** robenacoxib
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11455](https://go.drugbank.com/drugs/DB11455) · **PubChem:** none
- **molar mass:** 327.279 g/mol (C16H13F4NO2) — DrugBank
- **groups:** experimental, vet_approved

## About

**Description.** Robenacoxib is a non-steroidal anti-inflammatory drug used in veterinary medicine for the relief of pain and inflammation in cats and dogs.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB11455">DrugBank DB11455</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| robenacoxib | parent | 327.279 | C16H13F4NO2 | DrugBank | — | Pelligand_2015_PAGE, Pelligand_2016 |

## Start here

> **Pelligand_2015_PAGE_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> cats. [Run it in the simulator](drugs/drug_robenacoxib/Robenacoxib_Pelligand2015_reference.md?tab=Simulation) · [record](drugs/drug_robenacoxib/Robenacoxib_Pelligand2015_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="cat" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span> | [Pelligand_2015_PAGE_reference](drugs/drug_robenacoxib/Robenacoxib_Pelligand2015_reference.md) | ▶ model + simulator | 1-compartment, oral | 5 | L. Pelligand et al., Modeling of pharmacokinetic data using…, PAGE (2015) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [Pelligand_2016_nlmixr2lib_cat](drugs/drug_robenacoxib/Robenacoxib_Pelligand2016_nlmixr2lib_cat.md) | — | nonlinear / manual (no model) | 0 | Pelligand (2016) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:37 | 0:02 | 2/0/0 | 0/0/0 | 0/0/0 | 2,560/32 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fink_2012_PAGE.pdf` | Martin Fink et al., Population pharmacokinetic analysis of…, PAGE (2012) | popPK | 10 |  |  | The paper reports a population PK model for robenacoxib in dogs, but the specific numeric parameter estimates (CL, V, etc.) are not provided in the text, only qualitative descriptions and references to figures. |

<sub>queue written 2026-12-08 01:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Fink_2012_PAGE | relevant | 10 | 0 | The paper reports a population PK model for robenacoxib in dogs, but the specific numeric parameter estimates (CL, V, etc.) are not provided in the text, only qualitative descriptions and references to figures. |
| popPK | Mochel_2016_ACoP | relevant | 10 | 0 | The paper describes a population PK study of robenacoxib in cats, but the extracted evidence is an abstract/conference summary that lacks the specific numeric parameter values (CL, V, ka, etc.) required for extraction. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brobenacoxib%5D&amp;body=Drug%3A%20robenacoxib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_robenacoxib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 21:38 UTC</sub>
