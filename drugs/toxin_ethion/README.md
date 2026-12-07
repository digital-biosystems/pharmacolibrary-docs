<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Ethion&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ethion_Mosha1990_reference&quot;,&quot;label&quot;:&quot;Mosha_1990_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ethion/Ethion_Mosha1990_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Ethion

- **generic name:** Ethion
- **T3DB:** [T3D0096](http://www.t3db.ca/toxins/T3D0096) · **PubChem:** [CID 3286](https://pubchem.ncbi.nlm.nih.gov/compound/3286)

## About

Ethion is an organophosphate pesticide. It does not occur naturally in the environment. Ethion is used in agriculture, mainly to control insects on citrus trees, but also on cotton, fruit and nut trees, and some vegetables. …

- **Category:** Pesticide, Industrial/Workplace Toxin, Synthetic Toxin
- **Route of exposure:** oral, inhalation, dermal
- **Sources and uses:** Ethion enters the air, water, and soil during its manufacture and use. It is not known if ethion levels can build up in plants or fish. …
- **Mechanism of toxicity:** Ethion is a cholinesterase or acetylcholinesterase (AChE) inhibitor. A cholinesterase inhibitor (or 'anticholinesterase') suppresses the action of acetylcholinesterase. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0096">T3DB T3D0096</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 563-12-2 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:38663">ChEBI 38663</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ethion | parent | 384.459 | C9H22O4P2S4 | PubChem | [3286](https://pubchem.ncbi.nlm.nih.gov/compound/3286) | Mosha_1990 |

## Start here

> **Mosha_1990_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> goats. [Run it in the simulator](drugs/toxin_ethion/Ethion_Mosha1990_reference.md?tab=Simulation) · [record](drugs/toxin_ethion/Ethion_Mosha1990_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="goat" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (goat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">goat</span> | [Mosha_1990_reference](drugs/toxin_ethion/Ethion_Mosha1990_reference.md) | ▶ model + simulator | 1-compartment, oral | 5 | Mosha RD et al., Fate of ethion in goats after intraveno…, Pharmacology & toxicology (1990) | [10.1111/j.1600-0773.1990.tb00822.x](https://doi.org/10.1111/j.1600-0773.1990.tb00822.x) |
| <span class="pk-rf" hidden data-species="goat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (goat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">goat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Mosha_1991_reference](drugs/toxin_ethion/Ethion_Mosha1991_reference.md) | — | 1-compartment (no model) | 0 | Mosha RD, Tissue distribution and urinary excreti…, Pharmacology & toxicology (1991) | [10.1111/j.1600-0773.1991.tb00405.x](https://doi.org/10.1111/j.1600-0773.1991.tb00405.x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 10:49 | 6:25 | 1/1/0 | 0/0/0 | 0/0/0 | 107,815/12,082 | einfracz / qwen3.8-27b | 4 | 1/0 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 22 matched, 22 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 2  ·  extracted 1  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Mosha_1990.pdf` | Mosha RD et al., Fate of ethion in goats after intraveno…, Pharmacology & toxicology (1990) | popPK | 10 | [10.1111/j.1600-0773.1990.tb00822.x](https://doi.org/10.1111/j.1600-0773.1990.tb00822.x) | [2255681](https://pubmed.ncbi.nlm.nih.gov/2255681) | The paper reports explicit quantitative toxicokinetic parameters (half-lives, clearance, volume of distribution) for ethion in goats. |
| `Mosha_1991.pdf` | Mosha RD, Tissue distribution and urinary excreti…, Pharmacology & toxicology (1991) | popPK | 10 | [10.1111/j.1600-0773.1991.tb00405.x](https://doi.org/10.1111/j.1600-0773.1991.tb00405.x) | [1946189](https://pubmed.ncbi.nlm.nih.gov/1946189) | The paper reports tissue distribution, elimination half-life (approx. 2 weeks), and excretion percentages for ethion in goats, with quantitative data present in the provided abstract. |

<sub>queue written 2026-12-06 10:46 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cabrera_2023 | irrelevant | 0 | 0 | The paper is an environmental monitoring and risk assessment study that detects ethion in water but reports no toxicokinetic parameters. |
| popPK | Kumar_2018 | irrelevant | 0 | 0 | The paper reports environmental residue concentrations in honey, not toxicokinetic parameters for ethion in a biological subject. |
| PGx | Larsen_2023 | not_relevant | 0 | 0 | The paper studies in vitro enzyme inhibition by acaricides in cattle, not pharmacogenomic effects on ethion's PK/PD parameters. |
| popPK | Mushtaq_2026 | irrelevant | 0 | 0 | The paper reports an acute toxicity endpoint (96h LC50) and sub-lethal toxicological effects (viability, genotoxicity, histology) but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bethion%5D&amp;body=Drug%3A%20ethion%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_ethion%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 10:46 UTC</sub>
