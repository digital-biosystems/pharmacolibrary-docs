<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Pyraclostrobin&quot;}]"></div>

# Pyraclostrobin

- **generic name:** Pyraclostrobin
- **T3DB:** [T3D3914](http://www.t3db.ca/toxins/T3D3914) · **PubChem:** [CID 6422843](https://pubchem.ncbi.nlm.nih.gov/compound/6422843)

## About

Pyraclostrobin is a broad spectrum foliar fungicide belonging to the strobilurin chemical class. It acts by inhibition of mitochondrial respiration. This leads to a reduction of the available ATP quantity in the fungal cell. …

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3914">T3DB T3D3914</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 175013-18-0 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:78780">ChEBI 78780</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="other animal" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Morrison_2016_reference](drugs/toxin_pyraclostrobin/Pyraclostrobin_Morrison2016_reference.md) | — | 1-compartment (no model) | 0 | Morrison SA et al., Development of Helisoma trivolvis pond…, Environmental toxicology an… (2016) | [10.1002/etc.3400](https://doi.org/10.1002/etc.3400) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 21:00 | 5:47 | 0/1/0 | 0/0/0 | 0/0/0 | 153,331/8,046 | einfracz / qwen3.8-27b | 12 | 0/4 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 56 matched, 49 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Morrison_2016.pdf` | Morrison SA et al., Development of Helisoma trivolvis pond…, Environmental toxicology an… (2016) | popPK | 9 | [10.1002/etc.3400](https://doi.org/10.1002/etc.3400) | [26876158](https://pubmed.ncbi.nlm.nih.gov/26876158) | The paper reports specific quantitative toxicokinetic parameters for pyraclostrobin, including a tissue half-life of approximately 15 hours and bioconcentration factors, in Helisoma trivolvis snails. |
| `Zhang_2025.pdf` | Zhang S et al., Beyond application: How soil physicoche…, Ecotoxicology and environme… (2025) | popPK | 5 | [10.1016/j.ecoenv.2025.118887](https://doi.org/10.1016/j.ecoenv.2025.118887) | [40829279](https://pubmed.ncbi.nlm.nih.gov/40829279) | The paper reports qualitative findings on pyraclostrobin uptake, retention, and bioavailability in rubber trees (an organism), which falls under toxicokinetic concepts, but provides no specific quantitative kinetic parameters (half-lives, rate constants, or partition coefficients) in the text or evidence provided. |
| `Kovačević_2022.pdf` | Kovačević M et al., Comprehensive study of the effects of s…, Ecotoxicology (London, Engl… (2022) | pd | 5 | [10.1007/s10646-022-02609-4](https://doi.org/10.1007/s10646-022-02609-4) | [36462129](https://www.ncbi.nlm.nih.gov/pubmed/36462129) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-06 20:58 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alokail_2023 | irrelevant | 0 | 0 | The paper is a survey of pesticide residue concentrations in crops (exposure study) and reports no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for pyraclostrobin. |
| popPK | Birolli_2024 | irrelevant | 0 | 0 | The paper describes an analytical method for detecting pesticides and their metabolites in serum (biomonitoring) but does not report any quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for pyraclostrobin. |
| popPK | Chirgwin_2022 | irrelevant | 0 | 0 | The paper reports sublethal biological effects (survival, lifespan, fecundity) and endosymbiont densities in aphids, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for pyraclostrobin. |
| popPK | Cui_2026 | relevant | 4 | 0 | The paper describes the qualitative elimination pathways (fecal excretion) of pyraclostrobin in rats, but no quantitative kinetic parameters (such as half-life, clearance, or rate constants) are provided in the evidence. |
| popPK | Ernst_2018 | irrelevant | 0 | 0 | The paper reports environmental occurrence and concentrations of pesticide residues in fish tissue, not toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for pyraclostrobin. |
| PGx | Fernández-Ortuño_2012 | not_relevant | 0 | 0 | The study examines fungal resistance to pyraclostrobin (a fungicide) via genetic mutations in Botrytis cinerea, which is an agricultural biological response rather than a human pharmacogenomic effect on a PK/PD parameter. |
| popPK | Hoppin_2017 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting associations between pesticide use and respiratory symptoms, containing no quantitative toxicokinetic parameters (half-life, clearance, etc.) for pyraclostrobin. |
| PGx | Jang_2026 | not_relevant | 0 | 0 | The paper reports fungicide resistance in a fungal pathogen (Botrytis cinerea), not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of pyraclostrobin in a treated host (human or other organism). |
| PGx | Kim_2021 | not_relevant | 0 | 0 | The study investigates the developmental toxicity and gene expression changes (e.g., nppa, cyp24a1) induced by pyraclostrobin in zebrafish, not how genetic variants alter the PK or PD of the drug itself. |
| popPK | Li_2025 | irrelevant | 2 | 0 | The paper focuses on toxicity endpoints (LC50, EC50) and structure-activity relationships (Log P, BCF) rather than kinetic parameters (half-life, rate constants, clearance) for pyraclostrobin. |
| PGx | Rodriguez-Salamanca_2015 | not_relevant | 0 | 0 | The paper reports agricultural efficacy of fungicides against a plant pathogen, not human pharmacogenomics or PK/PD parameters. |
| popPK | Stibbe_2022 | irrelevant | 0 | 0 | The study reports antimicrobial activity and general toxicity outcomes in C. elegans but provides no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for pyraclostrobin. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper reports environmental dissipation half-lives (DT50) on strawberry plants, not biological toxicokinetic parameters (e.g., elimination rate, clearance) in living organisms (humans or animals). |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper studies pesticide migration in bananas, not toxicokinetic parameters in human or animal subjects. |
| popPK | Zhang_2025 | relevant | 5 | 0 | The paper reports qualitative findings on pyraclostrobin uptake, retention, and bioavailability in rubber trees (an organism), which falls under toxicokinetic concepts, but provides no specific quantitative kinetic parameters (half-lives, rate constants, or partition coefficients) in the text or evidence provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpyraclostrobin%5D&amp;body=Drug%3A%20pyraclostrobin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_pyraclostrobin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 20:58 UTC</sub>
