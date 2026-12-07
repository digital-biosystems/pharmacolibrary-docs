<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Endrin aldehyde&quot;}]"></div>

# Endrin aldehyde

- **generic name:** Endrin aldehyde
- **T3DB:** [T3D0069](http://www.t3db.ca/toxins/T3D0069) · **PubChem:** [CID 522524](https://pubchem.ncbi.nlm.nih.gov/compound/522524)

## About

Endrin aldehyde is a chemical produced by the breakdown of endrin. Endrin is a chlorinated hydrocarbon used as an insecticide on cotton, maize, and rice. It also acts as an avicide and rodenticide. …

- **Category:** Pesticide, Pollutant, Synthetic Toxin
- **Route of exposure:** oral
- **Sources and uses:** Endrin is used as a pesticide.
- **Mechanism of toxicity:** Endrin antagonizes the action of the neurotransmitter gamma-aminobutyric acid (GABA) acting at the GABA-A receptors, effectively blocking the GABA-induced uptake of chloride ions and causing hyperexcitability of the central nervous system. Endrin also inhibits Na+ K+ ATPase and Ca2+ and Mg2+ ATPase which are essential for the transport of calcium across membranes. …
- **Health effects:** Endrin poisoning affects primarily the nerve system. Exposure causes various harmful effects including hyperexcitability, severe central nervous system damage, and death. …
- **Acute toxicity:** LD50: >500 mg/kg (Oral, Mouse)
- **Treatment:** Treatment is symptomatic, aimed at controlling convulsions, coma, and respiratory depression. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0069">T3DB T3D0069</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 7421-93-4</small></p>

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
| 2026-12-06 08:58 | 1:03 | 0/0/0 | 0/0/0 | 0/0/0 | 12,734/918 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cindoruk_2020 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Odabasi_2012 | irrelevant | 0 | 0 | The paper reports physicochemical properties (octanol-air partition coefficients) and environmental fluxes, not biological toxicokinetic parameters. |
| popPK | Polanco_2017 | irrelevant | 0 | 0 | The paper reports static concentrations of endrin aldehyde in breast milk (exposure assessment) but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Rivas-Hernández_2018 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Wu_2014 | irrelevant | 0 | 0 | The paper is an environmental exposure and risk assessment study reporting groundwater concentrations and carcinogenic risks, with no toxicokinetic parameters (half-lives, rate constants, partition coefficients, etc.) for endrin aldehyde or any other substance. |
| popPK | Zhao_2013 | irrelevant | 0 | 0 | The paper reports static residual levels (concentrations) and tissue distribution in fish, but provides no kinetic parameters such as half-life, rate constants, or clearance for endrin_aldehyde. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bendrin_aldehyde%5D&amp;body=Drug%3A%20endrin_aldehyde%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_endrin_aldehyde%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
