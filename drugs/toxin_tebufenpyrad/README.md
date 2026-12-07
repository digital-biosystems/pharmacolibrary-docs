<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Tebufenpyrad&quot;}]"></div>

# Tebufenpyrad

- **generic name:** Tebufenpyrad
- **T3DB:** [T3D3926](http://www.t3db.ca/toxins/T3D3926) · **PubChem:** [CID 86354](https://pubchem.ncbi.nlm.nih.gov/compound/86354)

## About

Tebufenpyrad is a pyrazole acaricide and insecticide commonly used in commercial greenhouses. The compound exists as a white crystalline solid and is dissolved in water before application. It is found to be very toxic to fish, though is practically non-toxic to birds.

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3926">T3DB T3D3926</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 119168-77-3 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:9422">ChEBI 9422</a></small></p>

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
| 2026-12-07 04:03 | 3:07 | 0/0/0 | 0/0/0 | 0/0/0 | 57,636/1,857 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alpkent_2024 | irrelevant | 0 | 0 | The paper reports LC50 values and enzyme activities (carboxylesterase, GST) regarding resistance mechanisms in Tetranychus urticae, but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for the disposition of tebufenpyrad. |
| popPK | El_2022 | irrelevant | 0 | 0 | The paper reports toxicity outcomes (LC50 and malformation rates) but contains no toxicokinetic parameters such as half-life, clearance, or partition coefficients for tebufenpyrad. |
| popPK | Fustero_2008 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Herron_1996 | irrelevant | 0 | 0 | The paper reports toxicity values (LC50/LC99) for mites, which are toxicological endpoints, not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Herron_2002 | irrelevant | 0 | 0 | The paper focuses on the stability of insecticide resistance (LC50/LC99) in spider mites and reports no toxicokinetic parameters. |
| popPK | Léger_2023 | irrelevant | 2 | 0 | The paper reports mechanistic and proteomic/metabolomic effects (metabolite identification, enzyme abundance) but does not provide quantitative kinetic parameters (t1/2, rate constants, clearance, etc.) for tebufenpyrad itself, and specific numeric values are not present in the evidence. |
| popPK | Malhat_2024 | irrelevant | 0 | 0 | The paper reports dissipation kinetics of tebufenpyrad residues in strawberries (environmental degradation), not toxicokinetic parameters in biological organisms. |
| PGx | Snoeck_2019 | not_relevant | 0 | 0 | This paper reports on pesticide resistance in the spider mite Tetranychus urticae, not pharmacogenomics in humans or therapeutic drug response. |
| popPK | Xue_2022 | irrelevant | 0 | 0 | The paper reports toxicity parameters (LC50, resistance ratios) and genetic resistance markers for tebufenpyrad in mites, but contains no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btebufenpyrad%5D&amp;body=Drug%3A%20tebufenpyrad%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_tebufenpyrad%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
