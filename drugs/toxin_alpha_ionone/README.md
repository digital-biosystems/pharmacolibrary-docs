<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;alpha-Ionone&quot;}]"></div>

# alpha-Ionone

- **generic name:** alpha-Ionone
- **T3DB:** [T3D4940](http://www.t3db.ca/toxins/T3D4940) · **PubChem:** [CID 5282108](https://pubchem.ncbi.nlm.nih.gov/compound/5282108)

## About

alpha-Ionone belongs to the family of Monocyclic Monoterpenes. These are monoterpenes containing 1 ring in the isoprene chain

- **Category:** Household Toxin, Plant Toxin, Food Toxin, Synthetic Toxin

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4940">T3DB T3D4940</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 127-41-3 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:32319">ChEBI 32319</a></small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 11:02 | 3:45 | 0/0/0 | 0/0/0 | 0/0/0 | 56,347/7,590 | openai / gpt-6-luna | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `McClintock_2020.pdf` | McClintock TS et al., Mixture and concentration effects on od…, Chemical senses (2020) | pd | 4 | [10.1093/chemse/bjaa032](https://doi.org/10.1093/chemse/bjaa032) | [32427281](https://www.ncbi.nlm.nih.gov/pubmed/32427281) | metadata signals extractable PD data (concentrationeffect) |

<sub>queue written 2026-12-06 11:01 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aloum_2020 | irrelevant | 0 | 0 | This review reports no quantitative toxicokinetic parameters for alpha-ionone. |
| popPK | Aloum_2021 | irrelevant | 0 | 0 | The study reports only qualitative ionone detection and no numeric toxicokinetic parameters for alpha-ionone. |
| popPK | Cáceres_2016 | irrelevant | 0 | 0 | α-Ionone was tested for insect behavioral effects, but no toxicokinetic parameters are reported. |
| popPK | Goodman_1974 | irrelevant | 0 | 0 | The paper reports biological effects of alpha-ionone analogs, not quantitative toxicokinetic parameters for alpha-ionone. |
| popPK | McClintock_2020 | irrelevant | 0 | 0 | no_text gate: only 79 chars of text extracted (&lt; 400) |
| PGx | Mottaghipisheh_2018 | not_relevant | 0 | 0 | The paper reports in vitro activity of 3-hydroxy-α-ionone but no genetic variation or pharmacogenomic effects on its PK or PD. |
| popPK | Ogunwande_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Pacule_2022 | irrelevant | 0 | 0 | α-Ionone is tested for nematode mortality, but no toxicokinetic parameters are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balpha_ionone%5D&amp;body=Drug%3A%20alpha_ionone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_alpha_ionone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
