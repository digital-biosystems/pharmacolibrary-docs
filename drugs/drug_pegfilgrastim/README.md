<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L03A&quot;,&quot;href&quot;:&quot;atc/L03A.md&quot;},{&quot;label&quot;:&quot;pegfilgrastim&quot;}]"></div>

# pegfilgrastim

- **generic name:** pegfilgrastim
- **ATC codes:** `L03AA13`
- **DrugBank:** [DB00019](https://go.drugbank.com/drugs/DB00019) · **PubChem:** none
- **groups:** approved, investigational

## About

Pegfilgrastim is a colony-stimulating factor used to treat neutropenia and certain blood cancers such as lymphoma. It is given as a subcutaneous injection. It is authorized in the European Union and widely used to manage side effects of chemotherapy.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q1592932](https://www.wikidata.org/wiki/Q1592932), [Wikipedia](https://en.wikipedia.org/wiki/Pegfilgrastim?oldid=1384221616) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states precursor1, precursor2, precursor3, pr…</sub> | [Brekkan_2018_nlmixr2lib](drugs/drug_pegfilgrastim/Pegfilgrastim_Brekkan2018_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Brekkan A et al., A Population Pharmacokinetic-Pharmacody…, The AAPS journal (2018) | [10.1208/s12248-018-0249-y](https://doi.org/10.1208/s12248-018-0249-y) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states endogenous_gcsf, precursor1, precursor…</sub> | [Lee_2023_nlmixr2lib](drugs/drug_pegfilgrastim/Pegfilgrastim_Lee2023_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Lee (2023) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Brekkan_2018_ANC](drugs/drug_pegfilgrastim/pd_Brekkan_2018_ANC.md) | absolute neutrophil count ← pegfilgrastim · indirect response — drug stimulates the production of absolute neutrophil count | — | Brekkan A et al., A Population Pharmacokinetic-Pharmacody…, The AAPS journal (2018) | [10.1208/s12248-018-0249-y](https://doi.org/10.1208/s12248-018-0249-y) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Brekkan_2019_PAGE_ANC](drugs/drug_pegfilgrastim/pd_Brekkan_2019_PAGE_ANC.md) | absolute neutrophil count ← pegfilgrastim · direct Emax (saturable) effect | — | Ari Brekkan et al., Model based support to biosimilarity as…, PAGE (2019) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Kollmann_2026_PAGE_2_ANC](drugs/drug_pegfilgrastim/pd_Kollmann_2026_PAGE_2_ANC.md) | ANC ← pegfilgrastim · target-mediated drug disposition | — | Stephanie Kollmann et al., Model-Informed Biosimilar Study Design…, PAGE (2026) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Shin_2014_PAGE_ANC](drugs/drug_pegfilgrastim/pd_Shin_2014_PAGE_ANC.md) | absolute neutrophil count ← pegylated G-CSF · direct Emax (saturable) effect | — | Kwang-Hee Shin et al., A population pharmacokinetic/pharmacody…, PAGE (2014) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Singh_2021_ANC](drugs/drug_pegfilgrastim/pd_Singh_2021_ANC.md) | Absolute Neutrophil Count biomarker turnover ← pegfilgrastim | — | Singh I et al., Single-Dose Pharmacokinetics, Pharmacod…, Clinical drug investigation (2021) | [10.1007/s40261-020-00987-3](https://doi.org/10.1007/s40261-020-00987-3) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Macaire_2020_ANC](drugs/drug_pegfilgrastim/pd_Macaire_2020_ANC.md) | absolute neutrophil count ← pegfilgrastim · indirect response — drug stimulates the production of absolute neutrophil count | — | Macaire P et al., Impact of granulocyte colony-stimulatin…, British journal of clinical… (2020) | [10.1111/bcp.14356](https://doi.org/10.1111/bcp.14356) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=pegfilgrastim).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CSF3R (target), ELANE (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:10 | 0:01 | 2/0/0 | 5/1/0 | 0/0/0 | 4,345/101 | einfracz / qwen3.8-27b | 5 | 1/4 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 16 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Brekkan_2019 | irrelevant | 2 | 1 | The paper reports simulation results (AUC/AUEC differences and statistical power) from a PKPD model but does not report the underlying quantitative PK parameter estimates (CL, V, ka, Q, half-life) in the provided text. |
| popPK | Brekkan_2019_PAGE | relevant | 5 | 0 | The paper describes a population PK model for pegfilgrastim but does not provide the specific numeric parameter estimates (CL, V, Ka, etc.) in the extracted evidence, which likely reside in the full text tables or supplementary material not included here. |
| popPK | Gattu_2021 | irrelevant | 3 | 2 | The study reports biosimilarity ratios (GMR) and ranges for AUC/Cmax rather than absolute disposition parameters like clearance or volume, and the specific numeric values in the evidence are largely garbled or represent ratios. |
| popPK | Kollmann_2026_PAGE_2 | irrelevant | 3 | 0 | This is a methodological simulation study for biosimilar design that uses a published PK/PD model but does not report original quantitative PK parameter values (CL, V, etc.) for pegfilgrastim in the provided text. |
| popPK | Ma_2016_ACoP_3 | irrelevant | 3 | 0 | The paper describes a PK/PD modeling study for dosing selection but does not report quantitative disposition parameters (CL, V, ka) for pegfilgrastim in the provided text. |
| popPK | Macaire_2020 | irrelevant | 2 | 0 | This is a PK/PD study focusing on the pharmacodynamic effect of G-CSF on neutrophil counts (ANC), not the pharmacokinetic disposition parameters (CL, V, ka) of pegfilgrastim itself. |
| popPK | Melhem_2018 | irrelevant | 2 | 0 | The study focuses on PD modeling of neutrophil counts, and while a half-life for pegfilgrastim is mentioned, no quantitative PK disposition parameters (CL, V, ka) are reported or extractable from the provided evidence. |
| popPK | Müller_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rituximab, not pegfilgrastim, despite pegfilgrastim being mentioned in the clinical trial registration context. |
| popPK | Nakov_2018 | irrelevant | 1 | 1 | This is a bioequivalence study reporting only AUC/Cmax ratios and confidence intervals, lacking quantitative compartmental parameters (CL, V, ka, t1/2) required for extraction. |
| popPK | Roskos_2006 | relevant | 10 | 0 | The paper reports a PK/PD model for pegfilgrastim, but no specific numeric parameter values are present in the provided evidence. |
| popPK | Scholz_2009 | relevant | 4 | 0 | The paper describes a PK/PD modeling study in rats that likely contains quantitative parameter estimates for pegfilgrastim, but the specific numeric values are not included in the provided text excerpt. |
| popPK | Scholz_2012 | irrelevant | 1 | 1 | The text describes a PK model structure for pegfilgrastim but does not provide the numeric parameter values (CL, V, etc.) in the evidence, referring instead to a complete set in "Additional file 1" which is not included. |
| popPK | Shin_2014_PAGE | irrelevant | 8 | 0 | The paper describes a population PK/PD model for pegylated G-CSF (pegfilgrastim) in humans, but the specific numeric parameter values are not present in the provided text (it is a conference abstract/poster). |
| popPK | Singh_2018 | irrelevant | 3 | 3 | The paper reports only summary bioequivalence ratios and geometric mean percentages (AUC, Cmax) without providing the actual quantitative PK parameter values (like CL, V, t1/2) or compartmental model details. |
| popPK | Singh_2021 | irrelevant | 5 | 2 | The study reports PK/PD equivalence ratios (AUC, Cmax) for a biosimilar comparison rather than absolute quantitative compartmental parameters (CL, V, ka) or specific concentration-time data for pegfilgrastim. |
| popPK | Song_2025_PAGE_2 | irrelevant | 0 | 0 | The paper is a methodological comparison of modeling approaches using anonymized "Drug E" (pegfilgrastim) and does not report specific quantitative PK parameter values (CL, V, ka) in the provided text. |
| popPK | Umoru_2021 | irrelevant | 0 | 0 | This is a clinical efficacy and safety study evaluating absolute neutrophil counts (ANC), not a pharmacokinetic study reporting quantitative disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpegfilgrastim%5D&amp;body=Drug%3A%20pegfilgrastim%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pegfilgrastim%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 23:06 UTC</sub>
