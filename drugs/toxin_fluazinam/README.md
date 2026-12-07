<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Fluazinam&quot;}]"></div>

# Fluazinam

- **generic name:** Fluazinam
- **T3DB:** [T3D3842](http://www.t3db.ca/toxins/T3D3842) · **PubChem:** [CID 91731](https://pubchem.ncbi.nlm.nih.gov/compound/91731)

## About

Fluazinam is a broad-spectrum fungicide used in agriculture. It is classed as a diarylamine and more specifically an arylaminopyridine. The mode of action involves the compound being an extremely potent uncoupler of oxidative phosphorylation in mitochondria and also having high reactivity with thiols. …

- **Category:** Synthetic Toxin, Pesticide
- **Route of exposure:** inhalation and dermal contact.
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Health effects:** Fluazinam increases the risks of thyroid gland follicular cell and hepatocellular tumors in rats and mice. According to The Cancer Assessment Review Committee (CARC), there is suggestive evidence of carcinogenicity, but not sufficient to assess human carcinogenic potential.
- **Carcinogenicity:** Not listed by IARC.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3842">T3DB T3D3842</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 79622-59-6</small></p>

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
| 2026-12-06 12:39 | 2:40 | 0/0/0 | 0/0/0 | 0/0/0 | 63,443/2,122 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Duan_2026.pdf` | Duan X et al., Biological activity of seven fungicides…, Plant disease (2026) | pd | 4 | [10.1094/PDIS-05-26-1060-RE](https://doi.org/10.1094/PDIS-05-26-1060-RE) | [42950227](https://www.ncbi.nlm.nih.gov/pubmed/42950227) | metadata signals extractable PD data (EC50) |
| `Shi_2026.pdf` | Shi Y et al., Integrating Multi-Omics Data Reveals th…, Phytopathology (2026) | pd | 4 | [10.1094/PHYTO-10-25-0350-R](https://doi.org/10.1094/PHYTO-10-25-0350-R) | [41951556](https://www.ncbi.nlm.nih.gov/pubmed/41951556) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-06 12:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Brandt_1992 | irrelevant | 0 | 0 | The paper reports on the mechanism of mitochondrial uncoupling and physicochemical properties (pKA, partition coefficient) of fluazinam derivatives, not toxicokinetic parameters like half-life, clearance, or volume of distribution. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper reports residue levels in plant tissue and dietary risk assessments, not toxicokinetic parameters such as half-life, clearance, or bioaccumulation in animals or humans. |
| popPK | Duan_2026 | irrelevant | 0 | 0 | The paper reports in vitro antifungal toxicity (EC50) values of fluazinam against a fungus, which is a pharmacological/biological activity assay, not toxicokinetic parameters for the fungicide itself in a host animal or human. |
| popPK | Malandrakis_2020 | irrelevant | 0 | 0 | The paper investigates fungicidal efficacy of silver nanoparticles and fluazinam against a fungal pathogen, containing no toxicokinetic data for fluazinam. |
| popPK | Peng_2026 | irrelevant | 0 | 0 | The paper reports molecular binding affinity (Kd) of fluazinam to ATP synthase subunits in a fungus, which is a mechanism of action study, not a toxicokinetic study involving disposition parameters (e.g., half-life, clearance) in a whole organism. |
| popPK | Shang_2020 | irrelevant | 0 | 0 | The paper is a transcriptomic analysis of gene expression in mites exposed to fluazinam and does not report any quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Shi_2026 | irrelevant | 0 | 0 | The paper studies ferimzone in fungal pathogens, with fluazinam only mentioned as a structural analog for binding affinity comparison, not as the subject of toxicokinetic analysis. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The paper reports on mitochondrial bioenergetics, gene expression, and behavioral responses in zebrafish larvae but does not provide any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for fluazinam. |
| popPK | Wehrli_2024 | irrelevant | 0 | 0 | The abstract describes toxicity effects (mortality, reproduction) but contains no quantitative toxicokinetic parameters such as half-life, rate constants, or partition coefficients for fluazinam. |
| popPK | Wei_2026 | irrelevant | 0 | 0 | The paper focuses on the formulation, release kinetics, and bioefficacy of a fluazinam microcapsule, containing no toxicokinetic parameters for the substance in a biological system. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper reports fungicidal activity and cell toxicity in a fungus, not toxicokinetic parameters in humans or animals. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper reports toxicological potency (LC50) values for fluazinam formulations in zebrafish, which are endpoints of exposure and toxicity, not quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The paper focuses on fungal resistance to fungicides and reports no toxicokinetic parameters for fluazinam. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfluazinam%5D&amp;body=Drug%3A%20fluazinam%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_fluazinam%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
