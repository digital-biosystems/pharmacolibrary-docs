<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;1-Chlorodibenzofuran&quot;}]"></div>

# 1-Chlorodibenzofuran

- **generic name:** 1-Chlorodibenzofuran
- **T3DB:** [T3D2215](http://www.t3db.ca/toxins/T3D2215) · **PubChem:** [CID 55293](https://pubchem.ncbi.nlm.nih.gov/compound/55293)

## About

Chlorinated dibenzofurans (CDFs) are a family of chemical that contain one to eight chlorine atoms attached to the carbon atoms of the parent chemical, dibenzofuran. The CDF family contains 135 individual compounds (known as congeners) with varying harmful health and environmental effects. Of these 135 compounds, those that contain chlorine atoms at the 2,3,7,8-positions of the parent dibenzofuran molecule are especially harmful. …

- **Category:** Pesticide, Industrial/Workplace Toxin, Pollutant, Synthetic Toxin
- **Route of exposure:** inhalation, dermal, oral
- **Sources and uses:** CDFs are created from production of coal tar and during incineration. They are used as insecticides, in the production of PVC, and in industrial bleaching.
- **Mechanism of toxicity:** Halogenated dibenzofurans (PCDFs and PBDFs) bind the aryl hydrocarbon receptor (AhR), which increases its ability to activate transcription in the XRE (xenobiotic resoponse element) promoter region. Specifically AhR binds to the PCDF, translocates it to the nucleus and together with hydrocarbon nuclear translocator (ARNT) and xenobiotic responsive element (XRE) increases the expression of CYP1A1 and aryl hydrocarbon hydroxylase (CYP1B1). …
- **Health effects:** CDFs cause vomiting and diarrhea, anemia, more frequent lung infections, numbness and other effects on the nervous system, and mild changes in the liver. However, there were no permanent liver changes or definite liver damage found in people who ingested CDFs.
- **Carcinogenicity:** IARC group 3, not classifiable as to its carcinogenicity to humans.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D2215">T3DB T3D2215</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 42934-53-2</small></p>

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
| 2026-12-06 00:57 | 1:03 | 0/0/0 | 0/0/0 | 0/0/0 | 11,854/982 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 15 matched, 15 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Brambilla_2007 | irrelevant | 0 | 0 | The paper does not report kinetic parameters for 1-chlorodibenzofuran, as this congener was not among the specific PCDDs and PCDFs (e.g., 2,3,7,8-T4CDF) studied in the study. |
| PGx | Kumar_2012 | not_relevant | 0 | 0 | The paper focuses on structural and biochemical insights into an evolved bacterial enzyme's metabolism of 2-chlorodibenzofuran, not on pharmacogenomic effects of human gene variants on PK/PD parameters. |
| popPK | Mitoma_2015 | irrelevant | 0 | 0 | The paper is a review of the Yusho incident focusing on clinical symptoms and general dioxin/PCB exposure, containing no specific quantitative toxicokinetic parameters for 1-chlorodibenzofuran. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The paper studies pharmacokinetics of usnic, diffractaic, evernic, and barbatic acids, not 1-chlorodibenzofuran. |
| popPK | Wu_2014 | irrelevant | 1 | 0 | The paper studies a mixture of PCDD/Fs in mule ducks and reports trends (correlations with chlorination degree) and qualitative elimination rates, but does not provide specific quantitative kinetic parameters (half-life, k, etc.) for 1-chlorodibenzofuran alone. |
| popPK | Zwiernik_2008 | irrelevant | 0 | 0 | The paper studies 2,3,7,8-TCDF and 2,3,4,7,8-PeCDF, not 1-chlorodibenzofuran. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B1_chlorodibenzofuran%5D&amp;body=Drug%3A%201_chlorodibenzofuran%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_1_chlorodibenzofuran%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
