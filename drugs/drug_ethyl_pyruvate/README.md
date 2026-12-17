<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Ethyl pyruvate&quot;}]"></div>

# Ethyl pyruvate

- **generic name:** Ethyl pyruvate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05869](https://go.drugbank.com/drugs/DB05869) · **PubChem:** [CID 12041](https://pubchem.ncbi.nlm.nih.gov/compound/12041)
- **molar mass:** 116.1152 g/mol (C5H8O3) — DrugBank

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
| 2026-12-15 18:47 | 4:56 | 0/0/0 | 0/0/0 | 0/0/0 | 115,449/36,131 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 25 matched, 24 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bauquier_2015.pdf` | Bauquier JR et al., Anti-inflammatory effects of four poten…, Journal of veterinary pharm… (2015) | pd | 4 | [10.1111/jvp.12182](https://doi.org/10.1111/jvp.12182) | [25407884](https://www.ncbi.nlm.nih.gov/pubmed/25407884) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 18:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bauquier_2015 | irrelevant | 0 | 0 | The study is an in vitro mechanistic assay measuring cytokine inhibition (IC50) and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for ethyl pyruvate. |
| popPK | Chen_2017 | irrelevant | 0 | 0 | The study focuses on the immunological effects of ethyl pyruvate in a sepsis model and does not report any pharmacokinetic parameters. |
| popPK | Daroczi_2009 | irrelevant | 0 | 0 | The study is a mechanistic investigation of radiation toxicity in zebrafish embryos where ethyl pyruvate is used as a pharmacological agent, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Frost_2011 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of mTOR signaling and protein synthesis in C2C12 myotubes, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Guarino_2019 | irrelevant | 0 | 0 | The study investigates the chemical reaction kinetics of pyruvate with hydrogen peroxide, not the pharmacokinetic disposition parameters (CL, V, etc.) of ethyl pyruvate. |
| popPK | Haga_2019 | irrelevant | 0 | 0 | The study is a behavioral and mechanistic investigation of ethyl pyruvate's therapeutic effects in a Parkinson's disease model, reporting no pharmacokinetic parameters (CL, V, etc.). |
| popPK | Jung_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacological effects of ethyl pyruvate on AGE formation and renal injury, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Kładna_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of antioxidant properties and ROS scavenging, reporting no pharmacokinetic parameters. |
| popPK | Li_2011 | irrelevant | 0 | 0 | The study focuses on phosgene-induced lung injury and ethyl pyruvate is only mentioned as an ineffective therapeutic agent without any pharmacokinetic data. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The study investigates the behavioral and neurobiological effects of ethyl pyruvate on methamphetamine addiction in rats, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | McCoy_2021 | irrelevant | 0 | 0 | The paper is a computational study on drug repurposing for COVID-19 and does not contain pharmacokinetic data for ethyl pyruvate. |
| popPK | Rabadi_2024 | irrelevant | 0 | 0 | Ethyl pyruvate is used as a pharmacological antioxidant agent to assess functional outcomes (blood pressure, renal function), not as the subject of a pharmacokinetic study. |
| popPK | Santos_2012 | irrelevant | 0 | 0 | The paper is a review of neuroprotective agents in Parkinson's disease models and does not report any pharmacokinetic parameters for ethyl pyruvate. |
| popPK | Su_2011 | irrelevant | 0 | 0 | The study investigates the neuroprotective and anti-inflammatory mechanisms of ethyl pyruvate in a traumatic brain injury model, reporting no pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| popPK | Tawadrous_2002 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy of ethyl pyruvate as a resuscitation fluid (survival and gut permeability) and does not report pharmacokinetic parameters (CL, V, ka) for the drug itself. |
| popPK | Tian_2020 | irrelevant | 0 | 0 | The study is a mechanistic investigation of neuroinflammation in a Parkinson's disease model where ethyl pyruvate is used as a therapeutic agent, not a pharmacokinetic study. |
| popPK | Uchiyama_2003 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects (inflammation, permeability) of ethyl pyruvate in mice and does not report any pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Xia_2017 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cisplatin resistance in cervical cancer cells where ethyl pyruvate is used as a pharmacological inhibitor of HMGB1, not as the subject of a pharmacokinetic analysis. |
| popPK | Yan_2013 | irrelevant | 0 | 0 | The study uses ethyl pyruvate as a pharmacological inhibitor to test a mechanistic hypothesis regarding p53 and inflammation, not to characterize its pharmacokinetic parameters. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bethyl_pyruvate%5D&amp;body=Drug%3A%20ethyl_pyruvate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ethyl_pyruvate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
