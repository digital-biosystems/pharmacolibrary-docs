<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;plitidepsin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Plitidepsin_NaldaMolina2007_reference&quot;,&quot;label&quot;:&quot;NaldaMolina_2007_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_plitidepsin/Plitidepsin_NaldaMolina2007_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# plitidepsin

- **generic name:** plitidepsin
- **ATC codes:** `L01XX57`
- **DrugBank:** [DB04977](https://go.drugbank.com/drugs/DB04977) · **PubChem:** [CID 9812534](https://pubchem.ncbi.nlm.nih.gov/compound/9812534)
- **molar mass:** 1110.357 g/mol (C57H87N7O15) — DrugBank
- **groups:** investigational

## About

Plitidepsin is an antineoplastic agent that has been investigated for treating multiple myeloma. It remains an investigational drug, and one application for European authorization was withdrawn.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q4779975](https://www.wikidata.org/wiki/Q4779975), [Wikipedia](https://en.wikipedia.org/wiki/Plitidepsin?oldid=1340032784) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| plitidepsin | parent | 1110.36 | C57H87N7O15 | DrugBank | [9812534](https://pubchem.ncbi.nlm.nih.gov/compound/9812534) | NaldaMolina_2007_PAGE |

## Start here

> **NaldaMolina_2007_PAGE_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> subjects with cancer. [Run it in the simulator](drugs/drug_plitidepsin/Plitidepsin_NaldaMolina2007_reference.md?tab=Simulation) · [record](drugs/drug_plitidepsin/Plitidepsin_NaldaMolina2007_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: T6_deviations</sub> | [NaldaMolina_2007_PAGE_reference](drugs/drug_plitidepsin/Plitidepsin_NaldaMolina2007_reference.md) | ▶ model + simulator | 1-compartment, IV | 3 | Ricardo Nalda-Molina et al., Population Pharmacokinetics of Aplidin®…, PAGE (2007) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Nalda-Molina_2009_reference](drugs/drug_plitidepsin/Plitidepsin_NaldaMolina2009_reference.md) | — | 1-compartment (no model) | 0 | Nalda-Molina R et al., Population pharmacokinetics meta-analys…, Cancer chemotherapy and pha… (2009) | [10.1007/s00280-008-0841-4](https://doi.org/10.1007/s00280-008-0841-4) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=plitidepsin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP2A6` substrate, `CYP2E1` substrate, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: CYP4A11 (substrate), EEF1A2 (unknown), PPT1 (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 06:27 | 0:24 | 1/1/0 | 0/0/0 | 0/0/0 | 14,677/3,307 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `NaldaMolina_2007_PAGE.pdf` | Ricardo Nalda-Molina et al., Population Pharmacokinetics of Aplidin®…, PAGE (2007) | popPK | 10 |  |  | The abstract explicitly reports quantitative population PK parameters (clearance, volume of distribution, half-life) for plitidepsin in cancer subjects. |

<sub>queue written 2026-12-08 06:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Jimeno_2006 | not_relevant | 0 | 0 | The paper does not report pharmacogenomic effects on the PK or PD parameters of plitidepsin. |
| PGx | Nalda-Molina_2009 | not_relevant | 0 | 0 | The study identifies no clinically relevant covariates affecting pharmacokinetics and does not report any gene variants, genotypes, or pharmacogenomic effects. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bplitidepsin%5D&amp;body=Drug%3A%20plitidepsin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_plitidepsin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 06:27 UTC</sub>
