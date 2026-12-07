<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Quintozene&quot;}]"></div>

# Quintozene

- **generic name:** Quintozene
- **T3DB:** [T3D4534](http://www.t3db.ca/toxins/T3D4534) · **PubChem:** [CID 6720](https://pubchem.ncbi.nlm.nih.gov/compound/6720)

## About

Quintozene, also known as pentachloronitrobenzene, is a registered fungicide formally derived from nitrobenzene used as soil fungicide on lawns and ornamental crops, as a seed treatment of field crops and vegetables (e.g., barley, corn, cotton, oats, rice, and wheat), and as a slime inhibitor in industrial waters. It is also used to prevent the formation of slime in industrial waters. It is either an off-white or yellow solid, depending on its purity, with a musty odor. …

- **Category:** Pesticide, Industrial/Workplace Toxin, Pollutant, Airborne Pollutant, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Carcinogenicity:** IARC group 3, not classifiable as to its carcinogenicity to humans.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4534">T3DB T3D4534</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 82-68-8 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:34908">ChEBI 34908</a></small></p>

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
| 2026-12-06 22:00 | 1:58 | 0/0/0 | 0/0/0 | 0/0/0 | 73,831/2,326 | einfracz / qwen3.8-27b | 2 | 2/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 18 matched, 18 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `unknown_1993.pdf` | unknown, NTP Toxicology and Carcinogenesis Studi…, National Toxicology Program… (1993) | popPK | 10 |  | [12616284](https://pubmed.ncbi.nlm.nih.gov/12616284) | The paper describes toxicokinetic parameters (AUC, elimination rate, metabolite formation) for pentachloroanisole in rats and mice, but the specific numeric values are referred to as being in Appendix H, which is not included in the provided evidence. |

<sub>queue written 2026-12-06 22:00 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bustamante_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Clary_2003 | irrelevant | 0 | 0 | This is an epidemiological study examining the association between pesticide exposure and mortality, containing no toxicokinetic parameters or quantitative kinetic data for quintozene or any other substance. |
| popPK | Gaines_1986 | irrelevant | 1 | 1 | The paper reports LD50 values (acute toxicity/mortality) for quintozene but does not provide quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Gibson_2020 | irrelevant | 0 | 0 | The paper is a review of predictive models for persistent organic pollutants in the Arctic, and quintozene is mentioned only as the parent compound of a different substance (pentachlorothiophenol) which is the subject of the model entry; no kinetic parameters for quintozene itself are reported. |
| popPK | Haith_2003 | irrelevant | 0 | 0 | The paper is an environmental risk assessment of pesticide runoff and does not report any toxicokinetic parameters for quintozene or any other substance. |
| PGx | Hu_2026 | not_relevant | 0 | 0 | The paper focuses on metabolic engineering of E. coli for fatty acid production and contains no information regarding quintozene or pharmacogenomics. |
| popPK | Li_2018 | irrelevant | 0 | 0 | The paper is a human biomonitoring study reporting population concentrations of quintozene, not kinetic parameters like half-life, clearance, or rate constants. |
| popPK | Matsumoto_2006 | irrelevant | 0 | 0 | The paper reports subchronic toxicity data for chloronitrobenzene isomers (p-CNB and o-CNB), not quintozene. |
| popPK | Metcalfe_2008 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Parádi_1981 | irrelevant | 0 | 0 | The paper does not investigate quintozene and reports no kinetic parameters for it. |
| popPK | Sabbioni_1990 | irrelevant | 0 | 0 | The paper reports that no hemoglobin adducts were found for quintozene, providing no quantitative kinetic parameters. |
| popPK | Simon_1979 | irrelevant | 0 | 0 | no_text gate: only 65 chars of text extracted (&lt; 400) |
| popPK | Vincelli_2004 | irrelevant | 0 | 0 | The paper is a computer simulation of environmental runoff and risk assessment for fungicides, and does not report toxicokinetic parameters (such as half-life, clearance, or partition coefficients in biological tissues) for quintozene in humans or animals. |
| popPK | Yoshida_1993 | irrelevant | 0 | 0 | The paper focuses on p-chloronitrobenzene and its metabolites, not quintozene. |
| popPK | Yoshida_1993_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for p-chloronitrobenzene, not quintozene. |
| popPK | Yoshida_1994 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for p-chloronitrobenzene, not quintozene. |
| popPK | unknown_1993 | relevant | 10 | 2 | The paper describes toxicokinetic parameters (AUC, elimination rate, metabolite formation) for pentachloroanisole in rats and mice, but the specific numeric values are referred to as being in Appendix H, which is not included in the provided evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquintozene%5D&amp;body=Drug%3A%20quintozene%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_quintozene%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
