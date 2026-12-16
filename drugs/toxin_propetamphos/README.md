<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Propetamphos&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Propetamphos_Garfitt2002_reference&quot;,&quot;label&quot;:&quot;Garfitt_2002_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_propetamphos/Propetamphos_Garfitt2002_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Propetamphos

- **generic name:** Propetamphos
- **T3DB:** [T3D3909](http://www.t3db.ca/toxins/T3D3909) · **PubChem:** [CID 5372405](https://pubchem.ncbi.nlm.nih.gov/compound/5372405)

## About

Propetamphos is an organophosphate, household and public health insecticide designed to control cockroaches, flies, ants, ticks, moths, fleas and mosquitoes on contact. Propetamphos works internally in the insect where it promotes stomach activity. Its veterinary use is for skin parasites such as cattle ticks and skin lice. …

- **Category:** Household Toxin, Synthetic Toxin, Pesticide
- **Mechanism of toxicity:** Propetamphos is a cholinesterase or acetylcholinesterase (AChE) inhibitor. A cholinesterase inhibitor (or 'anticholinesterase') suppresses the action of acetylcholinesterase. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3909">T3DB T3D3909</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 31218-83-4 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:38864">ChEBI 38864</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| propetamphos | parent | 281.307 | C10H20NO4PS | PubChem | [5372405](https://pubchem.ncbi.nlm.nih.gov/compound/5372405) | Dix_1992, Garfitt_2002 |
| MEPT | metabolite | — (mass units only) | — | — | — | — |

## Start here

> **Garfitt_2002_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> human volunteers, n = 5. [Run it in the simulator](drugs/toxin_propetamphos/Propetamphos_Garfitt2002_reference.md?tab=Simulation) · [record](drugs/toxin_propetamphos/Propetamphos_Garfitt2002_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Dix_1992_reference](drugs/toxin_propetamphos/Propetamphos_Dix1992_reference.md) | held back | 1-compartment, IV | 1 | Dix K et al., Pharmacokinetics of propetamphos follow…, Journal of biochemical toxi… (1992) | [10.1002/jbt.2570070402](https://doi.org/10.1002/jbt.2570070402) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: T6_deviations</sub> | [Garfitt_2002_reference](drugs/toxin_propetamphos/Propetamphos_Garfitt2002_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | Garfitt SJ et al., Development of a urinary biomarker for…, Biomarkers : biochemical in… (2002) | [10.1080/13547500110112775](https://doi.org/10.1080/13547500110112775) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 19:47 | 2:03 | 2/0/0 | 0/0/0 | 0/0/0 | 46,297/10,729 | einfracz / qwen3.8-27b | 1 | 0/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dix_1992.pdf` | Dix K et al., Pharmacokinetics of propetamphos follow…, Journal of biochemical toxi… (1992) | popPK | 10 | [10.1002/jbt.2570070402](https://doi.org/10.1002/jbt.2570070402) | [1293308](https://pubmed.ncbi.nlm.nih.gov/1293308) | The paper reports quantitative pharmacokinetic parameters (lambda, clearance, MRT, Vss) for propetamphos in rats, with values explicitly listed in the abstract. |
| `Garfitt_2002.pdf` | Garfitt SJ et al., Development of a urinary biomarker for…, Biomarkers : biochemical in… (2002) | popPK | 9 | [10.1080/13547500110112775](https://doi.org/10.1080/13547500110112775) | [12101631](https://pubmed.ncbi.nlm.nih.gov/12101631) | The paper reports specific toxicokinetic parameters for the metabolite of propetamphos (MEPT), including elimination half-lives (1.7 h and 3.8 h) and urinary recovery percentages, which are explicitly stated as data for propetamphos exposure in humans. |

<sub>queue written 2026-12-06 19:46 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Enayati_2009 | irrelevant | 0 | 0 | The paper reports resistance mechanisms (LC50, enzyme activities) in ticks, not toxicokinetic parameters like half-life or clearance for propetamphos. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpropetamphos%5D&amp;body=Drug%3A%20propetamphos%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_propetamphos%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 19:46 UTC</sub>
