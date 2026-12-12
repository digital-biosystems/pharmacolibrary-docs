<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Belladonna&quot;}]"></div>

# Belladonna

- **generic name:** Belladonna
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13913](https://go.drugbank.com/drugs/DB13913) · **PubChem:** none
- **groups:** approved

## About

**Description.** Belladonna, also known as atropa belladonna or deadly nightshade, is a perennial herbaceous plant in the nightshade family _Solanaceae_. Its roots, leaves and fruits contain [DB00424], [DB00747], and mostly, [DB00572]. These alkaloids are naturally-occurring muscarinic antagonists. [DB00572] is a non-selective muscarinic antagonist that is mainly used as an adjunct for anaesthesia. The name "belladonna" originates from the Italian words "beautiful woman" and the historical use of herb eye-drops by women to dilate the pupils of the eyes for aesthetic purposes. Belladonna is a poisonous plant and belladonna intoxication from accidental ingestion may result in a severe anticholinergic syndrome, which is associated with both central and peripheral manifestations [A32494].

**Indication.** No therapeutic indications.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB13913">DrugBank DB13913</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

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
| 2026-12-11 14:53 | 3:21 | 0/0/0 | 0/0/0 | 0/0/0 | 88,578/3,290 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 28 matched, 27 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kumar_2021.pdf` | Kumar S et al., Wound Healing Activity of a Novel Formu…, ACS pharmacology & translat… (2021) | pd | 4 | [10.1021/acsptsci.0c00209](https://doi.org/10.1021/acsptsci.0c00209) | [33615185](https://www.ncbi.nlm.nih.gov/pubmed/33615185) | metadata signals extractable PD data (EC50) |
| `Mella_2022.pdf` | Mella M et al., Acetylcholinesterase inhibitory activit…, Natural product research (2022) | pd | 4 | [10.1080/14786419.2021.1872075](https://doi.org/10.1080/14786419.2021.1872075) | [33459053](https://www.ncbi.nlm.nih.gov/pubmed/33459053) | metadata signals extractable PD data (IC50) |
| `Zhang_2015.pdf` | Zhang B et al., Purification and characterisation of an…, Protein expression and puri… (2015) | pd | 4 | [10.1016/j.pep.2014.09.008](https://doi.org/10.1016/j.pep.2014.09.008) | [25245535](https://www.ncbi.nlm.nih.gov/pubmed/25245535) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-11 14:53 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Antor_2014 | irrelevant | 2 | 3 | This is a review of clinical trials for PONV prophylaxis, not a primary PK study, and only provides cited half-life and concentration values without full disposition parameters (CL, V, Q, ka). |
| popPK | Bansal_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro biological efficacy (antioxidant, antibacterial, insecticidal) of nanoparticles using Atropa belladonna, not its pharmacokinetics. |
| popPK | FABRITIUS_1953 | irrelevant | 0 | 0 | no_text gate: only 103 chars of text extracted (&lt; 400) |
| popPK | FABRITIUS_1955 | irrelevant | 0 | 0 | no_text gate: only 69 chars of text extracted (&lt; 400) |
| popPK | Guo_2026 | irrelevant | 0 | 0 | The paper describes oncolytic virus engineering and immunology in pancreatic cancer, containing no pharmacokinetic data for belladonna. |
| popPK | Khan_2021 | irrelevant | 0 | 0 | The paper is a clinical case report of anticholinergic toxicity and does not contain any quantitative pharmacokinetic parameter values (CL, V, ka, etc.) for belladonna. |
| popPK | Kumar_2021 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of wound healing and cell cycle effects, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Mella_2022 | irrelevant | 0 | 0 | The study investigates in vitro acetylcholinesterase inhibitory activity and molecular docking of alkaloids, containing no pharmacokinetic data. |
| popPK | Morrow_2001 | irrelevant | 0 | 0 | The study is a toxicological bioassay using Daphnia and mentions A. belladonna fractions only for validation, containing no pharmacokinetic parameters. |
| popPK | QUEVAUVILLER_1959 | irrelevant | 0 | 0 | no_text gate: only 114 chars of text extracted (&lt; 400) |
| popPK | Sibanyoni_2020 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study of AChE inhibition by plant extracts and alkaloids, not a pharmacokinetic study of the drug belladonna (Atropa belladonna), and contains no disposition parameters (CL, V, ka, etc.). |
| popPK | Soares_2009 | irrelevant | 0 | 0 | The paper describes an HPLC analytical method for quantifying atropine in ophthalmic solutions and does not report any in vivo pharmacokinetic parameters (CL, V, t1/2) for belladonna or its alkaloids. |
| popPK | Tereshchenko_1991 | irrelevant | 0 | 0 | The study focuses on the urological treatment of children with vesico-ureteral reflux using belladonna as a therapeutic agent, without reporting any pharmacokinetic parameters for belladonna. |
| popPK | Tian_2015 | irrelevant | 4 | 6 | The study analyzes belladonna alkaloids (atropine, scopolamine, etc.) as distinct compounds rather than the complex mixture 'belladonna' itself, and it reports standard PK parameters rather than the specific population-PK/compartmental parameters typically required for the subject drug. |
| popPK | Vaou_2025 | irrelevant | 0 | 0 | The paper is a general review of medicinal plants and drug discovery methods, containing no specific pharmacokinetic data or parameters for belladonna. |
| popPK | Wahyuni_2013 | irrelevant | 0 | 0 | The paper studies allelopathic effects of Amaryllis belladonna on weeds, not the pharmacokinetics of belladonna alkaloids in a host species. |
| popPK | Zhang_2015 | irrelevant | 0 | 0 | The paper is a study of an antifungal protein from bitter gourd and only mentions Atropa belladonna (the plant source of belladonna alkaloids) in the context of sequence similarity, reporting no pharmacokinetic parameters. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbelladonna%5D&amp;body=Drug%3A%20belladonna%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_belladonna%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
