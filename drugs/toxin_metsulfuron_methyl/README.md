<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Metsulfuron-methyl&quot;}]"></div>

# Metsulfuron-methyl

- **generic name:** Metsulfuron-methyl
- **T3DB:** [T3D3883](http://www.t3db.ca/toxins/T3D3883) · **PubChem:** [CID 52999](https://pubchem.ncbi.nlm.nih.gov/compound/52999)

## About

Metsulfuron-methyl is a residual sulfonylurea herbicide that kills broadleaf weeds and some annual grasses. It is a systemic compound with foliar and soil activity, that inhibits cell division in shoots and roots. It has residual activity in soils, allowing it to be used infrequently but requiring up to 22 months before planting certain crops (sunflowers, flax, corn, or safflower). …

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3883">T3DB T3D3883</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 74223-64-6 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:39678">ChEBI 39678</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">other organism</span> | [Belgers_2011_growth](drugs/toxin_metsulfuron_methyl/pd_Belgers_2011_growth.md) | growth ← metsulfuron-methyl · inhibition effect | — | Belgers JD et al., Can time-weighted average concentration…, Chemosphere (2011) | [10.1016/j.chemosphere.2011.07.025](https://doi.org/10.1016/j.chemosphere.2011.07.025) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 13:28 | 4:11 | 0/0/0 | 0/1/0 | 0/0/0 | 70,540/2,864 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 25 matched, 25 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chowdhary_2022.pdf` | Chowdhary AB et al., Metsulfuron-methyl induced physiologica…, Pesticide biochemistry and… (2022) | pd | 5 | [10.1016/j.pestbp.2022.105276](https://doi.org/10.1016/j.pestbp.2022.105276) | [36464335](https://www.ncbi.nlm.nih.gov/pubmed/36464335) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-06 13:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Belgers_2011 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Breccia_2019 | irrelevant | 0 | 0 | The paper focuses on herbicide resistance mechanisms in sunflower plants and does not report toxicokinetic parameters for metsulfuron-methyl in animals or humans. |
| popPK | Cedergreen_2005 | irrelevant | 0 | 0 | The paper reports on mixture toxicity dose-response endpoints in Lemna minor and contains no toxicokinetic parameters for metsulfuron-methyl. |
| popPK | Cedergreen_2006 | irrelevant | 0 | 0 | The paper reports dose-response data and frequency of hormetic responses (biological effects) for metsulfuron-methyl in plants and algae, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for the substance. |
| popPK | Chowdhary_2022 | irrelevant | 0 | 0 | The paper reports toxicity (LC50/EC50) and biochemical endpoints but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Kaushik_2006 | irrelevant | 0 | 0 | The paper reports dose-response (ED50) data on rice plants to assess herbicide mixture interactions, containing no toxicokinetic parameters (half-lives, rate constants, etc.) for metsulfuron-methyl. |
| popPK | Merriam_2023 | irrelevant | 0 | 0 | The paper focuses on herbicide resistance mechanisms and dose-response (LD50) in plants, not toxicokinetic parameters such as half-life or clearance in an organism. |
| popPK | Munkegaard_2008 | irrelevant | 0 | 0 | The paper focuses on the toxicological interactions and dose-response of pesticide mixtures in aquatic plants, not the toxicokinetic parameters of metsulfuron-methyl. |
| popPK | Ohta_2024 | irrelevant | 0 | 0 | The paper studies dose-response genetics of herbicide resistance in a plant (Schoenoplectiella juncoides) and does not report toxicokinetic parameters for metsulfuron-methyl. |
| popPK | Palma-Bautista_2023 | irrelevant | 0 | 0 | The study focuses on tribenuron-methyl (TM) as the primary subject and reports no quantitative toxicokinetic parameters (half-lives, rate constants, etc.) for metsulfuron_methyl, which is only mentioned as a metabolite or cross-tolerance comparator. |
| popPK | S_2015 | irrelevant | 0 | 0 | The paper reports herbicide resistance indices (ED50/ED90) in plants, not toxicokinetic parameters in humans or animals. |
| popPK | Sada_2013 | irrelevant | 0 | 0 | The paper reports dose-response resistance factors (GR50/I50) for herbicidal activity in a plant species, not toxicokinetic parameters such as half-life or clearance for metsulfuron-methyl. |
| popPK | Tang_2021 | irrelevant | 0 | 0 | The paper reports herbicide tolerance mechanisms (ED50, enzyme activity) in the weed Roegneria kamoji, which is an exposure/ecology study and not a toxicokinetic study of the substance's disposition in humans or mammals. |
| popPK | dos_2005 | irrelevant | 0 | 0 | The paper reports toxicity outcomes (LC50, AChE inhibition) rather than quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for metsulfuron methyl. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmetsulfuron_methyl%5D&amp;body=Drug%3A%20metsulfuron_methyl%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_metsulfuron_methyl%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
