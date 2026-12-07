<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;6-Methyl-1,3,8-trichlorodibenzofuran&quot;}]"></div>

# 6-Methyl-1,3,8-trichlorodibenzofuran

- **generic name:** 6-Methyl-1,3,8-trichlorodibenzofuran
- **T3DB:** [T3D2325](http://www.t3db.ca/toxins/T3D2325) · **PubChem:** [CID 114900](https://pubchem.ncbi.nlm.nih.gov/compound/114900)

## About

Chlorinated dibenzofurans (CDFs) are a family of chemical that contain one to eight chlorine atoms attached to the carbon atoms of the parent chemical, dibenzofuran. The CDF family contains 135 individual compounds (known as congeners) with varying harmful health and environmental effects. Of these 135 compounds, those that contain chlorine atoms at the 2,3,7,8-positions of the parent dibenzofuran molecule are especially harmful. …

- **Category:** Pesticide, Industrial/Workplace Toxin, Pollutant, Synthetic Toxin
- **Route of exposure:** inhalation, dermal, oral
- **Sources and uses:** CDFs are created from production of coal tar and during incineration. They are used as insecticides, in the production of PVC, and in industrial bleaching.
- **Mechanism of toxicity:** Halogenated dibenzofurans (PCDFs and PBDFs) bind the aryl hydrocarbon receptor (AhR), which increases its ability to activate transcription in the XRE (xenobiotic resoponse element) promoter region. Specifically AhR binds to the PCDF, translocates it to the nucleus and together with hydrocarbon nuclear translocator (ARNT) and xenobiotic responsive element (XRE) increases the expression of CYP1A1 and aryl hydrocarbon hydroxylase (CYP1B1). …
- **Health effects:** CDFs cause vomiting and diarrhea, anemia, more frequent lung infections, numbness and other effects on the nervous system, and mild changes in the liver. However, there were no permanent liver changes or definite liver damage found in people who ingested CDFs.
- **Carcinogenicity:** No indication of carcinogenicity (not listed by IARC).

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D2325">T3DB T3D2325</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 118174-38-2</small></p>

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
| 2026-12-06 02:16 | 1:22 | 0/0/0 | 0/0/0 | 0/0/0 | 30,441/1,172 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Astroff_1988 | irrelevant | 0 | 0 | The paper reports pharmacological potency (ED50) and receptor binding data, but contains no toxicokinetic parameters such as half-life, clearance, or rate constants for 6-methyl-1,3,8-trichlorodibenzofuran. |
| popPK | Fretland_2004 | irrelevant | 0 | 0 | The paper investigates receptor binding and gene induction (CYP1A1) in cell lines and does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for 6-MCDF. |
| popPK | Merchant_1992 | irrelevant | 0 | 0 | The paper investigates the mechanism of action (receptor binding and gene expression) of 6-methyl-1,3,8-trichlorodibenzofuran as an antagonist, reporting no quantitative toxicokinetic parameters (half-life, clearance, etc.). |
| popPK | Merchant_1993 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on gene expression and receptor binding in MCF-7 cells, reporting no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for the subject substance. |
| popPK | Piskorska-Pliszczynska_1991 | irrelevant | 0 | 0 | The paper investigates receptor binding affinities (KD, Bmax) and biological activity, not toxicokinetic parameters such as half-life, clearance, or distribution for 6-methyl-1,3,8-trichlorodibenzofuran. |
| popPK | Safe_1991 | irrelevant | 0 | 0 | The paper focuses on the antioestrogenic mechanism of action and receptor binding, reporting no quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for 6-methyl-1,3,8-trichlorodibenzofuran. |
| PGx | Schulz_2012 | not_relevant | 0 | 0 | The study investigates the immunological effects of AhR ligands in a wild-type mouse model without analyzing the impact of any gene variant or genotype on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Yao_1992 | irrelevant | 0 | 0 | The paper reports pharmacodynamic effects (enzyme induction/inhibition) rather than quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for 6-methyl-1,3,8-trichlorodibenzofuran. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B6_methyl_138_trichlorodibenzofuran%5D&amp;body=Drug%3A%206_methyl_138_trichlorodibenzofuran%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_6_methyl_138_trichlorodibenzofuran%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
