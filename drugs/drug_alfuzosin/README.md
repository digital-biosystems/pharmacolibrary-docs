<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G04C&quot;,&quot;href&quot;:&quot;atc/G04C.md&quot;},{&quot;label&quot;:&quot;alfuzosin&quot;}]"></div>

# alfuzosin

- **generic name:** alfuzosin
- **ATC codes:** `G04CA01`, `G04CA51`
- **DrugBank:** [DB00346](https://go.drugbank.com/drugs/DB00346) · **PubChem:** [CID 2092](https://pubchem.ncbi.nlm.nih.gov/compound/2092)
- **molar mass:** 389.4488 g/mol (C19H27N5O4) — DrugBank
- **groups:** approved

## About

Alfuzosin is an alpha-adrenoreceptor antagonist used to treat benign prostatic hyperplasia. It is administered orally, typically as tablets. The medication is currently approved for clinical use.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2736873](https://www.wikidata.org/wiki/Q2736873), [Wikipedia](https://en.wikipedia.org/wiki/Alfuzosin?oldid=1385626463) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| alfuzosin | parent | 389.449 | C19H27N5O4 | DrugBank | [2092](https://pubchem.ncbi.nlm.nih.gov/compound/2092) | Fabre_2011_PAGE |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: peripheral parameter(s) of a multi-compartment model left to…</sub> | [Fabre_2011_PAGE_reference](drugs/drug_alfuzosin/Alfuzosin_Fabre2011_reference.md) | held back | 2-compartment, oral | 4 | D Fabre et al., Population Pharmacokinetics of Alfusozi…, PAGE (2011) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=alfuzosin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate | DrugBank actor |
| distribution | blood | `ALB` binder, `ORM1` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ADRA1A (target), ADRA1B (target), ADRA1D (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:57 | 0:40 | 1/0/0 | 0/0/0 | 0/0/0 | 11,364/5,269 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fabre_2011_PAGE.pdf` | D Fabre et al., Population Pharmacokinetics of Alfusozi…, PAGE (2011) | popPK | 10 |  |  | The paper explicitly reports quantitative population pharmacokinetic parameters (CL, V, Q, Ka) for alfuzosin in a pediatric population. |

<sub>queue written 2026-12-08 01:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Deering_1988 | irrelevant | 0 | 0 | The study investigates hemodynamic and physiological effects (baroreflex, tremor) rather than pharmacokinetic parameters like clearance or volume. |
| popPK | Hein_2001 | irrelevant | 0 | 0 | The study is a pharmacological analysis of receptor binding and inverse agonism, containing no pharmacokinetic disposition parameters (CL, V, ka, etc.) for alfuzosin. |
| popPK | Latvala_2022 | irrelevant | 0 | 0 | This is a pharmacoepidemiological case-control study investigating the association between drug use and Alzheimer's disease risk, not a pharmacokinetic study reporting disposition parameters for alfuzosin. |
| popPK | Martin_1998 | irrelevant | 1 | 2 | This is a pharmacodynamic/tissue distribution study in rats that reports tissue/plasma ratios and concentrations at specific time points, but lacks a compartmental or population PK model with quantitative disposition parameters (CL, V, t1/2). |
| popPK | Simmering_2021 | irrelevant | 0 | 0 | This is an observational cohort study on Parkinson's disease risk associated with alpha-blocker use, not a pharmacokinetic study, and it contains no PK parameters for alfuzosin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balfuzosin%5D&amp;body=Drug%3A%20alfuzosin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_alfuzosin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 01:57 UTC</sub>
