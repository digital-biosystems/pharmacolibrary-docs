<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;binimetinib&quot;}]"></div>

# binimetinib

- **generic name:** binimetinib
- **ATC codes:** `L01EE03`, `L01XE`
- **DrugBank:** [DB11967](https://go.drugbank.com/drugs/DB11967) · **PubChem:** [CID 10288191](https://pubchem.ncbi.nlm.nih.gov/compound/10288191)
- **molar mass:** 441.233 g/mol (C17H15BrF2N4O3) — DrugBank
- **groups:** approved, investigational

## About

Binimetinib is a selective protein kinase inhibitor used as an anticancer agent for melanoma and other cancers. The medication is given orally in tablet form. It is an approved medication that is also currently under investigation for new uses.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q19903515](https://www.wikidata.org/wiki/Q19903515), [Wikipedia](https://en.wikipedia.org/wiki/Binimetinib?oldid=1380975049) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| binimetinib | parent | 441.233 | C17H15BrF2N4O3 | DrugBank | [10288191](https://pubchem.ncbi.nlm.nih.gov/compound/10288191) | Pétermann_2024_PAGE |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Pétermann_2024_PAGE_reference](drugs/drug_binimetinib/Binimetinib_Ptermann2024PAGE_reference.md) | — | 1-compartment (no model) | 5 | Yuan J. Pétermann et al., Population pharmacokinetic model of enc…, PAGE (2024) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 13:43 | 0:00 | 1/0/0 | 0/0/0 | 0/0/0 | 1,504/79 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `DelFrari_2019_PAGE.pdf` | Del Frari L. et al., Population modelling and simulations of…, PAGE (2019) | popPK | 10 |  |  | The paper describes a population PK model for binimetinib in humans, but the extracted evidence contains only relative comparisons (e.g., "half the value") rather than specific numeric parameter values (CL, V, etc.). |

<sub>queue written 2026-12-07 13:43 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | DelFrari_2019_PAGE | relevant | 10 | 3 | The paper describes a population PK model for binimetinib in humans, but the extracted evidence contains only relative comparisons (e.g., "half the value") rather than specific numeric parameter values (CL, V, etc.). |
| popPK | Kim_2019 | irrelevant | 0 | 0 | This is a review article that discusses clinical PK/PD considerations in general without providing original quantitative parameter values for binimetinib in the extracted evidence. |
| PGx | Kim_2019 | not_relevant | 0 | 0 | The provided text is an abstract of a general review on melanoma treatment and does not contain specific data on pharmacogenomic effects on binimetinib PK/PD. |
| popPK | Nasim_2025_PAGE | irrelevant | 2 | 0 | The paper focuses on tumor growth modeling and PKPD model comparison without reporting specific quantitative disposition parameters (e.g., CL, V) for binimetinib, and binimetinib is one of three drugs in a methodological study on AI extrapolation. |
| popPK | Pétermann_2026 | relevant | 9 | 4 | The population-PK model and numeric exposure metrics and half-life are reported, but no numeric compartmental parameter estimates are provided. |
| popPK | Sayadi_2026 | relevant | 9 | 1 | The paper is a case report using a population PK model for binimetinib, but it does not report the underlying model parameter estimates (CL, V, etc.), only the simulated concentration outcomes. |
| PGx | Sayadi_2026 | not_relevant | 0 | 0 | The paper discusses Model-Informed Precision Dosing (MIPD) for a binimetinib overdose and mentions a BRAF mutation as the indication for treatment, but it does not report any genetic or phenotypic variations affecting the pharmacokinetics (PK) or pharmacodynamics (PD) of binimetinib. |
| PGx | Tosca_2026_PAGE | not_relevant | 0 | 0 | The paper presents a translational modeling framework (CliP) for predicting clinical efficacy from PDX data; it does not report specific pharmacogenomic effects on PK/PD parameters for binimetinib. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The quantitative PK parameters are for encorafenib; binimetinib is only mentioned as a combination treatment. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbinimetinib%5D&amp;body=Drug%3A%20binimetinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_binimetinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 05:44 UTC</sub>
