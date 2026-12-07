<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Flutolanil&quot;}]"></div>

# Flutolanil

- **generic name:** Flutolanil
- **T3DB:** [T3D3852](http://www.t3db.ca/toxins/T3D3852) · **PubChem:** [CID 47898](https://pubchem.ncbi.nlm.nih.gov/compound/47898)

## About

Flutolanil is a systemic fungicide. It is an inhibitor of an enzyme complex that is required for the respiration, and thus inhibits the synthesis of glutamate and aspartate. Flutolanil is used as a dusting powder for disinfection of seed potatoes before or during planting, against black scurf. …

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3852">T3DB T3D3852</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 66332-96-5</small></p>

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
| 2026-12-06 14:59 | 3:33 | 0/0/0 | 0/0/0 | 0/0/0 | 43,325/2,187 | einfracz / qwen3.8-27b | 3 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Rice_2010.pdf` | Rice PJ et al., Evaluation of core cultivation practice…, Environmental toxicology an… (2010) | pd | 4 | [10.1002/etc.179](https://doi.org/10.1002/etc.179) | [20821563](https://www.ncbi.nlm.nih.gov/pubmed/20821563) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-06 14:59 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Fritz_2022 | not_relevant | 0 | 0 | The paper studies plant secondary metabolism (phenolics) in potato crops under fungicide treatment, not human pharmacogenomics of flutolanil. |
| PGx | Kerhoas_2024 | not_relevant | 0 | 0 | The paper investigates the induction of CYP3A4 by flutolanil in cell models but does not report any pharmacogenomic effects (gene variants altering PK/PD) of flutolanil. |
| popPK | Lei_2016 | irrelevant | 0 | 0 | The paper reports fungicidal activity (EC50 values) of a new compound compared to flutolanil, but contains no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for flutolanil. |
| popPK | Matsumoto_2009 | irrelevant | 0 | 0 | The paper reports acute and chronic toxicity endpoints (LC50) for flutolanil in Daphnia magna but does not contain any quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Rice_2010 | irrelevant | 0 | 0 | The paper reports environmental transport and runoff data for flutolanil in turfgrass systems, not toxicokinetic parameters in biological subjects. |
| popPK | Rice_2010_2 | irrelevant | 0 | 0 | no_text gate: only 114 chars of text extracted (&lt; 400) |
| popPK | Vavuranakis_2013 | irrelevant | 0 | 0 | The paper is a clinical study on vascular complications after transcatheter aortic valve implantation and does not report any toxicokinetic parameters for flutolanil. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The paper is an ecological risk assessment based on environmental residue data and risk quotients, reporting no toxicokinetic parameters for flutolanil. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The abstract mentions toxicokinetic analysis but provides no quantitative kinetic parameters (half-life, clearance, etc.) for flutolanil in the evidence text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bflutolanil%5D&amp;body=Drug%3A%20flutolanil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_flutolanil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
