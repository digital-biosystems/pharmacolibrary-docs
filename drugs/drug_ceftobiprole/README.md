<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01D&quot;,&quot;href&quot;:&quot;atc/J01D.md&quot;},{&quot;label&quot;:&quot;ceftobiprole&quot;}]"></div>

# ceftobiprole

- **generic name:** ceftobiprole
- **ATC codes:** `J01DI01`
- **DrugBank:** [DB04918](https://go.drugbank.com/drugs/DB04918) · **PubChem:** [CID 12993649](https://pubchem.ncbi.nlm.nih.gov/compound/12993649)
- **molar mass:** 534.57 g/mol (C20H22N8O6S2) — DrugBank
- **groups:** approved, withdrawn

## About

Ceftobiprole is a fifth-generation cephalosporin antibiotic used to treat hospital-acquired and community-acquired pneumonia. It is given by intravenous infusion, as indicated by the reported side effects of vein inflammation and infusion site reactions. The drug is now withdrawn from use, having previously been marketed under the brand names Zevtera and Mabelio.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q5057301](https://www.wikidata.org/wiki/Q5057301), [Wikipedia](https://en.wikipedia.org/wiki/Ceftobiprole?oldid=1331017007) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ceftobiprole | parent | 534.57 | C20H22N8O6S2 | DrugBank | [12993649](https://pubchem.ncbi.nlm.nih.gov/compound/12993649) | Cojutti_2023 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="no"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Cojutti_2023_nlmixr2lib](drugs/drug_ceftobiprole/Ceftobiprole_Cojutti2023_nlmixr2lib.md) | — | 3-compartment (no model) | 6 | Cojutti PG et al., Population Pharmacokinetic and Pharmaco…, Microorganisms (2023) | [10.3390/microorganisms11122964](https://doi.org/10.3390/microorganisms11122964) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Kimko_2010_PAGE_nausea](drugs/drug_ceftobiprole/pd_Kimko_2010_PAGE_nausea.md) | nausea ← ceftobiprole · categorical (graded) response model | — | Holly Kimko et al., Modeling & Simulation Exercise to Recom…, PAGE (2010) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ceftobiprole).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCC2` inhibitor | DrugBank actor |
| metabolism | blood | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `SLCO1B1` inhibitor, `SLCO1B3` inhibitor | DrugBank actor |
| excretion | kidney | `ABCC2` inhibitor | DrugBank actor |
| excretion | liver | `ABCB11` inhibitor, `ABCC2` inhibitor | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 06:04 | 0:00 | 1/0/0 | 1/0/0 | 0/0/0 | 1,143/73 | einfracz / qwen3.8-27b | 5 | 0/0 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 59 matched, 10 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kimko_2007_PAGE.pdf` | Hui Kimko et al., Population Pharmacokinetic Analysis To…, PAGE (2007) | popPK | 10 |  |  | The paper describes a population PK model for ceftobiprole but does not provide the specific numeric parameter values (estimates for CL, V, etc.) in the abstract or text provided. |

<sub>queue written 2026-12-08 06:04 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Kimko_2007_PAGE | relevant | 10 | 0 | The paper describes a population PK model for ceftobiprole but does not provide the specific numeric parameter values (estimates for CL, V, etc.) in the abstract or text provided. |
| popPK | Kimko_2008_PAGE | irrelevant | 2 | 0 | This is a PK/PD efficacy study reporting clinical outcomes and %T&gt;MIC correlations, not a study reporting quantitative PK parameter values (CL, V, Q) for ceftobiprole. |
| popPK | Kimko_2010_PAGE | irrelevant | 4 | 0 | The paper describes a modeling and simulation exercise for dose recommendation but does not report the specific quantitative PK parameter values (CL, V, Q) in the provided evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bceftobiprole%5D&amp;body=Drug%3A%20ceftobiprole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ceftobiprole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
