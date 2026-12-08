<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G01A&quot;,&quot;href&quot;:&quot;atc/G01A.md&quot;},{&quot;label&quot;:&quot;dapivirine&quot;}]"></div>

# dapivirine

- **generic name:** dapivirine
- **ATC codes:** `G01AX17`
- **DrugBank:** [DB08639](https://go.drugbank.com/drugs/DB08639) · **PubChem:** [CID 214347](https://pubchem.ncbi.nlm.nih.gov/compound/214347)
- **molar mass:** 329.3984 g/mol (C20H19N5) — DrugBank
- **groups:** investigational

## About

It is given as a monthly intravaginal ring. The drug is investigational and was submitted for regulatory approval as a microbicide for women in resource-poor countries.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27097831](https://www.wikidata.org/wiki/Q27097831), [Wikipedia](https://en.wikipedia.org/wiki/Dapivirine?oldid=1364100708) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| dapivirine | parent | 329.398 | C20H19N5 | DrugBank | [214347](https://pubchem.ncbi.nlm.nih.gov/compound/214347) | Kay_2018 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states vaginal_lumen, ion_vaginal_lumen, vagi…</sub> | [Kay_2018_nlmixr2lib_pbpk](drugs/drug_dapivirine/Dapivirine_Kay2018_nlmixr2lib_pbpk.md) | — | nonlinear / manual (no model) | 0 | Kay (2018) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Dezzutti_2016_p24](drugs/drug_dapivirine/pd_Dezzutti_2016_p24.md) | Cumulative p24 ← dapivirine · direct sigmoid Emax (Hill) effect | — | Dezzutti CS et al., Pharmacodynamic correlations using fres…, Medicine (2016) | [10.1097/MD.0000000000004174](https://doi.org/10.1097/MD.0000000000004174) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Romano_2009_inhibition_of_HIV_1_replication](drugs/drug_dapivirine/pd_Romano_2009_inhibition_of_HIV_1_replication.md) | inhibition of HIV-1 replication ← dapivirine · direct Emax (saturable) effect | — | Romano J et al., Safety and availability of dapivirine (…, AIDS research and human ret… (2009) | [10.1089/aid.2008.0184](https://doi.org/10.1089/aid.2008.0184) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 02:48 | 0:00 | 1/0/0 | 1/1/0 | 0/0/0 | 1,117/85 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Dezzutti_2016 | irrelevant | 2 | 0 | The paper focuses on pharmacodynamic ex vivo challenge assays and drug levels, but does not report compartmental pharmacokinetic parameters (CL, V, Q, ka) for dapivirine. |
| popPK | Ho_2022 | irrelevant | 1 | 0 | The study reports only relative exposure ratios (AUC) rather than absolute quantitative pharmacokinetic parameters (CL, V, Q, ka). |
| popPK | Kay_2017_ACoP | irrelevant | 3 | 0 | The paper describes a physiologically-based pharmacokinetic (PBPK) model simulation rather than reporting original quantitative disposition parameters (CL, V, etc.) derived from data analysis in this study; the evidence contains no numeric PK parameter values for dapivirine. |
| popPK | Li_2022 | irrelevant | 2 | 3 | The paper is a narrative review of HIV RT inhibitors that mentions dapivirine's half-life and AUC in the context of its vaginal ring formulation, but it does not report detailed quantitative disposition parameters (CL, V, Q, ka) or a compartmental population PK model for dapivirine as the primary subject. |
| popPK | Nel_2009 | irrelevant | 2 | 0 | The abstract describes a pharmacokinetic study but only reports qualitative findings and concentration ranges (&lt;2 ng/mL) without specific numeric parameter values (CL, V, etc.) for dapivirine in the provided text. |
| popPK | Njai_2005 | irrelevant | 0 | 0 | The paper is an in-vitro virology study reporting EC50 values for viral inhibition, not pharmacokinetic parameters. |
| popPK | Reijmers_2017_PAGE | irrelevant | 8 | 0 | The paper describes a population PK model for dapivirine but does not provide specific numeric parameter values (e.g., CL, V, ka) in the text, mentioning only covariate effects (e.g., 22% reduction). |
| popPK | Romano_2009 | irrelevant | 1 | 0 | The study reports local tissue and fluid concentrations and plasma limits, but does not provide quantitative disposition parameters (CL, V, ka) or a compartmental/population PK model. |
| popPK | Zeiser_2012_PAGE | relevant | 8 | 2 | The study describes a population PK model for dapivirine in vaginal fluid, but the specific numeric parameter values (CL, V, etc.) are not explicitly listed in the text, only their precision (CVs) is reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdapivirine%5D&amp;body=Drug%3A%20dapivirine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dapivirine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
