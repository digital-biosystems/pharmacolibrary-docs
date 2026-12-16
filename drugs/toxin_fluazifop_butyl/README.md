<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Fluazifop-butyl&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;FluazifopButyl_Ramsey1992_reference&quot;,&quot;label&quot;:&quot;Ramsey_1992_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_fluazifop_butyl/FluazifopButyl_Ramsey1992_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Fluazifop-butyl

- **generic name:** Fluazifop-butyl
- **T3DB:** [T3D3840](http://www.t3db.ca/toxins/T3D3840) · **PubChem:** [CID 50897](https://pubchem.ncbi.nlm.nih.gov/compound/50897)

## About

Fluazifop-butyl is an aryloxyphenoxypropionic herbicide used for postemergence control of annual and perennial grass weeds. This substance is a derivative of fluazifop. Fluazifop-butyl is a different compound than either fluazifop or fluazifop-p-butyl. …

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3840">T3DB T3D3840</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 69806-50-4</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| fluazifop-butyl | parent | 383.366 | C19H20F3NO4 | PubChem | [50897](https://pubchem.ncbi.nlm.nih.gov/compound/50897) | Ramsey_1992 |
| fluazifop | metabolite | 327.258 | C15H12F3NO4 | PubChem | [91701](https://pubchem.ncbi.nlm.nih.gov/compound/91701) | Ramsey_1992 |

## Start here

> **Ramsey_1992_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> male volunteers, n = 6. [Run it in the simulator](drugs/toxin_fluazifop_butyl/FluazifopButyl_Ramsey1992_reference.md?tab=Simulation) · [record](drugs/toxin_fluazifop_butyl/FluazifopButyl_Ramsey1992_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: cross_check_disputed</sub> | [Ramsey_1992_reference](drugs/toxin_fluazifop_butyl/FluazifopButyl_Ramsey1992_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | Ramsey JD et al., Pharmacokinetics of fluazifop-butyl in…, Human & experimental toxico… (1992) | [10.1177/096032719201100402](https://doi.org/10.1177/096032719201100402) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Rawlings_1994_reference](drugs/toxin_fluazifop_butyl/FluazifopButyl_Rawlings1994_reference.md) | — | 1-compartment (no model) | 0 | Rawlings JM et al., Comparison of two methods for determini…, Human & experimental toxico… (1994) | [10.1177/096032719401300211](https://doi.org/10.1177/096032719401300211) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Woollen_1991_reference](drugs/toxin_fluazifop_butyl/FluazifopButyl_Woollen1991_reference.md) | — | 1-compartment (no model) | 0 | Woollen BH et al., Oral pharmacokinetics of fluazifop-buty…, Human & experimental toxico… (1991) | [10.1177/096032719101000107](https://doi.org/10.1177/096032719101000107) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 12:31 | 3:36 | 1/2/0 | 0/0/0 | 0/0/0 | 72,615/14,042 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 20 matched, 20 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 3  ·  extracted 0  ·  needs review 1  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Auton_1993.pdf` | Auton TR et al., Modelling dermal pharmacokinetics using…, Human & experimental toxico… (1993) | popPK | 10 | [10.1177/096032719301200303](https://doi.org/10.1177/096032719301200303) | [8100431](https://pubmed.ncbi.nlm.nih.gov/8100431) | The paper reports quantitative pharmacokinetic modeling for fluazifop-butyl in humans, but the specific numeric parameter values are not present in the provided abstract text. |
| `Auton_1993_2.pdf` | Auton TR et al., Modelling dermal pharmacokinetics using…, Human & experimental toxico… (1993) | popPK | 10 | [10.1177/096032719301200302](https://doi.org/10.1177/096032719301200302) | [8100430](https://pubmed.ncbi.nlm.nih.gov/8100430) | The paper reports quantitative kinetic parameters and models for fluazifop-butyl in rats, but the specific numeric values are not included in the provided evidence snippet. |
| `Ramsey_1992.pdf` | Ramsey JD et al., Pharmacokinetics of fluazifop-butyl in…, Human & experimental toxico… (1992) | popPK | 10 | [10.1177/096032719201100402](https://doi.org/10.1177/096032719201100402) | [1354971](https://pubmed.ncbi.nlm.nih.gov/1354971) | The paper explicitly reports quantitative pharmacokinetic parameters, including elimination half-lives (18 h and 70 h) and absorption percentages for fluazifop-butyl in human volunteers. |
| `Rawlings_1994.pdf` | Rawlings JM et al., Comparison of two methods for determini…, Human & experimental toxico… (1994) | popPK | 10 | [10.1177/096032719401300211](https://doi.org/10.1177/096032719401300211) | [7908809](https://pubmed.ncbi.nlm.nih.gov/7908809) | The paper reports the elimination half-life (3-4.5 h) for fluazifop-butyl in rats, but detailed compartmental parameters are likely in figures or tables not fully provided in the evidence. |
| `Woollen_1991.pdf` | Woollen BH et al., Oral pharmacokinetics of fluazifop-buty…, Human & experimental toxico… (1991) | popPK | 9 | [10.1177/096032719101000107](https://doi.org/10.1177/096032719101000107) | [1673623](https://pubmed.ncbi.nlm.nih.gov/1673623) | The paper reports quantitative kinetic parameters (half-life, excretion percentage) for fluazifop-butyl and its metabolite in humans, with specific numeric values present in the text. |

<sub>queue written 2026-12-06 12:29 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Auton_1993 | relevant | 10 | 2 | The paper reports quantitative pharmacokinetic modeling for fluazifop-butyl in humans, but the specific numeric parameter values are not present in the provided abstract text. |
| popPK | Auton_1993_2 | relevant | 10 | 0 | The paper reports quantitative kinetic parameters and models for fluazifop-butyl in rats, but the specific numeric values are not included in the provided evidence snippet. |
| PGx | González-Torralva_2024 | not_relevant | 0 | 0 | The paper investigates herbicide resistance mechanisms (target-site mutations and metabolism) in a plant species, not pharmacogenomics in humans. |
| popPK | Lejeune_2024 | irrelevant | 0 | 0 | The paper is an exposure biomonitoring study reporting urinary concentrations in humans, containing no toxicokinetic parameters (e.g., half-life, clearance) for fluazifop-butyl. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfluazifop_butyl%5D&amp;body=Drug%3A%20fluazifop_butyl%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_fluazifop_butyl%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 12:29 UTC</sub>
