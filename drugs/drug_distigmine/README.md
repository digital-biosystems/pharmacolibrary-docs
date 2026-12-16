<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N07A&quot;,&quot;href&quot;:&quot;atc/N07A.md&quot;},{&quot;label&quot;:&quot;distigmine&quot;}]"></div>

# distigmine

- **generic name:** distigmine
- **ATC codes:** `N07AA03`
- **DrugBank:** [DB13694](https://go.drugbank.com/drugs/DB13694) · **PubChem:** [CID 3116](https://pubchem.ncbi.nlm.nih.gov/compound/3116)
- **molar mass:** 416.521 g/mol (C22H32N4O4) — DrugBank

## About

Distigmine is an anticholinesterase used to treat myasthenia gravis and neurogenic bladder.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27149809](https://www.wikidata.org/wiki/Q27149809) and the WHO ATC classification; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="pig" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Obara_2017_reference](drugs/drug_distigmine/Distigmine_Obara2017_reference.md) | — | 1-compartment (no model) | 0 | Obara K et al., Distigmine Bromide Produces Sustained P…, Biological & pharmaceutical… (2017) | [10.1248/bpb.b16-00901](https://doi.org/10.1248/bpb.b16-00901) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Ito_2010_AChE](drugs/drug_distigmine/pd_Ito_2010_AChE.md) | AChE activity in whole blood ← distigmine · direct sigmoid Emax (Hill) effect | — | Ito Y et al., Pharmacokinetic and pharmacodynamic ana…, Drug metabolism and pharmac… (2010) | [10.2133/dmpk.25.254](https://doi.org/10.2133/dmpk.25.254) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=distigmine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| — | blood | `ACHE` inhibitor | ChEMBL mechanism |
| — | neuromuscular junction | `ACHE` inhibitor | ChEMBL mechanism |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 20:21 | 2:25 | 0/1/0 | 1/0/0 | 0/0/0 | 5,640/1,215 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ito_2010.pdf` | Ito Y et al., Pharmacokinetic and pharmacodynamic ana…, Drug metabolism and pharmac… (2010) | popPK | 9 | [10.2133/dmpk.25.254](https://doi.org/10.2133/dmpk.25.254) | [20610884](https://pubmed.ncbi.nlm.nih.gov/20610884) | The paper describes a PK/PD study on distigmine in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract or text. |

<sub>queue written 2026-11-23 20:21 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ito_2010 | relevant | 9 | 0 | The paper describes a PK/PD study on distigmine in rats, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract or text. |
| PGx | Ito_2010 | not_relevant | 0 | 0 | The paper describes PK/PD analysis in rats but does not report any gene variants or genotypes affecting these parameters. |
| PGx | Obara_2017 | not_relevant | 0 | 0 | The paper reports standard PK/PD data in guinea-pigs but contains no information on the effect of any gene variant, genotype, or phenotype. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdistigmine%5D&amp;body=Drug%3A%20distigmine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_distigmine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 12:33 UTC</sub>
