<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Camicinal&quot;}]"></div>

# Camicinal

- **generic name:** Camicinal
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12567](https://go.drugbank.com/drugs/DB12567) · **PubChem:** [CID 15984937](https://pubchem.ncbi.nlm.nih.gov/compound/15984937)
- **molar mass:** 424.564 g/mol (C25H33FN4O) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Camicinal">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span> | [Broad_2014_Facilitation_of_EFS_evoked_cholinergically_mediated_contractions_in_human_gastric_antrum_circular_muscle](drugs/drug_camicinal/pd_Broad_2014_Facilitation_of_EFS_evoked_cholinergically_mediat.md) | Facilitation of EFS-evoked cholinergically mediated contractions in human gastric antrum circular muscle ← camicinal · stimulation effect | — | Broad J et al., Drugs acting at 5-HT4 , D2 , motilin, a…, Neurogastroenterology and m… (2014) | [10.1111/nmo.12338](https://doi.org/10.1111/nmo.12338) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=camicinal).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: MLNR (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 09:39 | 4:32 | 0/0/0 | 1/0/0 | 0/0/0 | 35,511/1,086 | einfracz / kimi-k3.1-pro | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hellström_2016.pdf` | Hellström PM et al., The pharmacodynamics, safety and pharma…, British journal of pharmaco… (2016) | pd | 5 | [10.1111/bph.13475](https://doi.org/10.1111/bph.13475) | [26924243](https://www.ncbi.nlm.nih.gov/pubmed/26924243) | metadata signals extractable PD data (exposure-response) |
| `Broad_2014.pdf` | Broad J et al., Drugs acting at 5-HT4 , D2 , motilin, a…, Neurogastroenterology and m… (2014) | pd | 4 | [10.1111/nmo.12338](https://doi.org/10.1111/nmo.12338) | [24750304](https://www.ncbi.nlm.nih.gov/pubmed/24750304) | metadata signals extractable PD data (Emax) |

<sub>queue written 2026-12-16 09:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Broad_2014 | irrelevant | 0 | 0 | In-vitro human isolated stomach pharmacodynamics study of camicinal's contractile effects, with no pharmacokinetic disposition parameters reported. |
| popPK | Chapman_2016 | irrelevant | 4 | 2 | Human camicinal trial with plasma sampling, but the evidence reports only exposure snippets (AUC0-24h, Tmax) and no CL, V, Q, ka, or compartmental/population-PK parameters; most numeric tables concern gastric emptying or probe absorption. |
| popPK | Hellström_2016 | irrelevant | 0 | 0 | no_text gate: only 155 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcamicinal%5D&amp;body=Drug%3A%20camicinal%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_camicinal%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
