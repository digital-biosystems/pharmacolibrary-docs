<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;1,2,4,9-Tetrachlorodibenzofuran&quot;}]"></div>

# 1,2,4,9-Tetrachlorodibenzofuran

- **generic name:** 1,2,4,9-Tetrachlorodibenzofuran
- **T3DB:** [T3D2442](http://www.t3db.ca/toxins/T3D2442) · **PubChem:** [CID 55106](https://pubchem.ncbi.nlm.nih.gov/compound/55106)

## About

Chlorinated dibenzofurans (CDFs) are a family of chemical that contain one to eight chlorine atoms attached to the carbon atoms of the parent chemical, dibenzofuran. The CDF family contains 135 individual compounds (known as congeners) with varying harmful health and environmental effects. Of these 135 compounds, those that contain chlorine atoms at the 2,3,7,8-positions of the parent dibenzofuran molecule are especially harmful. …

- **Category:** Pesticide, Industrial/Workplace Toxin, Pollutant, Synthetic Toxin
- **Route of exposure:** inhalation, dermal, oral
- **Sources and uses:** CDFs are created from production of coal tar and during incineration. They are used as insecticides, in the production of PVC, and in industrial bleaching.
- **Mechanism of toxicity:** Halogenated dibenzofurans (PCDFs and PBDFs) bind the aryl hydrocarbon receptor (AhR), which increases its ability to activate transcription in the XRE (xenobiotic resoponse element) promoter region. Specifically AhR binds to the PCDF, translocates it to the nucleus and together with hydrocarbon nuclear translocator (ARNT) and xenobiotic responsive element (XRE) increases the expression of CYP1A1 and aryl hydrocarbon hydroxylase (CYP1B1). …
- **Health effects:** CDFs cause vomiting and diarrhea, anemia, more frequent lung infections, numbness and other effects on the nervous system, and mild changes in the liver. However, there were no permanent liver changes or definite liver damage found in people who ingested CDFs.
- **Carcinogenicity:** IARC group 3, not classifiable as to its carcinogenicity to humans.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D2442">T3DB T3D2442</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 83704-24-9</small></p>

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
| 2026-12-06 00:25 | 1:25 | 0/0/0 | 0/0/0 | 0/0/0 | 36,743/3,764 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 8 returned
- **screened:** 5  ·  **relevant:** 5
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `King_1983.pdf` | King FG et al., Physiological model for the pharmacokin…, Toxicology and applied phar… (1983) | popPK | 10 | [10.1016/0041-008x(83)90323-x](https://doi.org/10.1016/0041-008x(83)90323-x) | [6405508](https://pubmed.ncbi.nlm.nih.gov/6405508) | The paper reports a physiological pharmacokinetic model with specific numeric parameters (tissue-to-blood distribution coefficients, intrinsic metabolic clearances) for 2,3,7,8-tetrachlorodibenzofuran in rats, mice, and monkeys. |
| `Ioannou_1983.pdf` | Ioannou YM et al., Toxicity and distribution of 2,3,7,8-te…, Journal of toxicology and e… (1983) | popPK | 9 | [10.1080/15287398309530448](https://doi.org/10.1080/15287398309530448) | [6668609](https://pubmed.ncbi.nlm.nih.gov/6668609) | The paper reports a quantitative whole-body half-life (40 d) and tissue distribution data for 2,3,7,8-tetrachlorodibenzofuran in guinea pigs. |
| `Olson_1994.pdf` | Olson JR et al., Hepatic uptake and metabolism of 2,3,7,…, Fundamental and applied tox… (1994) | popPK | 9 | [10.1006/faat.1994.1069](https://doi.org/10.1006/faat.1994.1069) | [8056209](https://pubmed.ncbi.nlm.nih.gov/8056209) | The paper reports quantitative in vitro hepatic uptake and metabolism rates (pmol/hr/g) for 1249_tetrachlorodibenzofuran (TCDF) in rat and human liver preparations. |
| `DeVito_1995.pdf` | DeVito MJ et al., The importance of pharmacokinetics in d…, Fundamental and applied tox… (1995) | popPK | 8 | [10.1006/faat.1995.1016](https://doi.org/10.1006/faat.1995.1016) | [7713338](https://pubmed.ncbi.nlm.nih.gov/7713338) | The abstract provides the elimination half-life (approximately 2 days) for the subject substance 2,3,7,8-tetrachlorodibenzofuran (TCDF) in mice. |
| `Zwiernik_2008.pdf` | Zwiernik MJ et al., Toxicokinetics of 2,3,7,8-TCDF and 2,3,…, Toxicological sciences : an… (2008) | popPK | 8 | [10.1093/toxsci/kfn118](https://doi.org/10.1093/toxsci/kfn118) | [18566023](https://pubmed.ncbi.nlm.nih.gov/18566023) | The paper reports quantitative elimination half-times and clearance trends for the target substance (2,3,7,8-TCDF) in mink, with specific numeric values for the half-life (&lt; 15 h) provided in the text. |

<sub>queue written 2026-12-06 00:25 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Collins_2020 | irrelevant | 0 | 0 | The paper is a general review on the gut microbiome's role in xenobiotic metabolism and does not contain any kinetic data or parameters for 1249_tetrachlorodibenzofuran. |
| popPK | NJai_2008 | irrelevant | 0 | 0 | The paper is a toxicogenomic study measuring gene expression and tissue concentrations, but it does not report specific quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for TCDF. |
| popPK | Notenboom_2023 | irrelevant | 2 | 0 | The paper focuses on transfer coefficients (fraction to egg) for a mixture of congeners in hens, but does not provide specific toxicokinetic rate constants or half-lives for 1249_tetrachlorodibenzofuran (4,5,6,7-TCDF) as the sole subject, only general congener-specific transfer fractions. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B1249_tetrachlorodibenzofuran%5D&amp;body=Drug%3A%201249_tetrachlorodibenzofuran%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_1249_tetrachlorodibenzofuran%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
