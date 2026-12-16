<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Oxadiazon&quot;}]"></div>

# Oxadiazon

- **generic name:** Oxadiazon
- **T3DB:** [T3D3894](http://www.t3db.ca/toxins/T3D3894) · **PubChem:** [CID 29732](https://pubchem.ncbi.nlm.nih.gov/compound/29732)

## About

Oxadiazon is used as pre-emergence and post-emergence herbicide. It is mainly used for cotton, rice, soybean and sunflower and acts by inhibiting protoporphyrinogen oxidase (PPO).

- **Category:** Synthetic Toxin, Pesticide
- **Route of exposure:** inhalation, dermal.
- **Sources and uses:** This is a man-made compound that is used as an herbicide.
- **Mechanism of toxicity:** 'Oxadiazon is a member of the oxadiazole class of herbicides. While current data are limited, EPA has evidence that compounds within a class may share a common mechanism of toxicity. …
- **Carcinogenicity:** Not listed by IARC.
- **Acute toxicity:** LD50 >5000 mg/kg (oral, rat); LD50 >2000 mg/kg (dermal, rabbit); LC50 >1.94 mg/L (inhalation, rat)

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3894">T3DB T3D3894</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 19666-30-9</small></p>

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
| 2026-12-06 20:03 | 3:51 | 0/0/0 | 0/0/0 | 0/0/0 | 82,499/1,703 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chata_2019.pdf` | Chata C et al., Blood pharmacokinetic of 17 common pest…, Archives of toxicology (2019) | popPK | 9 | [10.1007/s00204-019-02546-y](https://doi.org/10.1007/s00204-019-02546-y) | [31428841](https://pubmed.ncbi.nlm.nih.gov/31428841) | The paper reports quantitative PK parameters for oxadiazon, but the specific numeric values are not present in the provided text (only summary stats and other pesticides' values are shown). |
| `Porri_2026.pdf` | Porri A et al., Fendioxypyracil exhibits potent inhibit…, Pest management science (2026) | pd | 4 | [10.1002/ps.71457](https://doi.org/10.1002/ps.71457) | [42972936](https://www.ncbi.nlm.nih.gov/pubmed/42972936) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-06 20:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Appenzeller_2017 | irrelevant | 2 | 2 | The paper reports static concentrations in hair, urine, and plasma for a 90-day exposure to a pesticide mixture, but does not provide kinetic parameters such as half-life, rate constants, clearance, or partition coefficients for oxadiazon. |
| popPK | Chata_2019 | relevant | 9 | 0 | The paper reports quantitative PK parameters for oxadiazon, but the specific numeric values are not present in the provided text (only summary stats and other pesticides' values are shown). |
| PGx | Chen_2024 | not_relevant | 0 | 0 | The study examines gene expression and metabolic pathways of oxadiazon in rice plants, not pharmacogenomic effects on human or animal PK/PD parameters. |
| popPK | Haith_2003 | irrelevant | 0 | 0 | The paper is a hydrological risk assessment modeling pesticide runoff and aquatic toxicity thresholds, reporting no toxicokinetic parameters for oxadiazon. |
| popPK | Hatakeyama_1989 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) values rather than toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for oxadiazon. |
| popPK | Jung_2024 | irrelevant | 0 | 0 | The paper focuses on environmental leaching of pesticides to groundwater and does not report any biological toxicokinetic parameters (e.g., half-life, clearance) in humans or animals. |
| popPK | Kim_2024 | irrelevant | 0 | 0 | The paper is a monitoring and risk assessment study reporting pesticide residue concentrations in fish samples, containing no toxicokinetic parameters (half-life, clearance, etc.) for oxadiazon. |
| popPK | Porri_2026 | irrelevant | 0 | 0 | no_text gate: only 131 chars of text extracted (&lt; 400) |
| popPK | Roche_2009 | irrelevant | 0 | 0 | The paper is an environmental monitoring study reporting pollutant concentrations in bivalves, not toxicokinetic parameters for oxadiazon. |
| popPK | Seo_2025 | irrelevant | 1 | 1 | The paper reports residue monitoring and dietary risk assessment (concentrations in food) but contains no quantitative toxicokinetic parameters such as half-life, clearance, or distribution volume for the subject organism. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boxadiazon%5D&amp;body=Drug%3A%20oxadiazon%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_oxadiazon%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
