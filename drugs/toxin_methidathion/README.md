<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Methidathion&quot;}]"></div>

# Methidathion

- **generic name:** Methidathion
- **T3DB:** [T3D3879](http://www.t3db.ca/toxins/T3D3879) · **PubChem:** [CID 13709](https://pubchem.ncbi.nlm.nih.gov/compound/13709)

## About

Methidathion is an organophosphate insecticide; its use is banned in the European Community.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Methidathion is a cholinesterase or acetylcholinesterase (AChE) inhibitor. A cholinesterase inhibitor (or 'anticholinesterase') suppresses the action of acetylcholinesterase. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3879">T3DB T3D3879</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 950-37-8 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:34837">ChEBI 34837</a></small></p>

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
| 2026-12-06 12:17 | 3:31 | 0/0/0 | 0/0/0 | 0/0/0 | 109,777/3,093 | einfracz / qwen3.8-27b | 3 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 16 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Choi_2011 | irrelevant | 0 | 0 | The paper reports ecotoxicological data (EC50 and enzyme inhibition) for methidathion in Manila clams, but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Fenske_2002 | irrelevant | 0 | 0 | This is a dietary exposure study reporting residue concentrations in food, containing no pharmacokinetic or toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for methidathion. |
| popPK | Ferrando_1991 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) values, which are toxicodynamic endpoints, not quantitative toxicokinetic parameters like half-life, clearance, or partition coefficients. |
| popPK | Gaines_1986 | irrelevant | 0 | 0 | The paper reports only acute toxicity LD50 values for methidathion, which are endpoint measures rather than quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Gebara_2011 | irrelevant | 0 | 0 | The paper is a dietary exposure study reporting pesticide residue concentrations in food items, with no toxicokinetic parameters or kinetic data for methidathion. |
| popPK | Grundy_2000 | irrelevant | 0 | 0 | The paper evaluates acute and residual toxicity (LC50, mortality) of insecticides, not toxicokinetic parameters. |
| popPK | Güngördü_2013 | irrelevant | 0 | 0 | The paper reports LC50 values and enzyme activity biomarkers (GST, AChE) for toxicity assessment, but does not report any toxicokinetic parameters such as half-life, clearance, or partition coefficients for methidathion. |
| popPK | Güngördü_2016 | irrelevant | 0 | 0 | The paper reports biomarker activity changes (GST, AChE, etc.) and LC50 values, which are toxicodynamic/end-point data, not quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for methidathion. |
| popPK | Ishaaya_1993 | irrelevant | 0 | 0 | Methidathion is used solely as a co-exposure/inhibitor to study pyrethroid esterase activity in insects, with no kinetic parameters reported for methidathion itself. |
| popPK | Juhler_1999 | irrelevant | 0 | 0 | The paper is an epidemiological study assessing the correlation between dietary pesticide intake and semen quality, reporting only exposure estimates (dose) and biological outcomes, with no kinetic parameters for methidathion. |
| popPK | Martin_2023 | irrelevant | 0 | 0 | The paper reports transcriptomic benchmark doses (BMDs) and points of departure, which are toxicity potency metrics, but does not contain any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for methidathion. |
| popPK | Matsushita_2020 | irrelevant | 0 | 0 | The paper is an in vitro study on the chemical transformation of methidathion by chlorination in drinking water, reporting no toxicokinetic parameters (half-lives, clearance, tissue distribution) for the substance in a biological system. |
| popPK | Pugliese_2004 | irrelevant | 0 | 0 | The paper evaluates washing treatments for pesticide residue reduction in nectarines and does not report any toxicokinetic parameters for methidathion. |
| popPK | Sato_2006 | irrelevant | 0 | 0 | The paper reports LC50 values and monooxygenase activity (metabolic capacity) related to resistance, but does not provide kinetic parameters such as half-life, rate constants, or clearance for methidathion disposition. |
| popPK | Wu_2023 | irrelevant | 0 | 0 | The paper reports an LC50 value and toxicological endpoints (oxidative stress, gene expression) but provides no quantitative toxicokinetic parameters such as half-life, clearance, partition coefficients, or rate constants. |
| popPK | Zhang_2008 | irrelevant | 0 | 0 | The paper measures environmental residues and metabolites in food samples to assess dietary exposure confounding, containing no toxicokinetic parameters (half-life, clearance, partition coefficients) for methidathion or any other substance. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmethidathion%5D&amp;body=Drug%3A%20methidathion%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_methidathion%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
