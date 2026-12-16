<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Tutin&quot;}]"></div>

# Tutin

- **generic name:** Tutin
- **T3DB:** [T3D3089](http://www.t3db.ca/toxins/T3D3089) · **PubChem:** [CID 75729](https://pubchem.ncbi.nlm.nih.gov/compound/75729)

## About

Tutin is a plant toxin found in the tutu plant (genus Coriaria). It has powerful convulsant effects.

- **Category:** Plant Toxin, Natural Toxin
- **Route of exposure:** oral (ingestion), dermal
- **Sources and uses:** Tutin is a plant toxin found in the tutu plant (genus Coriaria).
- **Mechanism of toxicity:** Tutin is a potent antagonist of the glycine receptor.
- **Health effects:** Tutin has powerful convulsant effects.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3089">T3DB T3D3089</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 2571-22-4</small></p>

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
| 2026-12-06 21:23 | 2:17 | 0/0/0 | 0/0/0 | 0/0/0 | 78,985/2,462 | ollama / glm-5.3-flash | 4 | 2/2 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fields_2014.pdf` | Fields BA et al., Human pharmacokinetic study of tutin in…, Food and chemical toxicolog… (2014) | popPK | 8 | [10.1016/j.fct.2014.07.032](https://doi.org/10.1016/j.fct.2014.07.032) | [25084484](https://pubmed.ncbi.nlm.nih.gov/25084484) | Human oral pharmacokinetic study of tutin with a two-site absorption model, but the numeric PK parameter values (rate constants, Cmax, tmax) are not included in the provided evidence. |

<sub>queue written 2026-12-06 21:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Fields_2014 | relevant | 8 | 2 | Human oral pharmacokinetic study of tutin with a two-site absorption model, but the numeric PK parameter values (rate constants, Cmax, tmax) are not included in the provided evidence. |
| popPK | Li_2021 | irrelevant | 2 | 1 | Insecticidal efficacy/immune-response study with no toxicokinetic parameters (no half-life, rate constants, clearance, or partition data), so no numeric kinetic values are present. |
| popPK | Masuda_2011 | irrelevant | 0 | 0 | "Tutu" is an orchid cultivar (Odontoglossum Harvengtense 'Tutu'), not the substance tutin; the paper reports cytotoxicity/anti-inflammatory fractions with no toxicokinetic parameters for tutin. |
| popPK | Pérez_2011 | irrelevant | 2 | 3 | This is a computational VCD/conformational and electrophysiological (GABA/glycine receptor blockade) study; no toxicokinetic parameters (half-life, clearance, rate constants, partition coefficients) for tutin are reported — the percentages are receptor inhibition, not disposition data. |
| popPK | Vuko_2022 | irrelevant | 0 | 0 | "Tutin" here is only a botanical author citation (Portenschlagiella ramosissima (Port.) Tutin); the paper is a phytochemical analysis of plant volatiles with no toxicokinetic parameters for the toxin tutin. |
| PGx | Warnich_2011 | not_relevant | 0 | 0 | Review of pharmacogenomics in South Africa; no data on tutin PK/PD effects. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btutin%5D&amp;body=Drug%3A%20tutin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_tutin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
