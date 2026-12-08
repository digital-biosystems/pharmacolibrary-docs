<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Diniconazole&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Diniconazole_Chen2013_reference&quot;,&quot;label&quot;:&quot;Chen_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_diniconazole/Diniconazole_Chen2013_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Diniconazole_Li2024_reference&quot;,&quot;label&quot;:&quot;Li_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_diniconazole/Diniconazole_Li2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Diniconazole

- **generic name:** Diniconazole
- **T3DB:** [T3D4496](http://www.t3db.ca/toxins/T3D4496) · **PubChem:** [CID 91738](https://pubchem.ncbi.nlm.nih.gov/compound/91738)

## About

Diniconazole is a conazole fungicide used to control a range of diseases including mildew, bunts and smuts systemically with curative and protective action. It also inhibits the demethylation of steroids distrupting ergosterol biosynthesis.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4496">T3DB T3D4496</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 83657-24-3</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| diniconazole | parent | 326.2 | C15H17Cl2N3O | PubChem | [91738](https://pubchem.ncbi.nlm.nih.gov/compound/91738) | Chen_2013, Li_2024 |
| Diniconazole (R- | metabolite | 326.221 | C15H17Cl2N3O | PubChem | [6436605](https://pubchem.ncbi.nlm.nih.gov/compound/6436605) | Li_2024 |

## Start here

> **Chen_2013_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> quail (Coturnix coturnix japonica). [Run it in the simulator](drugs/toxin_diniconazole/Diniconazole_Chen2013_reference.md?tab=Simulation) · [record](drugs/toxin_diniconazole/Diniconazole_Chen2013_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="bird" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (bird), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">bird</span> | [Chen_2013_reference](drugs/toxin_diniconazole/Diniconazole_Chen2013_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | Chen JH et al., The enantioselective pharmacokinetics m…, Chirality (2013) | [10.1002/chir.22233](https://doi.org/10.1002/chir.22233) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: cross_check_disputed</sub> | [Li_2024_reference](drugs/toxin_diniconazole/Diniconazole_Li2024_reference.md) | ▶ model + simulator | retention, 1 pool | 3 | Li H et al., Some evidence supporting the use of opt…, The Science of the total en… (2024) | [10.1016/j.scitotenv.2024.173475](https://doi.org/10.1016/j.scitotenv.2024.173475) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 07:43 | 3:33 | 2/0/0 | 0/0/0 | 0/0/0 | 45,014/13,274 | einfracz / qwen3.8-27b | 2 | 0/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chen_2013.pdf` | Chen JH et al., The enantioselective pharmacokinetics m…, Chirality (2013) | popPK | 10 | [10.1002/chir.22233](https://doi.org/10.1002/chir.22233) | [24009183](https://pubmed.ncbi.nlm.nih.gov/24009183) | The paper reports specific quantitative elimination half-lives and tissue concentrations for diniconazole enantiomers in quail, all of which are explicitly stated in the provided text. |
| `Li_2024.pdf` | Li H et al., Some evidence supporting the use of opt…, The Science of the total en… (2024) | popPK | 10 | [10.1016/j.scitotenv.2024.173475](https://doi.org/10.1016/j.scitotenv.2024.173475) | [38795985](https://pubmed.ncbi.nlm.nih.gov/38795985) | The paper reports quantitative toxicokinetic parameters (half-life, excretion rates, bioavailability, tissue distribution ratios) for diniconazole in rats and mice. |
| `Wang_2009.pdf` | Wang Q et al., Stereoselective pharmacokinetics of din…, Chirality (2009) | popPK | 9 | [10.1002/chir.20667](https://doi.org/10.1002/chir.20667) | [18973222](https://pubmed.ncbi.nlm.nih.gov/18973222) | The paper reports quantitative pharmacokinetic parameters (clearance ratios, AUC ratios) for diniconazole in rabbits, but specific absolute numeric values (e.g., actual clearance rates in mL/min/kg or half-lives in hours) are not explicitly listed in the provided abstract text, only relative ratios. |

<sub>queue written 2026-12-06 07:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Wang_2009 | relevant | 9 | 2 | The paper reports quantitative pharmacokinetic parameters (clearance ratios, AUC ratios) for diniconazole in rabbits, but specific absolute numeric values (e.g., actual clearance rates in mL/min/kg or half-lives in hours) are not explicitly listed in the provided abstract text, only relative ratios. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdiniconazole%5D&amp;body=Drug%3A%20diniconazole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_diniconazole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 07:41 UTC</sub>
