<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;bulevirtide&quot;}]"></div>

# bulevirtide

- **generic name:** bulevirtide
- **ATC codes:** `J05AX28`
- **DrugBank:** [DB15248](https://go.drugbank.com/drugs/DB15248) · **PubChem:** none
- **groups:** approved, investigational

## About

Bulevirtide is a synthetic peptide antiviral medication used to treat chronic hepatitis D. It is administered as a subcutaneous injection. The drug is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q98139660](https://www.wikidata.org/wiki/Q98139660), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| bulevirtide | parent | 5398.95 | C248H355N65O72 | PubChem | [134687648](https://pubchem.ncbi.nlm.nih.gov/compound/134687648) | VelezdeMendizabal_2024_PAGE |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [VelezdeMendizabal_2024_PAGE_reference](drugs/drug_bulevirtide/Bulevirtide_VelezdeMendizabal2024_reference.md) | — | 1-compartment (no model) | 1 | Nieves Velez de Mendizabal et al., A circular PK/PD/PK model explains the…, PAGE (2024) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--blue">Simulated</span> | [VelezdeMendizabal_2024_PAGE_bile_salts](drugs/drug_bulevirtide/pd_VelezdeMendizabal_2024_PAGE_bile_salts.md) | bile salts ← bulevirtide · indirect response — drug inhibits the loss of bile salts | — | Nieves Velez de Mendizabal et al., A circular PK/PD/PK model explains the…, PAGE (2024) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=bulevirtide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` binder | DrugBank actor |
| metabolism | liver | `SLC10A1` inhibitor | DrugBank actor |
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
| 2026-12-07 05:46 | 0:00 | 1/0/0 | 1/0/0 | 0/0/0 | 3,580/34 | einfracz / qwen3.8-27b | 2 | 2/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `VelezdeMendizabal_2024_PAGE.pdf` | Nieves Velez de Mendizabal et al., A circular PK/PD/PK model explains the…, PAGE (2024) | popPK | 10 |  |  | The study reports a population PK model for bulevirtide in humans with specific numeric values for linear clearance (0.905 L/h) and model parameters, though full volume and non-linear clearance estimates are not explicitly listed in the text. |

<sub>queue written 2026-12-07 05:46 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Hollnberger_2023 | irrelevant | 0 | 0 | This is a virologic resistance study reporting EC50 values and sequencing data, not a pharmacokinetic study with disposition parameters for bulevirtide. |
| PGx | Hollnberger_2023 | not_relevant | 0 | 0 | The paper investigates viral resistance mutations (HBV/HDV genomic changes) rather than human host pharmacogenomic variants affecting bulevirtide PK/PD. |
| popPK | Mateo_2023 | irrelevant | 0 | 0 | This is an in vitro antiviral susceptibility (EC50) study of bulevirtide against HDV isolates, with no PK disposition parameters (CL, V, half-life, or PK model) reported. |
| popPK | Mhlanga_2026 | irrelevant | 3 | 2 | This is a viral-dynamics (HDV kinetic) modeling study in bulevirtide-treated patients, not a PK study; no CL/V/ka or population-PK disposition parameters for bulevirtide are reported, and Table 1 parameter values are not readable in the evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbulevirtide%5D&amp;body=Drug%3A%20bulevirtide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bulevirtide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 05:46 UTC</sub>
