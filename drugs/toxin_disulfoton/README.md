<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Disulfoton&quot;}]"></div>

# Disulfoton

- **generic name:** Disulfoton
- **T3DB:** [T3D0038](http://www.t3db.ca/toxins/T3D0038) · **PubChem:** [CID 3118](https://pubchem.ncbi.nlm.nih.gov/compound/3118)

## About

Disulfoton is a manufactured organophosphate used as a pesticide. It is used mainly in agriculture to protect field and vegetable crops.

- **Category:** Pesticide, Household Toxin, Synthetic Toxin
- **Route of exposure:** oral, inhalation, dermal
- **Sources and uses:** Disulfoton is used mainly in agriculture to protect field and vegetable crops, as well as some fruit and nut crops. It may also be used in smaller quantities on home and garden plants and for mosquito control in swamps.
- **Mechanism of toxicity:** Disulfoton is a cholinesterase or acetylcholinesterase (AChE) inhibitor. A cholinesterase inhibitor (or 'anticholinesterase') suppresses the action of acetylcholinesterase. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Minimal risk levels (ATSDR):** Acute Inhalation: 0.006 mg/m3
Intermediate Inhalation: 0.0002 mg/m3
Acute Oral: 0.001 mg/kg/day
Intermediate Oral: 0.00009 mg/kg/day
Chronic Oral: 0.00006 mg/kg/day
- **Acute toxicity:** LD50: 25 mg/kg (Dermal, Rat) 
LD50: 6.8 mg/kg (Oral, Rat) 
LD50: 9.4 mg/kg (Intraperitoneal, Rat)
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0038">T3DB T3D0038</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 298-04-4 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:38661">ChEBI 38661</a></small></p>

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
| 2026-12-06 07:52 | 2:34 | 0/0/0 | 0/0/0 | 0/0/0 | 56,047/1,405 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Henderson_2004 | not_relevant | 4 | 2 | The paper reports in vitro enzyme kinetics (Km) for a specific genotype but does not report changes in in vivo PK or PD parameters in humans or animal models. |
| popPK | Hill_1984 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) and dose-response data for disulfoton in birds, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Hoppin_2017 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting associations between pesticide use (including disulfoton) and wheeze outcomes, containing no toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Manzo_1996 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Matsushita_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Nougadère_2012 | irrelevant | 0 | 0 | The paper is a dietary exposure assessment (Total Diet Study) reporting residue levels in food and chronic intake estimates, with no toxicokinetic parameters (e.g., half-life, clearance) for disulfoton or any other substance. |
| popPK | Teuschler_1999 | irrelevant | 0 | 0 | The paper is a health risk assessment and epidemiological study focusing on toxicity categorization and dose-response modeling, containing no quantitative toxicokinetic parameters such as half-lives, clearance, or partition coefficients for disulfoton. |
| popPK | Usmani_2004 | irrelevant | 2 | 1 | The paper reports in vitro intrinsic clearance rates and IC50 values for disulfoton sulfoxidation, which are metabolic parameters but lack the explicit numeric values in the provided evidence and are not standard systemic toxicokinetic parameters like half-life or volume of distribution. |
| PGx | Usmani_2004 | not_relevant | 1 | 0 | The study examines in vitro metabolism rates by expressed enzyme isoforms and identifies CYP2C9/2C19 involvement, but it does not report a pharmacogenomic effect (genotype-to-phenotype) on a PK or PD parameter in human subjects. |
| popPK | Veronesi_2022 | irrelevant | 0 | 0 | The paper reports on chemical degradation efficiency and cytotoxic/genotoxic effects in *Allium cepa* (onions), but contains no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for disulfoton. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdisulfoton%5D&amp;body=Drug%3A%20disulfoton%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_disulfoton%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
