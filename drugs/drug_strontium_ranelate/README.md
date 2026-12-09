<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M05B&quot;,&quot;href&quot;:&quot;atc/M05B.md&quot;},{&quot;label&quot;:&quot;strontium ranelate&quot;}]"></div>

# strontium ranelate

- **generic name:** strontium ranelate
- **ATC codes:** `M05BX03`, `M05BX53`
- **DrugBank:** [DB09267](https://go.drugbank.com/drugs/DB09267) · **PubChem:** [CID 6918182](https://pubchem.ncbi.nlm.nih.gov/compound/6918182)
- **molar mass:** 513.49 g/mol (C12H6N2O8SSr2) — DrugBank
- **groups:** approved, withdrawn

## About

Strontium ranelate is a dual-acting bone agent used to treat osteoporosis. It is administered orally as granules or effervescent tablets. The drug was withdrawn in the European Union due to an increased risk of heart attacks.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q419215](https://www.wikidata.org/wiki/Q419215), [Wikipedia](https://en.wikipedia.org/wiki/Strontium_ranelate?oldid=1374806953) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Adami_2006_hip_fracture](drugs/drug_strontium_ranelate/pd_Adami_2006_hip_fracture.md) | hip fractures ← none · model not identified | — | Adami S, Protelos: nonvertebral and hip antifrac…, Bone (2006) | [10.1016/j.bone.2005.08.028](https://doi.org/10.1016/j.bone.2005.08.028) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Adami_2006_nonvertebral_fracture](drugs/drug_strontium_ranelate/pd_Adami_2006_nonvertebral_fracture.md) | nonvertebral fractures ← none · model not identified | — | Adami S, Protelos: nonvertebral and hip antifrac…, Bone (2006) | [10.1016/j.bone.2005.08.028](https://doi.org/10.1016/j.bone.2005.08.028) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=strontium_ranelate).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 02:54 | 0:00 | 0/0/0 | 0/2/0 | 0/0/0 | 1,228/73 | einfracz / qwen3.8-27b | 4 | 0/2 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 24 matched, 23 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pertinez_2011_PAGE.pdf` | H. Pertinez et al., Physiologically based, POP-PK modelling…, PAGE (2011) | popPK | 5 |  |  | The paper describes the development of a PBPK model for Strontium Ranelate in rats but does not report specific quantitative PK parameter values (CL, V, etc.) in the provided evidence. |

<sub>queue written 2026-12-08 02:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Curtis_2021 | irrelevant | 0 | 0 | The paper is a narrative review regarding cardiovascular safety of mineral supplements and does not report quantitative pharmacokinetic parameters for strontium ranelate. |
| popPK | Pertinez_2011_PAGE | irrelevant | 5 | 0 | The paper describes the development of a PBPK model for Strontium Ranelate in rats but does not report specific quantitative PK parameter values (CL, V, etc.) in the provided evidence. |
| popPK | Vestergaard_2010 | irrelevant | 0 | 0 | The paper is a pharmacoepidemiological study on the risk of thromboembolism, not a pharmacokinetic study, and reports no disposition parameters for strontium ranelate. |
| popPK | Vestergaard_2011 | irrelevant | 0 | 0 | This is an epidemiological cohort study investigating stroke risk associated with osteoporosis drugs, not a pharmacokinetic study, and contains no PK parameters for strontium ranelate. |
| popPK | Vestergaard_2011_2 | irrelevant | 0 | 0 | The study is an epidemiological cohort study assessing fracture risk associated with osteoporosis drugs and does not report any pharmacokinetic parameters for strontium ranelate. |
| PGx | Wung_2023 | not_relevant | 0 | 1 | The paper discusses genetic associations with adverse hypersensitivity reactions (SCARs) to strontium ranelate, which is a safety/toxicity outcome, not a pharmacokinetic or pharmacodynamic parameter. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bstrontium_ranelate%5D&amp;body=Drug%3A%20strontium_ranelate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_strontium_ranelate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
