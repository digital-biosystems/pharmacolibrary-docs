<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Bioresmethrin&quot;}]"></div>

# Bioresmethrin

- **generic name:** Bioresmethrin
- **T3DB:** [T3D1844](http://www.t3db.ca/toxins/T3D1844) · **PubChem:** [CID 162381](https://pubchem.ncbi.nlm.nih.gov/compound/162381)

## About

Bioresmethrin is a synthetic pyrethroid (type 1) insecticide formerly used as a grain protectant. Bioresmethrin is one of the most effective broad spectrum insecticides currently available. It exhibits a high order of insecticidal activity, which when coupled with its excellent toxicological properties, makes it potentially one of the safest and most useful insecticides now being produced. …

- **Category:** Pesticide, Household Toxin, Synthetic Toxin
- **Route of exposure:** inhalation, oral, dermal, eye contact.
- **Sources and uses:** Pyrethroids are used as insecticides.
- **Mechanism of toxicity:** Pyrethroids exert their effect by prolonging the open phase of the sodium channel gates when a nerve cell is excited. They appear to bind to the membrane lipid phase in the immediate vicinity of the sodium channel, thus modifying the channel kinetics. …
- **Health effects:** As for every type I pyrethroid, bioresmethrin effects typically include rapid onset of aggressive behavior and increased sensitivity to external stimuli, followed by fine tremor, prostration with coarse whole body tremor, elevated body temperature, coma, and death.
- **Acute toxicity:** LD50: 8800 mg/kg (Oral, Rat)
- **Treatment:** Following oral exposure, the treatment is symptomatic and supportive and includes monitoring for the development of hypersensitivity reactions with respiratory distress. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D1844">T3DB T3D1844</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 28434-01-7 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:39280">ChEBI 39280</a></small></p>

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
| 2026-12-06 03:34 | 2:20 | 0/0/0 | 0/0/0 | 0/0/0 | 19,454/1,135 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Scollon_2009.pdf` | Scollon EJ et al., In vitro metabolism of pyrethroid pesti…, Drug metabolism and disposi… (2009) | pgx | 7 | [10.1124/dmd.108.022343](https://doi.org/10.1124/dmd.108.022343) | [18948380](https://www.ncbi.nlm.nih.gov/pubmed/18948380) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |

<sub>queue written 2026-12-06 03:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Crow_2007 | irrelevant | 3 | 0 | The study reports qualitative findings and relative rates (e.g., "4.5-fold slower") for enzymatic hydrolysis rather than absolute quantitative kinetic parameters (like Vmax, Km, or half-life) for bioresmethrin. |
| popPK | Huang_2004 | irrelevant | 0 | 0 | The paper investigates the genetic basis (kdr mutation frequency) of pyrethroid resistance in house flies and does not report any toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for bioresmethrin. |
| popPK | Kristensen_2001 | irrelevant | 0 | 0 | The paper reports dose-response toxicity data (LD50/LD95 and resistance factors) for houseflies, which are toxicity metrics rather than toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Kristensen_2004 | irrelevant | 0 | 0 | The paper focuses on the toxicity and resistance profiles of spinosad, using bioresmethrin only as a comparator substance in topical bioassays, and does not report any kinetic parameters for bioresmethrin. |
| popPK | Kristensen_2008 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Ross_2012 | not_relevant | 5 | 4 | The paper reports interindividual variation in CES-mediated hydrolysis of bioresmethrin (a PK parameter) but does not link this variation to specific genetic variants or genotypes, nor does it provide a fitted quantitative effect size (e.g., fold change in clearance per genotype). |
| popPK | Scollon_2009 | irrelevant | 0 | 0 | no_text gate: only 109 chars of text extracted (&lt; 400) |
| PGx | Scollon_2009 | not_relevant | 0 | 0 | The paper describes in vitro metabolism by isoforms and does not report pharmacogenomic variants affecting PK/PD parameters in vivo. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbioresmethrin%5D&amp;body=Drug%3A%20bioresmethrin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_bioresmethrin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
