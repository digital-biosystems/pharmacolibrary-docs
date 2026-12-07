<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Propyzamide&quot;}]"></div>

# Propyzamide

- **generic name:** Propyzamide
- **T3DB:** [T3D4530](http://www.t3db.ca/toxins/T3D4530) · **PubChem:** [CID 32154](https://pubchem.ncbi.nlm.nih.gov/compound/32154)

## About

Propyzamide is a residual herbicide for use in a wide range of crops to control annual and perennial grasses and some broad-leaved weeds. It is selective and systemically absorbed by roots and translocated into the plant.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Health effects:** Propyzamide is pratically non-toxic to mammals on an acute oral exposure basis., however a 2-generation reproduction study in rats found that propyzamide caused effects on both adult and offspring body size.
- **Acute toxicity:** LD50 (oral, male rat) = 8350 mg/kg bw 
LD50 (oral, female rat) = 5620 mg/kg bw

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4530">T3DB T3D4530</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 23950-58-5</small></p>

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
| 2026-12-06 20:47 | 5:05 | 0/0/0 | 0/0/0 | 0/0/0 | 81,408/2,349 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 12 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Silva_2020.pdf` | Silva MH, Use of computational toxicology (CompTo…, Regulatory toxicology and p… (2020) | popPK | 5 | [10.1016/j.yrtph.2020.104724](https://doi.org/10.1016/j.yrtph.2020.104724) | [32640296](https://pubmed.ncbi.nlm.nih.gov/32640296) | The paper uses PBPK (HTTK-Pop) to model propyzamide kinetics in rats for risk assessment, but no specific numeric kinetic parameters are extracted or listed in the evidence. |
| `Kiessig_2026.pdf` | Kiessig S et al., Transcriptional insights into liver tox…, Toxicology (2026) | pgx | 7 | [10.1016/j.tox.2026.154580](https://doi.org/10.1016/j.tox.2026.154580) | [42710566](https://www.ncbi.nlm.nih.gov/pubmed/42710566) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |

<sub>queue written 2026-12-06 20:46 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Flippin_2009 | irrelevant | 0 | 0 | The paper focuses on thyroid hormone disruption and T4 levels, and the pesticides listed (thiram, pronamide, mancozeb) do not include propyzamide. |
| PGx | Kiessig_2026 | not_relevant | 0 | 0 | The paper investigates liver toxicity mechanisms of pesticide mixtures and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of propyzamide. |
| popPK | Marty_2015 | irrelevant | 0 | 0 | The paper evaluates pronamide, which is a different substance from the target propyzamide. |
| popPK | Oliver_2016 | irrelevant | 0 | 0 | The paper is an environmental risk assessment comparing herbicides and does not report any toxicokinetic parameters for propyzamide. |
| popPK | Papineni_2015 | irrelevant | 0 | 0 | The paper concerns pronamide, a different substance, and does not report kinetic parameters for propyzamide. |
| popPK | Pyone_2025 | irrelevant | 0 | 0 | The paper reports phytotoxicity (dose-response/ED50) of propyzamide on crops, which is an exposure/outcome study lacking kinetic parameters (half-life, clearance, partition coefficients, etc.) for the substance's disposition in a biological system. |
| popPK | Silva_2020 | relevant | 5 | 1 | The paper uses PBPK (HTTK-Pop) to model propyzamide kinetics in rats for risk assessment, but no specific numeric kinetic parameters are extracted or listed in the evidence. |
| popPK | Silva_2024 | irrelevant | 0 | 0 | The paper uses propyzamide in in vitro assays (HTTr, HTPP, ToxCast) to compare Points of Departure (PODs) but does not report quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for the substance itself. |
| popPK | Tediosi_2013 | irrelevant | 0 | 0 | The paper is an environmental fate and transport study modeling herbicide leaching in a catchment, not a toxicokinetic study reporting physiological parameters (half-life, clearance, partition coefficients in tissue) for the substance. |
| popPK | Vinggaard_2000 | irrelevant | 0 | 0 | The paper is an in vitro screening study that identifies propyzamide only as a negative control (no effect on aromatase) and provides no toxicokinetic parameters (half-life, clearance, etc.) for the substance. |
| popPK | Wojtczak_2026 | irrelevant | 0 | 0 | The study is a plant physiology experiment on mung bean seedlings measuring morphological and mitotic effects, not a toxicokinetic study, and reports no kinetic parameters for propyzamide. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpropyzamide%5D&amp;body=Drug%3A%20propyzamide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_propyzamide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
