<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C09A&quot;,&quot;href&quot;:&quot;atc/C09A.md&quot;},{&quot;label&quot;:&quot;moexipril&quot;}]"></div>

# moexipril

- **generic name:** moexipril
- **ATC codes:** `C09AA13`, `C09BA13`
- **DrugBank:** [DB00691](https://go.drugbank.com/drugs/DB00691) · **PubChem:** [CID 91270](https://pubchem.ncbi.nlm.nih.gov/compound/91270)
- **molar mass:** 498.5681 g/mol (C27H34N2O7) — DrugBank
- **groups:** approved, investigational

## About

Moexipril is an angiotensin-converting enzyme inhibitor used to treat high blood pressure and congestive heart failure. It is taken orally in tablet form, and its absorption from the gut is good. The drug is available under the brand name Univasc.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2291605](https://www.wikidata.org/wiki/Q2291605), [Wikipedia](https://en.wikipedia.org/wiki/Moexipril?oldid=1364804170) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Cawello_2002_ACE_inhibition](drugs/drug_moexipril/pd_Cawello_2002_ACE_inhibition.md) | ACE inhibition ← moexiprilat · direct sigmoid Emax (Hill) effect | — | Cawello W et al., Moexipril shows a long duration of acti…, International journal of cl… (2002) | [10.5414/cpp40009](https://doi.org/10.5414/cpp40009) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=moexipril).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC15A1` substrate | DrugBank actor |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `SLC15A2` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ACE (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 06:54 | 0:50 | 0/0/0 | 1/0/0 | 0/0/0 | 22,527/1,229 | ollama / qwen3.8:27b-mtp-q8_0 | 0 | 2/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 16 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cawello_2002.pdf` | Cawello W et al., Moexipril shows a long duration of acti…, International journal of cl… (2002) | popPK | 9 | [10.5414/cpp40009](https://doi.org/10.5414/cpp40009) | [11837383](https://pubmed.ncbi.nlm.nih.gov/11837383) | The study reports quantitative PK parameters (t1/2, Cmax, AUC ratios, tmax) for moexiprilat (active metabolite) in humans, though specific clearance or volume values are not explicitly listed in the text. |

<sub>queue written 2026-10-07 06:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cabré_2026 | irrelevant | 0 | 0 | The paper is a narrative review of cardiovascular pharmacotherapy and does not report quantitative pharmacokinetic parameters for moexipril. |
| PD | Cabré_2026 | not_relevant | 0 | 0 | Narrative review of cardiovascular pharmacotherapy with no moexipril-specific PD or exposure-response data or parameters. |
| popPK | Drayer_1995 | irrelevant | 0 | 0 | The paper is a clinical efficacy study evaluating antihypertensive effects and does not report pharmacokinetic parameters. |
| popPK | Edling_1995 | irrelevant | 1 | 0 | This is a pharmacodynamic characterization of moexipril with no PK disposition parameters (CL, V, ka, half-life, or PK model) reported. |
| popPK | Fernández-Llaneza_2025 | irrelevant | 0 | 0 | The paper is a review of drugs causing acute kidney injury and does not report pharmacokinetic parameters for moexipril. |
| PD | Fernández-Llaneza_2025 | not_relevant | 0 | 0 | This is a drug-safety knowledge aggregation study (AKI risk signals via RORs/ADE frequencies), with no concentration-effect or dose-response PD analysis or parameters for moexipril. |
| popPK | Ferry_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of quinapril and its metabolite, not moexipril. |
| popPK | Fiscon_2021 | irrelevant | 0 | 0 | The paper is an in-silico drug repurposing study for COVID-19 and does not contain any pharmacokinetic data for moexipril. |
| PD | Fiscon_2021 | not_relevant | 0 | 0 | Computational network-based drug repurposing study; no pharmacodynamic or exposure/dose-response data for moexipril or any drug. |
| popPK | Friehe_1997 | irrelevant | 1 | 0 | This is a pharmacodynamic/toxicology study with no PK disposition parameters (CL, V, ka, half-life, or PK model) reported for moexipril. |
| popPK | Song_2002 | irrelevant | 2 | 0 | This is a review article that discusses moexipril qualitatively but does not provide specific quantitative pharmacokinetic parameter values (CL, V, ka, etc.) in the text. |
| PD | Song_2002 | not_relevant | 2 | 1 | A narrative review of ACE inhibitors; only qualitative statements (e.g., flat dose-response curves for ACE inhibitors) with no numeric PD parameters for moexipril. |
| popPK | Van_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of warfarin (the subject drug) in the presence of moexipril (the co-administered agent), not the pharmacokinetics of moexipril itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmoexipril%5D&amp;body=Drug%3A%20moexipril%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_moexipril%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
