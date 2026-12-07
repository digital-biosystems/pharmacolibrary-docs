<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Rimsulfuron&quot;}]"></div>

# Rimsulfuron

- **generic name:** Rimsulfuron
- **T3DB:** [T3D4535](http://www.t3db.ca/toxins/T3D4535) · **PubChem:** [CID 91779](https://pubchem.ncbi.nlm.nih.gov/compound/91779)

## About

Rimsulfuron is a herbicide for annual grass and annual broad-leaved weed control in maize, potatoes and other crops. It is selective, systemic, and absorbed through foliage and roots and translocated into the plant. It is an acetolactate synthase (ALS) inhibitor.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4535">T3DB T3D4535</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 122931-48-0</small></p>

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
| 2026-12-06 22:07 | 3:10 | 0/0/0 | 0/0/0 | 0/0/0 | 52,933/1,955 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 13 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abit_2013 | not_relevant | 2 | 5 | The study examines herbicide metabolism in resistant plant lines, which is an agricultural toxicology study, not a human pharmacogenomic study of a drug. |
| popPK | Gafni_2024 | irrelevant | 0 | 0 | The study focuses on dose-response efficacy and resistance mechanisms in weeds, reporting no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for rimsulfuron. |
| PGx | Halwachs_2016 | not_relevant | 0 | 0 | The paper investigates the interaction of rimsulfuron with the ABCG2 transporter in an in vitro rabbit placenta model, reporting transporter inhibition/substrate status, but does not report any pharmacogenomic effect (genotype variation) on a PK or PD parameter in humans or animals. |
| PGx | Kuhnert_2020 | not_relevant | 0 | 0 | The paper investigates the effect of pesticide exposure on gene expression and transporter activity, not the effect of a gene variant/genotype on the PK/PD of rimsulfuron. |
| popPK | Osuna_2003 | irrelevant | 0 | 0 | The paper studies imazapyr resistance in a plant (Aster squamatus) and rimsulfuron is only mentioned as a comparator herbicide for cross-resistance; no kinetic parameters for rimsulfuron in an animal or human subject are reported. |
| PGx | Papapanagiotou_2025 | not_relevant | 0 | 0 | The paper investigates herbicide resistance in a plant species (giant foxtail) through metabolism mechanisms, not a human pharmacogenomic effect on a PK or PD parameter. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper studies nicosulfuron resistance in weeds and only mentions rimsulfuron as a cross-resistance test where no kinetic parameters were measured. |
| popPK | Zhan_2026 | irrelevant | 0 | 0 | The paper investigates herbicide resistance mechanisms in weeds and does not report any toxicokinetic parameters (half-life, clearance, etc.) for rimsulfuron or any other substance. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brimsulfuron%5D&amp;body=Drug%3A%20rimsulfuron%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_rimsulfuron%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
