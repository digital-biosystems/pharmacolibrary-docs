<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Propamocarb&quot;}]"></div>

# Propamocarb

- **generic name:** Propamocarb
- **T3DB:** [T3D1001](http://www.t3db.ca/toxins/T3D1001) · **PubChem:** [CID 32490](https://pubchem.ncbi.nlm.nih.gov/compound/32490)

## About

Propamocarb is a carbamate pesticide. Carbamate pesticides are derived from carbamic acid and kill insects in a similar fashion as organophosphate insecticides. They are widely used in homes, gardens and agriculture. …

- **Category:** Pesticide, Synthetic Toxin
- **Route of exposure:** inhalation, oral, dermal
- **Sources and uses:** Propamocarb is widely used as an insecticide or pesticide in homes, gardens and agricultural applications. It is a synthetic compound.
- **Mechanism of toxicity:** Propamocarb is a cholinesterase or acetylcholinesterase (AChE) inhibitor. Carbamates form unstable complexes with chlolinesterases by carbamoylation of the active sites of the enzymes. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D1001">T3DB T3D1001</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 24579-73-5</small></p>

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
| 2026-12-06 19:31 | 5:42 | 0/0/0 | 0/0/0 | 0/0/0 | 60,195/1,449 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Guéniche_2020 | irrelevant | 0 | 0 | The paper investigates the inhibition of drug transporters (OCT1, OCT2, etc.) by propamocarb in an in vitro cell model, not the toxicokinetic disposition (half-life, clearance, partition coefficients) of propamocarb itself. |
| PGx | Halwachs_2016 | not_relevant | 0 | 0 | The paper evaluates pesticide interactions with the ABCG2 transporter using an in vitro MDCKII cell model, not pharmacogenomic effects on human PK/PD parameters. |
| PGx | Li_2020 | not_relevant | 0 | 0 | The paper reports plant phytotoxicity and pesticide residue metabolism in cucumber plants, not a pharmacogenomic effect on the PK/PD of a human drug. |
| popPK | Park_2022 | irrelevant | 0 | 0 | The paper reports static biomonitoring concentrations (levels) in saliva samples, which are exposure data, not quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for propamocarb. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper studies pesticide residue migration in bananas (food matrix), not toxicokinetics in humans or animals. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper reports fungicide tolerance (EC50) and mutagenesis of the fungus Lecanicillium lecanii, not toxicokinetic parameters (half-life, clearance, etc.) for propamocarb. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpropamocarb%5D&amp;body=Drug%3A%20propamocarb%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_propamocarb%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
