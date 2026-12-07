<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Formetanate&quot;}]"></div>

# Formetanate

- **generic name:** Formetanate
- **T3DB:** [T3D0970](http://www.t3db.ca/toxins/T3D0970) · **PubChem:** [CID 31099](https://pubchem.ncbi.nlm.nih.gov/compound/31099)

## About

Formetanate is a carbamate pesticide. Carbamate pesticides are derived from carbamic acid and kill insects in a similar fashion as organophosphate insecticides. They are widely used in homes, gardens and agriculture. …

- **Category:** Pesticide, Synthetic Toxin
- **Route of exposure:** inhalation, oral, dermal
- **Sources and uses:** Formetanate is widely used as an insecticide or pesticide in homes, gardens and agricultural applications. It is a synthetic compound.
- **Mechanism of toxicity:** Formetanate is a cholinesterase or acetylcholinesterase (AChE) inhibitor. Carbamates form unstable complexes with chlolinesterases by carbamoylation of the active sites of the enzymes. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0970">T3DB T3D0970</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 22259-30-9 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:38491">ChEBI 38491</a></small></p>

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
| 2026-12-06 15:29 | 2:06 | 0/0/0 | 0/0/0 | 0/0/0 | 30,061/1,185 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bielza_2007 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Espinosa_2002 | irrelevant | 0 | 0 | The paper reports insecticide resistance ratios in thrips, not toxicokinetic parameters (half-life, clearance, partition coefficients) in humans or animals. |
| popPK | Guillén_2014 | irrelevant | 0 | 0 | The paper focuses on spirotetramat susceptibility in thrips, and formetanate is mentioned only as a previous selection agent for resistance strains, with no kinetic parameters provided for formetanate. |
| popPK | Lassiter_2007 | irrelevant | 2 | 0 | The paper reports a benchmark dose (BMD10) and mentions the assay can assess in vivo inhibition half-lives, but no specific numeric toxicokinetic parameter (half-life, clearance, etc.) for formetanate is provided in the text. |
| popPK | McDaniel_2007 | irrelevant | 0 | 0 | The paper reports acute neurobehavioral effects and cholinesterase inhibition (biomarkers of effect) rather than quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients). |
| popPK | Moser_2010 | irrelevant | 0 | 0 | The study measures acetylcholinesterase inhibition time-course and dose-response but does not report quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for formetanate. |
| popPK | Moser_2012 | irrelevant | 0 | 0 | The paper is an acute toxicity and dose-response study of a carbamate mixture reporting neurotoxic outcomes (ChE inhibition, motor activity) without reporting any quantitative toxicokinetic parameters (half-life, clearance, etc.) for formetanate. |
| popPK | Staroň_2017 | irrelevant | 0 | 0 | The paper reports toxicological endpoints (LC50 and oxidative stress markers) but does not provide any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for formetanate. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bformetanate%5D&amp;body=Drug%3A%20formetanate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_formetanate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
