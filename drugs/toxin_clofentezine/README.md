<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Clofentezine&quot;}]"></div>

# Clofentezine

- **generic name:** Clofentezine
- **T3DB:** [T3D3811](http://www.t3db.ca/toxins/T3D3811) · **PubChem:** [CID 73670](https://pubchem.ncbi.nlm.nih.gov/compound/73670)

## About

Clofentezine is an acaricide used for the residual control of mites. It acts primarily as an ovicide, with some activity on early motile stages. Used on a wide range of crops – apples, pears, stone fruit, nuts, ornamentals, almonds etc. …

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Health effects:** No adverse health effects attributable to clofentezine were detecte during medical surveillance between 1985 and 2004 in workers at a plant manufacturing clofentezine. The medical examination included an extensive physical examination (including height, body weight, skin, ear, nose and throat, and respiratory, nervous, alimentary, reticulo-endothelial and cardiovascular systems, and locomotion) and specific tests for blood pressure and vision. …
- **Carcinogenicity:** Not listed by IARC.
- **Acute toxicity:** Oral (rat) > 5200 mg/kg
Dermal (rat) > 2100 mg/kg
Inhalation (rat) > 0.89 (mg/l)

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3811">T3DB T3D3811</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 74115-24-5 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:39315">ChEBI 39315</a></small></p>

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
| 2026-12-06 06:40 | 4:37 | 0/0/0 | 0/0/0 | 0/0/0 | 183,411/3,604 | einfracz / qwen3.8-27b | 8 | 0/8 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 29 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dosne_2023.pdf` | Dosne AG et al., Population pharmacokinetics and exposur…, British journal of clinical… (2023) | pd | 5 | [10.1111/bcp.15628](https://doi.org/10.1111/bcp.15628) | [36484341](https://www.ncbi.nlm.nih.gov/pubmed/36484341) | metadata signals extractable PD data (exposure-response) |

<sub>queue written 2026-12-06 06:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aviles_2003 | irrelevant | 0 | 0 | The paper studies Pseudomonas aeruginosa infection in mice and does not involve clofentezine or report any toxicokinetic parameters for it. |
| popPK | Bauhs_2006 | irrelevant | 0 | 0 | The paper discusses a radiological dosimeter and does not mention clofentezine or its toxicokinetics. |
| popPK | Chase_2018 | irrelevant | 0 | 0 | The paper reports pulmonary function data in human heart failure patients and does not mention or measure clofentezine. |
| popPK | Chowdhary_2016 | irrelevant | 0 | 0 | The paper is a clinical case report on esophageal atresia surgery and contains no toxicokinetic parameters for clofentezine or any other substance. |
| popPK | Dosne_2023 | irrelevant | 0 | 0 | no_text gate: only 148 chars of text extracted (&lt; 400) |
| popPK | James_2013 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Kesavelu_2020 | irrelevant | 0 | 0 | The paper discusses bowel preparation efficacy using senna and probiotics in children and does not contain any toxicokinetic data for clofentezine. |
| popPK | Lam_2013 | irrelevant | 0 | 0 | The paper investigates the pulmonary toxicity of lunar dust in rats and does not mention clofentezine or report any kinetic parameters for it. |
| popPK | Lam_2023 | irrelevant | 0 | 0 | The paper is a review of particle-induced lung pathogenesis in rats and does not report any toxicokinetic parameters for clofentezine. |
| popPK | Li_2006 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Li_2014 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) data for clofentezine, but contains no toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Marchal_2026 | irrelevant | 0 | 0 | The paper studies the effects of lunar dust on a 3D airway model and does not mention or measure any kinetic parameters for clofentezine. |
| popPK | Nair_2022 | irrelevant | 0 | 0 | The paper describes a surgical technique (mini-incision parotidectomy) and clinical outcomes in patients, with no mention of clofentezine or any toxicokinetic parameters. |
| popPK | Roos_2026 | irrelevant | 0 | 0 | The paper is a study protocol for a target trial emulation comparing hemodiafiltration and hemodialysis in patients with kidney failure, and does not report toxicokinetic parameters for clofentezine. |
| popPK | Spizizen_1975 | irrelevant | 0 | 0 | The paper studies the effects of solar UV radiation on bacteria and bacteriophage, and contains no data on clofentezine toxicokinetics. |
| popPK | Taylor_1975 | irrelevant | 0 | 0 | The paper describes space radiation exposure and dosimetry for biological species, with no mention of clofentezine or its toxicokinetics. |
| popPK | Tsedilin_2024 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of vindeburnol, not clofentezine. |
| popPK | Tullis_2009 | irrelevant | 0 | 0 | The paper reports kinetic parameters for Hepatitis C Virus clearance using a lectin affinity plasmapheresis system and does not contain any data for the substance clofentezine. |
| popPK | Uchida_2018 | irrelevant | 0 | 0 | The paper is a review of everolimus in kidney transplant recipients and does not contain any data or parameters for clofentezine. |
| popPK | Yorulmaz-Salman_2014 | irrelevant | 0 | 0 | The paper reports cross-resistance (LC50) and detoxifying enzyme activities for the spiromesifen-resistant mite population, not toxicokinetic parameters for clofentezine itself. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for patisiran (ALN-18328) in humans, not for clofentezine. |
| PGx | Zhang_2020 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics and pharmacodynamics of patisiran in hATTR amyloidosis and does not investigate clofentezine or report pharmacogenomic effects on its PK/PD parameters. |
| PGx | Zhang_2021 | not_relevant | 0 | 0 | The paper is a case report regarding stent thrombosis and mentions CYP2C19 status in the context of antiplatelet therapy (likely clopidogrel), but it does not report any pharmacokinetic or pharmacodynamic data for clofentezine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bclofentezine%5D&amp;body=Drug%3A%20clofentezine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_clofentezine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
