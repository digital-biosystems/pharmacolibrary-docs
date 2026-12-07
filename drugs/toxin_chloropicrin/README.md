<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Chloropicrin&quot;}]"></div>

# Chloropicrin

- **generic name:** Chloropicrin
- **T3DB:** [T3D4655](http://www.t3db.ca/toxins/T3D4655) · **PubChem:** [CID 6423](https://pubchem.ncbi.nlm.nih.gov/compound/6423)

## About

Chloropicrin, also known as PS, is a chemical compound currently used as a broad-spectrum antimicrobial, fungicide, herbicide, insecticide, and nematicide. Chloropicrin can be absorbed systemically through inhalation, ingestion, and the skin. At high concentrations it is severely irritating to the lungs, eyes, and skin. …

- **Category:** Pesticide, Synthetic Toxin

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4655">T3DB T3D4655</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 76-06-2 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:39285">ChEBI 39285</a></small></p>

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
| 2026-12-06 03:37 | 2:34 | 0/0/0 | 0/0/0 | 0/0/0 | 63,409/2,403 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 13 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barreau_2019 | irrelevant | 0 | 0 | The paper is a case study on sulfuryl fluoride exposure and regulation, where chloropicrin appears only as a co-exposed warning agent without any reported toxicokinetic parameters. |
| popPK | Condie_1994 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Gao_2011 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and mortality data for soil nematodes, not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Guo_2024 | irrelevant | 0 | 0 | The paper uses chloropicrin as a soil fumigant to control fungi and reports efficacy and aflatoxin levels, but provides no toxicokinetic parameters (e.g., half-life, clearance) for chloropicrin itself. |
| popPK | Jaichuedee_2020 | irrelevant | 0 | 0 | The paper studies water disinfection by-products (TCM, BDCM, etc.) and does not mention or measure chloropicrin. |
| popPK | Kloth_2014 | irrelevant | 0 | 0 | The paper is an exposure case study where chloropicrin was detected at levels below the limit of detection (&lt;LOD) in blood, and no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for chloropicrin are reported. |
| popPK | Park_2004 | irrelevant | 0 | 0 | The paper reports fumigation toxicity (LC50) values for cyanohydrins against stored-product pests, using chloropicrin only as a comparator substance, and provides no toxicokinetic parameters for chloropicrin. |
| popPK | Pesonen_2010 | relevant | 6 | 2 | The paper is a review that mentions a specific elimination parameter (urine excretion &gt;50% at 48h) for chloropicrin in mice, but provides no specific rate constants, half-lives, or partition coefficients. |
| popPK | Prudhomme_1999 | irrelevant | 0 | 0 | The paper is a clinical case series reporting exposure symptoms and biomarkers of injury (CK levels) but provides no quantitative toxicokinetic parameters (e.g., half-life, clearance) for chloropicrin. |
| popPK | Schneider_1999 | irrelevant | 0 | 0 | The paper reports mutagenicity assay results (revertant counts) and qualitative mechanistic observations, but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for chloropicrin. |
| popPK | Tsao_2002 | irrelevant | 0 | 0 | The paper reports LC50 values for chloropicrin as a comparator fumigant in insects, but contains no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for the substance. |
| PGx | Wang_2019 | not_relevant | 0 | 0 | The paper is an agricultural field trial regarding soil amendments and rootstock genotypes for apple disease control, not a pharmacogenomic study of human drug metabolism. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchloropicrin%5D&amp;body=Drug%3A%20chloropicrin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_chloropicrin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
