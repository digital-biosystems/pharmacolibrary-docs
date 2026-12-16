<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Ametryn&quot;}]"></div>

# Ametryn

- **generic name:** Ametryn
- **T3DB:** [T3D3791](http://www.t3db.ca/toxins/T3D3791) · **PubChem:** [CID 13263](https://pubchem.ncbi.nlm.nih.gov/compound/13263)

## About

Ametryn, a member of the Triazine chemical family, is a herbicide which inhibits photosynthesis and other enzymatic processes. It is used to control broadleaf weeds and annual grasses in pineapple, sugarcane and bananas. It is used on corn and potato crops for general weed control. …

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3791">T3DB T3D3791</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 834-12-8 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:22472">ChEBI 22472</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ametryn | parent | 227.33 | C9H17N5S | PubChem | [13263](https://pubchem.ncbi.nlm.nih.gov/compound/13263) | Jonsson_2019 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="fish" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Jonsson_2019_reference](drugs/toxin_ametryn/Ametryn_Jonsson2019_reference.md) | — | 1-compartment (no model) | 0 | Jonsson CM et al., Bioconcentrations of herbicides used in…, Heliyon (2019) | [10.1016/j.heliyon.2019.e02237](https://doi.org/10.1016/j.heliyon.2019.e02237) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 03:41 | 6:38 | 0/1/0 | 0/0/0 | 0/0/0 | 172,720/19,868 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baudin_2025 | irrelevant | 0 | 0 | The paper reports soil sorption coefficients (Kd) and environmental degradation half-lives (DT50) in soil, not toxicokinetic parameters (elimination, metabolism, partitioning) in a biological system. |
| popPK | Daam_2019 | irrelevant | 0 | 0 | The paper reports acute toxicity endpoints (LC50) for frog larvae but provides no quantitative toxicokinetic parameters (e.g., half-life, rate constants, clearance) for ametryn. |
| popPK | Deng_2026 | irrelevant | 0 | 0 | The paper describes an analytical method for detecting ametryn in zebrafish tissues but does not report any kinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Erny_2013 | irrelevant | 0 | 0 | The paper describes ametryn as a test analyte for an analytical method (solid-phase extraction) and reports no biological or toxicokinetic parameters. |
| popPK | Gao_2016 | irrelevant | 0 | 0 | The paper reports acute toxicity rankings and joint toxicity interactions (TU model) for a mixture of pollutants, but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for ametryn. |
| PGx | Liu_2009 | not_relevant | 0 | 0 | The paper discusses bacterial chemotaxis to ametryn, not pharmacogenomics in humans or other vertebrates. |
| popPK | Saka_2018 | irrelevant | 0 | 0 | The study is a chronic toxicity assessment in tadpoles reporting developmental and morphological endpoints, but it contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for ametryn. |
| popPK | Salvatierra-Stamp_2015 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Souza_2021 | irrelevant | 0 | 0 | The study reports LC50 (acute toxicity) and histological effects but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for ametryn. |
| popPK | Teixeira_2026 | irrelevant | 0 | 0 | The study reports acute toxicity endpoints (LC50, mortality, teratogenicity) and behavioral/oxidative stress markers, but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for ametryn. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bametryn%5D&amp;body=Drug%3A%20ametryn%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_ametryn%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 03:37 UTC</sub>
