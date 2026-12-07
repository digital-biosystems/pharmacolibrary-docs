<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Paclobutrazol&quot;}]"></div>

# Paclobutrazol

- **generic name:** Paclobutrazol
- **T3DB:** [T3D3897](http://www.t3db.ca/toxins/T3D3897) · **PubChem:** [CID 73671](https://pubchem.ncbi.nlm.nih.gov/compound/73671)

## About

Paclobutrazol (PBZ) is a plant growth retardant and triazole fungicide. It is a known antagonist of the plant hormone gibberellin. It acts by inhibiting gibberellin biosynthesis, reducing internodial growth to give stouter stems, increasing root growth, causing early fruitset and increasing seedset in plants such as tomato and pepper. …

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3897">T3DB T3D3897</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 76738-62-0 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:73162">ChEBI 73162</a></small></p>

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
| 2026-12-06 14:55 | 5:16 | 0/0/0 | 0/0/0 | 0/0/0 | 77,305/2,730 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 19 matched, 19 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Li_2024.pdf` | Li X et al., Construction of a physiologically based…, Toxicology (2024) | popPK | 10 | [10.1016/j.tox.2024.153841](https://doi.org/10.1016/j.tox.2024.153841) | [38796053](https://pubmed.ncbi.nlm.nih.gov/38796053) | The paper reports the construction of a PBPK model and pharmacokinetic experiments in rats, but the specific numeric parameter values (clearance, half-life, etc.) are not present in the provided text evidence. |

<sub>queue written 2026-12-06 14:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chen_2023 | irrelevant | 2 | 5 | The paper reports degradation half-lives in a food processing environment (Chinese cabbage pickling) rather than toxicokinetic parameters in human or animal biological systems. |
| popPK | Costa_2026 | irrelevant | 0 | 0 | The paper is a dietary risk assessment modeling intake and exposure, containing no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for paclobutrazol. |
| popPK | Ding_2009 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Hallahan_1988 | irrelevant | 2 | 0 | The paper reports biochemical binding constants (Km) and IC50 values for an enzyme in plant tissues (Cucurbita maxima), not toxicokinetic parameters (half-life, clearance, partition coefficients) for paclobutrazol in a whole organism. |
| popPK | Jacobsen_1993 | irrelevant | 0 | 0 | The paper describes the genetic interaction between paclobutrazol and the SPINDLY locus in Arabidopsis plants, reporting phenotypic and genetic data rather than toxicokinetic parameters. |
| popPK | Kim_2017 | irrelevant | 0 | 0 | The study measures pesticide residue decline in plant tissue (amaranth) and is not a toxicokinetic study in biological systems (humans or animals). |
| popPK | Leiva_2019 | irrelevant | 0 | 0 | The paper reports soil sorption coefficients (KF) for paclobutrazol, which are environmental partitioning parameters, not the toxicokinetic parameters (e.g., half-life, clearance, tissue partitioning in vivo) required. |
| popPK | Li_2012 | irrelevant | 0 | 0 | The paper is a toxicology study on reproductive effects in fish and contains no quantitative toxicokinetic parameters (half-life, clearance, rate constants, etc.) for paclobutrazol. |
| popPK | Li_2024 | relevant | 10 | 2 | The paper reports the construction of a PBPK model and pharmacokinetic experiments in rats, but the specific numeric parameter values (clearance, half-life, etc.) are not present in the provided text evidence. |
| popPK | Liu_2015 | irrelevant | 2 | 10 | The paper reports the environmental half-life of paclobutrazol in soil (20.64 days) and residues in potato, which are environmental/food safety parameters, not toxicokinetic parameters (metabolism, absorption, elimination) in humans or animals. |
| popPK | Ramoutar_2010 | irrelevant | 0 | 0 | The paper reports toxicity (LD50) and synergism data, not toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for paclobutrazol. |
| PGx | Rood_1990 | not_relevant | 5 | 5 | The paper demonstrates a pharmacodynamic effect (growth inhibition) of paclobutrazol differing between genotypes, but it lacks quantitative pharmacokinetic/pharmacodynamic modeling or fitted effect sizes. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and mechanistic endpoints (gene expression, enzyme activity) but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for paclobutrazol. |
| popPK | Xu_2020 | irrelevant | 0 | 0 | The study measures changes in neurotransmitter levels and turnover as neurotoxic endpoints in mice, but does not report quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for paclobutrazol. |
| PGx | Yue_2022 | not_relevant | 0 | 0 | The paper investigates general hepatorenal toxicity mechanisms in rats using metabolomics and network pharmacology, with no report of specific genetic variants or genotypes altering the PK/PD of paclobutrazol. |
| popPK | de_2004 | irrelevant | 0 | 0 | The paper reports developmental toxicity outcomes (behavior, survival, weight) but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for paclobutrazol. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaclobutrazol%5D&amp;body=Drug%3A%20paclobutrazol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_paclobutrazol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
