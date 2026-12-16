<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Dimethomorph&quot;}]"></div>

# Dimethomorph

- **generic name:** Dimethomorph
- **T3DB:** [T3D4495](http://www.t3db.ca/toxins/T3D4495) · **PubChem:** [CID 86298](https://pubchem.ncbi.nlm.nih.gov/compound/86298)

## About

Dimethomorph is a fungicide effective against Oomycetes in vines, tomatoes and other crops with an systemic affect and good protective activity. It is also a lipid synthesis inhibitor.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4495">T3DB T3D4495</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 110488-70-5</small></p>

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
| 2026-12-06 07:25 | 6:04 | 0/0/0 | 0/0/0 | 0/0/0 | 112,987/2,889 | einfracz / qwen3.8-27b | 7 | 1/6 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 19 matched, 19 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fu_2024.pdf` | Fu Y et al., Biological activity and systemic transl…, Pest management science (2024) | pd | 4 | [10.1002/ps.8388](https://doi.org/10.1002/ps.8388) | [39180167](https://www.ncbi.nlm.nih.gov/pubmed/39180167) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-06 07:25 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper reports fungicidal activity (EC50) for new derivatives, using dimethomorph only as a reference comparator for efficacy, with no toxicokinetic data provided. |
| popPK | Fan_2021 | irrelevant | 0 | 0 | The paper reports developmental toxicity (LC50, deformity rates) in zebrafish but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for dimethomorph. |
| popPK | Fu_2024 | irrelevant | 0 | 0 | The paper studies the fungicide picarbutrazox, with dimethomorph serving only as a reference comparator for efficacy, and no toxicokinetic parameters for dimethomorph are reported. |
| popPK | Gong_2024 | irrelevant | 2 | 1 | The paper reports enzyme inhibition kinetics (IC50) for dimethomorph, not toxicokinetic disposition parameters (half-life, clearance, etc.). |
| PGx | Halwachs_2016 | not_relevant | 0 | 0 | The paper investigates in vitro transporter interactions with dimethomorph but does not report pharmacogenomic effects on PK/PD parameters in humans or a genetic context. |
| popPK | Huang_2023 | irrelevant | 1 | 1 | The study identifies in vitro metabolites of dimethomorph using human liver microsomes but does not report quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for the parent substance. |
| popPK | Kabir_2018 | irrelevant | 0 | 0 | The paper reports residue dissipation half-lives in Swiss chard (plant), not toxicokinetic parameters (half-life, clearance, partition coefficient) in a biological organism. |
| PGx | Kuhnert_2020 | not_relevant | 0 | 0 | The study investigates the AhR-mediated induction of bABCG2 by pesticides and explicitly reports that dimethomorph had no impact on the measured parameters; it does not report a pharmacogenomic effect of a genetic variant on dimethomorph PK/PD. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper reports fungicidal efficacy and EC50 values for novel compounds, with dimethomorph used only as a positive control for activity, and contains no toxicokinetic parameters for dimethomorph. |
| popPK | Malhat_2025 | irrelevant | 0 | 0 | The paper is an environmental monitoring study reporting pesticide residue concentrations in onions and dietary risk assessments, containing no toxicokinetic parameters for dimethomorph. |
| popPK | Orton_2011 | irrelevant | 0 | 0 | The paper reports in vitro androgen receptor antagonism (IC20 values) for dimethomorph, which is a toxicodynamic/endocrine disruption parameter, not a toxicokinetic parameter such as half-life, clearance, or bioavailability. |
| popPK | Park_2016 | irrelevant | 0 | 0 | The paper is a food exposure and risk assessment study reporting pesticide residue levels and estimated daily intakes, with no toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for dimethomorph. |
| popPK | Polledri_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Polledri_2021 | irrelevant | 0 | 0 | The paper reports hair concentration levels (biomonitoring) for exposure assessment but contains no toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Scholze_2020 | relevant | 7 | 2 | The paper develops a PBK model for dimethomorph in rats and reports measured fetal concentrations in the main text, but specific kinetic parameter values (e.g., clearance rates, Kp) are referenced as being in tables or derived from external EFSA data, limiting direct extractability of standalone numeric parameters. |
| popPK | Wang_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Wang_2022 | not_relevant | 0 | 0 | The paper investigates the metabolic mechanism of dimethomorph by CYP3A, but does not report any pharmacogenomic effect (gene variant/genotype differences) on PK or PD parameters. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper is an ecotoxicological study reporting LC50, oxidative stress markers, and gene expression changes, but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for dimethomorph. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdimethomorph%5D&amp;body=Drug%3A%20dimethomorph%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_dimethomorph%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
