<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Famoxadone&quot;}]"></div>

# Famoxadone

- **generic name:** Famoxadone
- **T3DB:** [T3D4504](http://www.t3db.ca/toxins/T3D4504) · **DrugBank:** [DB07778](https://go.drugbank.com/drugs/DB07778) · **PubChem:** [CID 213032](https://pubchem.ncbi.nlm.nih.gov/compound/213032)
- **groups:** experimental

## About

Famoxadone is a oxazolidinedione fungicide to protect agricultural products against various fungal diseases including downy mildew and blights on fruiting vegetables, tomatoes, potatoes, curcurbits, lettuce and grapes. It is used in combination with cymoxanil. It has a low aqueous solubility, low risk of leaching to groundwater and is non-volatile. …

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4504">T3DB T3D4504</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 131807-57-3 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:59340">ChEBI 59340</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=famoxadone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CYC1 (unknown), MT-CYB (unknown), UQCR10 (unknown), UQCR11 (unknown), UQCRB (unknown), UQCRC1 (unknown), UQCRC2 (unknown), UQCRFS1 (unknown), UQCRH (unknown), UQCRQ (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 07:56 | 1:36 | 0/0/0 | 0/0/0 | 0/0/0 | 16,996/1,194 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Xiao_2024.pdf` | Xiao S et al., Systematic health risks assessment of c…, Journal of hazardous materi… (2024) | popPK | 6 | [10.1016/j.jhazmat.2024.135199](https://doi.org/10.1016/j.jhazmat.2024.135199) | [39053069](https://pubmed.ncbi.nlm.nih.gov/39053069) | The paper reports a qualitative finding regarding bioavailability (6x higher for R-enantiomer) in mice but provides no specific numeric kinetic parameters (half-life, clearance, partition coefficients, etc.) for famoxadone in the extracted evidence. |

<sub>queue written 2026-12-06 07:56 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Cohen_2021 | not_relevant | 0 | 0 | The paper is a field efficacy study of fungicides against plant pathogens, not a pharmacogenomic study of human drug PK/PD parameters. |
| popPK | Genet_2006 | irrelevant | 0 | 0 | The paper investigates fungicide resistance selection in a plant pathogen (Plasmopara viticola) and contains no toxicokinetic parameters for famoxadone in humans or animals. |
| popPK | Wang_2021 | irrelevant | 2 | 5 | The paper reports degradation half-lives in cucurbits and soil, which are environmental fate parameters rather than toxicokinetic parameters (absorption, distribution, metabolism, excretion) for a living organism. |
| popPK | Xiao_2023 | irrelevant | 0 | 0 | The paper reports toxicological mechanisms (NAFLD and thyroid dysfunction) and in silico binding studies but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for famoxadone. |
| popPK | Xiao_2024 | irrelevant | 6 | 0 | The paper reports a qualitative finding regarding bioavailability (6x higher for R-enantiomer) in mice but provides no specific numeric kinetic parameters (half-life, clearance, partition coefficients, etc.) for famoxadone in the extracted evidence. |
| PGx | Xiao_2024 | not_relevant | 0 | 10 | The study investigates stereoselectivity (R vs S enantiomers) in general mammalian/mouse systems and environmental toxicology, not specific human genetic variants (pharmacogenomics) affecting PK/PD. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfamoxadone%5D&amp;body=Drug%3A%20famoxadone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_famoxadone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
